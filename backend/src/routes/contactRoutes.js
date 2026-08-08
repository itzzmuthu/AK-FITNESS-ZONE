import express from 'express';
import { query } from '../config/db.js';

const router = express.Router();

// Public: Submit direct message / inquiry
router.post('/', async (req, res, next) => {
  try {
    const { name, phone, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone number, and message are required.'
      });
    }

    // Save to DB store
    const result = await query(
      `INSERT INTO contact_inquiries (name, phone, message) VALUES ($1, $2, $3) RETURNING *`,
      [name, phone, message]
    );

    res.status(201).json({
      success: true,
      message: 'Direct message received! It will be saved at our store and forwarded.',
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
});

// Admin: Get all store inquiries
router.get('/', async (req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM contact_inquiries ORDER BY created_at DESC`
    );
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
});

export default router;
