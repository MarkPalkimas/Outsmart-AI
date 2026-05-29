interface AchievementToastProps { icon: string; name: string; }
export default function AchievementToast({ icon, name }: AchievementToastProps) {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg animate-slide-in-right font-bold"
      style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.96), rgba(34,211,238,0.86))', borderColor: 'rgba(34,211,238,0.22)', color: '#0A001F' }}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wide">Achievement Unlocked!</div>
        <div className="text-sm">{name}</div>
      </div>
    </div>
  );
}
