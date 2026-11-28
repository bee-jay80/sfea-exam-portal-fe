import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  RefreshCw,
  Users,
} from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { AdminUsersOverviewSkeleton } from '../../components/Skeletons';
import { parseApiError } from '../../services/api';
import { authService } from '../../services/authService';
import { PaginatedResponse, ParsedApiError, User } from '../../types/auth';
import {
  formatIsoDate,
  getRoleLabel,
  getUserDisplayName,
} from '../../utils/formatters';

export function AdminDashboard({ user }: { user: User }) {
  const [usersData, setUsersData] = useState<PaginatedResponse<User> | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ParsedApiError | null>(null);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.listUsers(1);
      setUsersData(data);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const roleCounts = (usersData?.results ?? []).reduce(
    (acc, item) => {
      acc[item.role] = (acc[item.role] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#C94F0A]">
            Academy Administration Console
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Administration · {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Inspect registered accounts and monitor active vs. pending backend
            API modules.
          </p>
        </div>

        <Link
          to="/users"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Open User Directory</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      <section
        aria-label="Registered users overview"
        className="bg-white border border-[#E5E0D8] rounded-xl p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#171717]">
                Registered Users Overview
              </h2>
              <p className="text-xs text-[#5C5852]">
                Live data from GET /api/v1/auth/users/
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadSummary}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] text-xs font-medium text-[#171717] disabled:opacity-60 whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <Link
              to="/users"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#A83F06] whitespace-nowrap"
            >
              View All
            </Link>
          </div>
        </div>

        {loading && <AdminUsersOverviewSkeleton />}

        {!loading && error && (
          <div
            role="alert"
            className="mt-5 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
          >
            <AlertCircle
              className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-red-900">{error.message}</p>
            </div>
          </div>
        )}

        {!loading && !error && usersData && (
          <div className="mt-5 space-y-6">
            <dl className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="p-3.5 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF]">
                <dt className="text-xs font-medium text-[#C94F0A]">
                  Total Accounts
                </dt>
                <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#171717]">
                  {usersData.count}
                </dd>
              </div>
              {(['student', 'teacher', 'instructor', 'admin'] as const).map(
                (r) => (
                  <div
                    key={r}
                    className="p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]"
                  >
                    <dt className="text-xs text-[#5C5852]">
                      {getRoleLabel(r)} (p.1)
                    </dt>
                    <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#171717]">
                      {roleCounts[r] ?? 0}
                    </dd>
                  </div>
                )
              )}
            </dl>

            {usersData.results.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E0D8] text-xs font-medium text-[#5C5852]">
                      <th className="py-2.5 pr-4">Name</th>
                      <th className="py-2.5 px-4">Email</th>
                      <th className="py-2.5 px-4">Role</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 pl-4 text-right">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8]">
                    {usersData.results.slice(0, 5).map((u) => (
                      <tr key={u.id} className="hover:bg-[#F5F3F0]/60">
                        <td className="py-2.5 pr-4 font-medium text-[#171717] whitespace-nowrap">
                          {getUserDisplayName(u)}
                        </td>
                        <td className="py-2.5 px-4 text-[#5C5852] whitespace-nowrap">
                          {u.email}
                        </td>
                        <td className="py-2.5 px-4 text-[#171717] whitespace-nowrap">
                          {getRoleLabel(u.role)}
                        </td>
                        <td className="py-2.5 px-4 text-[#5C5852] whitespace-nowrap">
                          {u.is_active ? 'Active' : 'Inactive'}
                        </td>
                        <td className="py-2.5 pl-4 text-right font-mono text-xs tabular-nums text-[#5C5852] whitespace-nowrap">
                          {formatIsoDate(u.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-[#5C5852]">
                No user records returned on page 1.
              </p>
            )}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#E5E0D8]">
            <Building2 className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              Backend API Endpoint Status
            </h2>
          </div>

          <ul className="mt-4 space-y-3 text-sm">
            {[
              {
                name: 'Registration, Login, Refresh & Profile (/auth/*)',
                active: true,
              },
              {
                name: 'Email OTP Verify & Resend (/auth/verify-otp/, /resend-otp/)',
                active: true,
              },
              {
                name: 'Password Reset OTP Flow (/auth/password/*)',
                active: true,
              },
              {
                name: 'Authenticated User Listing (/auth/users/)',
                active: true,
              },
              {
                name: 'Organizations Namespace (/api/v1/organizations/)',
                active: false,
              },
              {
                name: 'Examinations, Grading & Results APIs',
                active: false,
              },
            ].map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-4 py-1.5 border-b border-[#E5E0D8]/60 last:border-b-0"
              >
                <span className="text-[#171717]">{item.name}</span>
                {item.active ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Active</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C94F0A] whitespace-nowrap shrink-0">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pending</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <AwaitingApiNotice
          title="Organization & Examination Modules Pending"
          description="Authentication, OTP, password reset, and user listing are live. The /api/v1/organizations/ namespace is mounted with no HTTP routes yet, and examination/grading APIs are pending."
          plannedItems={[
            'Branch, Course & ClassGroup endpoints',
            'Student & Teacher enrollment assignment',
            'Examination management & publishing',
            'Server-side logout endpoint',
          ]}
        />
      </div>
    </div>
  );
}
