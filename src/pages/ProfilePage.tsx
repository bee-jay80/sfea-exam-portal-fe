import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { AwaitingApiNotice } from '../components/AwaitingApiNotice';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { parseApiError } from '../services/api';
import {
  formatIsoDateTime,
  getRoleLabel,
  getUserDisplayName,
} from '../utils/formatters';

export function ProfilePage() {
  const { user, refreshProfile, refreshSessionToken } = useAuth();
  const { showToast } = useToast();
  const [syncing, setSyncing] = useState(false);
  const [rotating, setRotating] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  if (!user) return null;

  async function handleSyncProfile() {
    setSyncing(true);
    setFeedback(null);
    try {
      await refreshProfile();
      const message = 'Profile synchronized with GET /api/v1/auth/me/.';
      setFeedback({ type: 'success', message });
      showToast({ type: 'success', title: 'Profile synced', description: message });
    } catch (err) {
      const message = parseApiError(err).message;
      setFeedback({ type: 'error', message });
    } finally {
      setSyncing(false);
    }
  }

  async function handleRotateToken() {
    setRotating(true);
    setFeedback(null);
    try {
      await refreshSessionToken();
      const message =
        'Access token refreshed in memory via POST /api/v1/auth/token/refresh/.';
      setFeedback({ type: 'success', message });
      showToast({ type: 'success', title: 'Token refreshed', description: message });
    } catch (err) {
      const message = parseApiError(err).message;
      setFeedback({ type: 'error', message });
    } finally {
      setRotating(false);
    }
  }

  async function handleCopyId() {
    if (!user) return;
    try {
      await navigator.clipboard.writeText(user.id);
      setCopiedId(true);
      showToast({ type: 'info', title: 'User UUID copied to clipboard' });
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Profile & Security
          </h1>
          <p className="mt-1.5 text-sm text-[#5C5852]">
            Authenticated identity attributes returned by{' '}
            <span className="font-mono text-xs text-[#171717]">
              GET /api/v1/auth/me/
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleRotateToken}
            disabled={rotating || syncing}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] disabled:opacity-60 text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#5C5852]" aria-hidden="true" />
            <span>
              {rotating ? 'Refreshing token...' : 'Refresh Access Token'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSyncProfile}
            disabled={syncing || rotating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{syncing ? 'Syncing...' : 'Sync Profile'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`p-3.5 rounded-lg border flex items-start gap-2.5 text-sm ${
            feedback.type === 'success'
              ? 'bg-[#FFF1E7] border-[#F2C9AF] text-[#171717]'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2
              className="w-4 h-4 text-[#C94F0A] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8">
        <div className="pb-6 border-b border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#171717]">
              {getUserDisplayName(user)}
            </h2>
            <p className="mt-1 text-sm text-[#5C5852]">{user.email}</p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium">
            {user.is_active ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700"
                  aria-hidden="true"
                />
                <span>Verified & Active</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <ShieldAlert
                  className="w-4 h-4 text-amber-700"
                  aria-hidden="true"
                />
                <span>Inactive</span>
              </span>
            )}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <dt className="text-xs font-medium text-[#5C5852]">User UUID</dt>
            <dd className="mt-1.5 flex items-center gap-2">
              <span className="font-mono text-xs text-[#171717] break-all">
                {user.id}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                aria-label="Copy user UUID"
                className="p-1 rounded border border-[#E5E0D8] text-[#5C5852] hover:text-[#171717] hover:bg-[#F5F3F0] shrink-0"
              >
                {copiedId ? (
                  <Check
                    className="w-3.5 h-3.5 text-emerald-700"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">Email Address</dt>
            <dd className="mt-1.5 text-sm font-medium text-[#171717]">
              {user.email}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">First Name</dt>
            <dd className="mt-1.5 text-sm text-[#171717]">
              {user.first_name || '—'}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">Last Name</dt>
            <dd className="mt-1.5 text-sm text-[#171717]">
              {user.last_name || '—'}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">Phone Number</dt>
            <dd className="mt-1.5 font-mono text-sm tabular-nums text-[#171717]">
              {user.phone_number || '—'}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">
              Role & Staff Privileges
            </dt>
            <dd className="mt-1.5 text-sm text-[#171717]">
              {getRoleLabel(user.role)} ·{' '}
              {user.is_staff ? 'Staff access enabled' : 'Standard user'}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">Created At</dt>
            <dd className="mt-1.5 font-mono text-xs tabular-nums text-[#171717]">
              {formatIsoDateTime(user.created_at)}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#5C5852]">Last Updated</dt>
            <dd className="mt-1.5 font-mono text-xs tabular-nums text-[#171717]">
              {formatIsoDateTime(user.updated_at)}
            </dd>
          </div>
        </dl>
      </section>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-[#C94F0A] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-semibold text-[#171717]">
              Password Reset via Email OTP
            </h2>
            <p className="mt-1 text-sm text-[#5C5852]">
              Need to update your password? Use the active backend OTP reset
              workflow (/api/v1/auth/password/forgot/).
            </p>
          </div>
        </div>

        <Link
          to="/forgot-password"
          className="px-4 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#FFF1E7] text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          Reset Password
        </Link>
      </section>

      <AwaitingApiNotice
        title="Profile Editing & Server Logout Endpoints Pending"
        description="Password reset via OTP is live, while self-service profile editing (PATCH /auth/me/) and server-side refresh cookie revocation (POST /auth/logout/) are not yet registered in the backend PDF."
        plannedItems={[
          'PATCH /auth/me/ profile updates',
          'Authenticated /auth/password/change/',
          'POST /auth/logout/ cookie revocation',
        ]}
      />
    </div>
  );
}
