import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { claimMission, getMissions } from '../api/endpoints';
import MissionCard from '../components/game/MissionCard';
import { useGame } from '../context/GameContext';
import { useUI } from '../context/UIContext';

export default function MissionsPage() {
  const queryClient = useQueryClient();
  const { setProfile } = useGame();
  const { addToast } = useUI();

  const { data, isLoading } = useQuery({
    queryKey: ['missions'],
    queryFn: getMissions,
  });

  const claimMutation = useMutation({
    mutationFn: claimMission,
    onSuccess: (response) => {
      setProfile(response.profile);
      queryClient.invalidateQueries({ queryKey: ['missions'] });
      addToast({ type: 'info', message: `+${response.rewardCredits} credits claimed` });
    },
  });

  const summary = useMemo(() => {
    const missions = data?.missions ?? [];
    return {
      total: missions.length,
      completed: missions.filter((mission) => mission.completed).length,
      claimable: missions.filter((mission) => mission.completed && !mission.claimed).length,
      credits: missions.reduce((sum, mission) => sum + (mission.completed && !mission.claimed ? mission.rewardCredits : 0), 0),
    };
  }, [data?.missions]);

  return (
    <div className="dashboard-shell">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-panel p-6 md:p-7">
          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr] xl:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Missions</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-text-primary">Daily Credit Runs</h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
                Missions now read like a clean support loop for progression: clear goals, visible payout, and a fast claim moment that pushes you back into play or cosmetics.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Total', value: summary.total },
                { label: 'Completed', value: summary.completed },
                { label: 'Claimable', value: summary.claimable },
                { label: 'Open credits', value: summary.credits },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.25rem] border p-4"
                  style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-2xl font-black text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {isLoading
            ? [1, 2, 3].map((item) => <div key={item} className="dashboard-panel h-56 animate-pulse" />)
            : data?.missions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                onClaim={(missionId) => claimMutation.mutate(missionId)}
                isClaiming={claimMutation.isPending && claimMutation.variables === mission.id}
              />
            ))}
        </section>
      </div>
    </div>
  );
}
