import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { PasswordInput } from '../components/PasswordInput';
import { AuthButton } from '../components/AuthButton';
import '../styles/forgot-password.css';

export function ResetPassword() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    newPassword?: string;
    confirmPassword?: string;
  }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { newPassword?: string; confirmPassword?: string } = {};

    if (!newPassword) {
      nextErrors.newPassword = 'Please enter a new password.';
    } else if (newPassword.length < 6) {
      nextErrors.newPassword = 'Password must be at least 6 characters.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your new password.';
    } else if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigate('/login');
  };

  return (
    <AuthLayout
      theme="forest"
      illustrationSrc="/images/ocean-landscape.jpg"
      illustrationAlt="Calm ocean horizon with sailboat"
    >
      <Link to="/verify-otp" className="forgot-back-link">
        <span aria-hidden="true">←</span> Back
      </Link>

      <header className="auth-header">
        <h1 className="auth-title">Create New Password</h1>
        <p className="auth-subtitle">Enter your new password and confirm it below</p>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        <PasswordInput
          id="reset-new-password"
          label="New Password"
          placeholder="••••••••"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          error={errors.newPassword}
          autoComplete="new-password"
        />

        <PasswordInput
          id="reset-confirm-password"
          label="Confirm Password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div className="auth-btn-center">
          <AuthButton type="submit" variant="mint">
            Update Password
          </AuthButton>
        </div>
      </form>
    </AuthLayout>
  );
}
