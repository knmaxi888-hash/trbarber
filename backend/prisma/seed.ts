import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const adminPassword = await bcrypt.hash(process.env.ADMIN_DEFAULT_PASSWORD || 'TRBarber2026!', 10);

  await prisma.user.upsert({
    where: { email: process.env.ADMIN_DEFAULT_EMAIL || 'admin@trbarber.com' },
    update: {},
    create: {
      email: process.env.ADMIN_DEFAULT_EMAIL || 'admin@trbarber.com',
      password: adminPassword,
      name: 'Administrador',
      role: 'ADMIN',
    },
  });

  const gustavoPassword = await bcrypt.hash('Gustavo2026!', 10);
  const gustavoUser = await prisma.user.upsert({
    where: { email: 'gustavo@trbarber.com' },
    update: {},
    create: {
      email: 'gustavo@trbarber.com',
      password: gustavoPassword,
      name: 'Gustavo',
      role: 'BARBER_GUSTAVO',
    },
  });

  const tonyPassword = await bcrypt.hash('Tony2026!', 10);
  const tonyUser = await prisma.user.upsert({
    where: { email: 'tony@trbarber.com' },
    update: {},
    create: {
      email: 'tony@trbarber.com',
      password: tonyPassword,
      name: 'Tony',
      role: 'BARBER_TONY',
    },
  });

  const gustavo = await prisma.barber.upsert({
    where: { id: 'gustavo-barber' },
    update: {},
    create: {
      id: 'gustavo-barber',
      name: 'Gustavo',
      lastName: 'Romero',
      active: true,
    },
  });

  const tony = await prisma.barber.upsert({
    where: { id: 'tony-barber' },
    update: {},
    create: {
      id: 'tony-barber',
      name: 'Tony',
      lastName: 'Romero',
      active: true,
    },
  });

  const schedules = [
    { dayOfWeek: 0, openTime: '00:00', closeTime: '00:00', active: false },
    { dayOfWeek: 1, openTime: '08:00', closeTime: '12:00', active: true },
    { dayOfWeek: 2, openTime: '08:00', closeTime: '12:00', active: true },
    { dayOfWeek: 3, openTime: '08:00', closeTime: '12:00', active: true },
    { dayOfWeek: 4, openTime: '08:00', closeTime: '12:00', active: true },
    { dayOfWeek: 5, openTime: '08:00', closeTime: '12:00', active: true },
    { dayOfWeek: 6, openTime: '08:00', closeTime: '12:00', active: true },
  ];

  for (const schedule of schedules) {
    await prisma.schedule.upsert({
      where: { id: `schedule-${schedule.dayOfWeek}` },
      update: schedule,
      create: { id: `schedule-${schedule.dayOfWeek}`, ...schedule },
    });
  }

  console.log('Database seeded!');
  console.log('Admin:', process.env.ADMIN_DEFAULT_EMAIL || 'admin@trbarber.com');
  console.log('Gustavo: gustavo@trbarber.com / Gustavo2026!');
  console.log('Tony: tony@trbarber.com / Tony2026!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
