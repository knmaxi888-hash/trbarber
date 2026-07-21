import { Router } from 'express';
import { getCustomers, getCustomer } from '../controllers/customer.controller';
import { authenticate, authorize } from '../middlewares/auth';

const router = Router();

router.get('/', authenticate, authorize('ADMIN'), getCustomers);
router.get('/:id', authenticate, authorize('ADMIN'), getCustomer);

export default router;
