import { useGame } from '../../context/GameContext';

const getStreakCopy = (streak: number) => {
  if (streak === 0) return { msg: 'Start your streak today', sub: 'One quick win is all it takes to get rolling.' };
  if (streak === 1) return { msg: 'Day 1 is in the bag', sub: 'Pop back in tomorrow and keep it alive.' };
  if (streak < 7) return { msg: `${streak}-day streak`, sub: 'Nice. You are getting into the groove.' };
  if (streak < 30) return { msg: `${streak} days straight`, sub: 'That is serious momentum.' };
  return { msg: `${streak}-day legend`, sub: 'You are absolutely cooking.' };
};

const getNextMilestone = (streak: number) => {
  if (streak < 7) return 7;
  if (streak < 30) return 30;
  if (streak < 100) return 100;
  return Math.ceil((streak + 25) / 25) * 25;
};

export default function StreakWidget() {
  const { profile } = useGame();
  if (!profile) return null;

  const streak = profile.streak;
  const { msg, sub } = getStreakCopy(streak);
  const isActive = streak > 0;
  const nextMilestone = getNextMilestone(streak);
  const milestoneProgress = Math.min(100, (streak / nextMilestone) * 100);

  return (
    <div
      className="dashboard-panel px-5 py-5 h-full"
      style={{ background: 'linear-gradient(145deg, rgba(26,11,60,0.96) 0%, rgba(36,18,77,0.98) 100%)' }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
            style={{
              background: isActive ? 'linear-gradient(145deg, rgba(168,85,247,0.18), rgba(34,211,238,0.14))' : 'rgba(26,11,60,0.88)',
              boxShadow: isActive ? 'inset 0 0 0 1px rgba(168,85,247,0.18)' : 'inset 0 0 0 1px rgba(59,30,104,0.88)',
            }}
          >
            {isActive ? '🔥' : '🌙'}
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Daily Streak</p>
            <h3 className="mt-2 text-xl font-black tracking-tight text-text-primary">{msg}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{sub}</p>
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <p
            className="text-4xl font-black leading-none"
            style={{ color: isActive ? '#22D3EE' : '#9CA3AF' }}
          >
            {streak}
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">days</p>
        </div>
      </div>

      <div
        className="mt-5 rounded-[1.35rem] border px-4 py-4"
        style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.82)' }}
      >
        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
          <span>Next Reward Marker</span>
          <span>{nextMilestone} days</span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ background: 'rgba(59,30,104,0.82)' }}>
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${milestoneProgress}%`,
              background: 'linear-gradient(90deg, #A855F7 0%, #22D3EE 100%)',
            }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-text-primary">
            {isActive ? `${Math.max(nextMilestone - streak, 0)} days to go` : 'No streak yet'}
          </span>
          <span className="text-text-secondary">
            {isActive ? 'Keep the fire going' : 'Start today'}
          </span>
        </div>
      </div>
    </div>
  );
}
