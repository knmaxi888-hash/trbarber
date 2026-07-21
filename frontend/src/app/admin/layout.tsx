'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Scissors, LayoutDashboard, CalendarDays, Users, UserCog,
  Calendar, LogOut, ChevronLeft, Menu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/utils';
import { User } from '@/types';

const sidebarLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'BARBER_GUSTAVO', 'BARBER_TONY'] },
  { href: '/admin/appointments', label: 'Turnos', icon: CalendarDays, roles: ['ADMIN', 'BARBER_GUSTAVO', 'BARBER_TONY'] },
  { href: '/admin/customers', label: 'Clientes', icon: Users, roles: ['ADMIN'] },
  { href: '/admin/schedule', label: 'Horarios', icon: Calendar, roles: ['ADMIN'] },
  { href: '/admin/users', label: 'Usuarios', icon: UserCog, roles: ['ADMIN'] },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/admin') return;
    api.auth.me()
      .then((data) => setUser(data.user))
      .catch(() => router.push('/admin'))
      .finally(() => setLoading(false));
  }, [pathname, router]);

  if (pathname === '/admin') {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand/30 border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const filteredLinks = sidebarLinks.filter((link) => link.roles.includes(user.role));

  const handleLogout = async () => {
    await api.auth.logout();
    router.push('/admin');
  };

  const roleLabels: Record<string, string> = {
    ADMIN: 'Administrador',
    BARBER_GUSTAVO: 'Gustavo Romero',
    BARBER_TONY: 'Tony Romero',
  };

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 glass-strong border-r border-white/5 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-white/5">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center">
              <Scissors className="w-5 h-5 text-brand" />
            </div>
            <div>
              <span className="font-heading text-xl tracking-wider text-brand block leading-none">
                TR BARBER
              </span>
              <span className="text-[10px] text-light/30 uppercase tracking-widest">Admin Panel</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {filteredLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
                  active
                    ? 'bg-brand/10 text-brand border border-brand/20'
                    : 'text-light/50 hover:text-light hover:bg-white/5'
                }`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="px-4 py-2 mb-2">
            <p className="text-sm font-medium text-light">{user.name}</p>
            <p className="text-xs text-light/40">{roleLabels[user.role] || user.role}</p>
          </div>
          <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-3 text-light/50 hover:text-red-400">
            <LogOut size={18} />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 glass border-b border-white/5 flex items-center px-6 lg:px-8 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden mr-4 text-light/50 hover:text-brand transition-colors"
          >
            <Menu size={22} />
          </button>
          <h2 className="font-heading text-xl tracking-wider text-light/80">
            {filteredLinks.find((l) => l.href === pathname)?.label || 'Panel'}
          </h2>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
