import { ClipboardList } from 'lucide-react';
import { AwaitingApiNotice } from '../components/AwaitingApiNotice';
import { useAuth } from '../context/AuthContext';
import { getRoleLabel } from '../utils/formatters';

export function ExamsPage() {
  const { user } = useAuth();
  if (!user) return null;

  const roleFeatures: Record<typeof user.role, string[]> = {
    student: [
      'Scheduled examination lobby & countdowns',
      'Timed question runner & answer submission',
      'Automated grading & published result transcripts',
    ],
    teacher: [
      'Examination creation & editing studio',
      'Question bank authoring & rubric assignment',
      'Automated grading review & manual result release',
    ],
    instructor: [
      'Course-aligned assessment scheduling',
      'Question bank calibration & evaluation workflows',
      'Cohort submission analytics & score publication',
    ],
    admin: [
      'Academy-wide examination scheduling oversight',
      'Exam publication governance & audit trail',
      'Cross-branch assessment readiness & reporting',
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight">
          Examinations Workspace
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#5C5852]">
          Prepared {getRoleLabel(user.role).toLowerCase()} examination module for
          Sound Foundation Edtech Academy.
        </p>
      </div>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-8">
        <div className="max-w-2xl">
          <ClipboardList
            className="w-6 h-6 text-[#C94F0A]"
            aria-hidden="true"
          />
          <h2 className="mt-4 font-display text-xl font-semibold text-[#171717]">
            Examination Management Engine
          </h2>
          <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
            No sample exams, dummy questions, or simulated scores are displayed
            here because the examination REST endpoints are not yet implemented
            in the backend API. Once backend routes are published, this module
            will activate live examination workflows for your role.
          </p>
        </div>
      </section>

      <AwaitingApiNotice
        title={`${getRoleLabel(user.role)} Examination Capabilities Pending Backend API`}
        description="The backend currently exposes authentication and user management routes only. The following examination workflows are reserved for the next backend release:"
        plannedItems={roleFeatures[user.role]}
      />
    </div>
  );
}
