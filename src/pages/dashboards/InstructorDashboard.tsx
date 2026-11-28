import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Layers, Sliders } from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { User } from '../../types/auth';
import { getUserDisplayName } from '../../utils/formatters';

export function InstructorDashboard({ user }: { user: User }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Instructor Studio · {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Coordinate course curriculum, schedule assessments, and oversee
            practical evaluation standards.
          </p>
        </div>

        <Link
          to="/academics"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#AD4207] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Curriculum & Courses</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <Layers className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Course Curriculum
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Manage course syllabi, module coverage, and cohort alignment
              across academy branches once Course API routes go live.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#AD4207] inline-flex items-center gap-1"
            >
              <span>Inspect Curriculum Module</span>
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
              Coordinate examination windows, duration limits, and proctoring
              configurations for instructor-led cohorts.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Examinations Module</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <Sliders className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Question Bank Calibration
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Maintain standardized question banks and rubric criteria aligned
              with academy examination standards.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <span className="text-xs text-[#5C5852]">
              Awaiting question bank endpoints
            </span>
          </div>
        </div>
      </div>

      <AwaitingApiNotice
        title="Instructor Course & Assessment APIs Pending"
        description="Your instructor session is authenticated via JWT. Course management, scheduling, and question bank endpoints have not yet been exposed by the backend."
        plannedItems={[
          'Course & Branch curriculum management',
          'Question bank authoring & calibration',
          'Cohort exam scheduling windows',
          'Instructor evaluation & grading workflows',
        ]}
      />
    </div>
  );
}
