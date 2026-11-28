import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  RefreshCw,
  Users,
} from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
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
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Administration · {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Manage registered academy accounts and track backend module
            rollout.
          </p>
        </div>

        <Link
          to="/users"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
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
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#AD4207] whitespace-nowrap"
            >
              View All
            </Link>
          </div>
        </div>

        {loading && (
          <div className="py-8 space-y-3">
            <div className="h-4 w-48 bg-[#F5F3F0] rounded animate-pulse" />
            <div className="h-10 w-full bg-[#F5F3F0] rounded animate-pulse" />
            <div className="h-10 w-full bg-[#F5F3F0] rounded animate-pulse" />
          </div>
        )}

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
              <div className="p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]">
                <dt className="text-xs text-[#5C5852]">Total Accounts</dt>
                <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#171717]">
                  {usersData.count}
                </dd>
              </div>
              {(['student', 'teacher', 'instructor', 'admin'] as const).map(
                (r) => (
                  <div
                    key={r}
                    className="p-3.5 rounded-lg bg-white border border-[#E5E0D8]"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6">
          <Building2 className="w-5 h-5 text-[#171717]" aria-hidden="true" />
          <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
            Institutional Models Ready for API Exposure
          </h3>
          <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
            Backend Django models including Branch, Course, ClassGroup,
            StudentProfile, TeacherProfile, ClassEnrollment, and
            TeacherAssignment exist in source and await REST routes.
          </p>
          <Link
            to="/academics"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C94F0A] hover:text-[#AD4207]"
          >
            <span>Inspect Planned Modules</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <AwaitingApiNotice
          title="Examination & Organization Endpoints Pending"
          description="Admin authentication and paginated user listing are active. Branch, course, enrollment, and examination management routes remain unimplemented on the backend."
          plannedItems={[
            'Branch, Course & ClassGroup CRUD',
            'ClassEnrollment & TeacherAssignment',
            'Exam authoring & scheduling administration',
            'Logout & password reset endpoints',
          ]}
        />
      </div>
    </div>
  );
}
