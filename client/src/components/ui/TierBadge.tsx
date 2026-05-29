interface TierBadgeProps { isPremium: boolean; }
export default function TierBadge({ isPremium }: TierBadgeProps) {
  return isPremium
    ? <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2 py-0.5 rounded-full border" style={{ background: 'rgba(168,85,247,0.16)', borderColor: 'rgba(168,85,247,0.24)', color: '#F5E8FF' }}>👑 Premium</span>
    : <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2 py-0.5 rounded-full border" style={{ background: 'rgba(26,11,60,0.88)', borderColor: 'rgba(59,30,104,0.88)', color: '#D1D5DB' }}>Free</span>;
}
