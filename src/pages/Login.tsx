import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { AuthInput } from '../components/AuthInput';
import { PasswordInput } from '../components/PasswordInput';
import { AuthButton } from '../components/AuthButton';
import { AuthDivider } from '../components/AuthDivider';
import { GoogleButton } from '../components/GoogleButton';
import { isValidEmail } from '../utils/validation';
import '../styles/login.css';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [demoMessage, setDemoMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDemoMessage(null);

    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setDemoMessage(
      `Demo login successful for ${email.trim()} (Remember me: ${rememberMe ? 'On' : 'Off'}). No backend is connected.`
    );
  };

  return (
    <AuthLayout
      theme="forest"
      illustrationSrc="/images/forest-landscape.jpg"
      illustrationAlt="Misty pine forest with winding river"
    >
      <header className="auth-header">
        <h1 className="auth-title">Welcome Back!</h1>
        <p className="auth-subtitle">Enter your credentials to access the forest sanctuary</p>
      </header>

      {demoMessage && <div className="auth-banner auth-banner--success">{demoMessage}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login-email"
          label="Email Address"
          type="email"
          placeholder="alex@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <PasswordInput
          id="login-password"
          label="Password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="login-options">
          <label className="login-checkbox-label">
            <input
              type="checkbox"
              className="login-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="auth-link--mint">
            Forgot password?
          </Link>
        </div>

        <div className="auth-btn-center">
          <AuthButton type="submit" variant="mint">
            Log In
          </AuthButton>
        </div>
      </form>

      <p className="auth-footer-text">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="auth-link--mint">
          Sign Up
        </Link>
      </p>

      <AuthDivider />

      <GoogleButton
        label="Log in with Google"
        onClick={() =>
          setDemoMessage('Demo UI only: Google authentication is not connected.')
        }
      />
    </AuthLayout>
  );
}
