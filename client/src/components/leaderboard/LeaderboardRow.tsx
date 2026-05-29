import type { LeaderboardEntry } from '../../api/endpoints';

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  isCurrentPlayer: boolean;
}

const medals = ['1', '2', '3'];

export default function LeaderboardRow({ entry, isCurrentPlayer }: LeaderboardRowProps) {
  return (
    <div
      className={`flex items-center gap-3 rounded-[1.2rem] border px-4 py-3 transition-all duration-150 ${
        isCurrentPlayer
          ? 'shadow-sm'
          : 'hover:shadow-sm'
      }`}
      style={isCurrentPlayer
        ? { background: 'rgba(168,85,247,0.12)', borderColor: 'rgba(168,85,247,0.24)' }
        : { background: 'rgba(36,18,77,0.86)', borderColor: 'rgba(59,30,104,0.88)' }}
    >
      <div className="w-10 flex-shrink-0 text-center">
        {entry.rank <= 3 ? (
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-xs font-black" style={{ background: 'rgba(168,85,247,0.14)', borderColor: 'rgba(168,85,247,0.18)', color: '#F5E8FF' }}>
            {medals[entry.rank - 1]}
          </span>
        ) : (
          <span className="text-xs font-bold text-text-muted">#{entry.rank}</span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-semibold ${isCurrentPlayer ? 'text-primary' : 'text-text-primary'}`}>
          {entry.username}
          {isCurrentPlayer && <span className="ml-1.5 text-xs font-medium text-primary/70">(you)</span>}
        </p>
      </div>

      <div className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold" style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.88)', color: '#F3F4F6' }}>
        <span>HOT</span>
        <span>{entry.streak}</span>
      </div>

      <div className="flex items-center gap-1 rounded-full border px-2.5 py-1" style={{ background: 'rgba(34,211,238,0.12)', borderColor: 'rgba(34,211,238,0.18)' }}>
        <span className="text-xs font-black text-[#BAF6FD]">XP</span>
        <span className="text-xs font-bold text-[#E0FBFF]">{entry.xp}</span>
      </div>
    </div>
  );
}
