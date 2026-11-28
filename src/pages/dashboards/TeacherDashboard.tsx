import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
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
          <p className="text-xs font-medium text-[#C94F0A]">
            Teacher Assessment Portal
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Welcome, {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Author examinations, review student submissions, grade written
            answers, and publish verified results.
          </p>
        </div>

        <Link
          to="/exams"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Examination Builder</span>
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
              Examination Creation & Builder
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Build draft examinations supporting Multiple Choice, True/False,
              Short Answer, Long Answer, and Programming questions.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#A83F06] inline-flex items-center gap-1"
            >
              <span>Inspect Exam Studio</span>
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
              Submissions & Manual Grading
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Review automatic objective scoring, grade written essays within
              question mark limits, and publish cohort results.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/results"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>Open Results & Grading</span>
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
              Assigned Classes & Divisions
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Class rosters and course allocations mapped across JAMB/WAEC and
              Technology cohorts await organizations API exposure.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Division Structure</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#E5E0D8]">
          <Award className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#171717]">
            Controlled Result Publication Lifecycle
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-center">
          {[
            'NOT_STARTED',
            'IN_PROGRESS',
            'SUBMITTED',
            'PENDING_GRADING',
            'GRADED',
            'REVIEWED',
            'PUBLISHED',
          ].map((stage, i) => (
            <div
              key={stage}
              className={`p-3 rounded-lg border text-xs ${
                stage === 'PUBLISHED'
                  ? 'bg-[#FFF1E7] border-[#F2C9AF] text-[#C94F0A]'
                  : 'bg-[#F5F3F0] border-[#E5E0D8] text-[#171717]'
              }`}
            >
              <span className="block font-mono text-[10px] text-[#5C5852] tabular-nums">
                0{i + 1}
              </span>
              <span className="mt-1 block font-mono font-semibold break-all">
                {stage}
              </span>
            </div>
          ))}
        </div>
      </section>

      <AwaitingApiNotice
        title="Teacher Examination & Grading APIs Pending"
        description="Your teacher session is authenticated. Examination authoring, submission grading, and result publication endpoints from the TDD have not yet been registered in the active backend."
        plannedItems={[
          'GET/POST /api/v1/examinations/',
          'POST /api/v1/examinations/{id}/questions/',
          'PATCH /api/v1/teacher/answers/{id}/grade/',
          'POST /api/v1/teacher/examinations/{id}/publish-results/',
        ]}
      />
    </div>
  );
}
