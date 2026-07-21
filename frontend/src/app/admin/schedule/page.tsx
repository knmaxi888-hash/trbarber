'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/utils';
import { Schedule } from '@/types';

const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    api.schedules.list()
      .then((data) => setSchedules(data.schedules))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (schedule: Schedule) => {
    setSaving(schedule.id);
    try {
      await api.schedules.update(schedule.id, {
        openTime: schedule.openTime,
        closeTime: schedule.closeTime,
        active: schedule.active,
      });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSaving(null);
    }
  };

  const updateSchedule = (id: string, field: string, value: any) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-dark-card border border-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading text-4xl tracking-wider text-light">HORARIOS</h1>
        <p className="text-light/40 text-sm mt-1">Configurá los horarios de atención</p>
      </motion.div>

      <div className="space-y-3">
        {schedules
          .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
          .map((schedule, index) => (
          <motion.div
            key={schedule.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className={`transition-all ${!schedule.active ? 'opacity-50' : 'hover:border-brand/20'}`}>
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3 sm:w-48">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      schedule.active ? 'bg-brand/10 border border-brand/20' : 'bg-white/5 border border-white/10'
                    }`}>
                      <Calendar size={18} className={schedule.active ? 'text-brand' : 'text-light/30'} />
                    </div>
                    <div>
                      <p className="font-medium text-light">{DAY_NAMES[schedule.dayOfWeek]}</p>
                      <p className="text-xs text-light/40">
                        {schedule.dayOfWeek === 0 ? 'Cerrado' : schedule.active ? 'Activo' : 'Inactivo'}
                      </p>
                    </div>
                  </div>

                  {schedule.dayOfWeek !== 0 && (
                    <>
                      <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-xs text-light/30 block mb-1">Apertura</label>
                          <Input
                            type="time"
                            value={schedule.openTime}
                            onChange={(e) => updateSchedule(schedule.id, 'openTime', e.target.value)}
                            disabled={!schedule.active}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-light/30 block mb-1">Cierre</label>
                          <Input
                            type="time"
                            value={schedule.closeTime}
                            onChange={(e) => updateSchedule(schedule.id, 'closeTime', e.target.value)}
                            disabled={!schedule.active}
                          />
                        </div>
                        <div className="flex items-end">
                          <label className="flex items-center gap-3 cursor-pointer py-2">
                            <input
                              type="checkbox"
                              checked={schedule.active}
                              onChange={(e) => updateSchedule(schedule.id, 'active', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-10 h-6 rounded-full bg-white/10 peer-checked:bg-brand/30 relative transition-all">
                              <div className={`absolute top-1 left-1 w-4 h-4 rounded-full transition-all ${
                                schedule.active ? 'translate-x-4 bg-brand' : 'bg-light/40'
                              }`} />
                            </div>
                            <span className="text-sm text-light/60">
                              {schedule.active ? 'Activo' : 'Inactivo'}
                            </span>
                          </label>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => handleUpdate(schedule)}
                        disabled={saving === schedule.id}
                      >
                        {saving === schedule.id ? (
                          <div className="w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                        ) : (
                          <Save size={14} />
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
