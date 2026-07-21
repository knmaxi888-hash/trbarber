'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays, TrendingUp, Users, DollarSign, Clock,
  CheckCircle, XCircle, BarChart3, CreditCard, Banknote
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api, formatCurrency } from '@/lib/utils';
import { DashboardStats } from '@/types';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.stats.dashboard()
      .then((data) => setStats(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-dark-card border border-white/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const kpis = [
    { label: 'Turnos Hoy', value: stats.today, icon: CalendarDays, color: 'text-brand' },
    { label: 'Turnos Semana', value: stats.week, icon: BarChart3, color: 'text-blue-400' },
    { label: 'Turnos Mes', value: stats.month, icon: TrendingUp, color: 'text-purple-400' },
    { label: 'Clientes', value: stats.totalCustomers, icon: Users, color: 'text-orange-400' },
    { label: 'Ingresos Totales', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-brand' },
    { label: 'Efectivo', value: formatCurrency(stats.cashRevenue), icon: Banknote, color: 'text-green-400' },
    { label: 'Mercado Pago', value: formatCurrency(stats.mpRevenue), icon: CreditCard, color: 'text-sky-400' },
    { label: 'Ticket Promedio', value: formatCurrency(stats.ticketAvg), icon: TrendingUp, color: 'text-yellow-400' },
  ];

  const statusCards = [
    { label: 'Pendientes', value: stats.pending, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { label: 'Finalizados', value: stats.completed, icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Cancelados', value: stats.cancelled, icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
  ];

  const revenueCards = [
    { label: 'Ingresos Diarios', value: formatCurrency(stats.dailyRevenue) },
    { label: 'Ingresos Semanales', value: formatCurrency(stats.weeklyRevenue) },
    { label: 'Ingresos Mensuales', value: formatCurrency(stats.monthlyRevenue) },
    { label: 'Ingresos Anuales', value: formatCurrency(stats.yearlyRevenue) },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-heading text-4xl tracking-wider text-light mb-2">
          DASHBOARD
        </h1>
        <p className="text-light/40 text-sm">Resumen general de la barbería</p>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <Card className="hover:border-brand/20 hover:shadow-[0_0_30px_rgba(166,255,0,0.05)]">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-light/40 uppercase tracking-wider mb-1">{kpi.label}</p>
                    <p className={`text-2xl font-heading tracking-wide ${kpi.color}`}>
                      {typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <kpi.icon size={18} className={kpi.color} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Status & Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg tracking-wider">ESTADO DE TURNOS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {statusCards.map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-white/3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                        <item.icon size={18} className={item.color} />
                      </div>
                      <span className="text-sm text-light/70">{item.label}</span>
                    </div>
                    <span className="text-xl font-heading tracking-wide text-light">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg tracking-wider">INGRESOS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueCards.map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-white/3">
                    <span className="text-sm text-light/70">{item.label}</span>
                    <span className="text-lg font-heading tracking-wide text-brand">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
