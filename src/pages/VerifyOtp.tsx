import { useEffect, useRef, useState } from 'react';
import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { AuthButton } from '../components/AuthButton';
import '../styles/forgot-password.css';

export function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email ?? 'your email';

  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(30);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleResendOtp = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(30);
    setOtpDigits(['', '', '', '', '', '']);
    setResendMessage(`A new OTP has been sent to ${email}.`);
    otpRefs.current[0]?.focus();
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const focusIndex = Math.min(pasted.length, 5);
    otpRefs.current[focusIndex]?.focus();
  };

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault();
    const otp = otpDigits.join('');

    if (otp.length < 6) {
      setError('Please enter all 6 OTP digits.');
      return;
    }
    if (otp !== '123456') {
      setError('Invalid OTP. (Demo OTP: 123456)');
      return;
    }

    setError(undefined);
    navigate('/reset-password', { state: { email } });
  };

  return (
    <AuthLayout
      theme="forest"
      illustrationSrc="/images/ocean-landscape.jpg"
      illustrationAlt="Calm ocean horizon with sailboat"
    >
      <Link to="/forgot-password" className="forgot-back-link">
        <span aria-hidden="true">←</span> Back
      </Link>

      <header className="auth-header">
        <h1 className="auth-title">Verify OTP</h1>
        <p className="auth-subtitle">Enter the 6-digit OTP sent to {email}</p>
      </header>

      <form onSubmit={handleVerifyOtp} noValidate>
        <div className="auth-banner auth-banner--info">
          {resendMessage ?? (
            <>
              Demo mode: use OTP <strong>123456</strong> to verify.
            </>
          )}
        </div>

        <div className="auth-field">
          <label className="auth-label" htmlFor="otp-0">
            OTP Code
          </label>
          <div className="otp-boxes">
            {otpDigits.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                ref={(el) => {
                  otpRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                onPaste={handleOtpPaste}
                className={`otp-box ${error ? 'otp-box--error' : ''}`}
                aria-label={`OTP digit ${index + 1}`}
              />
            ))}
          </div>
          {error && <p className="auth-field-error">{error}</p>}
        </div>

        <div className="auth-btn-center">
          <AuthButton type="submit" variant="mint">
            Verify OTP
          </AuthButton>
        </div>

        <p className="auth-footer-text">
          Didn&apos;t receive the code?{' '}
          <button
            type="button"
            className="auth-link--mint"
            onClick={handleResendOtp}
            disabled={resendCooldown > 0}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: resendCooldown > 0 ? 'not-allowed' : 'pointer',
              opacity: resendCooldown > 0 ? 0.6 : 1,
            }}
          >
            {resendCooldown > 0 ? `Resend OTP (${resendCooldown}s)` : 'Resend OTP'}
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}
