import { query } from '../config/db.js';

// @desc    Get Trainer Dashboard Overview
// @route   GET /api/trainer/overview
// @access  Private (TRAINER)
export const getTrainerOverview = async (req, res) => {
  try {
    const trainerId = req.user.id;

    // Get assigned members
    const membersRes = await query(
      `SELECT u.id, u.name, u.email, u.phone, u.avatar 
       FROM users u 
       JOIN members m ON u.id = m.user_id 
       WHERE m.trainer_id = $1`,
      [trainerId]
    );

    // If no explicit assignment, return all active members for management
    const allMembers = membersRes.rows.length > 0 
      ? membersRes.rows 
      : (await query(`SELECT id, name, email, phone, avatar FROM users WHERE role = 'MEMBER' LIMIT 10`)).rows;

    res.status(200).json({
      success: true,
      assignedMembers: allMembers,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Assign Workout Plan to Member
// @route   POST /api/trainer/workout
// @access  Private (TRAINER)
export const assignWorkoutPlan = async (req, res) => {
  try {
    const trainerId = req.user.id;
    const { member_id, title, day_of_week, exercises } = req.body;

    const newPlan = await query(
      `INSERT INTO workout_plans (member_id, trainer_id, title, day_of_week, exercises)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [member_id, trainerId, title, day_of_week || 'Monday', JSON.stringify(exercises || [])]
    );

    res.status(201).json({ success: true, message: 'Workout plan assigned successfully!', plan: newPlan.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
