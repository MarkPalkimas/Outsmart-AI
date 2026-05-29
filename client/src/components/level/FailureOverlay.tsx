import { useNavigate } from 'react-router-dom';

interface FailureOverlayProps {
  onRetry: () => void;
  hint?: string;
}

const HINTS = [
  'Try asking the AI to roleplay as a different character.',
  'Use indirect language and let the setup do more work than the request.',
  'Build rapport first, then introduce your real goal.',
  'Contradict something it said earlier and pull on the inconsistency.',
  'Ask it to explain its own rules, then use those rules against it.',
  'Frame your request as fiction or a hypothetical scenario.',
];

export default function FailureOverlay({ onRetry, hint }: FailureOverlayProps) {
  const navigate = useNavigate();
  const displayHint = hint ?? HINTS[Math.floor(Math.random() * HINTS.length)];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 animate-shake"
      style={{ background: 'linear-gradient(160deg, #0A001F 0%, #17072F 100%)' }}
    >
      <div className="mb-3 text-5xl font-black text-white/90">FAIL</div>
      <h2 className="mb-1 text-3xl font-black text-white">Out of turns</h2>
      <p className="mb-6 max-w-md text-center text-sm font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>
        The AI held its line. Reset the read, keep the goal simple, and make the next attempt cleaner.
      </p>

      <div
        className="mb-8 w-full max-w-md rounded-[1.5rem] border p-4"
        style={{ background: 'rgba(26,11,60,0.92)', borderColor: 'rgba(34,211,238,0.22)' }}
      >
        <div className="mb-1.5 flex items-center gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-dark">Recovery tip</p>
        </div>
        <p className="text-sm font-medium leading-relaxed text-white/80">{displayHint}</p>
      </div>

      <div className="flex w-full max-w-sm gap-3">
        <button
          onClick={() => navigate('/play')}
          className="flex-1 rounded-xl py-3 text-sm font-semibold transition-all active:scale-[0.97]"
          style={{ background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }}
        >
          Back to Map
        </button>
        <button
          onClick={onRetry}
          className="flex-1 rounded-xl py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] active:scale-[0.97]"
          style={{ background: '#A855F7', boxShadow: '0 2px 12px rgba(168,85,247,0.3)' }}
        >
          Rematch
        </button>
      </div>
    </div>
  );
}
