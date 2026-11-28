import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { ROLE_META } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { parseApiError } from '../services/api';
import { ParsedApiError, UserRole } from '../types/auth';

const ROLES: UserRole[] = ['student', 'teacher', 'instructor', 'admin'];

export function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ParsedApiError | null>(null);

  const meetsMinLength = password.length >= 8;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const fieldErrors: Record<string, string[]> = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      fieldErrors.email = ['Email address is required.'];
    }
    if (!password) {
      fieldErrors.password = ['Password is required.'];
    } else if (password.length < 8) {
      fieldErrors.password = ['Password must be at least 8 characters long.'];
    }
    if (password !== confirmPassword) {
      fieldErrors.confirm_password = ['Passwords do not match.'];
    }

    if (Object.keys(fieldErrors).length > 0) {
      setError({
        message: 'Please correct the highlighted fields below.',
        fieldErrors,
        status: null,
        isNetworkError: false,
        isRateLimited: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await register({
        email: trimmedEmail,
        first_name: firstName.trim() || undefined,
        last_name: lastName.trim() || undefined,
        phone_number: phoneNumber.trim() || undefined,
        role,
        password,
      });

      showToast({
        type: 'success',
        title: 'Verification code sent',
        description: res.detail,
      });

      navigate('/verify-otp', {
        replace: true,
        state: {
          email: trimmedEmail,
          detail: res.detail,
        },
      });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create your academy account"
      subtitle="Register with your email and role. A 6-digit verification OTP will be dispatched to activate your account."
    >
      {error && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle
            className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="font-medium text-red-900">{error.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="reg-email"
            className="block text-sm font-medium text-[#171717] mb-1.5"
          >
            Email address <span className="text-[#C94F0A]">*</span>
          </label>
          <input
            id="reg-email"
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
            <p key={msg} className="mt-1 text-xs text-red-700">
              {msg}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="reg-first-name"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              First name
            </label>
            <input
              id="reg-first-name"
              name="first_name"
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ada"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
                error?.fieldErrors.first_name
                  ? 'border-red-400'
                  : 'border-[#D9D3CA]'
              }`}
            />
            {error?.fieldErrors.first_name?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>

          <div>
            <label
              htmlFor="reg-last-name"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Last name
            </label>
            <input
              id="reg-last-name"
              name="last_name"
              type="text"
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Lovelace"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
                error?.fieldErrors.last_name
                  ? 'border-red-400'
                  : 'border-[#D9D3CA]'
              }`}
            />
            {error?.fieldErrors.last_name?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="reg-phone"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Phone number
            </label>
            <input
              id="reg-phone"
              name="phone_number"
              type="tel"
              autoComplete="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="08000000000"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
                error?.fieldErrors.phone_number
                  ? 'border-red-400'
                  : 'border-[#D9D3CA]'
              }`}
            />
            {error?.fieldErrors.phone_number?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>

          <div>
            <label
              htmlFor="reg-role"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Account role <span className="text-[#C94F0A]">*</span>
            </label>
            <select
              id="reg-role"
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
                error?.fieldErrors.role ? 'border-red-400' : 'border-[#D9D3CA]'
              }`}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {ROLE_META[r].label}
                </option>
              ))}
            </select>
            {error?.fieldErrors.role?.map((msg) => (
              <p key={msg} className="mt-1 text-xs text-red-700">
                {msg}
              </p>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#5C5852] bg-[#FFF1E7]/70 border border-[#F2C9AF] rounded-lg px-3 py-2">
          {ROLE_META[role].summary}
        </p>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="reg-password"
              className="block text-sm font-medium text-[#171717]"
            >
              Password <span className="text-[#C94F0A]">*</span>
            </label>
            {password.length > 0 && (
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  meetsMinLength ? 'text-emerald-800' : 'text-[#5C5852]'
                }`}
              >
                {meetsMinLength && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                )}
                <span>8+ characters</span>
              </span>
            )}
          </div>
          <div className="relative">
            <input
              id="reg-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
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
            <p key={msg} className="mt-1 text-xs text-red-700">
              {msg}
            </p>
          ))}
        </div>

        <div>
          <label
            htmlFor="reg-confirm-password"
            className="block text-sm font-medium text-[#171717] mb-1.5"
          >
            Confirm password <span className="text-[#C94F0A]">*</span>
          </label>
          <input
            id="reg-confirm-password"
            name="confirm_password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A] transition-colors ${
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
          className="w-full py-2.5 px-4 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94F0A]"
        >
          <span>
            {isSubmitting ? 'Creating account...' : 'Register & Send OTP'}
          </span>
          {!isSubmitting && (
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-[#E5E0D8] text-sm text-[#5C5852]">
        Already have an active account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#C94F0A] hover:text-[#A83F06] underline underline-offset-4"
        >
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
