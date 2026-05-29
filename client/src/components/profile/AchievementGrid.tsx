import { useQuery } from '@tanstack/react-query';
import { getAchievements } from '../../api/endpoints';
import AchievementBadge from './AchievementBadge';

export default function AchievementGrid() {
  const { data } = useQuery({ queryKey: ['achievements'], queryFn: getAchievements });
  if (!data) return null;

  const earnedKeys = new Set(data.earned.map(a => a.key));

  return (
    <div className="grid grid-cols-3 gap-3">
      {data.all.map(achievement => (
        <AchievementBadge
          key={achievement.key}
          achievement={achievement}
          earned={earnedKeys.has(achievement.key)}
        />
      ))}
    </div>
  );
}
