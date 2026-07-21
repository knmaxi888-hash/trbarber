import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/auth';

export const getSchedules = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const schedules = await prisma.schedule.findMany({ orderBy: { dayOfWeek: 'asc' } });
    res.json({ schedules });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const updateSchedule = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { openTime, closeTime, active } = req.body;

    const schedule = await prisma.schedule.update({
      where: { id },
      data: { openTime, closeTime, active },
    });

    res.json({ schedule });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
