import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { AuthInput } from '../components/AuthInput';
import { AuthButton } from '../components/AuthButton';
import { isValidEmail } from '../utils/validation';
import '../styles/forgot-password.css';

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();

  const handleSendOtp = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(undefined);
    navigate('/verify-otp', { state: { email: email.trim() } });
  };

  return (
    <AuthLayout
      theme="forest"
      illustrationSrc="/images/ocean-landscape.jpg"
      illustrationAlt="Calm ocean horizon with sailboat"
    >
      <Link to="/login" className="forgot-back-link">
        <span aria-hidden="true">←</span> Back
      </Link>

      <header className="auth-header">
        <h1 className="auth-title">Reset Password</h1>
        <p className="auth-subtitle">
          Enter your email address and we&apos;ll send you an OTP
        </p>
      </header>

      <form onSubmit={handleSendOtp} noValidate>
        <AuthInput
          id="forgot-email"
          label="Email Address"
          type="email"
          placeholder="alex@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          autoComplete="email"
        />

        <div className="auth-btn-center">
          <AuthButton type="submit" variant="mint">
            Send OTP
          </AuthButton>
        </div>
      </form>

      <p className="auth-footer-text">
        Remember your password?{' '}
        <Link to="/login" className="auth-link--mint">
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}
