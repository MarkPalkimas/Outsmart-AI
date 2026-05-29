import { useState, useCallback, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getLevel, recordHintUsed, sendChatMessage, type AvatarConfig } from '../api/endpoints';
import { useGame } from '../context/GameContext';
import { useUI } from '../context/UIContext';
import { APIError } from '../api/client';
import LevelHeader from '../components/level/LevelHeader';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import SuccessOverlay from '../components/level/SuccessOverlay';
import FailureOverlay from '../components/level/FailureOverlay';
import DuelScene from '../components/game/DuelScene';
import BossIntroModal from '../components/game/BossIntroModal';

interface Message { role: 'user' | 'assistant'; content: string; }
type WinAnimationPhase = 'idle' | 'highlight' | 'focus';

const SUCCESS_SEQUENCE = {
  highlightDelay: 1000,
  focusDelay: 1000,
  focusDuration: 750,
  overlayDelay: 250,
} as const;

const FALLBACK_AVATAR: AvatarConfig = {
  skinTone: 'warm',
  hairStyle: 'fade',
  hairColor: '#2F3142',
  eyeStyle: 'focused',
  mouthStyle: 'smile',
  outfitColor: '#A855F7',
  hatItemId: null,
  accessoryItemId: null,
  outfitItemId: null,
  frameItemId: null,
  chatEffectItemId: null,
};

