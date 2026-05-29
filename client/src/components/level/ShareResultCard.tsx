interface ShareResultCardProps {
  levelTitle: string;
  xpAwarded: number;
  turnCount: number;
  onCopy: () => void;
}

export default function ShareResultCard({ levelTitle, xpAwarded, turnCount, onCopy }: ShareResultCardProps) {
  const shareUrl = window.location.origin;
  return (
    <div className="rounded-2xl border p-4 text-white text-center w-full" style={{ background: 'rgba(26,11,60,0.84)', borderColor: 'rgba(59,30,104,0.84)' }}>
      <p className="font-extrabold">🤖 I outsmarted the AI on "{levelTitle}"!</p>
      <p className="text-white/70 text-xs mt-1">+{xpAwarded} XP • {turnCount} turns • {shareUrl}</p>
      <div className="flex gap-2 mt-3 justify-center">
        <button onClick={onCopy} className="text-xs font-extrabold text-white/80 underline">📋 Copy</button>
        <span className="text-white/40">|</span>
        <button onClick={() => navigator.clipboard.writeText(`${shareUrl}/levels/`)} className="text-xs font-extrabold text-white/80 underline">🔗 Challenge a Friend</button>
      </div>
    </div>
  );
}
