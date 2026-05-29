import type { Achievement } from '../../api/endpoints';

interface AchievementBadgeProps {
  achievement: Achievement;
  earned: boolean;
}

export default function AchievementBadge({ achievement, earned }: AchievementBadgeProps) {
  return (
    <div
      className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-200 ${
        earned
          ? 'bg-surface border-border shadow-card hover:shadow-card-hover hover:-translate-y-0.5'
          : 'bg-surface-alt border-border opacity-50'
      }`}
      title={achievement.description}
    >
      <span className={`text-2xl mb-1.5 ${!earned ? 'grayscale opacity-60' : ''}`}>
        {achievement.icon}
      </span>
      <p className="text-[11px] font-semibold text-center leading-tight text-text-primary">
        {achievement.name}
      </p>
      {earned ? (
        <span className="mt-1 text-[10px] font-bold text-success">✓ Earned</span>
      ) : (
        <span className="mt-1 text-[10px] font-medium text-text-muted">Locked</span>
      )}
    </div>
  );
}
