export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'BARBER_GUSTAVO' | 'BARBER_TONY';
}

export interface Barber {
  id: string;
  name: string;
  lastName: string;
  phone?: string;
  active: boolean;
}

export interface Customer {
  id: string;
  name: string;
  lastName: string;
  phone?: string;
  email?: string;
  appointments?: Appointment[];
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  price?: number;
  paymentMethod?: 'CASH' | 'MERCADO_PAGO' | 'TRANSFER' | 'OTHER';
  notes?: string;
  barber: Barber;
  barberId: string;
  customer: Customer;
  customerId: string;
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Schedule {
  id: string;
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  active: boolean;
}

export interface DashboardStats {
  today: number;
  week: number;
  month: number;
  totalCustomers: number;
  totalRevenue: number;
  cashRevenue: number;
  mpRevenue: number;
  pending: number;
  cancelled: number;
  completed: number;
  ticketAvg: number;
  dailyRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
}
