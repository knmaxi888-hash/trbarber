import { Router } from 'express';
import { getDashboardStats } from '../controllers/stats.controller';
import { authenticate, authorize } from '../middlewares/auth';

const router = Router();

router.get('/', authenticate, authorize('ADMIN', 'BARBER_GUSTAVO', 'BARBER_TONY'), getDashboardStats);

export default router;
