import { Router } from 'express';
import { getSchedules, updateSchedule } from '../controllers/schedule.controller';
import { authenticate, authorize } from '../middlewares/auth';

const router = Router();

router.get('/', getSchedules);
router.put('/:id', authenticate, authorize('ADMIN'), updateSchedule);

export default router;
