import type { ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  disabled?: boolean;
  cursorLabel?: string;
}

/**
 * Zero-overhead tactile button using pure CSS GPU transforms (no mousemove re-renders).
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}
