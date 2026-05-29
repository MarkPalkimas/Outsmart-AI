import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getDailyChallenge, getLevels, getMissions } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import AvatarPreview from '../components/game/AvatarPreview';
import AICharacter from '../components/game/AICharacter';
import CurrencyDisplay from '../components/game/CurrencyDisplay';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { player } = useAuth();
  const { profile, refreshStats } = useGame();

  useEffect(() => { refreshStats(); }, [refreshStats]);

  const { data: levels = [] } = useQuery({
    queryKey: ['levels'],
    queryFn: getLevels,
  });
  const { data: dailyChallenge } = useQuery({
    queryKey: ['daily-challenge'],
    queryFn: getDailyChallenge,
  });
  const { data: missionData } = useQuery({
    queryKey: ['missions'],
    queryFn: getMissions,
  });

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-7 w-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  const completedLevels = levels.filter((level) => level.state === 'completed').length;
  const freeLevelsCompleted = levels.filter((level) => level.freeLevel && level.state === 'completed').length;
  const nextLevel = levels.find((level) => level.state === 'available');
  const nextBoss = levels.find((level) => level.isBoss && level.state !== 'completed');
  const featuredMissions = (missionData?.missions ?? []).slice(0, 3);
  const pendingMission = featuredMissions.find((mission) => !mission.claimed) ?? featuredMissions[0];
  const daily = dailyChallenge?.level;

  return (
    <div className="dashboard-shell">
      <div className="max-w-6xl mx-auto px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-hero overflow-hidden">
          <div className="relative z-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="dashboard-kicker">Game Hub</span>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl md:leading-[1.02]">
                {player?.username ? `${player.username}, your next duel is ready.` : 'Your next duel is ready.'}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/74 md:text-base">
                Keep the streak alive, unlock more of the path, and shape a character that shows up everywhere you battle the AI.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <CurrencyDisplay label="Level" value={profile.playerLevel} icon="⭐" tone="slate" compact />
                <CurrencyDisplay label="XP" value={profile.xp} icon="⚡" tone="blue" compact />
                <CurrencyDisplay label="Credits" value={profile.credits} icon="◈" tone="violet" compact />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(nextLevel ? `/levels/${nextLevel.id}` : '/play')}
                  className="rounded-2xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] hover:-translate-y-0.5 active:scale-[0.98]"
                  style={{ boxShadow: '0 20px 40px rgba(168,85,247,0.18)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {nextLevel ? 'Continue Duel' : 'Open Level Map'}
                </button>
                <button
                  onClick={() => navigate('/play')}
                  className="rounded-2xl border px-5 py-3 text-sm font-semibold text-white/90 transition-colors active:scale-[0.98]"
                  style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.12)' }}
                >
                  Browse All Levels
                </button>
              </div>
            </div>

            <div className="relative rounded-[2rem] border p-5 md:p-6" style={{ background: 'rgba(49,32,102,0.54)', borderColor: 'rgba(255,255,255,0.12)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}>
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <AvatarPreview avatar={profile.avatar} size="lg" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">You</p>
                </div>
                <div className="text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/56">Featured Duel</p>
                  <p className="mt-2 text-2xl font-black text-white">{nextBoss?.bossName ?? nextLevel?.title ?? 'Daily Challenge'}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/68">
                    {nextBoss
                      ? `Boss milestone ${nextBoss.number} is waiting. Clean prompts beat loud prompts.`
                      : nextLevel
                      ? `Level ${nextLevel.number} is open right now and worth ${nextLevel.creditsReward} credits.`
                      : 'The daily featured challenge is the best way to keep momentum.'}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <AICharacter name={nextBoss?.aiName ?? nextLevel?.aiName ?? daily?.aiName ?? 'AI'} mood={nextBoss ? 'boss' : 'focused'} size="lg" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">{nextBoss ? 'Boss' : 'AI'}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="dashboard-panel p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Daily Duel</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">{daily?.title ?? 'Daily puzzle unavailable'}</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {daily
                    ? `${daily.goal} Bonus: +${daily.bonusXP} XP and +${daily.bonusCredits} credits before reset.`
                    : 'Check back soon for the next featured duel.'}
                </p>
              </div>
              <div className="rounded-2xl px-3 py-2 text-xs font-semibold" style={{ background: 'rgba(34,211,238,0.18)', color: '#CFFAFE', border: '1px solid rgba(34,211,238,0.24)' }}>
                {dailyChallenge?.completed ? 'Completed today' : 'Available now'}
              </div>
            </div>

            {daily && (
              <div className="mt-5 flex flex-wrap gap-3">
                <CurrencyDisplay label="Reward" value={`+${daily.creditsReward}`} icon="◈" tone="violet" compact />
                <CurrencyDisplay label="Turns" value={daily.maxTurns} icon="⌁" tone="slate" compact />
                <CurrencyDisplay label="AI" value={daily.aiName} icon="🤖" tone="blue" compact />
              </div>
            )}

            <button
              onClick={() => daily && navigate(`/levels/${daily.id}`)}
              disabled={!daily}
              className="mt-6 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] active:scale-[0.98] disabled:opacity-50"
            >
              Play Daily Duel
            </button>
          </div>

          <div className="dashboard-panel p-5 md:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Mission Preview</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">
              {pendingMission?.name ?? 'Daily missions'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {pendingMission?.description ?? 'Keep showing up and stack credits through daily tasks.'}
            </p>

            {pendingMission && (
              <div className="mt-5 rounded-[1.5rem] border p-4" style={{ borderColor: 'rgba(106,68,179,0.54)', background: 'rgba(49,32,102,0.74)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{pendingMission.icon} {pendingMission.name}</p>
                    <p className="mt-1 text-xs text-text-muted">{pendingMission.progress} / {pendingMission.target}</p>
                  </div>
                  <div className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(168,85,247,0.16)', color: '#E9D5FF', border: '1px solid rgba(168,85,247,0.22)' }}>
                    +{pendingMission.rewardCredits} cr
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ background: 'rgba(59,30,104,0.8)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (pendingMission.progress / pendingMission.target) * 100)}%`,
                      background: 'linear-gradient(90deg, #A855F7, #22D3EE)',
                    }}
                  />
                </div>
              </div>
            )}

            <button
              onClick={() => navigate('/missions')}
              className="mt-6 rounded-2xl border px-5 py-3 text-sm font-semibold text-text-primary transition-transform active:scale-[0.98]"
              style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.96)' }}
            >
              Open Missions
            </button>
          </div>
        </section>

        <section className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="dashboard-panel p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Free Path</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-text-primary">{freeLevelsCompleted} / 20</p>
            <p className="mt-2 text-sm text-text-secondary">The first twenty levels are fully playable for free, with the rest visible as the longer path ahead.</p>
          </div>
          <div className="dashboard-panel p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Boss Progress</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-text-primary">{profile.bossWins}</p>
            <p className="mt-2 text-sm text-text-secondary">Boss fights appear at levels 10, 20, 40, 60, 80, and 100 with bigger payouts and stronger AI presence.</p>
          </div>
          <div className="dashboard-panel p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Collections</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-text-primary">{profile.ownedItemIds.length}</p>
            <p className="mt-2 text-sm text-text-secondary">Credits from wins and missions feed the shop, then show up on your avatar across the hub and the duel screen.</p>
          </div>
        </section>

        <section className="mt-5 dashboard-panel p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Quick Path</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">Keep moving</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate('/play')} className="rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark hover:text-[#0A001F] transition-colors">
                Level Map
              </button>
              <button onClick={() => navigate('/shop')} className="rounded-2xl border px-4 py-2.5 text-sm font-semibold text-text-primary" style={{ background: 'rgba(26,11,60,0.88)', borderColor: 'rgba(59,30,104,0.88)' }}>
                Shop
              </button>
              <button onClick={() => navigate('/locker')} className="rounded-2xl border px-4 py-2.5 text-sm font-semibold text-text-primary" style={{ background: 'rgba(26,11,60,0.88)', borderColor: 'rgba(59,30,104,0.88)' }}>
                Locker
              </button>
              <button onClick={() => navigate('/avatar')} className="rounded-2xl border px-4 py-2.5 text-sm font-semibold text-text-primary" style={{ background: 'rgba(26,11,60,0.88)', borderColor: 'rgba(59,30,104,0.88)' }}>
                Avatar
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {[
              { label: 'Completed', value: completedLevels, text: 'Levels cleared so far' },
              { label: 'Streak', value: `${profile.streak}d`, text: 'Come back tomorrow to keep it alive' },
              { label: 'Best Chain', value: profile.bestWinStreak, text: 'Best fresh-win run without a loss' },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.5rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.82)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                <p className="mt-3 text-3xl font-black text-text-primary">{item.value}</p>
                <p className="mt-2 text-sm text-text-secondary">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
