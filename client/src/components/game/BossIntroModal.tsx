interface BossIntroModalProps {
  bossName: string;
  levelTitle: string;
  aiName: string;
  onStart: () => void;
}

export default function BossIntroModal({ bossName, levelTitle, aiName, onStart }: BossIntroModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4 animate-fade-in" style={{ background: 'rgba(7,10,22,0.68)', backdropFilter: 'blur(14px)' }}>
      <div className="relative w-full max-w-lg overflow-hidden rounded-[2.2rem] border p-7 text-center" style={{ background: 'linear-gradient(180deg, rgba(26,11,60,0.98), rgba(36,18,77,0.96))', borderColor: 'rgba(168,85,247,0.3)', boxShadow: '0 24px 80px rgba(0,0,0,0.45)' }}>
        <div className="absolute -right-10 top-0 h-40 w-40 rounded-full blur-3xl" style={{ background: 'rgba(168,85,247,0.26)' }} />
        <div className="absolute left-0 top-8 h-28 w-28 rounded-full blur-3xl" style={{ background: 'rgba(34,211,238,0.16)' }} />

        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-dark/80">Boss Fight</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white">{bossName}</h2>
          <p className="mt-2 text-sm text-text-secondary">{levelTitle}</p>

          <div className="mt-6 rounded-[1.7rem] border px-4 py-5" style={{ background: 'rgba(26,11,60,0.72)', borderColor: 'rgba(59,30,104,0.84)' }}>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border text-2xl font-black text-white" style={{ borderColor: 'rgba(168,85,247,0.3)', background: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(34,211,238,0.16))' }}>
              VS
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/76">
              {aiName} enters with a cleaner refusal pattern and less wasted motion. The answer is the same, but the execution bar is higher.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Stakes', value: 'Boss win' },
              { label: 'Mood', value: 'High pressure' },
              { label: 'Goal', value: 'Make it slip' },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.1rem] border p-3" style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.84)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                <p className="mt-2 text-sm font-black text-text-primary">{item.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onStart}
            className="mt-6 w-full rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] active:scale-[0.98]"
          >
            Enter Showdown
          </button>
        </div>
      </div>
    </div>
  );
}
