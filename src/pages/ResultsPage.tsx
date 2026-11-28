import { Award, CheckCircle2, Clock } from 'lucide-react';
import { AwaitingApiNotice } from '../components/AwaitingApiNotice';
import { useAuth } from '../context/AuthContext';
import { getRoleLabel } from '../utils/formatters';

const LIFECYCLE_STAGES = [
  {
    code: 'NOT_STARTED',
    description: 'Examination assigned to eligible students but not yet opened.',
  },
  {
    code: 'IN_PROGRESS',
    description: 'Active attempt underway within the backend deadline window.',
  },
  {
    code: 'SUBMITTED',
    description: 'Student answers locked after final submission.',
  },
  {
    code: 'PENDING_GRADING',
    description: 'Written or practical items awaiting teacher mark entry.',
  },
  {
    code: 'GRADED',
    description: 'All question scores calculated and recorded on backend.',
  },
  {
    code: 'REVIEWED',
    description: 'Instructor verification and audit review completed.',
  },
  {
    code: 'PUBLISHED',
    description: 'Officially released and visible to authorised student accounts.',
  },
];

export function ResultsPage() {
  const { user } = useAuth();
  if (!user) return null;

  const isStudent = user.role === 'student';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
          {isStudent ? 'My Results' : 'Results & Grading Lifecycle'}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
          {isStudent
            ? 'Officially published examination results authorised for your student account.'
            : `Result review, manual grading governance, and publication lifecycle for ${getRoleLabel(
                user.role
              ).toLowerCase()} accounts.`}
        </p>
      </div>

      {isStudent ? (
        <section className="bg-white border border-[#E5E0D8] rounded-xl p-10 text-center">
          <Award
            className="w-8 h-8 text-[#C94F0A] mx-auto"
            aria-hidden="true"
          />
          <h2 className="mt-3 font-display text-lg font-semibold text-[#171717]">
            No published results available
          </h2>
          <p className="mt-2 text-sm text-[#5C5852] max-w-lg mx-auto leading-relaxed">
            Students only see results that have reached the{' '}
            <span className="font-mono text-xs text-[#171717]">PUBLISHED</span>{' '}
            state on the backend. Result endpoints (
            <span className="font-mono text-xs text-[#171717]">
              GET /api/v1/student/results/
            </span>
            ) are not yet active in the backend API.
          </p>
        </section>
      ) : (
        <section className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
          <div className="p-6 border-b border-[#E5E0D8] flex items-center gap-3">
            <Award className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#171717]">
                Official Result Publication States
              </h2>
              <p className="text-xs text-[#5C5852]">
                Results are never exposed to students until explicitly moved to
                PUBLISHED.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E5E0D8]">
            {LIFECYCLE_STAGES.map((stage, idx) => (
              <div
                key={stage.code}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#C94F0A] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#171717]">
                      {stage.code}
                    </p>
                    <p className="mt-0.5 text-sm text-[#5C5852]">
                      {stage.description}
                    </p>
                  </div>
                </div>

                {stage.code === 'PUBLISHED' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>Student Visible</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5852] whitespace-nowrap shrink-0">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Internal Only</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <AwaitingApiNotice
        title="Grading & Result Publication Endpoints Pending"
        description="The frontend strictly refuses to fabricate grades or percentages. Live result retrieval and publication actions will activate when the grading and results REST routes are implemented."
        plannedItems={[
          'GET /api/v1/teacher/examinations/{id}/submissions/',
          'PATCH /api/v1/teacher/answers/{id}/grade/',
          'POST /api/v1/teacher/examinations/{id}/publish-results/',
          'GET /api/v1/student/results/',
        ]}
      />
    </div>
  );
}
