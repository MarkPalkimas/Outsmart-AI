import { useState } from 'react';
import type { LevelSummary } from '../../api/endpoints';
import { TIER_THEME } from '../../game/presentation';
import LevelNode from './LevelNode';
import PremiumUpgradeModal from '../ui/PremiumUpgradeModal';

interface TierSectionProps {
  tier: number;
  levels: LevelSummary[];
  playerXP: number;
  xpThreshold: number;
  nextThreshold: number | null;
  isPremium: boolean;
}

const TIER_CONFIG = {
  0: {
    emoji: '01',
    color: '#22D3EE',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.2)',
  },
  1: {
    emoji: '02',
    color: '#67E8F9',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.18)',
  },
  2: {
    emoji: '03',
    color: '#A855F7',
    bg: 'rgba(168,85,247,0.08)',
    border: 'rgba(168,85,247,0.18)',
  },
  3: {
    emoji: '04',
    color: '#C084FC',
    bg: 'rgba(168,85,247,0.08)',
    border: 'rgba(168,85,247,0.18)',
  },
  4: {
    emoji: '05',
    color: '#22D3EE',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.18)',
  },
} as const;

export default function TierSection({ tier, levels, playerXP, xpThreshold, nextThreshold, isPremium }: TierSectionProps) {
  const [showUpgrade, setShowUpgrade] = useState(false);
  const cfg = TIER_CONFIG[tier as keyof typeof TIER_CONFIG];
  const theme = TIER_THEME[tier as keyof typeof TIER_THEME];
  const isPremiumTier = tier >= 2;
  const isLocked = isPremiumTier && !isPremium;

  const completedCount = levels.filter((level) => level.state === 'completed').length;
  const availableCount = levels.filter((level) => level.state === 'available').length;
  const nextBoss = levels.find((level) => level.isBoss && level.state !== 'completed');
  const nextOpen = levels.find((level) => level.state === 'available');
  const progressXP = Math.max(0, playerXP - xpThreshold);
  const progressMax = nextThreshold ? nextThreshold - xpThreshold : 1;
  const progressPct = nextThreshold ? Math.min(100, Math.round((progressXP / progressMax) * 100)) : 100;

  return (
    <div
      className="dashboard-panel overflow-hidden px-5 py-5 md:px-6 md:py-6"
      style={{
        background: `linear-gradient(180deg, rgba(26,11,60,0.96) 0%, rgba(36,18,77,0.9) 100%), ${cfg.bg}`,
        borderColor: cfg.border,
      }}
    >
      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] text-sm font-black tracking-[0.18em]"
              style={{ background: cfg.bg, color: cfg.color, boxShadow: `inset 0 0 0 1px ${cfg.border}` }}
            >
              {cfg.emoji}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: cfg.color }}>
                  {theme.kicker}
                </p>
                {isPremiumTier && !isPremium && (
                  <button
                    onClick={() => setShowUpgrade(true)}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ background: 'rgba(168,85,247,0.14)', color: '#E9D5FF' }}
                  >
                    Premium tier
                  </button>
                )}
              </div>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-text-primary">{theme.label}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">{theme.description}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Cleared', value: completedCount, tone: cfg.color },
              { label: 'Open now', value: availableCount, tone: '#22D3EE' },
              { label: 'Boss beat', value: nextBoss ? `Lv ${nextBoss.number}` : 'Done', tone: '#F3E8FF' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[1.25rem] border p-4"
                style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.78)' }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                <p className="mt-2 text-2xl font-black leading-none" style={{ color: item.tone }}>{item.value}</p>
              </div>
            ))}
          </div>

          {nextThreshold && !isLocked && (
            <div
              className="rounded-[1.5rem] border px-4 py-4"
              style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.82)' }}
            >
              <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                <span>Sector progress</span>
                <span>{playerXP} / {nextThreshold} XP</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ background: 'rgba(59,30,104,0.88)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${progressPct}%`,
                    background: `linear-gradient(90deg, ${cfg.color}, #22D3EE)`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div>
          {isLocked ? (
            <div
              className="rounded-[1.7rem] border border-dashed px-5 py-7 text-center"
              style={{ background: 'rgba(26,11,60,0.78)', borderColor: cfg.border }}
            >
              <div className="text-3xl">LOCK</div>
              <p className="mt-3 text-xl font-black tracking-tight text-text-primary">{theme.label} is gated</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary mx-auto">
                The premium climb opens into a longer reward loop with stronger boss beats and higher-value cosmetics.
              </p>
              <button
                onClick={() => setShowUpgrade(true)}
                className="mt-5 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: `linear-gradient(135deg, ${cfg.color}, #22D3EE)`, boxShadow: `0 16px 30px ${cfg.color}22` }}
              >
                Upgrade to Premium
              </button>
            </div>
          ) : (
            <>
              {(nextOpen || nextBoss) && (
                <div
                  className="rounded-[1.6rem] border p-4"
                  style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'linear-gradient(180deg, rgba(36,18,77,0.9), rgba(26,11,60,0.96))' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Next event</p>
                  <div className="mt-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xl font-black tracking-tight text-text-primary">
                        {nextBoss?.title ?? nextOpen?.title ?? 'Keep moving'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {nextBoss
                          ? `Boss checkpoint ${nextBoss.number} is the headline moment for this sector.`
                          : nextOpen
                          ? `Level ${nextOpen.number} is the cleanest next step and keeps your reward cadence moving.`
                          : 'Every cleared duel pushes the next reveal forward.'}
                      </p>
                    </div>
                    <div className="rounded-[1.1rem] border px-3 py-2 text-right" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(26,11,60,0.82)' }}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">Reward</p>
                      <p className="mt-1 text-sm font-black text-text-primary">+{(nextBoss ?? nextOpen)?.xpReward ?? 0} XP</p>
                      <p className="text-sm font-black text-[#67E8F9]">+{(nextBoss ?? nextOpen)?.creditsReward ?? 0} cr</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 grid gap-3 xl:grid-cols-2">
                {levels.map((level) => (
                  <LevelNode key={level.id} level={level} tierColor={cfg.color} />
                ))}
                {levels.length === 0 && (
                  <p className="py-6 text-center text-sm text-text-muted xl:col-span-2">No levels available in this sector yet.</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {showUpgrade && <PremiumUpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
}
