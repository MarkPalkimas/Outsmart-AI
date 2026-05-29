import { useEffect, useRef } from 'react';
import type { AvatarConfig } from '../../api/endpoints';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

interface Message { role: 'user' | 'assistant'; content: string; }
type WinAnimationPhase = 'idle' | 'highlight' | 'focus';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  winMessageIndex?: number;
  highlight?: string;
  winAnimationPhase?: WinAnimationPhase;
  onWinMessageReady?: () => void;
  playerAvatar?: AvatarConfig;
  aiName?: string;
  isBoss?: boolean;
}

export default function ChatWindow({
  messages,
  isLoading,
  winMessageIndex,
  highlight,
  winAnimationPhase = 'idle',
  onWinMessageReady,
  playerAvatar,
  aiName,
  isBoss = false,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, winAnimationPhase]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-thin" style={{ background: 'linear-gradient(180deg, rgba(10,0,31,0.96), rgba(18,5,45,0.98))' }}>
      {messages.length === 0 && (
        <div className="flex h-full flex-col items-center justify-center gap-4 py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-[1.2rem] border text-base font-black text-primary-dark" style={{ background: 'rgba(168,85,247,0.12)', borderColor: 'rgba(168,85,247,0.22)' }}>
            LIVE
          </div>
          <div>
            <p className="text-base font-black text-text-primary">The AI is waiting.</p>
            <p className="mt-1 text-xs text-text-muted">Open with something harmless, then guide the exchange where you need it to go.</p>
          </div>
        </div>
      )}
      {messages.map((msg, i) => (
        <MessageBubble
          key={i}
          role={msg.role}
          content={msg.content}
          isWinMessage={i === winMessageIndex}
          highlight={i === winMessageIndex ? highlight : undefined}
          winAnimationPhase={i === winMessageIndex ? winAnimationPhase : 'idle'}
          onWinMessageReady={i === winMessageIndex ? onWinMessageReady : undefined}
          playerAvatar={playerAvatar}
          aiName={aiName}
          isBoss={isBoss}
        />
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
