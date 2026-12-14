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
import '../styles/signup.css';

interface SignupErrors {
  name?: string;
  email?: string;
  password?: string;
  repeatPassword?: string;
  terms?: string;
}

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [demoMessage, setDemoMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDemoMessage(null);

    const nextErrors: SignupErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Please enter a password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (!repeatPassword) {
      nextErrors.repeatPassword = 'Please repeat your password.';
    } else if (password !== repeatPassword) {
      nextErrors.repeatPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'You must agree to the Terms of Service and Privacy Policy.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setDemoMessage(
      `Demo account created for ${name.trim()} (${email.trim()}). No backend is connected.`
    );
  };

  return (
    <AuthLayout
      theme="plum"
      illustrationSrc="/images/sunset-landscape.jpg"
      illustrationAlt="Warm desert sunset over rolling dunes"
      lightBrand
    >
      <header className="auth-header">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join our tranquil sanctuary today</p>
      </header>

      {demoMessage && <div className="auth-banner auth-banner--success">{demoMessage}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="signup-grid">
          <AuthInput
            id="signup-name"
            label="Name"
            type="text"
            placeholder="Alexander Green"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            autoComplete="name"
          />

          <AuthInput
            id="signup-email"
            label="Email Address"
            type="email"
            placeholder="alex@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
          />

          <PasswordInput
            id="signup-password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="new-password"
          />

          <PasswordInput
            id="signup-repeat-password"
            label="Repeat Password"
            placeholder="••••••••"
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
            error={errors.repeatPassword}
            autoComplete="new-password"
          />
        </div>

        <label className="signup-terms">
          <input
            type="checkbox"
            className="signup-checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
          />
          <span>
            I agree to the{' '}
            <a
              href="#terms"
              className="auth-link--orange"
              onClick={(e) => e.preventDefault()}
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="#privacy"
              className="auth-link--orange"
              onClick={(e) => e.preventDefault()}
            >
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.terms && <p className="signup-terms-error">{errors.terms}</p>}

        <div className="auth-btn-center">
          <AuthButton type="submit" variant="orange">
            Create Account
          </AuthButton>
        </div>
      </form>

      <p className="auth-footer-text">
        Already have an account?{' '}
        <Link to="/login" className="auth-link--orange">
          Log In
        </Link>
      </p>

      <AuthDivider />

      <GoogleButton
        label="Sign up with Google"
        onClick={() =>
          setDemoMessage('Demo UI only: Google authentication is not connected.')
        }
      />
    </AuthLayout>
  );
}
