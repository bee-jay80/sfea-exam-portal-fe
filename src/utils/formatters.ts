import { ROLE_META } from '../config/apiConfig';
import { User, UserRole } from '../types/auth';

export function getUserDisplayName(user: User): string {
  const full = `${user.first_name || ''} ${user.last_name || ''}`.trim();
  return full || user.email;
}

export function getUserInitials(user: User): string {
  const f = user.first_name?.trim()[0];
  const l = user.last_name?.trim()[0];
  if (f && l) return `${f}${l}`.toUpperCase();
  if (f) return f.toUpperCase();
  return user.email.slice(0, 2).toUpperCase();
}

export function getRoleLabel(role: UserRole): string {
  return ROLE_META[role]?.label ?? role;
}

export function formatIsoDate(iso?: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatIsoDateTime(iso?: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
