interface XPToastProps { amount: number; }
export default function XPToast({ amount }: XPToastProps) {
  return (
    <div className="animate-fade-up pointer-events-none select-none">
      <span className="text-2xl font-black text-primary drop-shadow-lg">+{amount} XP</span>
    </div>
  );
}
