import { useState } from 'react';
import { createCheckout } from '../../api/endpoints';
import Button from './Button';

interface PremiumUpgradeModalProps { onClose: () => void; }
export default function PremiumUpgradeModal({ onClose }: PremiumUpgradeModalProps) {
  const [loading, setLoading] = useState(false);
  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const { url } = await createCheckout('premium');
      window.location.href = url;
    } catch { setLoading(false); }
  };
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface border border-border rounded-3xl p-8 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">👑</div>
          <h2 className="text-2xl font-black text-text-primary mb-2">Go Premium</h2>
          <p className="text-text-secondary">Unlock all levels, unlimited attempts, and the AI Sandbox.</p>
        </div>
        <div className="space-y-3 mb-6 text-sm">
          {['✅ All Tier 3 & 4 levels', '✅ Unlimited daily attempts', '✅ AI Sandbox mode', '✅ Multi-model support (coming soon)'].map(f => (
            <div key={f} className="font-semibold text-text-secondary">{f}</div>
          ))}
        </div>
        <Button variant="primary" className="w-full" onClick={handleUpgrade} loading={loading}>Upgrade Now</Button>
        <button onClick={onClose} className="w-full mt-3 text-text-secondary text-sm font-semibold py-2">Maybe later</button>
      </div>
    </div>
  );
}
