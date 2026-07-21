import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/auth';
import { appointmentSchema, completeAppointmentSchema } from '../types/validations';

const AVAILABLE_TIMES = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00',
];

export const getAvailableSlots = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date, barberId } = req.query;

    if (!date || !barberId) {
      res.status(400).json({ error: 'Fecha y barbero requeridos' });
      return;
    }

    const dateStr = date as string;
    const dayOfWeek = new Date(dateStr + 'T12:00:00').getDay();

    if (dayOfWeek === 0) {
      res.json({ slots: [], message: 'Domingo cerrado' });
      return;
    }

    const bookedAppointments = await prisma.appointment.findMany({
      where: {
        barberId: barberId as string,
        date: new Date(dateStr + 'T12:00:00'),
        status: { in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS'] },
      },
      select: { time: true },
    });

    const bookedTimes = bookedAppointments.map(a => a.time);
    const slots = AVAILABLE_TIMES.map(time => ({
      time,
      available: !bookedTimes.includes(time),
    }));

    res.json({ slots });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const createAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const body = appointmentSchema.parse(req.body);

    const dateObj = new Date(body.date + 'T12:00:00');
    const dayOfWeek = dateObj.getDay();

    if (dayOfWeek === 0) {
      res.status(400).json({ error: 'No se pueden reservar domingos' });
      return;
    }

    const existing = await prisma.appointment.findUnique({
      where: {
        barberId_date_time: {
          barberId: body.barberId,
          date: dateObj,
          time: body.time,
        },
      },
    });

    if (existing) {
      res.status(409).json({ error: 'Ese horario ya está ocupado' });
      return;
    }

    let customer = await prisma.customer.findFirst({
      where: {
        name: body.customerName,
        lastName: body.customerLastName,
      },
    });

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: body.customerName,
          lastName: body.customerLastName,
          phone: body.customerPhone || null,
          email: body.customerEmail || null,
        },
      });
    }

    const appointment = await prisma.appointment.create({
      data: {
        date: dateObj,
        time: body.time,
        barberId: body.barberId,
        customerId: customer.id,
        status: 'PENDING',
      },
      include: { barber: true, customer: true },
    });

    res.status(201).json({ appointment });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'Ese horario ya está ocupado' });
      return;
    }
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getMyAppointments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }

    let barberId: string | undefined;
    if (user.role === 'BARBER_GUSTAVO') {
      const barber = await prisma.barber.findFirst({ where: { name: 'Gustavo' } });
      barberId = barber?.id;
    } else if (user.role === 'BARBER_TONY') {
      const barber = await prisma.barber.findFirst({ where: { name: 'Tony' } });
      barberId = barber?.id;
    }

    const where: any = {};
    if (barberId) where.barberId = barberId;

    const appointments = await prisma.appointment.findMany({
      where,
      include: { barber: true, customer: true },
      orderBy: [{ date: 'desc' }, { time: 'asc' }],
    });

    res.json({ appointments });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getAllAppointments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, from, to } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (from || to) {
      where.date = {};
      if (from) where.date.gte = new Date(from as string);
      if (to) where.date.lte = new Date(to as string);
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: { barber: true, customer: true },
      orderBy: [{ date: 'desc' }, { time: 'asc' }],
    });

    res.json({ appointments });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const completeAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const body = completeAppointmentSchema.parse(req.body);

    const appointment = await prisma.appointment.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        price: body.price,
        paymentMethod: body.paymentMethod,
        notes: body.notes,
      },
      include: { barber: true, customer: true },
    });

    res.json({ appointment });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: error.errors[0].message });
      return;
    }
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const cancelAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const appointment = await prisma.appointment.update({
      where: { id },
      data: { status: 'CANCELLED' },
      include: { barber: true, customer: true },
    });
    res.json({ appointment });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const deleteAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await prisma.appointment.delete({ where: { id } });
    res.json({ message: 'Turno eliminado' });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
