interface ProgressBarProps {
  current: number;
  max: number;
  animated?: boolean;
  className?: string;
  showLabel?: boolean;
}

export default function ProgressBar({ current, max, animated = true, className = '', showLabel = false }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.round((current / max) * 100)) : 0;
  return (
    <div className={`w-full ${className}`}>
      {showLabel && <div className="flex justify-between text-xs font-bold text-text-secondary mb-1"><span>{current} XP</span><span>{max} XP</span></div>}
      <div className="w-full h-4 rounded-full overflow-hidden border border-border" style={{ background: 'rgba(26,11,60,0.88)' }} role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={max}>
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, transition: animated ? 'width 600ms ease' : 'none', background: 'linear-gradient(90deg, #A855F7, #22D3EE)' }}
        />
      </div>
    </div>
  );
}
