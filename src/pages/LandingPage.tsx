import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Layers,
  Lock,
  Menu,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ScrollProgressBar,
  ScrollReveal,
  ScrollStaggerGrid,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import { API_BASE_URL, API_DOCS_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';

const EDITORIAL_IMAGE =
  '/src/assets/images/auth_academy_editorial_1794992804445.jpg';

const STUDENT_FEATURES = [
  {
    title: 'Easy Exam Access',
    description:
      'Locate scheduled examinations assigned to your academic category or technology track from one workspace.',
  },
  {
    title: 'Online Examination',
    description:
      'Complete objective, written, and programming assessments with clear question navigation and server-synced timing.',
  },
  {
    title: 'Answer Submission',
    description:
      'Receive explicit confirmation as answers are saved and submit completed attempts with clear verification.',
  },
  {
    title: 'Result Access',
    description:
      'View scores, percentages, and official transcripts as soon as your instructor publishes examination results.',
  },
  {
    title: 'Academic Progress Tracking',
    description:
      'Monitor completed assessments and track consistency across terms or technology training cohorts.',
  },
  {
    title: 'Organised Examination History',
    description:
      'Keep past, active, and upcoming assessments cleanly separated by status without clutter.',
  },
];

const INSTRUCTOR_FEATURES = [
  {
    title: 'Examination Creation',
    description:
      'Draft structured assessments with clear instructions, mark allocations, and time limits.',
  },
  {
    title: 'Question Management',
    description:
      'Author multiple choice, true/false, short answer, essay, and coding questions in one builder.',
  },
  {
    title: 'Examination Scheduling',
    description:
      'Control availability windows, attempt limits, and publication states cleanly.',
  },
  {
    title: 'Student Assignment',
    description:
      'Assign examinations specifically to eligible JAMB/WAEC categories or technology cohorts.',
  },
  {
    title: 'Submission Management',
    description:
      'Filter incoming student attempts and inspect submission status in real time.',
  },
  {
    title: 'Objective Auto-Grading',
    description:
      'Automatically score multiple choice and true/false items against verified answer keys.',
  },
  {
    title: 'Manual Grading',
    description:
      'Review written responses, award marks within validated ranges, and record feedback.',
  },
  {
    title: 'Result Management & Publication',
    description:
      'Move cohorts cleanly through submitted, graded, reviewed, and officially published states.',
  },
  {
    title: 'Student Performance Monitoring',
    description:
      'Identify pending grading queues and review cohort performance once results are finalised.',
  },
];

const TECH_TRACKS = [
  {
    name: 'Frontend Web Development',
    focus: 'HTML, CSS, JavaScript, React, responsive interfaces, and accessibility.',
  },
  {
    name: 'Backend Web Development',
    focus: 'APIs, relational databases, authentication, server architecture, and testing.',
  },
  {
    name: 'Web / Product Design (UI/UX)',
    focus: 'User research, wireframing, design systems, and interactive prototyping.',
  },
  {
    name: 'Cybersecurity',
    focus: 'Network security fundamentals, threat analysis, and secure system practices.',
  },
  {
    name: 'Data Analysis',
    focus: 'Data cleaning, analytical modeling, SQL queries, and visual reporting.',
  },
  {
    name: 'Digital Marketing',
    focus: 'Campaign strategy, search visibility, content workflows, and conversion analytics.',
  },
];

const JAMB_WAEC_TRACKS = [
  {
    name: 'Science Category',
    focus: 'Mathematics, Physics, Chemistry, Biology, and English Language exam preparation.',
  },
  {
    name: 'Commercial Category',
    focus: 'Financial Accounting, Commerce, Economics, Mathematics, and English Language.',
  },
  {
    name: 'Arts Category',
    focus: 'Literature in English, Government, CRS/IRS, History, and English Language.',
  },
];

const STUDENT_STEPS = [
  'Access your account with verified email credentials.',
  'View examinations assigned to your track or class.',
  'Start and complete your examination within the active window.',
  'Submit your answers with confirmed backend save state.',
  'View your results once officially published.',
];

const INSTRUCTOR_STEPS = [
  'Create an examination and set duration and marks.',
  'Add objective, written, or programming questions.',
  'Assign the examination to eligible classes or cohorts.',
  'Review student submissions and grade written answers.',
  'Finalise and publish results to authorised students.',
];

export function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<
    'workspace' | 'runner' | 'results'
  >('workspace');
  const [selectedPreviewOption, setSelectedPreviewOption] = useState<string>('B');
  const [audienceTab, setAudienceTab] = useState<'students' | 'instructors'>(
    'students'
  );
  const [programmeTab, setProgrammeTab] = useState<'academic' | 'tech'>(
    'academic'
  );
  const [workflowTab, setWorkflowTab] = useState<'student' | 'instructor'>(
    'student'
  );
  const [imageError, setImageError] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-[#F5F3F0] text-[#171717]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#C94F0A] text-white font-display font-bold text-sm flex items-center justify-center">
              SF
            </span>
            <span>SFEA Exam Portal</span>
          </a>

          <nav
            aria-label="Landing navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C5852]"
          >
            <a
              href="#about"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#features"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#programmes"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              Programmes
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#contact"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#171717] hover:bg-[#F5F3F0] transition-colors whitespace-nowrap shrink-0"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg text-[#171717] hover:bg-[#F5F3F0]"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="lg:hidden border-t border-[#E5E0D8] bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#5C5852]">
              <a
                href="#about"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#F5F3F0] hover:text-[#171717]"
              >
                About
              </a>
              <a
                href="#features"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#F5F3F0] hover:text-[#171717]"
              >
                Features
              </a>
              <a
                href="#programmes"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#F5F3F0] hover:text-[#171717]"
              >
                Programmes
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#F5F3F0] hover:text-[#171717]"
              >
                How It Works
              </a>
              <a
                href="#contact"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#F5F3F0] hover:text-[#171717]"
              >
                Contact
              </a>
            </div>
            <div className="pt-3 border-t border-[#E5E0D8] flex items-center gap-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="flex-1 text-center px-4 py-2.5 rounded-lg border border-[#E5E0D8] text-sm font-medium text-[#171717]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
        <ScrollProgressBar />
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#C94F0A]">
                Sound Foundation Edtech Academy · Est. 3 October 2022
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#171717] tracking-tight leading-[1.12] [text-wrap:balance]">
                Your Examinations. Your Results. Your Progress. All in One Place.
              </h1>

              <p className="text-base sm:text-lg text-[#5C5852] leading-relaxed max-w-xl">
                Welcome to the Sound Foundation Edtech Academy Exam Portal — a
                smarter way to access examinations, complete assessments, manage
                results and track academic progress. Whether you&apos;re
                preparing for JAMB and WAEC or developing practical technology
                skills, SFEA makes your examination experience easier and more
                organised.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/login'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Access Your Portal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#D9D3CA] bg-white hover:bg-[#FFF1E7] text-[#171717] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Features</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5C5852]">
                <span>JAMB & WAEC Preparation</span>
                <span aria-hidden="true">·</span>
                <span>Technology Training Tracks</span>
                <span aria-hidden="true">·</span>
                <span>Role-Based Access Control</span>
              </div>
            </div>

            {/* Interactive Application Preview */}
            <div className="lg:col-span-6">
              <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#E5E0D8] bg-[#F5F3F0]/60 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#5C5852]">
                    Interactive Interface Preview
                  </span>

                  <div
                    role="tablist"
                    aria-label="Portal preview modes"
                    className="flex items-center gap-1 p-1 bg-white border border-[#E5E0D8] rounded-lg"
                  >
                    {(
                      [
                        { id: 'workspace', label: 'Student View' },
                        { id: 'runner', label: 'Exam Interface' },
                        { id: 'results', label: 'Result Flow' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={previewTab === tab.id}
                        onClick={() => setPreviewTab(tab.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          previewTab === tab.id
                            ? 'bg-[#FFF1E7] text-[#C94F0A]'
                            : 'text-[#5C5852] hover:text-[#171717]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
                  <motion.div
                    key={previewTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                  {previewTab === 'workspace' && (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
                        <div>
                          <p className="text-xs font-medium text-[#C94F0A]">
                            Student Workspace Preview
                          </p>
                          <h2 className="mt-0.5 font-display text-lg font-semibold text-[#171717]">
                            Division & Examination Readiness
                          </h2>
                        </div>
                        <span className="text-xs font-mono text-[#5C5852]">
                          OTP Verified
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="p-4 rounded-lg bg-[#FFF1E7]/70 border border-[#F2C9AF]">
                          <p className="text-xs font-medium text-[#C94F0A]">
                            JAMB / WAEC Division
                          </p>
                          <p className="mt-1 font-display text-sm font-semibold text-[#171717]">
                            Science · Commercial · Arts
                          </p>
                          <p className="mt-1 text-xs text-[#5C5852]">
                            Isolated subject access tailored to category enrollment.
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-[#F5F3F0] border border-[#E5E0D8]">
                          <p className="text-xs font-medium text-[#171717]">
                            Technology Division
                          </p>
                          <p className="mt-1 font-display text-sm font-semibold text-[#171717]">
                            6 Applied Skill Tracks
                          </p>
                          <p className="mt-1 text-xs text-[#5C5852]">
                            Separate cohort exams including practical coding tasks.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg border border-[#E5E0D8] flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <ShieldCheck
                            className="w-5 h-5 text-[#C94F0A] shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-medium text-[#171717]">
                              Strict Role & Track Isolation
                            </p>
                            <p className="text-xs text-[#5C5852]">
                              Students only view examinations assigned to their
                              verified programme.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {previewTab === 'runner' && (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5E0D8]">
                        <div>
                          <p className="text-xs font-medium text-[#C94F0A]">
                            Sample Examination Runner Layout
                          </p>
                          <p className="font-display text-base font-semibold text-[#171717]">
                            Objective & Written Question Support
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums text-[#171717]">
                          <Timer
                            className="w-3.5 h-3.5 text-[#C94F0A]"
                            aria-hidden="true"
                          />
                          <span>Server-Synced Timer</span>
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <p className="text-sm font-medium text-[#171717]">
                          Try selecting an option in this layout preview:
                        </p>
                        {[
                          {
                            key: 'A',
                            label: 'Multiple choice, true/false, short & long answer',
                          },
                          {
                            key: 'B',
                            label: 'Programming questions with isolated execution',
                          },
                          {
                            key: 'C',
                            label: 'Backend-confirmed answer saving before submit',
                          },
                        ].map((opt) => {
                          const active = selectedPreviewOption === opt.key;
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => setSelectedPreviewOption(opt.key)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center gap-3 transition-colors ${
                                active
                                  ? 'bg-[#FFF1E7] border-[#C94F0A] text-[#171717] font-medium'
                                  : 'bg-white border-[#E5E0D8] text-[#5C5852] hover:bg-[#F5F3F0]'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center shrink-0 ${
                                  active
                                    ? 'bg-[#C94F0A] text-white'
                                    : 'bg-[#F5F3F0] text-[#171717]'
                                }`}
                              >
                                {opt.key}
                              </span>
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {previewTab === 'results' && (
                    <div className="space-y-4">
                      <div className="pb-3 border-b border-[#E5E0D8]">
                        <p className="text-xs font-medium text-[#C94F0A]">
                          Controlled Result Publication Lifecycle
                        </p>
                        <h2 className="mt-0.5 font-display text-base font-semibold text-[#171717]">
                          Verified Before Release to Students
                        </h2>
                      </div>

                      <ol className="space-y-2.5 text-xs sm:text-sm">
                        {[
                          {
                            state: 'SUBMITTED',
                            detail: 'Attempt locked by backend after student submission.',
                          },
                          {
                            state: 'PENDING_GRADING',
                            detail: 'Objective items auto-scored; written answers queued for teachers.',
                          },
                          {
                            state: 'GRADED · REVIEWED',
                            detail: 'Instructor verifies awarded marks and feedback.',
                          },
                          {
                            state: 'PUBLISHED',
                            detail: 'Officially released to authorised student accounts.',
                          },
                        ].map((step, index) => (
                          <li
                            key={step.state}
                            className="flex items-start gap-3 p-2.5 rounded-lg bg-[#F5F3F0]/70 border border-[#E5E0D8]"
                          >
                            <span className="font-mono text-xs font-semibold text-[#C94F0A] tabular-nums mt-0.5">
                              0{index + 1}
                            </span>
                            <div>
                              <span className="font-mono text-xs font-semibold text-[#171717]">
                                {step.state}
                              </span>
                              <p className="text-xs text-[#5C5852]">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  </motion.div>

                  <div className="mt-5 pt-3 border-t border-[#E5E0D8] flex items-center justify-between text-xs text-[#5C5852]">
                    <span>Interactive UI preview — no fabricated scores</span>
                    <Link
                      to="/register"
                      className="font-semibold text-[#C94F0A] hover:text-[#A83F06]"
                    >
                      Create Account
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About the Portal */}
        <section
          id="about"
          className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-xs font-medium text-[#C94F0A]">
                About the SFEA Exam Portal
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#171717] tracking-tight [text-wrap:balance]">
                A Better Way to Learn, Assess and Grow
              </h2>
              <p className="mt-4 text-base text-[#5C5852] leading-relaxed">
                Founded on 3rd October 2022, Sound Foundation Edtech Academy
                combines academic examination preparation with practical
                technology training. The SFEA Exam Portal replaces fragmented
                paper workflows with one structured digital examination space.
              </p>
            </ScrollReveal>

            <ScrollStaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  num: '01',
                  title: 'Easy Examination Access',
                  text: 'Students log in once with verified credentials to view assessments assigned to their division.',
                },
                {
                  num: '02',
                  title: 'Organised Assessments',
                  text: 'Keep JAMB/WAEC categories and technology cohorts cleanly structured across branches and classes.',
                },
                {
                  num: '03',
                  title: 'Online Submissions',
                  text: 'Record answers reliably with server-verified timing and explicit submission confirmation.',
                },
                {
                  num: '04',
                  title: 'Simplified Result Management',
                  text: 'Combine automatic objective scoring with manual teacher grading before publishing results.',
                },
                {
                  num: '05',
                  title: 'Student Performance Tracking',
                  text: 'Give learners and instructors clear visibility into completed assessments and official outcomes.',
                },
                {
                  num: '06',
                  title: 'Digital Examination Administration',
                  text: 'Support administrators with unified user accounts, role permissions, and auditability.',
                },
              ].map((item) => (
                <ScrollStaggerItem
                  key={item.num}
                  className="p-5 rounded-xl bg-[#F5F3F0] border border-[#E5E0D8]"
                >
                  <span className="font-mono text-xs font-semibold text-[#C94F0A]">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C5852] leading-relaxed">
                    {item.text}
                  </p>
                </ScrollStaggerItem>
              ))}
            </ScrollStaggerGrid>
          </div>
        </section>

        {/* Features for Students & Instructors */}
        <section
          id="features"
          className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#C94F0A]">
                  Role-Tailored Experiences
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#171717] tracking-tight [text-wrap:balance]">
                  {audienceTab === 'students'
                    ? 'An Easier Examination Experience for Every Student'
                    : 'Everything Instructors Need to Manage Assessments'}
                </h2>
              </div>

              <div
                id={audienceTab === 'students' ? 'students' : 'instructors'}
                role="tablist"
                aria-label="Switch between student and instructor capabilities"
                className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5E0D8] rounded-xl self-start md:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audienceTab === 'students'}
                  onClick={() => setAudienceTab('students')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    audienceTab === 'students'
                      ? 'bg-[#C94F0A] text-white'
                      : 'text-[#5C5852] hover:text-[#171717]'
                  }`}
                >
                  For Students
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audienceTab === 'instructors'}
                  onClick={() => setAudienceTab('instructors')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    audienceTab === 'instructors'
                      ? 'bg-[#C94F0A] text-white'
                      : 'text-[#5C5852] hover:text-[#171717]'
                  }`}
                >
                  For Instructors
                </button>
              </div>
            </ScrollReveal>

            <motion.div
              key={audienceTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {audienceTab === 'students' ? (
                <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {STUDENT_FEATURES.map((feat, idx) => (
                    <ScrollStaggerItem
                      key={feat.title}
                      className="bg-white border border-[#E5E0D8] rounded-xl p-6 hover:border-[#C94F0A]/50 transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-[#C94F0A]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#171717]">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
                        {feat.description}
                      </p>
                    </ScrollStaggerItem>
                  ))}
                </ScrollStaggerGrid>
              ) : (
                <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {INSTRUCTOR_FEATURES.map((feat, idx) => (
                    <ScrollStaggerItem
                      key={feat.title}
                      className="bg-white border border-[#E5E0D8] rounded-xl p-6 hover:border-[#C94F0A]/50 transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-[#C94F0A]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#171717]">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5C5852] leading-relaxed">
                        {feat.description}
                      </p>
                    </ScrollStaggerItem>
                  ))}
                </ScrollStaggerGrid>
              )}
            </motion.div>
          </div>
        </section>

        {/* Academic Programmes */}
        <section
          id="programmes"
          className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <ScrollReveal className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#E5E0D8] min-h-[300px] bg-[#171717]">
              {!imageError ? (
                <img
                  src={EDITORIAL_IMAGE}
                  alt="Sound Foundation Edtech Academy examination and study atrium"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#171717]">
                  <GraduationCap
                    className="w-16 h-16 text-[#FFF1E7]/30"
                    aria-hidden="true"
                  />
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-xs font-medium text-[#FFF1E7]">
                  Two Distinct Learning Divisions
                </p>
                <p className="mt-1 font-display text-lg font-semibold">
                  Academic Preparation & Technology Skills
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="lg:col-span-7 flex flex-col justify-between space-y-6"
            >
              <div>
                <p className="text-xs font-medium text-[#C94F0A]">
                  Academic Programmes
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#171717] tracking-tight [text-wrap:balance]">
                  One Academy. Multiple Learning Paths.
                </h2>
                <p className="mt-3 text-base text-[#5C5852] leading-relaxed">
                  Students in JAMB/WAEC categories and students in Technology
                  Training tracks receive strictly separated curricula and
                  examinations suited to their enrolled division.
                </p>

                <div
                  role="tablist"
                  aria-label="SFEA educational divisions"
                  className="mt-6 inline-flex items-center gap-1 p-1 bg-[#F5F3F0] border border-[#E5E0D8] rounded-xl"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={programmeTab === 'academic'}
                    onClick={() => setProgrammeTab('academic')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      programmeTab === 'academic'
                        ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                        : 'text-[#5C5852] hover:text-[#171717]'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-[#C94F0A]" aria-hidden="true" />
                    <span>JAMB & WAEC Preparation</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={programmeTab === 'tech'}
                    onClick={() => setProgrammeTab('tech')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      programmeTab === 'tech'
                        ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                        : 'text-[#5C5852] hover:text-[#171717]'
                    }`}
                  >
                    <Code2 className="w-4 h-4 text-[#C94F0A]" aria-hidden="true" />
                    <span>Technology Training</span>
                  </button>
                </div>
              </div>

              <motion.div
                key={programmeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {programmeTab === 'academic' ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#FFF1E7] border border-[#F2C9AF]">
                      <p className="text-xs font-medium text-[#C94F0A]">
                        Examinations Supported
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-[#171717]">
                        JAMB UTME · WAEC SSCE
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {JAMB_WAEC_TRACKS.map((track) => (
                        <div
                          key={track.name}
                          className="p-4 rounded-xl bg-[#F5F3F0] border border-[#E5E0D8]"
                        >
                          <h3 className="font-display text-sm font-semibold text-[#171717]">
                            {track.name}
                          </h3>
                          <p className="mt-1.5 text-xs text-[#5C5852] leading-relaxed">
                            {track.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {TECH_TRACKS.map((track) => (
                      <div
                        key={track.name}
                        className="p-4 rounded-xl bg-[#F5F3F0] border border-[#E5E0D8]"
                      >
                        <h3 className="font-display text-sm font-semibold text-[#171717]">
                          {track.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#5C5852] leading-relaxed">
                          {track.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* How the Portal Works & Why Choose SFEA */}
        <section
          id="how-it-works"
          className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <ScrollReveal className="lg:col-span-7 bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
                <div>
                  <p className="text-xs font-medium text-[#C94F0A]">
                    Assessment Workflow
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#171717]">
                    How the Portal Works
                  </h2>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3F0] rounded-lg self-start">
                  <button
                    type="button"
                    onClick={() => setWorkflowTab('student')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      workflowTab === 'student'
                        ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                        : 'text-[#5C5852] hover:text-[#171717]'
                    }`}
                  >
                    For Students
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkflowTab('instructor')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      workflowTab === 'instructor'
                        ? 'bg-white text-[#171717] border border-[#E5E0D8]'
                        : 'text-[#5C5852] hover:text-[#171717]'
                    }`}
                  >
                    For Instructors
                  </button>
                </div>
              </div>

              <motion.ol
                key={workflowTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 space-y-4"
              >
                {(workflowTab === 'student'
                  ? STUDENT_STEPS
                  : INSTRUCTOR_STEPS
                ).map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-lg bg-[#FFF1E7] border border-[#F2C9AF] text-[#C94F0A] font-mono text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                      0{index + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#171717] pt-0.5">
                      {step}
                    </p>
                  </li>
                ))}
              </motion.ol>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="lg:col-span-5 bg-[#171717] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#FFF1E7]">
                  Built for Clarity & Accountability
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  Why Choose SFEA Exam Portal?
                </h2>

                <ul className="mt-6 space-y-3.5 text-sm text-[#F5F3F0]/90">
                  {[
                    {
                      icon: Compass,
                      label: 'Centralised examination access across roles',
                    },
                    {
                      icon: Layers,
                      label: 'Organised assessment processes for every division',
                    },
                    {
                      icon: FileCheck2,
                      label: 'Convenient online submissions with confirmed saving',
                    },
                    {
                      icon: ClipboardCheck,
                      label: 'Simplified grading and controlled result publication',
                    },
                    {
                      icon: GraduationCap,
                      label: 'Clear visibility into academic progress',
                    },
                    {
                      icon: Lock,
                      label: 'Support for both JAMB/WAEC and technology programmes',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} className="flex items-start gap-3">
                        <Icon
                          className="w-4 h-4 text-[#C94F0A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-[#F5F3F0]/75">
                <span>Role-based access · Verified OTP accounts</span>
                <CheckCircle2
                  className="w-4 h-4 text-[#C94F0A]"
                  aria-hidden="true"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-5xl mx-auto bg-[#FFF1E7] border border-[#F2C9AF] rounded-xl p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#171717] tracking-tight [text-wrap:balance]">
              Ready to Take Your Next Examination?
            </h2>
            <p className="mt-3 text-base text-[#5C5852] max-w-2xl mx-auto leading-relaxed">
              Your learning journey deserves a simpler assessment experience.
              Access your SFEA Exam Portal today and stay connected to your
              examinations, submissions and results.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to={isAuthenticated ? '/dashboard' : '/login'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C94F0A] hover:bg-[#A83F06] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>
                  {isAuthenticated ? 'Go to Your Dashboard' : 'Login to Your Portal'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#D9D3CA] hover:bg-[#F5F3F0] text-[#171717] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Get Started</span>
                </Link>
              )}
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="scroll-mt-16 bg-white border-t border-[#E5E0D8] py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#E5E0D8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#C94F0A] text-white font-display font-bold text-xs flex items-center justify-center">
                SF
              </span>
              <span className="font-display text-base font-bold text-[#171717]">
                SFEA Exam Portal
              </span>
            </div>
            <p className="text-sm text-[#5C5852] leading-relaxed">
              Sound Foundation Edtech Academy — founded 3rd October 2022 to
              combine JAMB & WAEC preparation with practical technology skills.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#171717]">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5C5852]">
              <li>
                <a href="#about" className="hover:text-[#171717]">
                  About the Portal
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#171717]">
                  Portal Features
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#171717]">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#171717]">
                  Register Account
                </Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-[#171717]">
                  Reset Password
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#171717]">
              Academic & Tech Tracks
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5C5852]">
              <li>JAMB & WAEC (Science, Commercial, Arts)</li>
              <li>Frontend & Backend Development</li>
              <li>UI/UX & Product Design</li>
              <li>Cybersecurity & Data Analysis</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#171717]">
              Platform & API Reference
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5C5852]">
              <li className="font-mono text-xs text-[#171717] break-all">
                {API_BASE_URL}
              </li>
              <li>
                <a
                  href={API_DOCS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C94F0A] hover:text-[#A83F06] font-medium"
                >
                  <span>Swagger API Documentation</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-xs">
                Verified institutional inquiries: contact your Sound Foundation
                Edtech Academy branch coordinator.
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C5852]">
          <p>© 2026 Sound Foundation Edtech Academy. All rights reserved.</p>
          <p>SFEA Online Examination Management Platform</p>
        </div>
      </footer>
    </div>
  );
}
