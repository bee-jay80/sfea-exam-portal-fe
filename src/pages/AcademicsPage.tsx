import { BookOpen, Code2, ShieldCheck } from 'lucide-react';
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
    purpose:
      'Academic subjects (JAMB/WAEC) and Technology Training tracks kept strictly separated.',
  },
  {
    name: 'ClassGroup',
    purpose: 'Scheduled student cohorts grouped under branches and divisions.',
  },
  {
    name: 'StudentProfile & ClassEnrollment',
    purpose:
      'Student programme assignments ensuring JAMB/WAEC and Technology exams stay isolated.',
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
          Divisions & Academic Structure
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
          SFEA division separation and backend organizational readiness for{' '}
          {getRoleLabel(user.role)} accounts.
        </p>
      </div>

      {/* Division Isolation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              JAMB & WAEC Academic Division
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
            Prepares secondary and post-secondary candidates across three
            structured academic categories:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[#171717]">
            <li className="p-3 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]">
              Science (Mathematics, Physics, Chemistry, Biology, English)
            </li>
            <li className="p-3 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]">
              Commercial (Accounting, Commerce, Economics, Mathematics, English)
            </li>
            <li className="p-3 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]">
              Arts (Literature, Government, CRS/IRS, History, English)
            </li>
          </ul>
        </section>

        <section className="bg-white border border-[#E5E0D8] rounded-xl p-6">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              Technology Training Division
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
            Six applied technology tracks with dedicated assessments and
            practical coding tasks:
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#171717]">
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
                className="p-3 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]"
              >
                {track}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E5E0D8] flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#C94F0A]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[#171717]">
              Organizations Namespace Status (/api/v1/organizations/)
            </h2>
            <p className="text-xs text-[#5C5852]">
              Mounted in backend URLs, currently defines no HTTP endpoints in
              apps/organizations/urls.py.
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
                Awaiting REST Endpoints
              </span>
            </div>
          ))}
        </div>
      </section>

      <AwaitingApiNotice
        title="No Organization Endpoints Active Yet"
        description="Per the backend API documentation, /api/v1/organizations/ is mounted without route declarations. No branches, courses, or class enrollments are fabricated here."
      />
    </div>
  );
}
