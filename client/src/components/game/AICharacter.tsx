interface AICharacterProps {
  name: string;
  mood?: 'playful' | 'focused' | 'boss';
  size?: 'sm' | 'md' | 'lg';
  isThinking?: boolean;
}

const SIZE_CLASS = {
  sm: 'ai-character-sm',
  md: 'ai-character-md',
  lg: 'ai-character-lg',
} as const;

export default function AICharacter({
  name,
  mood = 'focused',
  size = 'md',
  isThinking = false,
}: AICharacterProps) {
  return (
    <div className={`ai-character ${SIZE_CLASS[size]} ai-character-${mood} ${isThinking ? 'ai-character-thinking' : ''}`.trim()}>
      <div className="ai-character__halo" />
      <div className="ai-character__shell">
        <div className="ai-character__core" />
        <div className="ai-character__face">
          <span />
          <span />
        </div>
      </div>
      <div className="ai-character__name">{name}</div>
    </div>
  );
}

