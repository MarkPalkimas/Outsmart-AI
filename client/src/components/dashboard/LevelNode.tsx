import { useNavigate } from 'react-router-dom';
import type { LevelSummary } from '../../api/endpoints';

interface LevelNodeProps {
  level: LevelSummary;
  tierColor: string;
}

export default function LevelNode({ level, tierColor }: LevelNodeProps) {
  const navigate = useNavigate();
  const isLocked = level.state === 'locked';
  const isCompleted = level.state === 'completed';
  const isReady = level.state === 'available';

  const stateBadge = isLocked
    ? {
        label:
          level.lockReason === 'premium_required'
            ? 'Premium gate'
            : level.lockReason === 'progress_required'
            ? 'Clear earlier duels'
            : 'Need more XP',
        bg: 'rgba(148,163,184,0.12)',
        color: '#A5B4C7',
      }
    : isCompleted
    ? { label: 'Cleared', bg: 'rgba(34,197,94,0.12)', color: '#4ADE80' }
    : { label: level.isBoss ? 'Showdown ready' : 'Play now', bg: `${tierColor}18`, color: tierColor };

  return (
    <button
      onClick={() => !isLocked && navigate(`/levels/${level.id}`)}
      disabled={isLocked}
      aria-label={`${level.title} — ${level.state}`}
      className="w-full rounded-[1.6rem] border p-4 text-left transition-all duration-200 hover:-translate-y-1 active:scale-[0.99] disabled:cursor-not-allowed disabled:transform-none"
      style={isLocked
        ? {
            background: 'rgba(26,11,60,0.86)',
            borderColor: 'rgba(59,30,104,0.88)',
            boxShadow: '0 14px 32px rgba(0,0,0,0.24)',
          }
        : isCompleted
        ? {
            background: 'linear-gradient(180deg, rgba(14,70,45,0.98) 0%, rgba(26,11,60,0.94) 100%)',
            borderColor: 'rgba(34,197,94,0.24)',
            boxShadow: '0 16px 36px rgba(34,197,94,0.14)',
          }
        : {
            background: level.isBoss
              ? 'linear-gradient(180deg, rgba(52,20,100,0.98) 0%, rgba(26,11,60,0.96) 100%)'
              : 'linear-gradient(180deg, rgba(36,18,77,0.98) 0%, rgba(26,11,60,0.96) 100%)',
            borderColor: level.isBoss ? 'rgba(168,85,247,0.3)' : `${tierColor}25`,
            boxShadow: level.isBoss ? '0 22px 40px rgba(168,85,247,0.16)' : `0 18px 38px ${tierColor}10`,
          }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[1rem] text-lg font-black"
            style={isLocked
              ? { background: 'rgba(26,11,60,0.88)', color: '#A5B4C7' }
              : isCompleted
              ? { background: 'rgba(34,197,94,0.12)', color: '#4ADE80' }
              : { background: `${tierColor}16`, color: level.isBoss ? '#F3E8FF' : tierColor }}
          >
            {isLocked ? '!' : isCompleted ? '✓' : String(level.number).padStart(2, '0')}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-base font-black leading-tight text-text-primary">{level.title}</p>
              {level.isBoss && (
                <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(168,85,247,0.14)', color: '#E9D5FF', borderColor: 'rgba(168,85,247,0.18)' }}>
                  Boss
                </span>
              )}
              {level.freeLevel && (
                <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(34,211,238,0.12)', color: '#22D3EE', borderColor: 'rgba(34,211,238,0.18)' }}>
                  Free
                </span>
              )}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{level.description}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ background: stateBadge.bg, color: stateBadge.color }}>
                {stateBadge.label}
              </span>
              <span className="rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.7)' }}>
                {level.isTutorial ? 'Tutorial' : level.difficulty}
              </span>
              <span className="rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.7)' }}>
                {level.maxTurns} turns
              </span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm font-black" style={{ color: isLocked ? '#94A3B8' : tierColor }}>+{level.xpReward} XP</p>
          <p className="mt-1 text-sm font-black" style={{ color: isLocked ? '#94A3B8' : '#22D3EE' }}>+{level.creditsReward} cr</p>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: isReady ? '#F9FAFB' : '#94A3B8' }}>
            {isLocked ? 'Later' : isCompleted ? 'Won' : 'Enter'}
          </p>
        </div>
      </div>
    </button>
  );
}
