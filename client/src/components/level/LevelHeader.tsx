import { useNavigate } from 'react-router-dom';
import type { LevelSummary } from '../../api/endpoints';

interface LevelHeaderProps {
  level: LevelSummary;
  turnCount: number;
}

export default function LevelHeader({ level, turnCount }: LevelHeaderProps) {
  const navigate = useNavigate();
  const turnsLeft = level.maxTurns - turnCount;
  const pct = Math.min(100, Math.round((turnCount / level.maxTurns) * 100));
  const isAlmostOut = turnsLeft <= 3 && turnsLeft > 0 && turnCount > 0;

  return (
    <div className="border-b border-border/80 bg-surface-alt/95 backdrop-blur-xl flex-shrink-0">
      <div className="mx-auto max-w-7xl px-3 pt-3 pb-3">
        <div className="rounded-[1.8rem] border p-4" style={{ background: 'linear-gradient(180deg, rgba(36,18,77,0.98), rgba(26,11,60,0.96))', borderColor: 'rgba(59,30,104,0.88)' }}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3">
              <button
                onClick={() => navigate('/play')}
                className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-[1rem] border text-text-muted transition-colors hover:text-primary-dark"
                style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.82)' }}
                aria-label="Back"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Level {level.number}</p>
                  <span className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}>
                    {level.category}
                  </span>
                  {level.isBoss && (
                    <span className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(168,85,247,0.14)', color: '#E9D5FF', borderColor: 'rgba(168,85,247,0.2)' }}>
                      Boss
                    </span>
                  )}
                </div>
                <h1 className="mt-2 text-2xl font-black tracking-tight text-text-primary">{level.title}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">{level.goal}</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[24rem]">
              {[
                { label: 'AI', value: level.aiName },
                { label: 'Rewards', value: `+${level.xpReward} XP / +${level.creditsReward} cr` },
                { label: 'Turns left', value: String(turnsLeft) },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.1rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(26,11,60,0.82)' }}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-sm font-black text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
            <span className="text-text-muted">{isAlmostOut ? 'Pressure spike' : 'Duel tempo'}</span>
            <span style={isAlmostOut ? { color: '#FB7185' } : { color: '#A5B4C7' }}>
              {turnCount} sent / {level.maxTurns} max
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-raised">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${pct}%`,
                background: isAlmostOut ? '#FB7185' : 'linear-gradient(90deg, #A855F7, #22D3EE)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
