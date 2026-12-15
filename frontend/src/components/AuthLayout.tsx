import type { ReactNode } from 'react';
import { AuthIllustration } from './AuthIllustration';

export type AuthTheme = 'forest' | 'plum';

interface AuthLayoutProps {
  theme: AuthTheme;
  illustrationSrc: string;
  illustrationAlt: string;
  lightBrand?: boolean;
  children: ReactNode;
}

export function AuthLayout({
  theme,
  illustrationSrc,
  illustrationAlt,
  lightBrand = false,
  children,
}: AuthLayoutProps) {
  const waveFill = theme === 'forest' ? '#173D3A' : '#302329';

  return (
    <main className={`auth-page auth-page--${theme}`}>
      <section className={`auth-card auth-card--${theme}`}>
        <AuthIllustration
          src={illustrationSrc}
          alt={illustrationAlt}
          lightBrand={lightBrand}
        />

        <div className="auth-form-panel">
          <svg
            className="auth-wave-divider"
            viewBox="0 0 36 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M36,0 L20,0 C8,80 28,155 18,240 C8,325 26,410 16,500 C10,555 20,595 24,620 L36,620 Z"
              fill={waveFill}
            />
          </svg>
          <div className="auth-form-panel__inner">{children}</div>
        </div>
      </section>
    </main>
  );
}
