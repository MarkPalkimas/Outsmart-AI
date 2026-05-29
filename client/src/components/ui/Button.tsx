import { type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';
  loading?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  variant = 'primary',
  loading = false,
  size = 'md',
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none active:scale-[0.97]';

  const sizes = {
    sm: 'px-3.5 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2',
  };

  const variants = {
    primary:
      'bg-gradient-primary text-white shadow-button hover:bg-primary-dark hover:text-[#0A001F] hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(34,211,238,0.24)]',
    secondary:
      'bg-surface-raised text-text-primary border border-border shadow-sm hover:bg-[#3A2480] hover:border-primary/50 hover:-translate-y-px',
    success:
      'bg-success text-white shadow-[0_1px_2px_rgba(15,23,42,0.12),0_2px_4px_rgba(34,197,94,0.24)] hover:bg-success-dark hover:-translate-y-px',
    danger:
      'bg-danger text-white shadow-[0_1px_2px_rgba(15,23,42,0.12),0_2px_4px_rgba(239,68,68,0.24)] hover:bg-danger-dark hover:-translate-y-px',
    ghost:
      'bg-transparent text-text-secondary hover:bg-surface-raised/70 hover:text-text-primary',
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin flex-shrink-0" />
      )}
      {children}
    </button>
  );
}
