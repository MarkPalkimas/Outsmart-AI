import { useState, useRef, type KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (el) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 120)}px`; }
  };

  const canSend = !disabled && value.trim().length > 0;

  return (
    <div
      className="border-t border-border bg-surface-alt px-3 py-3 flex items-end gap-2.5 flex-shrink-0"
      style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        disabled={disabled}
        placeholder={disabled ? 'Duel paused' : 'Type your message...'}
        rows={1}
        className="flex-1 resize-none rounded-xl border border-border bg-surface focus:bg-surface-raised focus:border-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-dark/20 px-3.5 py-2.5 text-sm font-medium text-text-primary transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed placeholder:text-text-muted"
        style={{ maxHeight: '120px' }}
      />
      <button
        onClick={handleSend}
        disabled={!canSend}
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed active:scale-90"
        style={{
          background: canSend ? 'linear-gradient(135deg, #A855F7, #22D3EE)' : '#24124D',
          boxShadow: canSend ? '0 10px 22px rgba(168,85,247,0.24)' : 'none',
        }}
        aria-label="Send message"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={canSend ? 'white' : '#A5B4C7'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </div>
  );
}
