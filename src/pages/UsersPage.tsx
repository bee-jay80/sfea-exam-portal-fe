import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  ShieldAlert,
  Users as UsersIcon,
} from 'lucide-react';
import { parseApiError } from '../services/api';
import { authService } from '../services/authService';
import {
  PaginatedResponse,
  ParsedApiError,
  User,
  UserRole,
} from '../types/auth';
import {
  formatIsoDate,
  getRoleLabel,
  getUserDisplayName,
} from '../utils/formatters';

const PAGE_SIZE = 20;
const ROLE_FILTERS: Array<{ value: 'all' | UserRole; label: string }> = [
  { value: 'all', label: 'All Roles' },
  { value: 'student', label: 'Students' },
  { value: 'teacher', label: 'Teachers' },
  { value: 'instructor', label: 'Instructors' },
  { value: 'admin', label: 'Admins' },
];

export function UsersPage() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<PaginatedResponse<User> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ParsedApiError | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  const fetchUsers = useCallback(async (targetPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.listUsers(targetPage);
      setData(response);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers(page);
  }, [fetchUsers, page]);

  const filteredResults = useMemo(() => {
    const rows = data?.results ?? [];
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (!q) return true;
      const fullName = `${u.first_name} ${u.last_name}`.toLowerCase();
      return (
        u.email.toLowerCase().includes(q) ||
        fullName.includes(q) ||
        (u.phone_number || '').toLowerCase().includes(q)
      );
    });
  }, [data, roleFilter, searchQuery]);

  const totalPages = data ? Math.max(1, Math.ceil(data.count / PAGE_SIZE)) : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            User Directory
          </h1>
          <p className="mt-1.5 text-sm text-[#5C5852]">
            Registered accounts retrieved from{' '}
            <span className="font-mono text-xs text-[#171717]">
              GET /api/v1/auth/users/
            </span>{' '}
            (20 accounts per page).
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchUsers(page)}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] text-sm font-medium text-[#171717] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RefreshCw
            className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>Refresh List</span>
        </button>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E5E0D8] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="w-4 h-4 text-[#5C5852] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter loaded page by name, email, or phone"
              aria-label="Filter loaded page results"
              className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#D9D3CA] bg-white text-sm text-[#171717] placeholder:text-[#8C867E] focus:outline-none focus:ring-2 focus:ring-[#C94F0A]/20 focus:border-[#C94F0A]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter current page by role"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3F0] rounded-lg"
          >
            {ROLE_FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setRoleFilter(item.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  roleFilter === item.value
                    ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                    : 'text-[#5C5852] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="p-6 space-y-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-10 bg-[#F5F3F0] rounded-lg animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="p-6">
            <div
              role="alert"
              className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-800"
            >
              <AlertCircle
                className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="font-semibold text-red-900">
                  {error.status === 403
                    ? 'Permission required to list users'
                    : 'Unable to load user directory'}
                </p>
                <p className="mt-1">{error.message}</p>
                <button
                  type="button"
                  onClick={() => fetchUsers(page)}
                  className="mt-3 px-3.5 py-1.5 rounded-lg bg-white border border-red-300 text-xs font-semibold text-red-900 hover:bg-red-100 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && data && filteredResults.length === 0 && (
          <div className="p-12 text-center">
            <UsersIcon
              className="w-8 h-8 text-[#8C867E] mx-auto"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-display text-base font-semibold text-[#171717]">
              No matching accounts on page {page}
            </h2>
            <p className="mt-1 text-sm text-[#5C5852]">
              {data.results.length === 0
                ? 'The backend returned no registered accounts for this page.'
                : 'Clear or adjust your filter criteria to view the loaded accounts.'}
            </p>
            {(searchQuery || roleFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRoleFilter('all');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold hover:bg-[#2E2D2B] transition-colors"
              >
                Reset Page Filters
              </button>
            )}
          </div>
        )}

        {!loading && !error && data && filteredResults.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5E0D8] bg-[#F5F3F0]/60 text-xs font-medium text-[#5C5852]">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Account Status</th>
                  <th className="py-3 px-5 text-right">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8]">
                {filteredResults.map((u) => (
                  <tr key={u.id} className="hover:bg-[#F5F3F0]/50">
                    <td className="py-3 px-5 font-medium text-[#171717] whitespace-nowrap">
                      {getUserDisplayName(u)}
                    </td>
                    <td className="py-3 px-4 text-[#5C5852] whitespace-nowrap">
                      {u.email}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums text-[#5C5852] whitespace-nowrap">
                      {u.phone_number || '—'}
                    </td>
                    <td className="py-3 px-4 text-[#171717] whitespace-nowrap">
                      <span>{getRoleLabel(u.role)}</span>
                      {u.is_staff && (
                        <span className="text-xs text-[#C94F0A]"> · Staff</span>
                      )}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {u.is_active ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>Active</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800">
                          <ShieldAlert
                            className="w-3.5 h-3.5 text-amber-700"
                            aria-hidden="true"
                          />
                          <span>Inactive</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-5 text-right font-mono text-xs tabular-nums text-[#5C5852] whitespace-nowrap">
                      {formatIsoDate(u.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && data && (
          <div className="px-5 py-4 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5C5852]">
            <div className="font-mono tabular-nums">
              Showing {filteredResults.length} of {data.results.length} on page{' '}
              {page} · Total registered: {data.count}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!data.previous || page <= 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] disabled:opacity-45 disabled:cursor-not-allowed text-xs font-medium text-[#171717] whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="px-2 font-mono tabular-nums text-[#171717]">
                Page {page} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.next}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] disabled:opacity-45 disabled:cursor-not-allowed text-xs font-medium text-[#171717] whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
