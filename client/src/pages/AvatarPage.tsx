import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authLogout, completeCustomizationTutorial, getShop, updateAvatar } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import AvatarEditor from '../components/game/AvatarEditor';
import CustomizationOnboarding from '../components/game/CustomizationOnboarding';
import AchievementGrid from '../components/profile/AchievementGrid';
import Button from '../components/ui/Button';

export default function AvatarPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { logout } = useAuth();
  const { profile, refreshStats, setProfile } = useGame();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [draftAvatar, setDraftAvatar] = useState(profile?.avatar ?? null);

  useEffect(() => { refreshStats(); }, [refreshStats]);

  useEffect(() => {
    if (profile && !profile.hasSeenCustomizationTutorial) {
      setShowOnboarding(true);
    }
  }, [profile]);

  useEffect(() => {
    if (profile?.avatar) {
      setDraftAvatar(profile.avatar);
    }
  }, [profile?.avatar]);

  const { data: shopData } = useQuery({
    queryKey: ['shop'],
    queryFn: getShop,
  });

  const avatarMutation = useMutation({
    mutationFn: updateAvatar,
    onSuccess: ({ profile: nextProfile }) => {
      setProfile(nextProfile);
      queryClient.invalidateQueries({ queryKey: ['shop'] });
    },
  });

  const tutorialMutation = useMutation({
    mutationFn: completeCustomizationTutorial,
    onSuccess: ({ profile: nextProfile }) => {
      setProfile(nextProfile);
    },
  });

  const handleLogout = async () => {
    try { await authLogout(); } catch {}
    logout();
    navigate('/login');
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-7 w-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  const ownedItems = (shopData?.items ?? []).filter((item) => item.owned);

  const handleTutorialComplete = () => {
    setShowOnboarding(false);
    if (!profile.hasSeenCustomizationTutorial) {
      tutorialMutation.mutate();
    }
  };

  return (
    <div className="dashboard-shell">
      <div className="max-w-6xl mx-auto px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-panel p-5 md:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Avatar Creator</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-text-primary">Character Studio</h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary">
                Build the base face and style here, then use the Locker for owned items and the Shop for new pickups. The preview stays central so every change feels immediate.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => navigate('/locker')}
                className="rounded-full border px-3 py-1.5 text-xs font-bold"
                style={{ background: 'rgba(168,85,247,0.16)', borderColor: 'rgba(168,85,247,0.26)', color: '#F5E8FF' }}
              >
                Locker
              </button>
              <button
                onClick={() => navigate('/shop')}
                className="rounded-full border px-3 py-1.5 text-xs font-bold"
                style={{ background: 'rgba(34,211,238,0.14)', borderColor: 'rgba(34,211,238,0.22)', color: '#67E8F9' }}
              >
                Shop
              </button>
              <button
                onClick={() => setShowOnboarding(true)}
                className="rounded-full border px-3 py-1.5 text-xs font-bold"
                style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.88)', color: '#D1D5DB' }}
              >
                Replay Tour
              </button>
            </div>
          </div>
        </section>

        <section className="mt-5">
          <AvatarEditor
            avatar={draftAvatar ?? profile.avatar}
            options={profile.avatarOptions}
            ownedItems={ownedItems}
            onChange={(patch) => {
              setDraftAvatar((current) => current ? { ...current, ...patch } : { ...profile.avatar, ...patch });
              avatarMutation.mutate(patch);
            }}
            onOpenLocker={() => navigate('/locker')}
            onOpenShop={() => navigate('/shop')}
            isSaving={avatarMutation.isPending}
          />
        </section>

        <section className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="dashboard-panel p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Progress</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: 'Owned Items', value: ownedItems.length },
                { label: 'Credits', value: profile.credits },
                { label: 'Boss Wins', value: profile.bossWins },
                { label: 'Best Chain', value: profile.bestWinStreak },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.35rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-2xl font-black text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel p-5">
            <h2 className="text-lg font-black text-text-primary">Achievements</h2>
            <div className="mt-4">
              <AchievementGrid />
            </div>
          </div>
        </section>

        <section className="mt-5 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => navigate('/locker')}>Open Locker</Button>
          <Button variant="secondary" onClick={() => navigate('/shop')}>Open Shop</Button>
          <Button variant="secondary" onClick={() => navigate('/leaderboard')}>Leaderboard</Button>
          {!profile.isPremium && <Button variant="primary" onClick={() => navigate('/sandbox')}>Premium Sandbox</Button>}
          <Button variant="secondary" onClick={handleLogout}>Log Out</Button>
        </section>
      </div>

      {showOnboarding && (
        <CustomizationOnboarding
          onClose={handleTutorialComplete}
          onComplete={handleTutorialComplete}
          onOpenLocker={() => {
            handleTutorialComplete();
            navigate('/locker');
          }}
          onOpenShop={() => {
            handleTutorialComplete();
            navigate('/shop');
          }}
        />
      )}
    </div>
  );
}
