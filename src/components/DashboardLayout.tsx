import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import { API_DOCS_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';
import {
  getRoleLabel,
  getUserDisplayName,
  getUserInitials,
} from '../utils/formatters';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, signOutLocal } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) return null;

  const academicsLabel =
    user.role === 'student'
      ? 'My Courses'
      : user.role === 'teacher'
      ? 'Classes & Courses'
      : user.role === 'instructor'
      ? 'Curriculum'
      : 'Academy Structure';

  const navItems: NavItem[] = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ...(user.role === 'admin' || user.is_staff
      ? [{ to: '/users', label: 'User Directory', icon: Users }]
      : []),
    { to: '/exams', label: 'Examinations', icon: ClipboardList },
    { to: '/academics', label: academicsLabel, icon: BookOpen },
    { to: '/profile', label: 'My Profile', icon: UserIcon },
  ];

  const currentNav =
    navItems.find((item) => location.pathname.startsWith(item.to)) ||
    navItems[0];

  function handleSignOut() {
    signOutLocal();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#F5F3F0] text-[#171717] flex">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#171717]/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E5E0D8] flex flex-col transition-transform duration-150 lg:static lg:translate-x-0 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b border-[#E5E0D8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#C94F0A] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
              SF
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#171717] truncate">
              SFEA Exam Portal
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-[#5C5852] hover:text-[#171717] hover:bg-[#F5F3F0]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Primary portal navigation"
          className="flex-1 px-3 py-5 space-y-1 overflow-y-auto"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#FFF1E7] text-[#C94F0A]'
                      : 'text-[#5C5852] hover:text-[#171717] hover:bg-[#F5F3F0]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E5E0D8] space-y-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#171717] text-white font-display text-xs font-semibold flex items-center justify-center shrink-0">
              {getUserInitials(user)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#171717] truncate">
                {getUserDisplayName(user)}
              </p>
              <p className="text-xs text-[#5C5852] truncate">
                {getRoleLabel(user.role)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full py-2 px-3 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] text-xs font-medium text-[#171717] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5 text-[#5C5852]" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-[#E5E0D8] px-4 sm:px-8 py-4 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#171717] hover:bg-[#F5F3F0]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-[#5C5852] whitespace-nowrap hidden sm:inline">
                {getRoleLabel(user.role)} Workspace
              </span>
              <span
                className="text-[#D9D3CA] hidden sm:inline"
                aria-hidden="true"
              >
                /
              </span>
              <span className="font-display font-semibold text-[#171717] truncate">
                {currentNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={API_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E0D8] bg-white hover:bg-[#F5F3F0] text-xs font-medium text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              <span>API Docs</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5C5852]" aria-hidden="true" />
            </a>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
