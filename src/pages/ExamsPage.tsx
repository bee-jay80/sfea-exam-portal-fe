import { useState } from 'react';
import { ClipboardList, Code2, Eye, FileText, Lock, Timer } from 'lucide-react';
import { AwaitingApiNotice } from '../components/AwaitingApiNotice';
import { useAuth } from '../context/AuthContext';
import { getRoleLabel } from '../utils/formatters';

type StudentExamCategory =
  | 'available'
  | 'upcoming'
  | 'in_progress'
  | 'completed'
  | 'locked';

type QuestionPreviewType =
  | 'mcq'
  | 'boolean'
  | 'short'
  | 'long'
  | 'programming';

const STUDENT_CATEGORIES: Array<{ id: StudentExamCategory; label: string }> = [
  { id: 'available', label: 'Available' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'locked', label: 'Locked / Unavailable' },
];

export function ExamsPage() {
  const { user } = useAuth();
  const [studentCategory, setStudentCategory] =
    useState<StudentExamCategory>('available');
  const [previewType, setPreviewType] = useState<QuestionPreviewType>('mcq');
  const [showRunnerPreview, setShowRunnerPreview] = useState(false);

  if (!user) return null;

  const isStudent = user.role === 'student';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
            Examinations Workspace
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
            {isStudent
              ? 'View examinations authorised for your division and academic category.'
              : `${getRoleLabel(
                  user.role
                )} examination authoring, scheduling, and submission oversight.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRunnerPreview((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#FFF1E7] text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Eye className="w-3.5 h-3.5 text-[#C94F0A]" aria-hidden="true" />
          <span>
            {showRunnerPreview
              ? 'Hide Question Format Preview'
              : 'Preview Question Formats'}
          </span>
        </button>
      </div>

      {isStudent ? (
        <section className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter examinations by status"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3F0] rounded-lg"
            >
              {STUDENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={studentCategory === cat.id}
                  onClick={() => setStudentCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    studentCategory === cat.id
                      ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                      : 'text-[#5C5852] hover:text-[#171717]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-[#5C5852]">
              Division isolation enforced by backend
            </span>
          </div>

          <div className="p-10 text-center max-w-xl mx-auto">
            {studentCategory === 'locked' ? (
              <Lock
                className="w-8 h-8 text-[#8C867E] mx-auto"
                aria-hidden="true"
              />
            ) : (
              <ClipboardList
                className="w-8 h-8 text-[#C94F0A] mx-auto"
                aria-hidden="true"
              />
            )}
            <h2 className="mt-3 font-display text-lg font-semibold text-[#171717]">
              No {studentCategory.replace('_', ' ')} examinations loaded
            </h2>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              The student examination endpoints (
              <span className="font-mono text-xs text-[#171717]">
                /api/v1/student/examinations/
              </span>
              ) are not yet registered in the active backend. No sample exams or
              scores are fabricated here.
            </p>
          </div>
        </section>
      ) : (
        <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8">
          <div className="max-w-2xl">
            <ClipboardList
              className="w-6 h-6 text-[#C94F0A]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-xl font-semibold text-[#171717]">
              Examination Management & Builder
            </h2>
            <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
              Once examination endpoints (
              <span className="font-mono text-xs text-[#171717]">
                /api/v1/examinations/
              </span>
              ) are deployed, {getRoleLabel(user.role).toLowerCase()} accounts
              will manage draft creation, availability windows, division/class
              assignments, and live submissions from this workspace.
            </p>
          </div>
        </section>
      )}

      {showRunnerPreview && (
        <section
          aria-label="Examination question types UI preview"
          className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
            <div>
              <p className="text-xs font-medium text-[#C94F0A]">
                Interface Layout Preview (Non-Submitting)
              </p>
              <h2 className="mt-0.5 font-display text-lg font-semibold text-[#171717]">
                Supported TDD Question Formats
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3F0] rounded-lg">
              {(
                [
                  { id: 'mcq', label: 'Multiple Choice' },
                  { id: 'boolean', label: 'True / False' },
                  { id: 'short', label: 'Short Answer' },
                  { id: 'long', label: 'Long Answer' },
                  { id: 'programming', label: 'Programming' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPreviewType(tab.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    previewType === tab.id
                      ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                      : 'text-[#5C5852] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#F5F3F0] border border-[#E5E0D8] space-y-4">
            <div className="flex items-center justify-between text-xs text-[#5C5852]">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#C94F0A]" aria-hidden="true" />
                <span>UI Structure Preview</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Backend deadline authoritative</span>
              </span>
            </div>

            {previewType === 'mcq' && (
              <p className="text-sm text-[#171717]">
                Multiple Choice items display single-select answer options with
                backend-confirmed save status before proceeding. Correct keys
                are never sent to student clients.
              </p>
            )}
            {previewType === 'boolean' && (
              <p className="text-sm text-[#171717]">
                True / False items support instant two-choice selection and
                automatic objective grading after submission.
              </p>
            )}
            {previewType === 'short' && (
              <p className="text-sm text-[#171717]">
                Short Answer items provide a single-line or concise text field
                routed to manual teacher grading queues.
              </p>
            )}
            {previewType === 'long' && (
              <p className="text-sm text-[#171717]">
                Long Answer items render an expanded structured essay input for
                detailed responses graded against question mark allocations.
              </p>
            )}
            {previewType === 'programming' && (
              <div className="space-y-2 text-sm text-[#171717]">
                <p className="inline-flex items-center gap-2 font-medium">
                  <Code2 className="w-4 h-4 text-[#C94F0A]" aria-hidden="true" />
                  <span>Programming Question Runner</span>
                </p>
                <p className="text-xs text-[#5C5852] leading-relaxed">
                  Includes language selector, code editor workspace, Run Code
                  execution feedback via isolated execution jobs, and Submit
                  Code without exposing hidden test cases.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      <AwaitingApiNotice
        title="Examination REST Endpoints Pending Backend Deployment"
        description="Only the authentication, OTP, password reset, and user listing routes from the backend PDF are currently active. Examination workflows listed in the TDD will connect once implemented."
        plannedItems={[
          'Examination creation, publish & archive',
          'Question bank & programming test cases',
          'Student attempt start & answer autosave',
          'Server deadline enforcement & submission',
        ]}
      />
    </div>
  );
}
