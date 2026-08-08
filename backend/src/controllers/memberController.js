import { query } from '../config/db.js';

// @desc    Get member dashboard summary
// @route   GET /api/member/summary
// @access  Private (MEMBER)
export const getMemberSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch user & membership plan
    const userRes = await query(
      `SELECT u.id, u.name, u.email, u.phone, u.avatar, u.role,
              m.start_date, m.end_date, m.status, m.qr_code_token,
              p.name as plan_name, p.price as plan_price
       FROM users u
       LEFT JOIN members m ON u.id = m.user_id
       LEFT JOIN membership_plans p ON m.membership_plan_id = p.id
       WHERE u.id = $1`,
      [userId]
    );

    const user = userRes.rows[0];

    // Fetch latest workout plan
    const workoutRes = await query(
      `SELECT * FROM workout_plans WHERE member_id = $1 ORDER BY created_at DESC LIMIT 1`,
      [userId]
    );

    // Fetch latest diet plan
    const dietRes = await query(
      `SELECT * FROM diet_plans WHERE member_id = $1 ORDER BY created_at DESC LIMIT 1`,
      [userId]
    );

    // Fetch latest progress log
    const progressRes = await query(
      `SELECT * FROM progress_logs WHERE member_id = $1 ORDER BY log_date DESC LIMIT 5`,
      [userId]
    );

    // Fetch total attendance count
    const attendanceRes = await query(
      `SELECT COUNT(*) FROM attendance WHERE user_id = $1`,
      [userId]
    );

    res.status(200).json({
      success: true,
      profile: user,
      workoutPlan: workoutRes.rows[0] || null,
      dietPlan: dietRes.rows[0] || null,
      progressHistory: progressRes.rows,
      totalAttendance: parseInt(attendanceRes.rows[0].count, 10),
    });
  } catch (error) {
    console.error('[Member Summary Error]:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add Progress Log
// @route   POST /api/member/progress
// @access  Private (MEMBER)
export const addProgressLog = async (req, res) => {
  try {
    const userId = req.user.id;
    const { weight_kg, height_cm, chest_cm, waist_cm, arms_cm, thigh_cm, notes } = req.body;

    const heightM = (height_cm || 170) / 100;
    const bmi = weight_kg ? (weight_kg / (heightM * heightM)).toFixed(1) : null;

    const newLog = await query(
      `INSERT INTO progress_logs 
       (member_id, weight_kg, height_cm, bmi, chest_cm, waist_cm, arms_cm, thigh_cm, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [userId, weight_kg, height_cm, bmi, chest_cm, waist_cm, arms_cm, thigh_cm, notes]
    );

    res.status(201).json({ success: true, message: 'Progress log added successfully!', log: newLog.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
