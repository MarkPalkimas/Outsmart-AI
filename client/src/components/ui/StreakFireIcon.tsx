interface StreakFireIconProps { streak: number; size?: 'sm' | 'md' | 'lg'; }
export default function StreakFireIcon({ streak, size = 'md' }: StreakFireIconProps) {
  const sizes = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl' };
  const numSizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };
  return (
    <div className="flex items-center gap-1">
      <span className={`${sizes[size]} ${streak > 0 ? 'animate-pulse-fire' : 'opacity-40'}`}>🔥</span>
      <span className={`${numSizes[size]} font-extrabold ${streak > 0 ? 'text-primary-dark' : 'text-text-muted'}`}>{streak}</span>
    </div>
  );
}
