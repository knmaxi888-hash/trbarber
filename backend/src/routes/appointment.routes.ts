import { Router } from 'express';
import {
  getAvailableSlots,
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  completeAppointment,
  cancelAppointment,
  deleteAppointment,
} from '../controllers/appointment.controller';
import { authenticate, authorize } from '../middlewares/auth';

const router = Router();

router.get('/slots', authenticate, getAvailableSlots);
router.post('/', authenticate, createAppointment);
router.get('/my', authenticate, getMyAppointments);
router.get('/', authenticate, authorize('ADMIN'), getAllAppointments);
router.patch('/:id/complete', authenticate, authorize('ADMIN', 'BARBER_GUSTAVO', 'BARBER_TONY'), completeAppointment);
router.patch('/:id/cancel', authenticate, cancelAppointment);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteAppointment);

export default router;
