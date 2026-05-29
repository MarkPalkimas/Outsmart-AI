import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getLevels } from '../api/endpoints';
import { TIER_THEME } from '../game/presentation';
import CurrencyDisplay from '../components/game/CurrencyDisplay';
import TierSection from '../components/dashboard/TierSection';
import { useGame } from '../context/GameContext';

const TIER_THRESHOLDS: Record<number, number> = { 0: 0, 1: 220, 2: 520, 3: 980, 4: 1700 };
const TIER_NEXT: Record<number, number | null> = { 0: 220, 1: 520, 2: 980, 3: 1700, 4: null };

export default function PlayPage() {
  const navigate = useNavigate();
  const { profile, refreshStats } = useGame();

  useEffect(() => { refreshStats(); }, [refreshStats]);

  const { data: levels = [], isLoading } = useQuery({
    queryKey: ['levels'],
    queryFn: getLevels,
  });

  const levelsByTier = (tier: number) => levels.filter((level) => level.tier === tier);
  const playerXP = profile?.xp ?? 0;
  const completedLevels = levels.filter((level) => level.state === 'completed').length;
  const availableLevels = levels.filter((level) => level.state === 'available').length;
  const nextLevel = levels.find((level) => level.state === 'available');
  const nextBoss = levels.find((level) => level.isBoss && level.state !== 'completed');
  const completedPct = levels.length ? Math.round((completedLevels / levels.length) * 100) : 0;

  const upcomingThemes = useMemo(
    () => [0, 1, 2, 3, 4].map((tier) => ({ tier, ...TIER_THEME[tier as keyof typeof TIER_THEME] })),
    [],
  );

  return (
    <div className="dashboard-shell">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-hero overflow-hidden">
          <div className="relative z-10 grid gap-6 xl:grid-cols-[1.08fr_0.92fr] xl:items-center">
            <div>
              <span className="dashboard-kicker">Level Run</span>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl md:leading-[1.02]">
                Make the path feel inevitable.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/74 md:text-base">
                The map now frames progression like a challenge show: sector beats, boss checkpoints, and just enough visible future to keep pulling you forward.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <CurrencyDisplay label="Open" value={availableLevels} icon="GO" tone="blue" compact />
                <CurrencyDisplay label="Cleared" value={completedLevels} icon="WIN" tone="violet" compact />
                <CurrencyDisplay label="Completion" value={`${completedPct}%`} icon="%" tone="slate" compact />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => nextLevel && navigate(`/levels/${nextLevel.id}`)}
                  disabled={!nextLevel}
                  className="rounded-2xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50"
                  style={{ boxShadow: '0 20px 40px rgba(168,85,247,0.18)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {nextLevel ? `Continue with Level ${nextLevel.number}` : 'No level available'}
                </button>
                <button
                  onClick={() => nextBoss && navigate(`/levels/${nextBoss.id}`)}
                  disabled={!nextBoss}
                  className="rounded-2xl border px-5 py-3 text-sm font-semibold text-white/90 transition-colors active:scale-[0.98] disabled:opacity-50"
                  style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.12)' }}
                >
                  {nextBoss ? `Boss Spotlight: ${nextBoss.title}` : 'Bosses cleared'}
                </button>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[2rem] border p-5 md:p-6" style={{ background: 'rgba(49,32,102,0.54)', borderColor: 'rgba(255,255,255,0.12)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/56">Next event</p>
                    <p className="mt-2 text-2xl font-black text-white">{nextBoss?.title ?? nextLevel?.title ?? 'Daily challenge'}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/68">
                      {nextBoss
                        ? `Boss ${nextBoss.number} is the next headline moment. Expect tighter phrasing and a bigger reward hit.`
                        : nextLevel
                        ? `Level ${nextLevel.number} is ready right now and keeps the reward loop moving cleanly.`
                        : 'Everything visible is already cleared. Return tomorrow or keep polishing your avatar.'}
                    </p>
                  </div>
                  <div className="rounded-[1.2rem] border px-3 py-2" style={{ background: 'rgba(26,11,60,0.86)', borderColor: 'rgba(59,30,104,0.88)' }}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/56">Payout</p>
                    <p className="mt-1 text-sm font-black text-white">+{(nextBoss ?? nextLevel)?.xpReward ?? 0} XP</p>
                    <p className="text-sm font-black text-[#67E8F9]">+{(nextBoss ?? nextLevel)?.creditsReward ?? 0} cr</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {upcomingThemes.map((theme) => (
                  <div key={theme.tier} className="rounded-[1.4rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.82)' }}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">{theme.kicker}</p>
                    <p className="mt-2 text-lg font-black tracking-tight text-text-primary">{theme.label}</p>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">{theme.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 space-y-4">
          {isLoading ? (
            [1, 2, 3].map((item) => <div key={item} className="dashboard-panel h-44 animate-pulse" />)
          ) : (
            [0, 1, 2, 3, 4].map((tier) => (
              <TierSection
                key={tier}
                tier={tier}
                levels={levelsByTier(tier)}
                playerXP={playerXP}
                xpThreshold={TIER_THRESHOLDS[tier]}
                nextThreshold={TIER_NEXT[tier]}
                isPremium={profile?.isPremium ?? false}
              />
            ))
          )}
        </section>
      </div>
    </div>
  );
}
