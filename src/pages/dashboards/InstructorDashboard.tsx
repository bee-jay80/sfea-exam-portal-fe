import { Link } from 'react-router-dom';
import { ArrowRight, Award, CalendarClock, Layers, Sliders } from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { User } from '../../types/auth';
import { getUserDisplayName } from '../../utils/formatters';

export function InstructorDashboard({ user }: { user: User }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#C94F0A]">
            Instructor Curriculum & Assessment Studio
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Welcome, {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Coordinate technology and academic tracks, schedule cohort
            assessments, and calibrate grading standards.
          </p>
        </div>

        <Link
          to="/academics"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Tracks & Curriculum</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <Layers className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Track & Course Curriculum
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Manage syllabi across Frontend, Backend, UI/UX, Cybersecurity,
              Data Analysis, Digital Marketing, or JAMB/WAEC categories.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#A83F06] inline-flex items-center gap-1"
            >
              <span>Inspect Division Structure</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <CalendarClock
              className="w-5 h-5 text-[#171717]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Assessment Scheduling
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Configure assessment windows, duration limits, and coding
              question execution settings for enrolled cohorts.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>Open Examinations Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <Sliders className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Grading & Result Release
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Review submissions, score practical and written tasks, and publish
              finalised outcomes per cohort.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/results"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Results & Grading</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-[#E5E0D8]">
          <Award className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#171717]">
            Supported Question & Execution Formats (Planned)
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            'Multiple Choice',
            'True / False',
            'Short Answer',
            'Long Answer',
            'Programming Code',
          ].map((type) => (
            <div
              key={type}
              className="p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8] text-sm font-medium text-[#171717]"
            >
              {type}
            </div>
          ))}
        </div>
      </section>

      <AwaitingApiNotice
        title="Instructor Course & Assessment APIs Pending"
        description="Your instructor session is authenticated via JWT. Course management, question banks, and grading endpoints are not yet exposed by the backend."
        plannedItems={[
          'Course & Track management (/api/v1/organizations/)',
          'Question bank & programming test-case config',
          'Cohort exam scheduling windows',
          'Instructor grading & result publication',
        ]}
      />
    </div>
  );
}