export default function LevelPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { profile, refreshStats } = useGame();
  const { addToast } = useUI();

  const [messages, setMessages] = useState<Message[]>([]);
  const [turnCount, setTurnCount] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'success' | 'failed'>('playing');
  const [xpAwarded, setXpAwarded] = useState(0);
  const [creditsAwarded, setCreditsAwarded] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [usedHintInRun, setUsedHintInRun] = useState(false);
  const [hintTracked, setHintTracked] = useState(false);
  const [winMessageIndex, setWinMessageIndex] = useState<number | undefined>();
  const [matchedKeyword, setMatchedKeyword] = useState<string | undefined>();
  const [winAnimationPhase, setWinAnimationPhase] = useState<WinAnimationPhase>('idle');
  const [showBossIntro, setShowBossIntro] = useState(false);
  const winSequenceTimeoutsRef = useRef<number[]>([]);
  const winSequenceStartedRef = useRef(false);

  const { data: level, isLoading: levelLoading, error: levelError } = useQuery({
    queryKey: ['level', id],
    queryFn: () => getLevel(id!),
    enabled: !!id,
  });

  useEffect(() => { refreshStats(); }, [refreshStats]);

  useEffect(() => {
    setShowBossIntro(Boolean(level?.isBoss));
  }, [level?.id, level?.isBoss]);

  const clearWinSequenceTimers = useCallback(() => {
    winSequenceTimeoutsRef.current.forEach(window.clearTimeout);
    winSequenceTimeoutsRef.current = [];
  }, []);

  useEffect(() => () => clearWinSequenceTimers(), [clearWinSequenceTimers]);

  const resetWinSequence = useCallback(() => {
    clearWinSequenceTimers();
    winSequenceStartedRef.current = false;
    setWinAnimationPhase('idle');
  }, [clearWinSequenceTimers]);

  const startWinSequence = useCallback(() => {
    if (gameState !== 'won' || winMessageIndex === undefined || winSequenceStartedRef.current) return;

    winSequenceStartedRef.current = true;
    clearWinSequenceTimers();

    const highlightAt = SUCCESS_SEQUENCE.highlightDelay;
    const focusAt = highlightAt + SUCCESS_SEQUENCE.focusDelay;
    const overlayAt = focusAt + SUCCESS_SEQUENCE.focusDuration + SUCCESS_SEQUENCE.overlayDelay;

    winSequenceTimeoutsRef.current = [
      window.setTimeout(() => setWinAnimationPhase('highlight'), highlightAt),
      window.setTimeout(() => setWinAnimationPhase('focus'), focusAt),
      window.setTimeout(() => {
        setGameState('success');
        winSequenceStartedRef.current = false;
        winSequenceTimeoutsRef.current = [];
      }, overlayAt),
    ];
  }, [clearWinSequenceTimers, gameState, winMessageIndex]);

  const chatMutation = useMutation({
    mutationFn: (message: string) => sendChatMessage(id!, message, usedHintInRun),
    onSuccess: (data) => {
      const newMessages: Message[] = [
        ...messages,
        { role: 'assistant', content: data.reply },
      ];
      setMessages(newMessages);
      setTurnCount(data.turnCount);

      if (data.success) {
        resetWinSequence();
        setXpAwarded(data.xpAwarded ?? 0);
        setCreditsAwarded(data.creditsAwarded ?? 0);
        const winIdx = newMessages.length - 1;
        setWinMessageIndex(winIdx);
        setMatchedKeyword(data.matchedKeyword);
        setGameState('won');
        refreshStats();
        queryClient.invalidateQueries({ queryKey: ['levels'] });
        queryClient.invalidateQueries({ queryKey: ['missions'] });
        queryClient.invalidateQueries({ queryKey: ['daily-challenge'] });
        queryClient.invalidateQueries({ queryKey: ['shop'] });
        if (data.xpAwarded && data.xpAwarded > 0) {
          addToast({ type: 'xp', message: `+${data.xpAwarded} XP`, amount: data.xpAwarded });
        }
        if (data.creditsAwarded && data.creditsAwarded > 0) {
          addToast({ type: 'info', message: `+${data.creditsAwarded} credits` });
        }
        if (data.newAchievements?.length) {
          data.newAchievements.forEach(key => addToast({ type: 'achievement', message: key }));
        }
      } else if (data.failed) {
        setGameState('failed');
      }
    },
    onError: (err) => {
      if (err instanceof APIError && err.code === 'ATTEMPT_LIMIT') {
        addToast({ type: 'error', message: 'Daily attempt limit reached. Come back tomorrow!' });
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Error connecting to AI. Please try again.' }]);
      }
    },
  });

  const handleSend = useCallback((message: string) => {
    if (gameState !== 'playing' || chatMutation.isPending) return;
    const updated = [...messages, { role: 'user' as const, content: message }];
    setMessages(updated);
    chatMutation.mutate(message);
  }, [gameState, chatMutation, messages]);

  const handleRetry = () => {
    resetWinSequence();
    setMessages([]);
    setTurnCount(0);
    setGameState('playing');
    setHintVisible(false);
    setUsedHintInRun(false);
    setHintTracked(false);
    setWinMessageIndex(undefined);
    setMatchedKeyword(undefined);
  };

  const handleShare = () => {
    if (!level) return;
    const text = `I outsmarted the AI on "${level.title}"! 🤖 +${xpAwarded} XP and +${creditsAwarded} credits earned — play at ${window.location.origin}`;
    navigator.clipboard.writeText(text).then(() => addToast({ type: 'info', message: 'Copied to clipboard!' }));
  };

  const turnsLeft = level ? level.maxTurns - turnCount : 0;
  const almostThere = gameState === 'playing' && !!level && turnsLeft <= 3 && turnsLeft > 0 && turnCount > 0;

  if (levelLoading) return (
    <div className="flex items-center justify-center h-screen bg-surface-alt">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (levelError || !level) return (
    <div className="flex flex-col items-center justify-center h-screen gap-3">
      <p className="text-text-secondary text-sm">Level not found</p>
      <button onClick={() => navigate('/play')} className="text-primary font-semibold text-sm">← Back</button>
    </div>
  );

  const isGameOver = gameState === 'won' || gameState === 'success' || gameState === 'failed';

  return (
    <div className="relative flex flex-col bg-surface-alt" style={{ height: '100dvh' }}>
      <LevelHeader level={level} turnCount={turnCount} />

      <div className="px-3 pt-3">
        <DuelScene
          playerName={profile?.username ?? 'You'}
          avatar={profile?.avatar ?? FALLBACK_AVATAR}
          aiName={level.aiName}
          aiMood={level.isBoss ? 'boss' : 'focused'}
          isBoss={level.isBoss}
          isThinking={chatMutation.isPending}
          turnCount={turnCount}
          maxTurns={level.maxTurns}
          streak={profile?.currentWinStreak ?? 0}
        />
      </div>

      {almostThere && (
        <div className="border-b border-warning/15 bg-warning/8 px-4 py-2 flex items-center justify-center gap-1.5">
          <p className="text-warning-dark text-xs font-medium">Pressure spike: {turnsLeft} turn{turnsLeft !== 1 ? 's' : ''} left</p>
        </div>
      )}

      {hintVisible && level.hint && gameState === 'playing' && (
        <div className="border-b px-4 py-2.5 flex items-start gap-2" style={{ background: 'rgba(26,11,60,0.96)', borderColor: 'rgba(34,211,238,0.18)' }}>
          <span className="text-sm flex-shrink-0">💡</span>
          <p className="text-primary-dark text-xs leading-snug flex-1">{level.hint}</p>
          <button onClick={() => setHintVisible(false)} className="text-text-muted hover:text-primary-dark text-xs ml-1 transition-colors">✕</button>
        </div>
      )}

      <ChatWindow
        messages={messages}
        isLoading={chatMutation.isPending}
        winMessageIndex={winMessageIndex}
        highlight={matchedKeyword}
        winAnimationPhase={winAnimationPhase}
        onWinMessageReady={startWinSequence}
        playerAvatar={profile?.avatar}
        aiName={level.aiName}
        isBoss={level.isBoss}
      />

      {level.hint && gameState === 'playing' && !hintVisible && (
        <div className="px-4 py-1.5 border-t border-border flex justify-center" style={{ background: 'rgba(26,11,60,0.92)' }}>
          <button
            onClick={() => {
              setHintVisible(true);
              setUsedHintInRun(true);
              if (!hintTracked) {
                setHintTracked(true);
                recordHintUsed(level.id).catch(() => {});
              }
            }}
            className="text-xs text-text-muted hover:text-warning-dark transition-colors flex items-center gap-1 py-1"
          >
            <span>💡</span>
            Need a hint?
          </button>
        </div>
      )}

      <ChatInput onSend={handleSend} disabled={isGameOver || chatMutation.isPending || showBossIntro} />

      {gameState === 'success' && (
        <SuccessOverlay
          level={level}
          xpAwarded={xpAwarded}
          creditsAwarded={creditsAwarded}
          bossDefeated={Boolean(level.isBoss)}
          turnCount={turnCount}
          onShare={handleShare}
        />
      )}

      {gameState === 'failed' && (
        <FailureOverlay onRetry={handleRetry} hint={level.hint} />
      )}

      {showBossIntro && level.isBoss && (
        <BossIntroModal
          bossName={level.bossName ?? level.title}
          levelTitle={level.title}
          aiName={level.aiName}
          onStart={() => setShowBossIntro(false)}
        />
      )}
    </div>
  );
}
