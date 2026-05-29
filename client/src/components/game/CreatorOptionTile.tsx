import type { ReactNode } from 'react';

interface CreatorOptionTileProps {
  label: string;
  subtitle?: string;
  active?: boolean;
  onClick: () => void;
  children?: ReactNode;
  badge?: string;
}

export default function CreatorOptionTile({
  label,
  subtitle,
  active = false,
  onClick,
  children,
  badge,
}: CreatorOptionTileProps) {
  return (
    <button
      onClick={onClick}
      className="relative rounded-[1.5rem] border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      style={active
        ? {
            borderColor: 'rgba(168,85,247,0.34)',
            background: 'linear-gradient(180deg, rgba(36,18,77,0.98), rgba(26,11,60,0.96))',
            boxShadow: '0 18px 30px rgba(0,0,0,0.28), inset 0 0 0 1px rgba(168,85,247,0.1)',
          }
        : {
            borderColor: 'rgba(59,30,104,0.88)',
            background: 'linear-gradient(180deg, rgba(26,11,60,0.92), rgba(36,18,77,0.88))',
          }}
    >
      <div className="flex items-start justify-between gap-3">
        {badge ? (
          <span
            className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.88)', color: '#D1D5DB' }}
          >
            {badge}
          </span>
        ) : (
          <span />
        )}
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-black transition-all"
          style={active
            ? { borderColor: 'rgba(168,85,247,0.28)', background: '#A855F7', color: 'white', boxShadow: '0 10px 18px rgba(168,85,247,0.22)' }
            : { borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.9)', color: '#8C8FB2' }}
        >
          ✓
        </span>
      </div>

      {children && (
        <div
          className="mb-3 mt-3 flex min-h-[6.5rem] items-center justify-center overflow-hidden rounded-[1.2rem] border"
          style={active
            ? { borderColor: 'rgba(168,85,247,0.2)', background: 'linear-gradient(180deg, rgba(46,23,92,0.98), rgba(36,18,77,0.92))' }
            : { borderColor: 'rgba(59,30,104,0.8)', background: 'linear-gradient(180deg, rgba(26,11,60,0.88), rgba(36,18,77,0.96))' }}
        >
          {children}
        </div>
      )}

      <p className="text-sm font-black tracking-tight text-text-primary">{label}</p>
      {subtitle && <p className="mt-1 text-xs leading-relaxed text-text-secondary">{subtitle}</p>}
    </button>
  );
}
