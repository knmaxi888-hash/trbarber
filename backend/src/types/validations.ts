import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

export const appointmentSchema = z.object({
  customerName: z.string().min(1, 'Nombre requerido'),
  customerLastName: z.string().min(1, 'Apellido requerido'),
  customerPhone: z.string().optional(),
  customerEmail: z.string().email().optional().or(z.literal('')),
  barberId: z.string().min(1, 'Barbero requerido'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (YYYY-MM-DD)'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Hora inválida (HH:MM)'),
});

export const completeAppointmentSchema = z.object({
  price: z.number().min(0, 'Precio inválido'),
  paymentMethod: z.enum(['CASH', 'MERCADO_PAGO', 'TRANSFER', 'OTHER']),
  notes: z.string().optional(),
});

export const scheduleSchema = z.object({
  dayOfWeek: z.number().min(0).max(6),
  openTime: z.string().regex(/^\d{2}:\d{2}$/),
  closeTime: z.string().regex(/^\d{2}:\d{2}$/),
  active: z.boolean(),
});

export const createUserSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  name: z.string().min(1, 'Nombre requerido'),
  role: z.enum(['ADMIN', 'BARBER_GUSTAVO', 'BARBER_TONY']),
});
