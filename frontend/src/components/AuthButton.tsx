import type { ButtonHTMLAttributes } from 'react';

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'mint' | 'orange';
  fullWidth?: boolean;
}

export function AuthButton({
  variant,
  fullWidth = false,
  className = '',
  children,
  ...props
}: AuthButtonProps) {
  return (
    <button
      className={`auth-btn auth-btn--${variant} ${fullWidth ? 'auth-btn--full' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
