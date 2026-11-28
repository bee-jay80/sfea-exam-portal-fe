import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { User } from '../types/auth';
import {
  formatIsoDate,
  getRoleLabel,
  getUserDisplayName,
} from '../utils/formatters';

interface AccountSummaryCardProps {
  user: User;
}

export function AccountSummaryCard({ user }: AccountSummaryCardProps) {
  return (
    <section
      aria-label="Authenticated account summary"
      className="bg-white border border-[#E5E0D8] rounded-xl p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
        <div>
          <p className="text-xs font-medium text-[#C94F0A]">
            {getRoleLabel(user.role)} Account
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#171717]">
            {getUserDisplayName(user)}
          </h2>
          <p className="mt-1 text-sm text-[#5C5852]">{user.email}</p>
        </div>

        <Link
          to="/profile"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#FFF1E7] text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <span>Profile & Security</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <dt className="text-xs text-[#5C5852]">Account Status</dt>
          <dd className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#171717]">
            {user.is_active ? (
              <>
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0"
                  aria-hidden="true"
                />
                <span>Active & Verified</span>
              </>
            ) : (
              <>
                <ShieldAlert
                  className="w-4 h-4 text-amber-700 shrink-0"
                  aria-hidden="true"
                />
                <span>Inactive</span>
              </>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[#5C5852]">Assigned Role</dt>
          <dd className="mt-1.5 text-sm font-medium text-[#171717]">
            {getRoleLabel(user.role)}
            {user.is_staff ? ' · Staff' : ''}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[#5C5852]">Phone Number</dt>
          <dd className="mt-1.5 text-sm font-mono tabular-nums text-[#171717]">
            {user.phone_number || 'Not provided'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[#5C5852]">Registered Since</dt>
          <dd className="mt-1.5 text-sm font-mono tabular-nums text-[#171717]">
            {formatIsoDate(user.created_at)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
