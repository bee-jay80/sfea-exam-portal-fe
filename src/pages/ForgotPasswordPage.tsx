import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useToast } from '../context/ToastContext';
import { parseApiError } from '../services/api';
import { authService } from '../services/authService';
import { ParsedApiError } from '../types/auth';

type ResetStep = 'request' | 'verify-otp' | 'new-password' | 'complete';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

export function ForgotPasswordPage() {
  const { showToast } = useToast();

  const [step, setStep] = useState<ResetStep>('request');
  const [email, setEmail] = useState('');
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<ParsedApiError | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const otpValue = digits.join('');

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  function handleDigitChange(index: number, raw: string) {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, OTP_LENGTH).split('');
      setDigits((prev) => {
        const next = [...prev];
        for (let i = 0; i < OTP_LENGTH; i++) {
          next[i] = chars[i] ?? '';
        }
        return next;
      });
      const focusIdx = Math.min(chars.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;
    const chars = pasted.slice(0, OTP_LENGTH).split('');
    setDigits(() => {
      const next = Array(OTP_LENGTH).fill('');
      for (let i = 0; i < chars.length; i++) {
        next[i] = chars[i];
      }
      return next;
    });
    const focusIdx = Math.min(chars.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  async function handleRequestReset(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError({
        message: 'Enter your registered email address.',
        fieldErrors: { email: ['Email is required.'] },
        status: null,
        isNetworkError: false,
        isRateLimited: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authService.forgotPassword({ email: trimmedEmail });
      setStatusMessage(res.detail);
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setStep('verify-otp');
      showToast({
        type: 'info',
        title: 'Reset request submitted',
        description: res.detail,
      });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResendResetOtp() {
    if (cooldown > 0 || isResending) return;
    setError(null);
    setIsResending(true);
    try {
      const res = await authService.resendPasswordResetOtp();
      setStatusMessage(res.detail);
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setDigits(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
      showToast({
        type: 'info',
        title: 'Reset code resent',
        description: res.detail,
      });
    } catch (err) {
      const parsed = parseApiError(err);
      setError(parsed);
      if (parsed.isRateLimited) {
        setCooldown(RESEND_COOLDOWN_SECONDS);
      }
    } finally {
      setIsResending(false);
    }
  }

  async function handleVerifyResetOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!/^\d{6}$/.test(otpValue)) {
      setError({
        message: 'Enter the 6-digit password reset code.',
        fieldErrors: { otp: ['OTP must contain exactly six digits.'] },
        status: null,
        isNetworkError: false,
        isRateLimited: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authService.verifyPasswordResetOtp({ otp: otpValue });
      setStatusMessage(res.detail);
      setStep('new-password');
      showToast({
        type: 'success',
        title: 'Reset code verified',
        description: res.detail,
      });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const fieldErrors: Record<string, string[]> = {};
    if (!newPassword) {
      fieldErrors.new_password = ['New password is required.'];
    } else if (newPassword.length < 8) {
      fieldErrors.new_password = [
        'Password must be at least 8 characters long.',
      ];
    }
    if (newPassword !== confirmPassword) {
      fieldErrors.confirm_password = ['Passwords do not match.'];
    }

    if (Object.keys(fieldErrors).length > 0) {
      setError({
        message: 'Please correct the password fields below.',
        fieldErrors,
        status: null,
        isNetworkError: false,
        isRateLimited: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authService.resetPassword({ new_password: newPassword });
      setStatusMessage(res.detail);
      setStep('complete');
      showToast({
        type: 'success',
        title: 'Password updated',
        description: res.detail,
      });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Follow the 3-step verification flow to securely set a new password for your SFEA account."
    >
      {/* Step indicator */}
      <div className="mb-6 flex items-center gap-2 text-xs font-medium">
        {[
          { id: 'request', label: '01. Request' },
          { id: 'verify-otp', label: '02. Verify OTP' },
          { id: 'new-password', label: '03. New Password' },
        ].map((item, idx) => {
          const currentIndex =
            step === 'request'
              ? 0
              : step === 'verify-otp'
              ? 1
              : step === 'new-password'
              ? 2
              : 3;
          const isCurrent = idx === currentIndex;
          const isDone = idx < currentIndex;
          return (
            <React.Fragment key={item.id}>
              <span
                className={`px-2.5 py-1 rounded-md border whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#FFF1E7] border-[#F2C9AF] text-[#C94F0A]'
                    : isDone
                    ? 'bg-[#F5F3F0] border-[#E5E0D8] text-[#171717]'
                    : 'bg-white border-[#E5E0D8] text-[#8C867E]'
                }`}
              >
                {item.label}
              </span>
              {idx < 2 && (
                <span className="text-[#D9D3CA]" aria-hidden="true">
                  /
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {statusMessage && !error && (
        <div
          role="status"
          className="mb-5 p-3.5 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] flex items-start gap-2.5 text-sm text-[#171717]"
        >
          <CheckCircle2
            className="w-4 h-4 text-[#C94F0A] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{statusMessage}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle
            className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-medium text-red-900">{error.message}</p>
            {error.fieldErrors.otp?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>
        </div>
      )}

      {step === 'request' && (
        <form onSubmit={handleRequestReset} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="reset-email"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Account email address
            </label>
            <input
              id="reset-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] ${
                error?.fieldErrors.email ? 'border-red-400' : 'border-[#D9D3CA]'
              }`}
            />
            {error?.fieldErrors.email?.map((msg) => (
              <p key={msg} className="mt-1.5 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>{isSubmitting ? 'Sending code...' : 'Send Reset Code'}</span>
            {!isSubmitting && (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </form>
      )}

      {step === 'verify-otp' && (
        <form onSubmit={handleVerifyResetOtp} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="reset-otp-0"
              className="block text-sm font-medium text-[#171717] mb-2.5"
            >
              6-digit password reset code
            </label>
            <div className="grid grid-cols-6 gap-2 sm:gap-3">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`reset-otp-${idx}`}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  aria-label={`Reset code digit ${idx + 1} of 6`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  className="h-12 sm:h-14 w-full text-center font-mono text-xl font-semibold tabular-nums rounded-lg bg-white border border-[#D9D3CA] text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/25 focus:border-[#C94F0A]"
                />
              ))}
            </div>
            <p className="mt-2.5 text-xs text-[#5C5852]">
              Reset code expires after 5 minutes · Reset session lasts 30
              minutes.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || otpValue.length < OTP_LENGTH}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>{isSubmitting ? 'Verifying...' : 'Verify Reset Code'}</span>
            {!isSubmitting && (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep('request');
              }}
              className="text-xs font-medium text-[#5C5852] hover:text-[#171717]"
            >
              Use different email
            </button>
            <button
              type="button"
              onClick={handleResendResetOtp}
              disabled={cooldown > 0 || isResending}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C94F0A] hover:text-[#A83F06] disabled:text-[#8C867E] disabled:cursor-not-allowed whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">
                {isResending
                  ? 'Resending...'
                  : cooldown > 0
                  ? `Resend in ${cooldown}s`
                  : 'Resend reset code'}
              </span>
            </button>
          </div>
        </form>
      )}

      {step === 'new-password' && (
        <form onSubmit={handleResetPassword} noValidate className="space-y-4">
          <p className="text-xs text-[#5C5852]">
            Reset authorization expires in 10 minutes and is single-use.
          </p>

          <div>
            <label
              htmlFor="reset-new-password"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              New password
            </label>
            <div className="relative">
              <input
                id="reset-new-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className={`w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-white border text-sm text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] ${
                  error?.fieldErrors.new_password
                    ? 'border-red-400'
                    : 'border-[#D9D3CA]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#5C5852] hover:text-[#171717] rounded-md"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {error?.fieldErrors.new_password?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>

          <div>
            <label
              htmlFor="reset-confirm-password"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Confirm new password
            </label>
            <input
              id="reset-confirm-password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] ${
                error?.fieldErrors.confirm_password
                  ? 'border-red-400'
                  : 'border-[#D9D3CA]'
              }`}
            />
            {error?.fieldErrors.confirm_password?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>
              {isSubmitting ? 'Updating password...' : 'Set New Password'}
            </span>
            {!isSubmitting && (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </form>
      )}

      {step === 'complete' && (
        <div className="space-y-5">
          <p className="text-sm text-[#5C5852] leading-relaxed">
            Your password has been updated. Sign in with your new credentials to
            access your portal workspace.
          </p>
          <Link
            to="/login"
            className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Continue to Sign In</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="mt-7 pt-5 border-t border-[#E5E0D8] text-sm text-[#5C5852]">
        Remembered your password?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#C94F0A] hover:text-[#A83F06] underline underline-offset-4"
        >
          Back to Sign In
        </Link>
      </div>
    </AuthLayout>
  );
}
