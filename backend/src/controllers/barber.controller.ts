import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/auth';

export const getBarbers = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const barbers = await prisma.barber.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
    });
    res.json({ barbers });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getBarber = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const barber = await prisma.barber.findUnique({
      where: { id },
      include: { appointments: { orderBy: { date: 'desc' }, take: 50 } },
    });

    if (!barber) {
      res.status(404).json({ error: 'Barbero no encontrado' });
      return;
    }

    res.json({ barber });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
