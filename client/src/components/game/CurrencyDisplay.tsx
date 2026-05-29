interface CurrencyDisplayProps {
  icon?: string;
  label: string;
  value: string | number;
  tone?: 'blue' | 'violet' | 'slate';
  compact?: boolean;
}

const TONE_STYLES = {
  blue: {
    background: 'rgba(34,211,238,0.18)',
    border: 'rgba(34,211,238,0.26)',
    color: '#CFFAFE',
  },
  violet: {
    background: 'rgba(168,85,247,0.2)',
    border: 'rgba(168,85,247,0.28)',
    color: '#F3E8FF',
  },
  slate: {
    background: 'rgba(255,255,255,0.08)',
    border: 'rgba(106,68,179,0.38)',
    color: '#F3F4F6',
  },
} as const;

export default function CurrencyDisplay({
  icon,
  label,
  value,
  tone = 'blue',
  compact = false,
}: CurrencyDisplayProps) {
  const style = TONE_STYLES[tone];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border ${compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-sm'}`}
      style={{ background: style.background, borderColor: style.border, color: style.color, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}
    >
      {icon && <span className="text-sm leading-none">{icon}</span>}
      <span className="font-semibold">{label}</span>
      <span className="font-black">{value}</span>
    </div>
  );
}
