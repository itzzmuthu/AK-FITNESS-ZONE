import express from 'express';
import {
  getAdminAnalytics,
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/analytics', protect, authorize('ADMIN'), getAdminAnalytics);
router.get('/users', protect, authorize('ADMIN'), getAllUsers);
router.post('/users', protect, authorize('ADMIN'), createUser);
router.put('/users/:id', protect, authorize('ADMIN'), updateUser);
router.delete('/users/:id', protect, authorize('ADMIN'), deleteUser);

export default router;

