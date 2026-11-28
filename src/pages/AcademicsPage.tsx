import { BookOpen } from 'lucide-react';
import { AwaitingApiNotice } from '../components/AwaitingApiNotice';
import { useAuth } from '../context/AuthContext';
import { getRoleLabel } from '../utils/formatters';

const PLANNED_MODELS = [
  {
    name: 'Branch',
    purpose: 'Physical or regional Sound Foundation Edtech Academy campuses.',
  },
  {
    name: 'Course',
    purpose: 'Academic subjects, curriculum syllabi, and assessment tracks.',
  },
  {
    name: 'ClassGroup',
    purpose: 'Scheduled student cohorts grouped under branches and courses.',
  },
  {
    name: 'StudentProfile & ClassEnrollment',
    purpose: 'Student academic records and active cohort enrollments.',
  },
  {
    name: 'TeacherProfile & TeacherAssignment',
    purpose: 'Educator profiles and assigned teaching groups.',
  },
];

export function AcademicsPage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
          Academics & Organization Structure
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
          Planned organizational domain models visible to{' '}
          {getRoleLabel(user.role)} accounts once REST API views are connected.
        </p>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E5E0D8] flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              Backend Django Models Awaiting REST Exposure
            </h2>
            <p className="text-xs text-[#5C5852]">
              Defined in the backend source; REST views and serializers are not
              yet published.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E5E0D8]">
          {PLANNED_MODELS.map((model) => (
            <div
              key={model.name}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  {model.name}
                </h3>
                <p className="mt-0.5 text-sm text-[#5C5852]">
                  {model.purpose}
                </p>
              </div>
              <span className="text-xs font-medium text-[#C94F0A] whitespace-nowrap shrink-0">
                Awaiting REST API
              </span>
            </div>
          ))}
        </div>
      </section>

      <AwaitingApiNotice
        title="Organization & Enrollment Endpoints Not Yet Exposed"
        description="To preserve backend accuracy, no mock branches, courses, or enrollments are fabricated in this view."
      />
    </div>
  );
}
