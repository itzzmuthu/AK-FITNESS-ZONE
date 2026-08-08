import express from 'express';
import { getTrainerOverview, assignWorkoutPlan } from '../controllers/trainerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/overview', protect, authorize('TRAINER', 'ADMIN'), getTrainerOverview);
router.post('/workout', protect, authorize('TRAINER', 'ADMIN'), assignWorkoutPlan);

export default router;
