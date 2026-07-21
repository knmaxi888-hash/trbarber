import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middlewares/auth';

export const getCustomers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { search } = req.query;

    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { lastName: { contains: search as string, mode: 'insensitive' } },
        { phone: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const customers = await prisma.customer.findMany({
      where,
      include: {
        appointments: {
          include: { barber: true },
          orderBy: { date: 'desc' },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json({ customers });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        appointments: {
          include: { barber: true },
          orderBy: { date: 'desc' },
        },
      },
    });

    if (!customer) {
      res.status(404).json({ error: 'Cliente no encontrado' });
      return;
    }

    res.json({ customer });
  } catch {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
