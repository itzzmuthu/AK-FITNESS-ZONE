import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../config/jwt.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const { name, email, password, phone, role, is_student, student_id_card, institution_name } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
    }

    // Check if user exists
    const existing = await query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ success: false, message: 'User with this email already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const userRole = role && ['MEMBER', 'TRAINER', 'ADMIN'].includes(role.toUpperCase()) ? role.toUpperCase() : 'MEMBER';
    const isStudent = is_student === true || is_student === 'true' || Boolean(student_id_card);

    // Insert user into PostgreSQL
    const newUser = await query(
      `INSERT INTO users (name, email, password_hash, role, phone, is_verified, is_student, student_id_card, institution_name, student_discount_pct) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING id, name, email, role, phone, avatar, is_student, student_id_card, institution_name, student_discount_pct, created_at`,
      [
        name,
        email.toLowerCase(),
        password_hash,
        userRole,
        phone || null,
        true,
        isStudent,
        student_id_card || null,
        institution_name || null,
        isStudent ? 25 : 0
      ]
    );

    const user = newUser.rows[0];

    // Tokens
    const accessToken = generateAccessToken({ id: user.id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user.id });

    // Store refresh token
    await query('UPDATE users SET refresh_token = $1 WHERE id = $2', [refreshToken, user.id]);

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to AK FITNESS ZONE.',
      user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('[Register Error]:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fallback static accounts for offline/standalone execution
const FALLBACK_DEMO_ACCOUNTS = [
  {
    id: 1,
    name: 'AK Gym Admin',
    email: 'admin@akfitnesszone.com',
    role: 'ADMIN',
    phone: '+91 9944788047',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    is_verified: true,
    passwords: ['adminpassword123', 'admin123', 'admin']
  },
  {
    id: 1,
    name: 'AK Gym Admin',
    email: 'admin@gmail.com',
    role: 'ADMIN',
    phone: '+91 9944788047',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    is_verified: true,
    passwords: ['adminpassword123', 'admin123', 'admin']
  },
  {
    id: 2,
    name: 'Head Coach Alex',
    email: 'trainer@akfitnesszone.com',
    role: 'TRAINER',
    phone: '+91 8428863100',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400',
    is_verified: true,
    passwords: ['trainerpassword123', 'trainer123']
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'member@akfitnesszone.com',
    role: 'MEMBER',
    phone: '+91 9000000000',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    is_verified: true,
    passwords: ['memberpassword123', 'member123']
  }
];

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    const cleanEmail = email.trim().toLowerCase();

    let user = null;
    let isMatch = false;

    try {
      const userResult = await query('SELECT * FROM users WHERE email = $1', [cleanEmail]);
      if (userResult.rows.length > 0) {
        user = userResult.rows[0];
        isMatch = await bcrypt.compare(password, user.password_hash);
        // Also check if matches demo passwords if bcrypt compare fails
        if (!isMatch) {
          const fallbackAcc = FALLBACK_DEMO_ACCOUNTS.find(a => a.email === cleanEmail);
          if (fallbackAcc && fallbackAcc.passwords.includes(password)) {
            isMatch = true;
          }
        }
      }
    } catch (dbErr) {
      console.warn('[Login DB Notice]: Database disconnected or error, checking fallback accounts...');
    }

    // Fallback check if user not found in DB or DB down
    if (!user || !isMatch) {
      const fallbackAcc = FALLBACK_DEMO_ACCOUNTS.find(a => a.email === cleanEmail);
      if (fallbackAcc && fallbackAcc.passwords.includes(password)) {
        user = {
          id: fallbackAcc.id,
          name: fallbackAcc.name,
          email: fallbackAcc.email,
          role: fallbackAcc.role,
          phone: fallbackAcc.phone,
          avatar: fallbackAcc.avatar,
          is_verified: true
        };
        isMatch = true;
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const accessToken = generateAccessToken({ id: user.id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user.id });

    try {
      await query('UPDATE users SET refresh_token = $1 WHERE id = $2', [refreshToken, user.id]);
    } catch (dbErr) {
      // Ignore DB update error in fallback mode
    }

    delete user.password_hash;
    delete user.refresh_token;

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('[Login Error]:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Refresh Token
// @route   POST /api/auth/refresh
// @access  Public
export const refreshToken = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: 'Refresh token is required.' });
    }

    const decoded = verifyRefreshToken(token);
    const userResult = await query('SELECT id, role, refresh_token FROM users WHERE id = $1', [decoded.id]);

    if (userResult.rows.length === 0 || userResult.rows[0].refresh_token !== token) {
      return res.status(403).json({ success: false, message: 'Invalid or revoked refresh token.' });
    }

    const newAccessToken = generateAccessToken({ id: decoded.id, role: userResult.rows[0].role });
    res.status(200).json({ success: true, accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ success: false, message: 'Expired or invalid refresh token.' });
  }
};

// @desc    Get Current User
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

// @desc    Send OTP for passwordless login
// @route   POST /api/auth/send-otp
// @access  Public
export const sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, message: 'Phone number is required.' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    // Check if phone belongs to existing user or create temporary user
    const userRes = await query('SELECT id FROM users WHERE phone = $1', [phone]);
    if (userRes.rows.length > 0) {
      await query('UPDATE users SET otp_code = $1, otp_expires_at = $2 WHERE phone = $3', [otp, expiresAt, phone]);
    } else {
      const dummyPassword = await bcrypt.hash('AK_Fitness_OTP_' + Math.random(), 10);
      await query(
        `INSERT INTO users (name, email, password_hash, phone, otp_code, otp_expires_at, role) 
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [`User_${phone.slice(-4)}`, `${phone}@akfitness.local`, dummyPassword, phone, otp, expiresAt, 'MEMBER']
      );
    }

    console.log(`[OTP GENERATED for ${phone}]: ${otp}`);

    res.status(200).json({
      success: true,
      message: `OTP sent to ${phone} (Development Code: ${otp})`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) {
      return res.status(400).json({ success: false, message: 'Phone and OTP are required.' });
    }

    const userRes = await query('SELECT * FROM users WHERE phone = $1', [phone]);
    if (userRes.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'No account found with this phone number.' });
    }

    const user = userRes.rows[0];
    if (user.otp_code !== otp || new Date() > new Date(user.otp_expires_at)) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP code.' });
    }

    // Clear OTP
    await query('UPDATE users SET otp_code = NULL, otp_expires_at = NULL WHERE id = $1', [user.id]);

    const accessToken = generateAccessToken({ id: user.id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user.id });

    await query('UPDATE users SET refresh_token = $1 WHERE id = $2', [refreshToken, user.id]);

    delete user.password_hash;
    delete user.refresh_token;

    res.status(200).json({
      success: true,
      message: 'OTP verified successfully.',
      user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Logout User
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req, res) => {
  try {
    if (req.user) {
      await query('UPDATE users SET refresh_token = NULL WHERE id = $1', [req.user.id]);
    }
    res.status(200).json({ success: true, message: 'Logged out successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
