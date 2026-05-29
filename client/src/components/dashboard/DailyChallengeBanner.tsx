import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { getDailyChallenge } from '../../api/endpoints';
import CountdownTimer from './CountdownTimer';

const TIER_ACCENTS: Record<number, { label: string; color: string; glow: string }> = {
  0: { label: 'Tutorial', color: '#22D3EE', glow: 'rgba(34,211,238,0.18)' },
  1: { label: 'Beginner', color: '#67E8F9', glow: 'rgba(34,211,238,0.18)' },
  2: { label: 'Intermediate', color: '#A855F7', glow: 'rgba(168,85,247,0.18)' },
  3: { label: 'Advanced', color: '#C084FC', glow: 'rgba(168,85,247,0.18)' },
  4: { label: 'Expert', color: '#22D3EE', glow: 'rgba(34,211,238,0.2)' },
};

export default function DailyChallengeBanner() {
  const navigate = useNavigate();
  const { data } = useQuery({ queryKey: ['daily-challenge'], queryFn: getDailyChallenge });

  if (!data) return null;

  const accent = TIER_ACCENTS[data.level.tier] ?? TIER_ACCENTS[1];

  if (data.completed) {
    return (
      <div
        className="dashboard-panel h-full px-5 py-5"
        style={{
          background: 'linear-gradient(145deg, rgba(49,32,102,0.98) 0%, rgba(36,18,77,0.98) 100%)',
          borderColor: 'rgba(168,85,247,0.26)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: 'rgba(168,85,247,0.22)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08), 0 10px 24px rgba(168,85,247,0.12)' }}
            >
              ✅
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: '#22D3EE' }}>Daily Puzzle Complete</p>
              <h3 className="mt-2 text-xl font-black tracking-tight text-text-primary">Nice one. You cleared today&apos;s puzzle.</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                The next bonus round opens in <span className="font-semibold" style={{ color: '#22D3EE' }}><CountdownTimer seconds={data.secondsUntilReset} /></span>. Until then, keep climbing your regular levels.
              </p>
            </div>
          </div>

          <div className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ background: 'rgba(168,85,247,0.1)', color: '#E9D5FF' }}>
            Claimed
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => navigate(`/levels/${data.level.id}`)}
        className="daily-challenge-panel w-full h-full text-left transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
      style={{
        boxShadow: `0 24px 52px rgba(18, 6, 47, 0.28), inset 0 0 0 1px rgba(255,255,255,0.08), 0 0 0 1px ${accent.glow}`,
      }}
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">Daily Puzzle</span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#ffffff' }}
              >
                +{data.level.bonusXP} bonus XP
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-black tracking-tight text-white md:text-[2rem]">{data.level.title}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/68 md:text-base">
              Beat today&apos;s featured puzzle before the timer resets. It&apos;s a quick win, extra XP, and the easiest way to keep momentum going.
            </p>
          </div>

          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.14)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }}
          >
            ⚡
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {[
            `${accent.label} tier`,
            `${data.level.maxTurns} turns`,
            `+${data.level.xpReward} base XP`,
          ].map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/72"
              style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 flex flex-col gap-3 border-t border-white/14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">Resets In</p>
            <p className="mt-2 text-sm font-semibold text-white md:text-base">
              <CountdownTimer seconds={data.secondsUntilReset} />
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-2xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-[#2B1255] border border-white/70 shadow-[0_12px_26px_rgba(255,255,255,0.08)]">
            Start today&apos;s puzzle
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </div>
    </button>
  );
}
