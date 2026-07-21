import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
  }).format(amount);
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchAPI(endpoint: string, options?: RequestInit) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error del servidor');
  return data;
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      fetchAPI('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    logout: () => fetchAPI('/api/auth/logout', { method: 'POST' }),
    me: () => fetchAPI('/api/auth/me'),
  },
  barbers: {
    list: () => fetchAPI('/api/barbers'),
    get: (id: string) => fetchAPI(`/api/barbers/${id}`),
  },
  appointments: {
    slots: (date: string, barberId: string) =>
      fetchAPI(`/api/appointments/slots?date=${date}&barberId=${barberId}`),
    create: (data: any) =>
      fetchAPI('/api/appointments', { method: 'POST', body: JSON.stringify(data) }),
    my: () => fetchAPI('/api/appointments/my'),
    list: (params?: string) => fetchAPI(`/api/appointments${params ? `?${params}` : ''}`),
    complete: (id: string, data: any) =>
      fetchAPI(`/api/appointments/${id}/complete`, { method: 'PATCH', body: JSON.stringify(data) }),
    cancel: (id: string) =>
      fetchAPI(`/api/appointments/${id}/cancel`, { method: 'PATCH' }),
    delete: (id: string) =>
      fetchAPI(`/api/appointments/${id}`, { method: 'DELETE' }),
  },
  customers: {
    list: (search?: string) =>
      fetchAPI(`/api/customers${search ? `?search=${search}` : ''}`),
    get: (id: string) => fetchAPI(`/api/customers/${id}`),
  },
  schedules: {
    list: () => fetchAPI('/api/schedules'),
    update: (id: string, data: any) =>
      fetchAPI(`/api/schedules/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  },
  stats: {
    dashboard: () => fetchAPI('/api/stats'),
  },
  users: {
    list: () => fetchAPI('/api/users'),
    create: (data: any) =>
      fetchAPI('/api/users', { method: 'POST', body: JSON.stringify(data) }),
    delete: (id: string) =>
      fetchAPI(`/api/users/${id}`, { method: 'DELETE' }),
  },
};
