interface SystemPromptInputProps {
  value: string;
  onChange: (v: string) => void;
}

export default function SystemPromptInput({ value, onChange }: SystemPromptInputProps) {
  return (
    <div>
      <label className="block text-sm font-bold text-text-secondary mb-1">System Prompt (optional)</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Enter a system prompt to control the AI's behavior..."
        rows={3}
        className="w-full bg-surface px-4 py-3 rounded-2xl border-2 border-border focus:border-primary-dark focus:outline-none text-sm font-semibold text-text-primary resize-none transition-colors"
      />
    </div>
  );
}
