import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'subtle' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'px-3 py-1.5 text-xs'
      : size === 'lg'
        ? 'px-5 py-2.5 text-sm'
        : 'px-4 py-2 text-xs sm:text-sm';

  const variantClasses = disabled
    ? 'bg-[var(--bg-muted)] text-[var(--text-muted)] border border-[var(--border-color)] opacity-60 cursor-not-allowed pointer-events-none'
    : variant === 'primary'
      ? 'bg-gradient-to-b from-[#fdb940] to-[#e5940c] hover:from-[#ffc75f] hover:to-[#f5a623] text-[#14100a] font-semibold shadow-sm shadow-amber-500/15 cursor-pointer active:scale-[0.98]'
      : variant === 'outline'
        ? 'border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-muted)] text-[var(--text-primary)] font-medium cursor-pointer'
        : variant === 'danger'
          ? 'bg-rose-600 hover:bg-rose-500 text-white font-semibold cursor-pointer'
          : 'bg-[var(--bg-muted)] hover:bg-[var(--border-strong)] text-[var(--text-primary)] font-medium cursor-pointer';

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
