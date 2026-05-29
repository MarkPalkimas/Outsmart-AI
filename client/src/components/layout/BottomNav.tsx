import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', icon: 'HM', label: 'Home' },
  { to: '/play', icon: 'MAP', label: 'Play' },
  { to: '/missions', icon: 'RUN', label: 'Missions' },
  { to: '/shop', icon: 'SHOP', label: 'Shop' },
  { to: '/avatar', icon: 'ME', label: 'Avatar' },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border md:hidden"
      style={{ background: 'linear-gradient(180deg, rgba(36,18,77,0.96), rgba(49,32,102,0.98))', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-5">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              `relative flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 transition-colors ${isActive ? 'text-primary' : 'text-text-muted'}`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className="rounded-full px-2.5 py-1 text-[9px] font-black leading-none tracking-[0.18em]"
                  style={isActive
                    ? { background: 'rgba(168,85,247,0.18)', color: '#F5E8FF' }
                    : { background: 'rgba(26,11,60,0.72)', color: '#94A3B8' }}
                >
                  {tab.icon}
                </span>
                <span className="text-[11px] font-extrabold leading-none" style={isActive ? { color: '#22D3EE' } : undefined}>
                  {tab.label}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 h-0.5 w-8 rounded-full" style={{ background: 'linear-gradient(90deg, #A855F7, #22D3EE)' }} />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
