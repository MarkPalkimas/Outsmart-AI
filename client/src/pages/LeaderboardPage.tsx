import { useQuery } from '@tanstack/react-query';
import { getLeaderboard } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import LeaderboardRow from '../components/leaderboard/LeaderboardRow';

export default function LeaderboardPage() {
  const { player } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: getLeaderboard,
    staleTime: 60_000,
  });

  return (
    <div className="dashboard-shell">
      <div className="mx-auto max-w-4xl px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-panel p-6 md:p-7">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] text-base font-black" style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.16), rgba(34,211,238,0.18))' }}>
              TOP
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Leaderboard</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-text-primary">Top Outsmarting Champions</h1>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">A clearer ranking table with stronger personal context so the climb feels visible instead of abstract.</p>
          </div>

          {data?.currentPlayerRank && (
            <div className="mx-auto mt-6 max-w-sm rounded-[1.5rem] border px-4 py-4 text-white shadow-card flex items-center justify-between" style={{ background: 'rgba(36,18,77,0.86)', borderColor: 'rgba(59,30,104,0.88)' }}>
              <span className="text-sm font-bold text-white/70">Your rank</span>
              <span className="text-2xl font-black">#{data.currentPlayerRank}</span>
            </div>
          )}
        </section>

        <section className="mt-5 dashboard-panel p-4 md:p-5">
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="h-14 rounded-2xl border animate-pulse" style={{ background: 'rgba(36,18,77,0.86)', borderColor: 'rgba(59,30,104,0.88)' }} />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {data?.entries.map((entry) => (
                <LeaderboardRow
                  key={entry.id}
                  entry={entry}
                  isCurrentPlayer={entry.id === player?.id}
                />
              ))}
              {!data?.entries.length && (
                <div className="py-16 text-center">
                  <p className="text-lg font-black text-text-primary">No players yet.</p>
                  <p className="mt-2 text-sm text-text-secondary">Be the first name on the board.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
