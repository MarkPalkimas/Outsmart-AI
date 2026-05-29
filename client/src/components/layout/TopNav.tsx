import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useGame } from '../../context/GameContext';
import AvatarPreview from '../game/AvatarPreview';
import CurrencyDisplay from '../game/CurrencyDisplay';

export default function TopNav() {
  const { player } = useAuth();
  const { profile } = useGame();

  return (
    <nav
      className="sticky top-0 z-40 shadow-[0_1px_0_rgba(59,30,104,0.9)] backdrop-blur-xl"
      style={{
        background: 'rgba(13, 3, 34, 0.76)',
        borderBottom: '1px solid rgba(106,68,179,0.55)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <div
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-4"
        style={{
          paddingTop: 'max(10px, env(safe-area-inset-top))',
          paddingBottom: '10px',
          minHeight: '56px',
        }}
      >
        <Link to="/" className="flex items-center gap-3 font-bold text-text-primary text-base leading-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-[1.2rem] text-sm font-black" style={{ background: 'linear-gradient(135deg, rgba(192,132,252,0.36), rgba(34,211,238,0.24))', boxShadow: '0 12px 26px rgba(168,85,247,0.18)' }}>
            AI
          </div>
          <div className="min-w-0">
            <span className="block text-sm font-black tracking-tight">Outsmart AI</span>
            <span className="hidden sm:block mt-1 text-[11px] font-medium text-text-muted">Premium prompt duels, avatar builds, and reward loops</span>
          </div>
        </Link>

        <div className="flex items-center gap-2.5">
          {profile && (
            <>
              <div className="hidden md:block">
                <CurrencyDisplay label="Level" value={profile.playerLevel} icon="LV" tone="slate" compact />
              </div>
              <div className="hidden sm:block">
                <CurrencyDisplay label="Streak" value={`${profile.streak}d`} icon="HOT" tone="slate" compact />
              </div>
              <CurrencyDisplay label="XP" value={profile.xp} icon="XP" tone="blue" compact />
              <CurrencyDisplay label="Credits" value={profile.credits} icon="CR" tone="violet" compact />
            </>
          )}
          <Link to="/avatar" className="flex-shrink-0" aria-label="Avatar">
            {profile?.avatar ? (
              <AvatarPreview avatar={profile.avatar} size="sm" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm" style={{ background: '#A855F7' }}>
                {player?.username?.[0]?.toUpperCase() ?? '?'}
              </div>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
