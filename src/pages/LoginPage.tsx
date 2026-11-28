import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Eye, EyeOff, Info } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../services/api';
import { ParsedApiError } from '../types/auth';

export function LoginPage() {
  const { login, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ParsedApiError | null>(null);
  const [showResetNotice, setShowResetNotice] = useState(false);

  const fromPath =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || '/dashboard';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    clearSessionNotice();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError({
        message: 'Enter both your email address and password to continue.',
        fieldErrors: {
          ...(!trimmedEmail ? { email: ['Email is required.'] } : {}),
          ...(!password ? { password: ['Password is required.'] } : {}),
        },
        status: null,
        isNetworkError: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ email: trimmedEmail, password });
      navigate(fromPath, { replace: true });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Access your role-based examination workspace using your registered academy email."
    >
      {sessionNotice && (
        <div
          role="status"
          className="mb-5 p-3.5 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] flex items-start gap-2.5 text-sm text-[#171717]"
        >
          <Info
            className="w-4 h-4 text-[#C94F0A] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{sessionNotice}</span>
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
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-[#171717] mb-1.5"
          >
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
              error?.fieldErrors.email ? 'border-red-400' : 'border-[#D9D3CA]'
            }`}
          />
          {error?.fieldErrors.email?.map((msg) => (
            <p key={msg} className="mt-1.5 text-xs text-red-700">
              {msg}
            </p>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 mb-1.5">
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-[#171717]"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowResetNotice((prev) => !prev)}
              className="text-xs font-medium text-[#5C5852] hover:text-[#C94F0A] transition-colors whitespace-nowrap shrink-0"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className={`w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
                error?.fieldErrors.password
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
          {error?.fieldErrors.password?.map((msg) => (
            <p key={msg} className="mt-1.5 text-xs text-red-700">
              {msg}
            </p>
          ))}
        </div>

        {showResetNotice && (
          <div className="p-3 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8] text-xs text-[#5C5852] leading-relaxed">
            Self-service password reset is awaiting backend API implementation.
            Contact your academy administrator if you cannot access your
            account.
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94F0A]"
        >
          <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
          {!isSubmitting && (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-[#E5E0D8] space-y-3 text-sm">
        <p className="text-[#5C5852]">
          New to SFEA Exam Portal?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#C94F0A] hover:text-[#AD4207] underline underline-offset-4"
          >
            Create an account
          </Link>
        </p>
        <p className="text-[#5C5852]">
          Already registered and waiting for verification?{' '}
          <Link
            to="/verify-otp"
            className="font-medium text-[#171717] hover:text-[#C94F0A] underline underline-offset-4"
          >
            Enter 6-digit OTP
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
