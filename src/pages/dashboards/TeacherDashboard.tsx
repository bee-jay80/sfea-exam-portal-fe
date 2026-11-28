import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckSquare,
  ClipboardList,
  GraduationCap,
} from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { User } from '../../types/auth';
import { getUserDisplayName } from '../../utils/formatters';

export function TeacherDashboard({ user }: { user: User }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Teacher Workspace · {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Manage assigned classes, draft examination questions, and review
            student grading queues.
          </p>
        </div>

        <Link
          to="/exams"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Examination Studio</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <ClipboardList
              className="w-5 h-5 text-[#C94F0A]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Exam Authoring & Questions
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Create examinations, author question banks, and configure grading
              weights once the examination management API routes are deployed.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#AD4207] inline-flex items-center gap-1"
            >
              <span>Open Examination Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <GraduationCap
              className="w-5 h-5 text-[#171717]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Assigned Classes
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Class rosters and course allocations mapped through
              TeacherProfile and TeacherAssignment models will appear here.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Academic Models</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <CheckSquare
              className="w-5 h-5 text-[#171717]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Grading & Result Review
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Automated grading verification and manual result publication
              controls will connect to the grading API upon implementation.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <span className="text-xs text-[#5C5852]">
              Awaiting teacher dashboard endpoints
            </span>
          </div>
        </div>
      </div>

      <AwaitingApiNotice
        title="Teacher Dashboard & Grading APIs Pending"
        description="Your teacher authentication session is verified. Class assignments, exam creation, and grading queues are ready to bind as soon as backend REST endpoints are exposed."
        plannedItems={[
          'TeacherProfile & TeacherAssignment views',
          'Examination creation & question management',
          'Exam scheduling per ClassGroup',
          'Grading review & result publication',
        ]}
      />
    </div>
  );
}
