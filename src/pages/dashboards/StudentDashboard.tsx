import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Code2,
  ShieldCheck,
} from 'lucide-react';
import { AccountSummaryCard } from '../../components/AccountSummaryCard';
import { AwaitingApiNotice } from '../../components/AwaitingApiNotice';
import { User } from '../../types/auth';
import { getUserDisplayName } from '../../utils/formatters';

export function StudentDashboard({ user }: { user: User }) {
  const [divisionView, setDivisionView] = useState<'academic' | 'tech'>(
    'academic'
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#C94F0A]">
            Student Learning Portal
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Welcome, {getUserDisplayName(user)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            Access your assigned examinations, submission status, and published
            academic results.
          </p>
        </div>

        <Link
          to="/exams"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>My Examinations</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <AccountSummaryCard user={user} />

      {/* Academic Division Architecture */}
      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              Learning Divisions & Track Isolation
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5852]">
              JAMB/WAEC candidates and Technology trainees receive separate
              examination feeds once organization & student endpoints are live.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Inspect academy divisions"
            className="inline-flex items-center gap-1 p-1 bg-[#F5F3F0] rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={divisionView === 'academic'}
              onClick={() => setDivisionView('academic')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                divisionView === 'academic'
                  ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                  : 'text-[#5C5852] hover:text-[#171717]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C94F0A]" aria-hidden="true" />
              <span>JAMB / WAEC</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={divisionView === 'tech'}
              onClick={() => setDivisionView('tech')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                divisionView === 'tech'
                  ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                  : 'text-[#5C5852] hover:text-[#171717]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-[#C94F0A]" aria-hidden="true" />
              <span>Technology Tracks</span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          {divisionView === 'academic' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Science', 'Commercial', 'Arts'].map((cat) => (
                <div
                  key={cat}
                  className="p-4 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]"
                >
                  <p className="font-display text-sm font-semibold text-[#171717]">
                    {cat} Category
                  </p>
                  <p className="mt-1 text-xs text-[#5C5852]">
                    JAMB & WAEC subject examinations scoped strictly to{' '}
                    {cat.toLowerCase()} enrollments.
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {[
                'Frontend Web Development',
                'Backend Web Development',
                'Web / Product Design (UI/UX)',
                'Cybersecurity',
                'Data Analysis',
                'Digital Marketing',
              ].map((track) => (
                <div
                  key={track}
                  className="p-3.5 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]"
                >
                  <p className="font-display text-sm font-semibold text-[#171717]">
                    {track}
                  </p>
                  <p className="mt-1 text-xs text-[#5C5852]">
                    Cohort-isolated assessments & practical tasks.
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <ClipboardCheck
              className="w-5 h-5 text-[#C94F0A]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Assigned Examinations
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Available, upcoming, in-progress, and completed exams authorised
              for your account will load here.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/exams"
              className="text-xs font-semibold text-[#C94F0A] hover:text-[#A83F06] inline-flex items-center gap-1"
            >
              <span>Open Examinations</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <Award className="w-5 h-5 text-[#171717]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Published Results
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Official scores, percentages, and instructor feedback appear only
              after results reach the Published state.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/results"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>View Results Portal</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <ShieldCheck
              className="w-5 h-5 text-[#171717]"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#171717]">
              Division & Enrollment
            </h3>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              The backend organizations namespace is mounted and awaits REST
              endpoints for branch, class, and track assignment.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-[#E5E0D8]">
            <Link
              to="/academics"
              className="text-xs font-semibold text-[#171717] hover:text-[#C94F0A] inline-flex items-center gap-1"
            >
              <span>Inspect Division Info</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <AwaitingApiNotice
        title="Student Examination & Organization Endpoints Pending"
        description="Authentication, OTP verification, password reset, and profile validation are active. Student examination taking, results, and /api/v1/organizations/ endpoints are not yet registered in the backend."
        plannedItems={[
          'GET /api/v1/student/examinations/',
          'POST /api/v1/student/examinations/{id}/start/',
          'PUT /api/v1/attempts/{id}/answers/{question_id}/',
          'GET /api/v1/student/results/ (Published only)',
        ]}
      />
    </div>
  );
}
