import express from 'express';
import {
  getAllTransformations,
  createTransformation,
  updateTransformation,
  deleteTransformation
} from '../controllers/transformationController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route to view transformations
router.get('/', getAllTransformations);

// Admin-only routes for CRUD operations
router.post('/', protect, authorize('ADMIN'), createTransformation);
router.put('/:id', protect, authorize('ADMIN'), updateTransformation);
router.delete('/:id', protect, authorize('ADMIN'), deleteTransformation);

export default router;
