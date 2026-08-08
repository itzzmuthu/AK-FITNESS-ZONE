import express from 'express';
import { getMemberSummary, addProgressLog } from '../controllers/memberController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/summary', protect, getMemberSummary);
router.post('/progress', protect, addProgressLog);

export default router;
