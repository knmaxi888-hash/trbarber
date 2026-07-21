import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/auth';

export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }

    let barberFilter: any = {};
    if (user.role === 'BARBER_GUSTAVO') {
      const barber = await prisma.barber.findFirst({ where: { name: 'Gustavo' } });
      if (barber) barberFilter = { barberId: barber.id };
    } else if (user.role === 'BARBER_TONY') {
      const barber = await prisma.barber.findFirst({ where: { name: 'Tony' } });
      if (barber) barberFilter = { barberId: barber.id };
    }

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const yearStart = new Date(now.getFullYear(), 0, 1);

    const baseWhere = { ...barberFilter };

    const todayCount = await prisma.appointment.count({
      where: { ...baseWhere, date: { gte: todayStart, lt: todayEnd }, status: { not: 'CANCELLED' } },
    });

    const weekCount = await prisma.appointment.count({
      where: { ...baseWhere, date: { gte: weekStart }, status: { not: 'CANCELLED' } },
    });

    const monthCount = await prisma.appointment.count({
      where: { ...baseWhere, date: { gte: monthStart }, status: { not: 'CANCELLED' } },
    });

    const completedAppointments = await prisma.appointment.findMany({
      where: { ...baseWhere, status: 'COMPLETED' },
      select: { price: true, paymentMethod: true, date: true, createdAt: true },
    });

    const totalRevenue = completedAppointments.reduce((sum, a) => sum + (a.price || 0), 0);
    const cashRevenue = completedAppointments
      .filter(a => a.paymentMethod === 'CASH')
      .reduce((sum, a) => sum + (a.price || 0), 0);
    const mpRevenue = completedAppointments
      .filter(a => a.paymentMethod === 'MERCADO_PAGO')
      .reduce((sum, a) => sum + (a.price || 0), 0);

    const pendingCount = await prisma.appointment.count({
      where: { ...baseWhere, status: 'PENDING' },
    });
    const cancelledCount = await prisma.appointment.count({
      where: { ...baseWhere, status: 'CANCELLED' },
    });

    const totalCustomers = await prisma.customer.count();
    const ticketAvg = completedAppointments.length > 0
      ? totalRevenue / completedAppointments.length
      : 0;

    const uniqueCustomers = new Set(completedAppointments.map((_, i) => i)).size;

    const monthlyRevenue = completedAppointments
      .filter(a => a.date >= monthStart)
      .reduce((sum, a) => sum + (a.price || 0), 0);

    const weeklyRevenue = completedAppointments
      .filter(a => a.date >= weekStart)
      .reduce((sum, a) => sum + (a.price || 0), 0);

    const dailyRevenue = completedAppointments
      .filter(a => a.date >= todayStart)
      .reduce((sum, a) => sum + (a.price || 0), 0);

    const yearlyRevenue = completedAppointments
      .filter(a => a.date >= yearStart)
      .reduce((sum, a) => sum + (a.price || 0), 0);

    res.json({
      today: todayCount,
      week: weekCount,
      month: monthCount,
      totalCustomers,
      totalRevenue,
      cashRevenue,
      mpRevenue,
      pending: pendingCount,
      cancelled: cancelledCount,
      completed: completedAppointments.length,
      ticketAvg,
      dailyRevenue,
      weeklyRevenue,
      monthlyRevenue,
      yearlyRevenue,
    });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
