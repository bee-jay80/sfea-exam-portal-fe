import { useAuth } from '../context/AuthContext';
import { AdminDashboard } from './dashboards/AdminDashboard';
import { InstructorDashboard } from './dashboards/InstructorDashboard';
import { StudentDashboard } from './dashboards/StudentDashboard';
import { TeacherDashboard } from './dashboards/TeacherDashboard';

export function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case 'student':
      return <StudentDashboard user={user} />;
    case 'teacher':
      return <TeacherDashboard user={user} />;
    case 'instructor':
      return <InstructorDashboard user={user} />;
    case 'admin':
      return <AdminDashboard user={user} />;
    default:
      return <StudentDashboard user={user} />;
  }
}
