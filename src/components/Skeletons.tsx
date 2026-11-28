import React from 'react';

interface SkeletonBlockProps {
  className?: string;
}

export function SkeletonBlock({ className = '' }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`bg-[#EAE5DD] rounded-md animate-pulse ${className}`}
    />
  );
}

/**
 * Full-viewport skeleton mirroring DashboardLayout + AccountSummaryCard + 3-column dashboard cards.
 * Used during initial session restoration on protected routes.
 */
export function DashboardShellSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading portal workspace"
      aria-busy="true"
      className="min-h-screen bg-[#F5F3F0] text-[#171717] flex"
    >
      {/* Desktop Sidebar Skeleton */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#E5E0D8] flex-col shrink-0">
        <div className="px-4 py-4 border-b border-[#E5E0D8] flex items-center justify-between gap-2 min-h-[65px]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] shrink-0" />
            <SkeletonBlock className="h-4 w-24" />
          </div>
          <SkeletonBlock className="h-6 w-6 rounded-lg" />
        </div>

        <div className="flex-1 px-3 py-5 space-y-2">
          <div className="px-3 py-2.5 rounded-lg bg-[#FFF1E7]/70 flex items-center gap-3">
            <SkeletonBlock className="h-4 w-4 shrink-0 bg-[#F2C9AF]" />
            <SkeletonBlock className="h-3.5 w-24 bg-[#F2C9AF]" />
          </div>
          {[28, 24, 32, 24, 28].map((w, idx) => (
            <div
              key={idx}
              className="px-3 py-2.5 rounded-lg flex items-center gap-3"
            >
              <SkeletonBlock className="h-4 w-4 shrink-0" />
              <SkeletonBlock
                className={`h-3.5 ${
                  w === 24 ? 'w-24' : w === 28 ? 'w-28' : 'w-32'
                }`}
              />
            </div>
          ))}

          <div className="pt-4 mt-4 border-t border-[#E5E0D8]">
            <div className="px-3 py-2.5 rounded-lg flex items-center gap-3">
              <SkeletonBlock className="h-4 w-4 shrink-0" />
              <SkeletonBlock className="h-3.5 w-24" />
            </div>
          </div>
        </div>

        <div className="p-3.5 border-t border-[#E5E0D8] space-y-3">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="w-9 h-9 rounded-lg shrink-0" />
            <div className="flex-1 space-y-1.5">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3 w-16" />
            </div>
          </div>
          <SkeletonBlock className="h-8 w-full rounded-lg" />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Skeleton (matches h-[65px]) */}
        <header className="bg-white border-b border-[#E5E0D8] px-4 sm:px-8 h-[65px] flex items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-4 w-32 hidden sm:block" />
            <SkeletonBlock className="h-4 w-24" />
          </div>
          <SkeletonBlock className="h-8 w-24 rounded-lg" />
        </header>

        {/* Main Content Viewport Skeleton */}
        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <SkeletonBlock className="h-3 w-36 bg-[#F2C9AF]" />
              <SkeletonBlock className="h-8 w-64 sm:w-80" />
              <SkeletonBlock className="h-4 w-72 sm:w-96" />
            </div>
            <SkeletonBlock className="h-10 w-40 rounded-lg shrink-0" />
          </div>

          {/* AccountSummaryCard Skeleton */}
          <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
              <div className="space-y-2">
                <SkeletonBlock className="h-3 w-28 bg-[#F2C9AF]" />
                <SkeletonBlock className="h-6 w-48" />
                <SkeletonBlock className="h-4 w-56" />
              </div>
              <SkeletonBlock className="h-8 w-36 rounded-lg" />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="space-y-2">
                  <SkeletonBlock className="h-3 w-24" />
                  <SkeletonBlock className="h-4 w-32" />
                </div>
              ))}
            </div>
          </section>

          {/* 3-Column Feature Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4"
              >
                <SkeletonBlock className="h-5 w-5 rounded" />
                <SkeletonBlock className="h-5 w-44" />
                <div className="space-y-2">
                  <SkeletonBlock className="h-3.5 w-full" />
                  <SkeletonBlock className="h-3.5 w-5/6" />
                </div>
                <div className="pt-4 border-t border-[#E5E0D8]">
                  <SkeletonBlock className="h-3.5 w-32" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Matches AdminDashboard's Registered Users Overview KPI grid + 5-row summary table.
 */
export function AdminUsersOverviewSkeleton() {
  return (
    <div className="mt-5 space-y-6" aria-busy="true" aria-label="Loading users overview">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="p-3.5 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] space-y-2">
          <SkeletonBlock className="h-3 w-24 bg-[#F2C9AF]" />
          <SkeletonBlock className="h-7 w-12 bg-[#F2C9AF]" />
        </div>
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8] space-y-2"
          >
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-7 w-10" />
          </div>
        ))}
      </div>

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
            {Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx}>
                <td className="py-3 pr-4">
                  <SkeletonBlock className="h-4 w-32" />
                </td>
                <td className="py-3 px-4">
                  <SkeletonBlock className="h-4 w-44" />
                </td>
                <td className="py-3 px-4">
                  <SkeletonBlock className="h-4 w-20" />
                </td>
                <td className="py-3 px-4">
                  <SkeletonBlock className="h-4 w-16" />
                </td>
                <td className="py-3 pl-4">
                  <SkeletonBlock className="h-3.5 w-24 ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Matches UsersPage's 6-column paginated table and pagination footer.
 */
export function UsersTableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading user directory">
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
            {Array.from({ length: rows }).map((_, idx) => (
              <tr key={idx}>
                <td className="py-3.5 px-5">
                  <SkeletonBlock className="h-4 w-32" />
                </td>
                <td className="py-3.5 px-4">
                  <SkeletonBlock className="h-4 w-48" />
                </td>
                <td className="py-3.5 px-4">
                  <SkeletonBlock className="h-3.5 w-24" />
                </td>
                <td className="py-3.5 px-4">
                  <SkeletonBlock className="h-4 w-20" />
                </td>
                <td className="py-3.5 px-4">
                  <SkeletonBlock className="h-4 w-16" />
                </td>
                <td className="py-3.5 px-5">
                  <SkeletonBlock className="h-3.5 w-24 ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-4 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SkeletonBlock className="h-3.5 w-56" />
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-7 w-20 rounded-lg" />
          <SkeletonBlock className="h-4 w-16" />
          <SkeletonBlock className="h-7 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
