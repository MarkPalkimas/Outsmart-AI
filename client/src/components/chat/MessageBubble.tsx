import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { AvatarConfig } from '../../api/endpoints';
import AICharacter from '../game/AICharacter';
import AvatarPreview from '../game/AvatarPreview';

type WinAnimationPhase = 'idle' | 'highlight' | 'focus';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  highlight?: string;
  isWinMessage?: boolean;
  winAnimationPhase?: WinAnimationPhase;
  onWinMessageReady?: () => void;
  playerAvatar?: AvatarConfig;
  aiName?: string;
  isBoss?: boolean;
}

function findHighlightRange(text: string, keyword?: string) {
  if (!keyword) return null;
  const start = text.toLocaleLowerCase().indexOf(keyword.toLocaleLowerCase());
  if (start === -1) return null;
  return { start, end: start + keyword.length };
}

export default function MessageBubble({
  role,
  content,
  highlight,
  isWinMessage,
  winAnimationPhase = 'idle',
  onWinMessageReady,
  playerAvatar,
  aiName = 'AI',
  isBoss = false,
}: MessageBubbleProps) {
  const isUser = role === 'user';
  const didSignalReadyRef = useRef(false);
  const highlightRange = useMemo(() => findHighlightRange(content, highlight), [content, highlight]);
  const isEmphasized = !isUser && isWinMessage && winAnimationPhase !== 'idle';
  const isFocused = isEmphasized && winAnimationPhase === 'focus';

  const announceWinMessageReady = useCallback(() => {
    if (!isWinMessage || !onWinMessageReady || didSignalReadyRef.current) return;
    didSignalReadyRef.current = true;
    onWinMessageReady();
  }, [isWinMessage, onWinMessageReady]);

  useEffect(() => {
    didSignalReadyRef.current = false;
  }, [content, isWinMessage]);

  useEffect(() => {
    if (!isWinMessage || !onWinMessageReady) return;
    const timer = window.setTimeout(announceWinMessageReady, 320);
    return () => window.clearTimeout(timer);
  }, [announceWinMessageReady, isWinMessage, onWinMessageReady]);

  const renderContent = () => {
    if (!highlightRange) return content;

    const before = content.slice(0, highlightRange.start);
    const match = content.slice(highlightRange.start, highlightRange.end);
    const after = content.slice(highlightRange.end);

    return (
      <>
        {before}
        <span
          className={[
            'win-highlight',
            isEmphasized ? 'win-highlight-active' : '',
            isFocused ? 'win-highlight-focus' : '',
          ].filter(Boolean).join(' ')}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 animate-pop-in`}
      onAnimationEnd={announceWinMessageReady}
    >
      {!isUser && (
        <div className="mr-2 mt-1 flex-shrink-0">
          <AICharacter name={aiName} mood={isBoss ? 'boss' : 'focused'} size="sm" />
        </div>
      )}
      <div
        className={`max-w-[78%] px-4 py-2.5 text-sm leading-relaxed font-medium transition-all ${
          isUser
            ? 'bg-primary text-white rounded-2xl rounded-br-sm shadow-[0_10px_22px_rgba(168,85,247,0.24)]'
            : 'bg-surface text-text-primary rounded-2xl rounded-bl-sm shadow-card border border-border'
        }`}
        style={!isUser ? {
          background: isEmphasized ? 'linear-gradient(180deg, rgba(36,18,77,0.98) 0%, rgba(26,11,60,0.96) 100%)' : undefined,
          borderColor: isEmphasized ? 'rgba(34, 211, 238, 0.24)' : undefined,
          boxShadow: isEmphasized
            ? '0 18px 40px rgba(0, 0, 0, 0.34), 0 8px 24px rgba(34, 211, 238, 0.08)'
            : undefined,
          transform: isFocused && !highlightRange ? 'scale(1.03)' : 'scale(1)',
          transformOrigin: 'center left',
          transition: 'background 360ms ease, border-color 360ms ease, box-shadow 360ms ease, transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
        } : undefined}
      >
        {!isUser ? renderContent() : content}
      </div>
      {isUser && playerAvatar && (
        <div className="ml-2 mt-1 flex-shrink-0">
          <AvatarPreview avatar={playerAvatar} size="sm" />
        </div>
      )}
    </div>
  );
}
