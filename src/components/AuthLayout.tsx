import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { API_BASE_URL, API_DOCS_URL } from '../config/apiConfig';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const EDITORIAL_IMAGE =
  '/src/assets/images/auth_academy_editorial_1794992804445.jpg';

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F3F0] text-[#171717] flex flex-col">
      <header className="w-full border-b border-[#E5E0D8] bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-[#C94F0A] text-white font-display font-bold text-xs flex items-center justify-center">
              SF
            </span>
            <span>SFEA Exam Portal</span>
          </Link>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#5C5852]">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </nav>

          <a
            href={API_DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] hover:text-[#C94F0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94F0A]"
          >
            <span>API Docs</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-5xl bg-white border border-[#E5E0D8] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative bg-[#171717] text-white flex flex-col justify-between min-h-[240px] lg:min-h-[600px]">
            {!imageError ? (
              <img
                src={EDITORIAL_IMAGE}
                alt="Sound Foundation Edtech Academy sunlit study hall"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#171717] via-[#26221E] to-[#4A2511] flex items-center justify-center">
                <BookOpen
                  className="w-16 h-16 text-[#FFF1E7]/30"
                  aria-hidden="true"
                />
              </div>
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-[#171717]/95 via-[#171717]/55 to-[#171717]/30"
              aria-hidden="true"
            />

            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#C94F0A] text-white font-display font-bold text-sm flex items-center justify-center">
                  SF
                </span>
                <span className="text-sm font-medium tracking-wide text-[#FFF1E7]">
                  Examination Platform
                </span>
              </div>
            </div>

            <div className="relative z-10 p-6 sm:p-8 mt-auto">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]">
                Academic integrity through structured assessment.
              </h2>
              <p className="mt-3 text-sm text-[#F5F3F0]/85 leading-relaxed">
                Unified access for JAMB/WAEC candidates, technology trainees,
                teachers, instructors, and academy administrators.
              </p>
              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#FFF1E7]/85 font-mono">
                <span>JWT + HttpOnly Session</span>
                <span aria-hidden="true">·</span>
                <span>{API_BASE_URL}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
            <div className="max-w-md w-full mx-auto">
              <div className="mb-8">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171717] tracking-tight [text-wrap:balance]">
                  {title}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-[#5C5852] leading-relaxed">
                  {subtitle}
                </p>
              </div>
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
