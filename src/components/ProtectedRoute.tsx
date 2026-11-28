import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, user } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#F5F3F0] flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-white border border-[#E5E0D8] rounded-xl p-8 text-center">
          <div className="w-8 h-8 mx-auto mb-4 border-2 border-[#E5E0D8] border-t-[#C94F0A] rounded-full animate-spin" />
          <p className="font-display text-base font-semibold text-[#171717]">
            Validating session
          </p>
          <p className="mt-1 text-sm text-[#5C5852]">
            Checking credentials with the SFEA server
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#F5F3F0] flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-white border border-[#E5E0D8] rounded-xl p-8 text-center">
          <div className="w-8 h-8 mx-auto mb-4 border-2 border-[#E5E0D8] border-t-[#C94F0A] rounded-full animate-spin" />
          <p className="font-display text-base font-semibold text-[#171717]">
            Restoring session
          </p>
          <p className="mt-1 text-sm text-[#5C5852]">
            Preparing Sound Foundation Edtech Academy portal
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
