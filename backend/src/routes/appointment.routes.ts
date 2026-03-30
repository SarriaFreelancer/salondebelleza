import { Router } from 'express';
import {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  cancelAppointment,
  confirmAppointment,
} from '../controllers/appointments.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { roleMiddleware } from '../middlewares/role.middleware';

const router = Router();

// 🔐 CLIENTE
router.post('/', authMiddleware, roleMiddleware('CLIENT'), createAppointment);
router.get('/my', authMiddleware, roleMiddleware('CLIENT'), getMyAppointments);
router.patch('/:id/cancel', authMiddleware, cancelAppointment);

// 🔐 ADMIN
router.get('/', authMiddleware, roleMiddleware('ADMIN'), getAllAppointments);
router.patch('/:id/confirm', authMiddleware, roleMiddleware('ADMIN'), confirmAppointment);

export default router;
