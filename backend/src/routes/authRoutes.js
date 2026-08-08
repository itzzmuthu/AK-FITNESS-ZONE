import express from 'express';
import {
  register,
  login,
  refreshToken,
  getMe,
  sendOtp,
  verifyOtp,
  logout
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

export default router;
