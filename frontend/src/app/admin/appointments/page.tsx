'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays, Clock, User, CheckCircle, XCircle,
  MoreVertical, Search, Filter, DollarSign, StickyNote
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api, formatDate } from '@/lib/utils';
import { Appointment } from '@/types';

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  PENDING: { label: 'Pendiente', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  CONFIRMED: { label: 'Confirmado', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  IN_PROGRESS: { label: 'En curso', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  COMPLETED: { label: 'Finalizado', color: 'text-green-400', bg: 'bg-green-400/10' },
  CANCELLED: { label: 'Cancelado', color: 'text-red-400', bg: 'bg-red-400/10' },
};

const paymentLabels: Record<string, string> = {
  CASH: 'Efectivo',
  MERCADO_PAGO: 'Mercado Pago',
  TRANSFER: 'Transferencia',
  OTHER: 'Otro',
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [completeForm, setCompleteForm] = useState({ price: '', paymentMethod: 'CASH', notes: '' });

  const loadAppointments = async () => {
    try {
      const params = filter !== 'all' ? `status=${filter}` : '';
      const data = await api.appointments.list(params);
      setAppointments(data.appointments);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadAppointments();
  }, [filter]);

  const filteredAppointments = appointments.filter((a) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      a.customer.name.toLowerCase().includes(term) ||
      a.customer.lastName.toLowerCase().includes(term) ||
      a.barber.name.toLowerCase().includes(term)
    );
  });

  const handleComplete = async (id: string) => {
    try {
      await api.appointments.complete(id, {
        price: parseFloat(completeForm.price),
        paymentMethod: completeForm.paymentMethod,
        notes: completeForm.notes || undefined,
      });
      setCompletingId(null);
      setCompleteForm({ price: '', paymentMethod: 'CASH', notes: '' });
      loadAppointments();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleCancel = async (id: string) => {
    if (!confirm('¿Cancelar este turno?')) return;
    try {
      await api.appointments.cancel(id);
      loadAppointments();
    } catch {}
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-heading text-4xl tracking-wider text-light">TURNOS</h1>
          <p className="text-light/40 text-sm mt-1">{appointments.length} turnos en total</p>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-light/30" />
          <Input
            placeholder="Buscar por nombre o barbero..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-11"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'Todos' : statusConfig[f]?.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-24 rounded-2xl bg-dark-card border border-white/5 animate-pulse" />
          ))}
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="text-center py-20">
          <CalendarDays size={48} className="text-light/10 mx-auto mb-4" />
          <p className="text-light/40">No hay turnos para mostrar</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAppointments.map((apt, index) => {
            const st = statusConfig[apt.status];
            return (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
              >
                <Card className="hover:border-white/10 transition-all">
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="flex items-center gap-2">
                          <User size={14} className="text-light/30" />
                          <div>
                            <p className="text-sm font-medium text-light">
                              {apt.customer.name} {apt.customer.lastName}
                            </p>
                            <p className="text-xs text-light/40">Cliente</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <User size={14} className="text-brand/50" />
                          <div>
                            <p className="text-sm font-medium text-light">
                              {apt.barber.name} {apt.barber.lastName}
                            </p>
                            <p className="text-xs text-light/40">Barbero</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarDays size={14} className="text-light/30" />
                          <div>
                            <p className="text-sm font-medium text-light">{formatDate(apt.date)}</p>
                            <p className="text-xs text-light/40">Fecha</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-light/30" />
                          <div>
                            <p className="text-sm font-medium text-light">{apt.time} hs</p>
                            <p className="text-xs text-light/40">Horario</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {apt.price != null && (
                          <div className="text-right">
                            <p className="text-sm font-heading tracking-wide text-brand">
                              ${apt.price.toLocaleString()}
                            </p>
                            <p className="text-xs text-light/40">{paymentLabels[apt.paymentMethod || '']}</p>
                          </div>
                        )}
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${st.bg} ${st.color}`}>
                          {st.label}
                        </span>
                        <div className="flex gap-1">
                          {(apt.status === 'PENDING' || apt.status === 'CONFIRMED') && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setCompletingId(completingId === apt.id ? null : apt.id)}
                                className="text-green-400 hover:text-green-300"
                              >
                                <CheckCircle size={16} />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleCancel(apt.id)}
                                className="text-red-400 hover:text-red-300"
                              >
                                <XCircle size={16} />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Complete Form */}
                    {completingId === apt.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-white/5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <Label className="mb-1 block text-xs">Precio ($)</Label>
                            <Input
                              type="number"
                              placeholder="5000"
                              value={completeForm.price}
                              onChange={(e) => setCompleteForm({ ...completeForm, price: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label className="mb-1 block text-xs">Forma de pago</Label>
                            <select
                              value={completeForm.paymentMethod}
                              onChange={(e) => setCompleteForm({ ...completeForm, paymentMethod: e.target.value })}
                              className="flex h-11 w-full rounded-xl border border-white/10 bg-dark-card px-4 py-2 text-sm text-light focus-visible:outline-none focus-visible:border-brand/50"
                            >
                              <option value="CASH">Efectivo</option>
                              <option value="MERCADO_PAGO">Mercado Pago</option>
                              <option value="TRANSFER">Transferencia</option>
                              <option value="OTHER">Otro</option>
                            </select>
                          </div>
                          <div>
                            <Label className="mb-1 block text-xs">Notas</Label>
                            <Input
                              placeholder="Opcional"
                              value={completeForm.notes}
                              onChange={(e) => setCompleteForm({ ...completeForm, notes: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="mt-3 flex gap-2">
                          <Button size="sm" onClick={() => handleComplete(apt.id)}>
                            Guardar
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => setCompletingId(null)}>
                            Cancelar
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
