interface AuthIllustrationProps {
  src: string;
  alt: string;
  lightBrand?: boolean;
}

export function AuthIllustration({ src, alt, lightBrand = false }: AuthIllustrationProps) {
  return (
    <div className="auth-illustration">
      <span
        className={`auth-illustration__brand ${lightBrand ? 'auth-illustration__brand--light' : ''}`}
      >
        WELCOME
      </span>
      <img src={src} alt={alt} className="auth-illustration__img" />
    </div>
  );
}
