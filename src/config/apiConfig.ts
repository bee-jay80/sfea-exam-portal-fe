export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:8000/api/v1';

export const API_DOCS_URL =
  (import.meta.env.VITE_API_DOCS_URL as string | undefined) ||
  'http://localhost:8000/api/docs/';

export const ROLE_META: Record<
  'student' | 'teacher' | 'instructor' | 'admin',
  { label: string; summary: string }
> = {
  student: {
    label: 'Student',
    summary: 'Examinee access for scheduled assessments and academic records',
  },
  teacher: {
    label: 'Teacher',
    summary: 'Classroom instruction, assessment oversight, and grading workspace',
  },
  instructor: {
    label: 'Instructor',
    summary: 'Curriculum delivery, course modules, and practical evaluation',
  },
  admin: {
    label: 'Administrator',
    summary: 'Academy operations, user directory management, and branch oversight',
  },
};
