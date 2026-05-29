import { useUI } from '../../context/UIContext';
import XPToast from './XPToast';
import AchievementToast from './AchievementToast';

export default function ToastContainer() {
  const { toasts } = useUI();
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(toast => (
        <div key={toast.id}>
          {toast.type === 'xp' && toast.amount !== undefined && <XPToast amount={toast.amount} />}
          {toast.type === 'achievement' && <AchievementToast icon="🏆" name={toast.message} />}
          {(toast.type === 'info' || toast.type === 'error') && (
            <div
              className="px-4 py-2 rounded-xl border font-bold text-sm shadow-lg animate-slide-in-right"
              style={toast.type === 'error'
                ? { background: 'rgba(127,29,29,0.95)', borderColor: 'rgba(251,113,133,0.28)', color: '#F9FAFB' }
                : { background: 'rgba(26,11,60,0.96)', borderColor: 'rgba(59,30,104,0.88)', color: '#F9FAFB' }}
            >
              {toast.message}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
