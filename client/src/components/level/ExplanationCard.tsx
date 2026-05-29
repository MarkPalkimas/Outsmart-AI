interface ExplanationCardProps { explanation: string; }

export default function ExplanationCard({ explanation }: ExplanationCardProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-primary/20" style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(168,85,247,0.22)' }}>
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-base">🧠</span>
          <span className="text-xs font-bold text-primary-dark uppercase tracking-wide">What just happened?</span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">{explanation}</p>
      </div>
    </div>
  );
}
