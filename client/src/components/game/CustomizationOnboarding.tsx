import { useState } from 'react';

interface CustomizationOnboardingProps {
  onClose: () => void;
  onComplete: () => void;
  onOpenLocker: () => void;
  onOpenShop: () => void;
}

const STEPS = [
  {
    title: 'Build your base look',
    text: 'Pick hair, eyes, mouth, and colors here first. Every card uses the real avatar model, so choices feel clear immediately.',
    icon: '🧑',
    cta: 'Next',
    jumpLabel: undefined,
  },
  {
    title: 'Locker = everything you own',
    text: 'The Locker is your clean equip screen. It keeps owned items separate from the store, so changing your look stays fast.',
    icon: '🧰',
    cta: 'Next',
    jumpLabel: 'Open Locker',
  },
  {
    title: 'Shop = browse and buy',
    text: 'The Shop previews items directly on your avatar, shows rarity and collection clearly, and lets you claim your free starter item right away.',
    icon: '🛍️',
    cta: 'Next',
    jumpLabel: 'Open Shop',
  },
  {
    title: 'Equip once, see it everywhere',
    text: 'Anything you equip carries to the home hub, profile, and AI duel chats, so your avatar always feels like your identity in the game.',
    icon: '✨',
    cta: 'Finish Tour',
    jumpLabel: undefined,
  },
] as const;

const FLOW = [
  { label: 'Creator', icon: '🎨' },
  { label: 'Locker', icon: '🧰' },
  { label: 'Shop', icon: '🛍️' },
  { label: 'Duels', icon: '⚔️' },
] as const;

export default function CustomizationOnboarding({
  onClose,
  onComplete,
  onOpenLocker,
  onOpenShop,
}: CustomizationOnboardingProps) {
  const [step, setStep] = useState(0);
  const active = STEPS[step];

  const handleNext = () => {
    if (step === STEPS.length - 1) {
      onComplete();
      return;
    }

    setStep((current) => current + 1);
  };

  const handleJump = () => {
    if (step === 1) {
      onOpenLocker();
      return;
    }

    if (step === 2) {
      onOpenShop();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 animate-fade-in" style={{ background: 'rgba(10,0,31,0.74)', backdropFilter: 'blur(12px)' }}>
      <div className="w-full max-w-2xl rounded-[2rem] border p-6 md:p-7" style={{ background: 'linear-gradient(180deg, rgba(26,11,60,0.98), rgba(36,18,77,0.96))', borderColor: 'rgba(59,30,104,0.84)', boxShadow: '0 30px 80px rgba(0,0,0,0.42)' }}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-text-muted">Quick Tour</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">{active.title}</h2>
          </div>
          <button onClick={onComplete} className="text-sm font-semibold text-text-muted transition-colors hover:text-primary-dark">Skip</button>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[0.94fr_1.06fr]">
          <div className="rounded-[1.75rem] p-6 text-center" style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(34,211,238,0.12))' }}>
            <div className="text-5xl">{active.icon}</div>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">{active.text}</p>
          </div>

          <div className="rounded-[1.75rem] border p-5" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(36,18,77,0.82)' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">How It Flows</p>
            <div className="mt-4 grid gap-3">
              {FLOW.map((item, index) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border text-xl shadow-sm" style={{ background: 'rgba(26,11,60,0.88)', borderColor: 'rgba(59,30,104,0.88)' }}>{item.icon}</div>
                  <div className="min-w-0 flex-1 rounded-[1rem] border px-4 py-3" style={step >= index
                    ? { borderColor: 'rgba(168,85,247,0.24)', background: 'linear-gradient(135deg, rgba(168,85,247,0.14), rgba(34,211,238,0.08))' }
                    : { borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(26,11,60,0.88)' }}>
                    <p className="text-sm font-black text-text-primary">{item.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {index === 0 && 'Design your core face and style.'}
                      {index === 1 && 'Equip anything you already own.'}
                      {index === 2 && 'Buy new cosmetics with credits.'}
                      {index === 3 && 'Show off the loadout in matches.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          {STEPS.map((item, index) => (
            <div
              key={item.title}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: index === step ? '2rem' : '0.55rem',
                background: index === step ? '#22D3EE' : 'rgba(81,48,137,0.72)',
              }}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={step === 0 ? onClose : () => setStep((current) => Math.max(0, current - 1))}
            className="flex-1 rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary"
            style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.88)' }}
          >
            {step === 0 ? 'Maybe Later' : 'Back'}
          </button>
          {active.jumpLabel && (
            <button
              onClick={handleJump}
              className="rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary"
              style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.88)' }}
            >
              {active.jumpLabel}
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-primary-dark hover:text-[#0A001F]"
          >
            {active.cta}
          </button>
        </div>
      </div>
    </div>
  );
}
