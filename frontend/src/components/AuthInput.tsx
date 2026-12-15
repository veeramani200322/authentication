import type { InputHTMLAttributes } from 'react';

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

export function AuthInput({ label, id, error, className = '', ...props }: AuthInputProps) {
  return (
    <div className="auth-field">
      <label htmlFor={id} className="auth-label">
        {label}
      </label>
      <div className="auth-input-wrap">
        <input
          id={id}
          className={`auth-input ${error ? 'auth-input--error' : ''} ${className}`.trim()}
          {...props}
        />
      </div>
      {error && <p className="auth-field-error">{error}</p>}
    </div>
  );
}
