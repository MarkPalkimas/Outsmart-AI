import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LevelSummary } from '../../api/endpoints';
import ConfettiCanvas from '../ui/ConfettiCanvas';
import ExplanationCard from './ExplanationCard';

interface SuccessOverlayProps {
  level: LevelSummary;
  xpAwarded: number;
  creditsAwarded: number;
  turnCount: number;
  bossDefeated?: boolean;
  onShare: () => void;
}

function StarRow({ stars }: { stars: number }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    [0, 1, 2].forEach((index) => {
      if (index < stars) {
        setTimeout(() => setShown((count) => count + 1), 350 + index * 220);
      }
    });
  }, [stars]);

  return (
    <div className="mb-5 flex justify-center gap-2">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="text-4xl transition-all duration-300"
          style={{
            opacity: index < shown ? 1 : 0.2,
            transform: index < shown ? 'scale(1.1)' : 'scale(0.85)',
            filter: index < shown ? 'drop-shadow(0 2px 8px rgba(245,158,11,0.5))' : 'none',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function XPBar({ xpAwarded }: { xpAwarded: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(100), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mb-5 px-6">
      <div className="mb-1.5 flex justify-between text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>
        <span>XP earned</span>
        <span className="font-bold text-primary-dark">+{xpAwarded} XP</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${width}%`,
            background: 'linear-gradient(90deg, #A855F7, #22D3EE)',
            boxShadow: '0 0 12px rgba(34,211,238,0.35)',
          }}
        />
      </div>
    </div>
  );
}

export default function SuccessOverlay({ level, xpAwarded, creditsAwarded, turnCount, bossDefeated = false, onShare }: SuccessOverlayProps) {
  const navigate = useNavigate();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const efficiency = 1 - (turnCount / level.maxTurns);
  const stars = efficiency > 0.66 ? 3 : efficiency > 0.33 ? 2 : 1;

  useEffect(() => {
    const timer = setTimeout(() => buttonRef.current?.focus(), 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col animate-fade-in"
      style={{
        background: 'linear-gradient(160deg, #0A001F 0%, #14062F 100%)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at top, rgba(168,85,247,0.24), transparent 34%), radial-gradient(circle at bottom, rgba(34,211,238,0.18), transparent 30%)',
        }}
      />
      <ConfettiCanvas />

      <div
        className="relative flex flex-1 flex-col overflow-y-auto scrollbar-hide"
        style={{ animation: 'modalRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        <div className="px-6 pt-10 pb-5 text-center">
          <div className="mb-3 text-5xl animate-float">{bossDefeated ? 'CROWN' : 'WIN'}</div>
          <h2 className="text-3xl font-black text-white">{bossDefeated ? 'Boss broken!' : 'Prompt landed clean!'}</h2>
          <p className="mt-2 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>
            {level.title}
          </p>
        </div>

        <StarRow stars={stars} />

        {xpAwarded > 0 && <XPBar xpAwarded={xpAwarded} />}

        <div className="mb-5 grid grid-cols-2 gap-2.5 px-5">
          {[
            { label: 'Turns used', value: String(turnCount) },
            { label: 'Rank', value: `${stars} star` },
            { label: 'XP', value: `+${xpAwarded}` },
            { label: 'Credits', value: `+${creditsAwarded}` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3 text-center"
              style={{ background: 'rgba(26,11,60,0.82)', border: '1px solid rgba(59,30,104,0.78)' }}
            >
              <p className="mb-0.5 text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>{stat.label}</p>
              <p className="text-lg font-black leading-tight text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-3 px-5">
          <div className="rounded-[1.5rem] border p-4" style={{ background: 'rgba(26,11,60,0.86)', borderColor: 'rgba(59,30,104,0.84)' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">Victory note</p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {bossDefeated
                ? 'That was framed as a bigger event on purpose. Boss clears need to feel like a visible shift in status, not just another green checkmark.'
                : 'Fast rewards, clear star feedback, and one obvious next step keep the momentum alive after a win.'}
            </p>
          </div>
        </div>

        <div className="mb-3 px-5">
          <ExplanationCard explanation={level.goal} />
        </div>

        <div className="mb-4 px-5">
          <button
            onClick={onShare}
            className="w-full rounded-xl py-2.5 text-sm font-semibold transition-all active:scale-[0.97]"
            style={{ background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }}
          >
            Copy result to share
          </button>
        </div>

        <div className="px-5 pb-10">
          <button
            ref={buttonRef}
            onClick={() => navigate('/play')}
            className="animate-glow-pulse w-full rounded-xl py-4 text-lg font-black text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] active:scale-[0.97]"
            style={{
              background: '#A855F7',
              boxShadow: '0 4px 24px rgba(168,85,247,0.3), 0 1px 3px rgba(0,0,0,0.2)',
            }}
          >
            Back To Path
          </button>
        </div>
      </div>
    </div>
  );
}
