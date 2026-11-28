import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardCheck, FileText } from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { User } from '../../types/auth';
import { getUserDisplayName } from '../../utils/formatters';

export function StudentDashboard({ user }: { user: User }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Welcome, {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Student examination workspace and enrolled course overview.
          </p>
        </div>

        <Link
          to="/exams"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Examinations Workspace</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <ClipboardCheck
              className="w-5 h-5 text-[#C94F0A]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Scheduled Examinations
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Upcoming exam sessions, time windows, and live test participation
              will appear here once student exam endpoints are active.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#AD4207] inline-flex items-center gap-1"
            >
              <span>Inspect Exam Module</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <BookOpen className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Enrolled Courses & Classes
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Your active class groups and course enrollments (linked to
              StudentProfile and ClassEnrollment models) await REST exposure.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Academic Structure</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <FileText className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Published Results
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Submitted attempt transcripts, automated grading breakdowns, and
              score releases will render directly from the backend results API.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <span className="text-xs text-[#5C5852]">
              No fabricated scores displayed
            </span>
          </div>
        </div>
      </div>

      <AwaitingApiNotice
        title="Student Assessment & Enrollment Endpoints Pending"
        description="Authentication and profile verification are live. Student-specific examination participation, grading, and enrollment records are awaiting backend REST endpoints."
        plannedItems={[
          'Scheduled exam sessions & participation',
          'Answer submission & automated grading',
          'Result publication & transcripts',
          'StudentProfile & ClassEnrollment feeds',
        ]}
      />
    </div>
  );
}
