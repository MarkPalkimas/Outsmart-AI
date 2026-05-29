import type { Mission } from '../../api/endpoints';

interface MissionCardProps {
  mission: Mission;
  onClaim?: (missionId: string) => void;
  isClaiming?: boolean;
}

export default function MissionCard({ mission, onClaim, isClaiming = false }: MissionCardProps) {
  const progressPct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
  const ctaLabel = mission.claimed ? 'Claimed' : mission.completed ? 'Claim Reward' : `${mission.progress}/${mission.target}`;

  return (
    <div className="dashboard-panel p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] text-base font-black" style={{ background: 'rgba(168,85,247,0.14)', border: '1px solid rgba(168,85,247,0.18)' }}>
            {mission.icon}
          </div>
          <div>
            <p className="text-base font-black tracking-tight text-text-primary">{mission.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">{mission.description}</p>
          </div>
        </div>
        <div className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'rgba(168,85,247,0.14)', color: '#E9D5FF', border: '1px solid rgba(168,85,247,0.18)' }}>
          +{mission.rewardCredits} cr
        </div>
      </div>

      <div className="mt-4 rounded-[1.3rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(36,18,77,0.82)' }}>
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-text-muted">
          <span>{mission.progress} / {mission.target}</span>
          <span>{mission.completed ? 'Ready' : 'In progress'}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full" style={{ background: 'rgba(59,30,104,0.88)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg, #A855F7, #22D3EE)' }}
          />
        </div>
      </div>

      <button
        onClick={() => mission.completed && !mission.claimed && onClaim?.(mission.id)}
        disabled={!mission.completed || mission.claimed || isClaiming}
        className="mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        style={mission.completed && !mission.claimed
          ? { background: 'linear-gradient(135deg, #A855F7, #22D3EE)', color: 'white' }
          : { background: '#24124D', color: '#A5B4C7', border: '1px solid rgba(59,30,104,0.88)' }}
      >
        {isClaiming ? 'Claiming...' : ctaLabel}
      </button>
    </div>
  );
}
