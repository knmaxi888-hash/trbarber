'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, User, ArrowRight, Check, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/utils';
import { Barber, TimeSlot } from '@/types';

const DAYS_NAMES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS_NAMES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function BookingSection() {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const currentYear = new Date().getFullYear();

  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api.barbers.list().then((data) => setBarbers(data.barbers)).catch(() => {});
  }, []);

  const loadSlots = useCallback(async (date: Date, barber: Barber) => {
    setLoadingSlots(true);
    setSelectedTime(null);
    try {
      const dateStr = date.toISOString().split('T')[0];
      const data = await api.appointments.slots(dateStr, barber.id);
      setSlots(data.slots);
    } catch {
      setSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate && selectedBarber) {
      loadSlots(selectedDate, selectedBarber);
    }
  }, [selectedDate, selectedBarber, loadSlots]);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const isToday = (day: number) => {
    const now = new Date();
    return day === now.getDate() && currentMonth === now.getMonth() && currentYear === now.getFullYear();
  };

  const isPast = (day: number) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const check = new Date(currentYear, currentMonth, day);
    return check < now;
  };

  const isSunday = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    return d.getDay() === 0;
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentMonth &&
      selectedDate.getFullYear() === currentYear
    );
  };

  const handleDateClick = (day: number) => {
    if (isPast(day) || isSunday(day)) return;
    setSelectedDate(new Date(currentYear, currentMonth, day));
  };

  const handleReserve = async () => {
    if (!selectedBarber || !selectedDate || !selectedTime || !name || !lastName) return;
    setSubmitting(true);
    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      await api.appointments.create({
        customerName: name,
        customerLastName: lastName,
        barberId: selectedBarber.id,
        date: dateStr,
        time: selectedTime,
      });

      const phone = selectedBarber.name === 'Tony'
        ? process.env.NEXT_PUBLIC_WHATSAPP_TONY
        : process.env.NEXT_PUBLIC_WHATSAPP_GUSTAVO;

      const formattedDate = `${selectedDate.getDate().toString().padStart(2, '0')}/${(selectedDate.getMonth() + 1).toString().padStart(2, '0')}/${selectedDate.getFullYear()}`;
      const message = encodeURIComponent(
        `Hola, mi nombre es:\n${name} ${lastName}\n\nQuiero confirmar mi turno.\n\nBarbero:\n${selectedBarber.name} ${selectedBarber.lastName}\n\nFecha:\n${formattedDate}\n\nHorario:\n${selectedTime} hs\n\nMuchas gracias.`
      );

      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
      setSuccess(true);
    } catch (err: any) {
      alert(err.message || 'Error al reservar');
    } finally {
      setSubmitting(false);
    }
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  if (success) {
    return (
      <section id="reservar" className="py-32 px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-12 border border-brand/20"
          >
            <div className="w-20 h-20 rounded-full bg-brand/20 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-brand" />
            </div>
            <h3 className="font-heading text-4xl tracking-wide text-light mb-3">
              TURNO RESERVADO
            </h3>
            <p className="text-light/50 mb-8">
              Se abrió WhatsApp para confirmar tu turno con el barbero.
            </p>
            <Button
              onClick={() => {
                setSuccess(false);
                setSelectedDate(null);
                setSelectedTime(null);
                setSelectedBarber(null);
                setName('');
                setLastName('');
              }}
              variant="secondary"
            >
              Reservar otro turno
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservar" className="py-32 px-6 lg:px-8 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/3 rounded-full blur-[200px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 mb-6">
            <CalendarDays size={14} className="text-brand" />
            <span className="text-xs font-medium text-brand/80 uppercase tracking-widest">
              Reservá tu turno
            </span>
          </div>
          <h2 className="font-heading text-6xl md:text-8xl tracking-tight text-light mb-4">
            ELEGÍ TU <span className="text-gradient">TURNO</span>
          </h2>
          <p className="text-light/40 text-lg max-w-md mx-auto">
            Seleccioná barbero, fecha y horario. Es rápido y fácil.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Barber Selection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-3xl p-6 border border-white/5 mb-6">
              <h3 className="font-heading text-xl tracking-wide text-light mb-4 flex items-center gap-2">
                <User size={18} className="text-brand" />
                ELEGÍ TU BARBERO
              </h3>
              <div className="space-y-3">
                {barbers.map((barber) => (
                  <button
                    key={barber.id}
                    onClick={() => {
                      setSelectedBarber(barber);
                      setSelectedTime(null);
                    }}
                    className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 ${
                      selectedBarber?.id === barber.id
                        ? 'border-brand/40 bg-brand/10 shadow-[0_0_20px_rgba(166,255,0,0.1)]'
                        : 'border-white/5 bg-dark-card hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-heading tracking-wide ${
                          selectedBarber?.id === barber.id
                            ? 'bg-brand text-dark'
                            : 'bg-white/5 text-light/60'
                        }`}
                      >
                        {barber.name[0]}{barber.lastName[0]}
                      </div>
                      <div>
                        <p className={`font-medium ${selectedBarber?.id === barber.id ? 'text-brand' : 'text-light'}`}>
                          {barber.name} {barber.lastName}
                        </p>
                        <p className="text-xs text-light/40">Barbero profesional</p>
                      </div>
                      {selectedBarber?.id === barber.id && (
                        <Check size={18} className="text-brand ml-auto" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="glass rounded-3xl p-6 border border-white/5">
              <h3 className="font-heading text-xl tracking-wide text-light mb-4">
                TUS DATOS
              </h3>
              <div className="space-y-4">
                <div>
                  <Label className="mb-1.5 block">Nombre</Label>
                  <Input
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="mb-1.5 block">Apellido</Label>
                  <Input
                    placeholder="Tu apellido"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Calendar & Slots */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-3xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={prevMonth}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-light/60 hover:text-brand hover:border-brand/30 transition-all"
                >
                  <ChevronLeft size={18} />
                </button>
                <h3 className="font-heading text-2xl tracking-wide text-light">
                  {MONTHS_NAMES[currentMonth].toUpperCase()} {currentYear}
                </h3>
                <button
                  onClick={nextMonth}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-light/60 hover:text-brand hover:border-brand/30 transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS_NAMES.map((day) => (
                  <div key={day} className="text-center text-xs text-light/30 py-2 font-medium">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const disabled = isPast(day) || isSunday(day);
                  const selected = isSelected(day);
                  const today = isToday(day);
                  const sunday = isSunday(day);

                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      disabled={disabled}
                      className={`relative aspect-square rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center ${
                        disabled
                          ? sunday
                            ? 'text-red-400/30 cursor-not-allowed bg-red-500/5'
                            : 'text-light/15 cursor-not-allowed'
                          : selected
                          ? 'bg-brand text-dark shadow-[0_0_20px_rgba(166,255,0,0.3)]'
                          : today
                          ? 'bg-white/10 text-brand border border-brand/20 hover:bg-brand/10'
                          : 'text-light/70 hover:bg-white/5 hover:text-light'
                      }`}
                    >
                      {day}
                      {today && !selected && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <AnimatePresence mode="wait">
                {selectedDate && selectedBarber && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8 pt-6 border-t border-white/5"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Clock size={16} className="text-brand" />
                      <h4 className="font-heading text-lg tracking-wide text-light">
                        HORARIOS DISPONIBLES
                      </h4>
                    </div>

                    {loadingSlots ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div key={i} className="h-12 rounded-xl bg-white/5 animate-pulse" />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {slots.map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => slot.available && setSelectedTime(slot.time)}
                            disabled={!slot.available}
                            className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                              !slot.available
                                ? 'bg-white/3 text-light/15 cursor-not-allowed line-through'
                                : selectedTime === slot.time
                                ? 'bg-brand text-dark shadow-[0_0_20px_rgba(166,255,0,0.3)]'
                                : 'bg-white/5 text-light/70 border border-white/5 hover:border-brand/30 hover:text-brand hover:bg-brand/5'
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Reserve Button */}
                    {selectedTime && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                      >
                        <Button
                          onClick={handleReserve}
                          disabled={!name || !lastName || submitting}
                          size="lg"
                          className="w-full"
                        >
                          {submitting ? (
                            <span className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                              Reservando...
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              <MessageCircle size={18} />
                              Reservar y abrir WhatsApp
                              <ArrowRight size={18} />
                            </span>
                          )}
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
