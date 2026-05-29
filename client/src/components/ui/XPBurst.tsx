import { useEffect, useState } from 'react';
interface XPBurstProps { amount: number; onComplete?: () => void; }
export default function XPBurst({ amount, onComplete }: XPBurstProps) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); onComplete?.(); }, 1500);
    return () => clearTimeout(t);
  }, [onComplete]);
  if (!visible) return null;
  return (
    <div className="flex items-center justify-center">
      <span className="text-5xl font-black text-primary animate-xp-burst drop-shadow-lg">+{amount} XP</span>
    </div>
  );
}
