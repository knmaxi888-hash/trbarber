import { Router } from 'express';
import { getBarbers, getBarber } from '../controllers/barber.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.get('/', authenticate, getBarbers);
router.get('/:id', authenticate, getBarber);

export default router;
