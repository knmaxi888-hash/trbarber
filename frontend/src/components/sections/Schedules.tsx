'use client';

import { motion } from 'framer-motion';
import { Clock, CalendarDays, Coffee, Scissors } from 'lucide-react';

const scheduleData = [
  {
    day: 'Lunes a Sábado',
    morning: '08:00 - 12:00',
    afternoon: '16:00 - 20:00',
    icon: Scissors,
    available: true,
  },
  {
    day: 'Domingos',
    morning: 'Cerrado',
    afternoon: '',
    icon: Coffee,
    available: false,
  },
];

export default function Schedules() {
  return (
    <section id="horarios" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 mb-6">
            <Clock size={14} className="text-brand" />
            <span className="text-xs font-medium text-brand/80 uppercase tracking-widest">
              Horarios
            </span>
          </div>
          <h2 className="font-heading text-6xl md:text-8xl tracking-tight text-light mb-4">
            CUÁndo <span className="text-gradient">ESTAMOS</span>
          </h2>
          <p className="text-light/40 text-lg max-w-md mx-auto">
            Trabajamos únicamente con reserva previa. Aboná el 50% para confirmar tu turno.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {scheduleData.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`group relative rounded-3xl p-8 transition-all duration-500 ${
                item.available
                  ? 'glass border border-white/5 hover:border-brand/20 hover:shadow-[0_0_40px_rgba(166,255,0,0.08)]'
                  : 'bg-dark-card/50 border border-white/5 opacity-60'
              }`}
            >
              <div className="flex items-start gap-5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    item.available
                      ? 'bg-brand/10 border border-brand/20 group-hover:bg-brand/20'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  <item.icon
                    size={24}
                    className={item.available ? 'text-brand' : 'text-light/30'}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl tracking-wide text-light mb-3">
                    {item.day.toUpperCase()}
                  </h3>
                  {item.available ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                        <div>
                          <span className="text-xs text-light/40 uppercase tracking-wider">Mañana</span>
                          <p className="text-light/80 text-sm font-medium">{item.morning}</p>
                        </div>
                      </div>
                      <div className="w-full h-px bg-white/5" />
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                        <div>
                          <span className="text-xs text-light/40 uppercase tracking-wider">Tarde</span>
                          <p className="text-light/80 text-sm font-medium">{item.afternoon}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <p className="text-light/40 text-sm font-medium">{item.morning}</p>
                    </div>
                  )}
                </div>
              </div>

              {item.available && (
                <div className="absolute top-4 right-4">
                  <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl glass border border-white/5">
            <CalendarDays size={16} className="text-brand" />
            <span className="text-sm text-light/60">
              Seleccioná un horario en la sección de <a href="#reservar" className="text-brand hover:underline">reservas</a> para ver disponibilidad en tiempo real
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
