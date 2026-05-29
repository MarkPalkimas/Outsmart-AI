import AICharacter from '../game/AICharacter';

export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-3">
      <div className="mr-2 flex-shrink-0">
        <AICharacter name="AI" mood="focused" size="sm" isThinking />
      </div>
      <div className="bg-surface border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-card">
        <div className="flex gap-1.5 items-center h-4">
          <div className="w-1.5 h-1.5 rounded-full bg-text-muted typing-dot" />
          <div className="w-1.5 h-1.5 rounded-full bg-text-muted typing-dot" />
          <div className="w-1.5 h-1.5 rounded-full bg-text-muted typing-dot" />
        </div>
      </div>
    </div>
  );
}
