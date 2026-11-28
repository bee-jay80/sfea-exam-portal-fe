import React, { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../services/api';
import { ParsedApiError } from '../types/auth';

const OTP_LENGTH = 6;

export function VerifyOtpPage() {
  const { verifyOtp, pendingVerificationEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navState = location.state as
    | { email?: string; detail?: string }
    | null;
  const displayEmail = navState?.email || pendingVerificationEmail;
  const serverDetail = navState?.detail;

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ParsedApiError | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const otpValue = digits.join('');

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!/^\d{6}$/.test(otpValue)) {
      setError({
        message: 'Please enter the complete 6-digit numeric verification code.',
        fieldErrors: {
          otp: ['OTP must contain exactly six digits.'],
        },
        status: null,
        isNetworkError: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await verifyOtp(otpValue);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Verify your email address"
      subtitle="Enter the six-digit verification code sent to your inbox to activate your account and sign in."
    >
      {serverDetail && !error && (
        <div
          role="status"
          className="mb-5 p-3.5 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] flex items-start gap-2.5 text-sm text-[#171717]"
        >
          <CheckCircle2
            className="w-4 h-4 text-[#C94F0A] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">{serverDetail}</p>
            {displayEmail && (
              <p className="mt-0.5 text-xs text-[#5C5852]">
                Sent to <span className="font-medium text-[#171717]">{displayEmail}</span>
              </p>
            )}
          </div>
        </div>
      )}

      {!serverDetail && displayEmail && !error && (
        <div className="mb-5 p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8] flex items-center gap-2.5 text-sm text-[#171717]">
          <Mail className="w-4 h-4 text-[#5C5852] shrink-0" aria-hidden="true" />
          <span>
            Verifying <span className="font-medium">{displayEmail}</span>
          </span>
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

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label
            htmlFor="otp-digit-0"
            className="block text-sm font-medium text-[#171717] mb-2.5"
          >
            6-digit verification code
          </label>
          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-digit-${idx}`}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                aria-label={`Verification digit ${idx + 1} of 6`}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onPaste={handlePaste}
                className={`h-12 sm:h-14 w-full text-center font-mono text-xl font-semibold tabular-nums rounded-lg bg-white border text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/25 focus:border-[#C94F0A] transition-colors ${
                  error ? 'border-red-400' : 'border-[#D9D3CA]'
                }`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C5852]">
            <span>Code expires in 5 minutes</span>
            <span aria-hidden="true">·</span>
            <span>Maximum 5 verification attempts</span>
            <span aria-hidden="true">·</span>
            <span>Uses HTTP-only verification session cookie</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || otpValue.length < OTP_LENGTH}
          className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94F0A]"
        >
          <span>
            {isSubmitting ? 'Verifying code...' : 'Verify & Activate Account'}
          </span>
          {!isSubmitting && (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-[#E5E0D8] space-y-2.5 text-sm text-[#5C5852]">
        <p>
          Expired or missing verification session?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#C94F0A] hover:text-[#AD4207] underline underline-offset-4"
          >
            Register again
          </Link>
        </p>
        <p>
          Already verified?{' '}
          <Link
            to="/login"
            className="font-medium text-[#171717] hover:text-[#C94F0A] underline underline-offset-4"
          >
            Return to Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
