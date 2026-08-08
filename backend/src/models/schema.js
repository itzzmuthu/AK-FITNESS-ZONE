import { query } from '../config/db.js';
import bcrypt from 'bcryptjs';

export const initializeDatabaseSchema = async () => {
  const schemaSQL = `
    -- 1. Users Table
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) DEFAULT 'MEMBER' CHECK (role IN ('VISITOR', 'MEMBER', 'TRAINER', 'ADMIN')),
      phone VARCHAR(20),
      avatar VARCHAR(255) DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      is_verified BOOLEAN DEFAULT TRUE,
      is_student BOOLEAN DEFAULT FALSE,
      student_id_card TEXT,
      institution_name VARCHAR(200),
      student_discount_pct INT DEFAULT 25,
      otp_code VARCHAR(10),
      otp_expires_at TIMESTAMP,
      refresh_token TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Ensure student columns exist on existing database
    ALTER TABLE users ADD COLUMN IF NOT EXISTS is_student BOOLEAN DEFAULT FALSE;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS student_id_card TEXT;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS institution_name VARCHAR(200);
    ALTER TABLE users ADD COLUMN IF NOT EXISTS student_discount_pct INT DEFAULT 25;

    -- 2. Membership Plans Table
    CREATE TABLE IF NOT EXISTS membership_plans (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      duration_months INT NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      original_price NUMERIC(10, 2),
      description TEXT,
      features JSONB DEFAULT '[]',
      is_popular BOOLEAN DEFAULT FALSE,
      tag VARCHAR(50),
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 3. Members Table
    CREATE TABLE IF NOT EXISTS members (
      id SERIAL PRIMARY KEY,
      user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      membership_plan_id INT REFERENCES membership_plans(id) ON DELETE SET NULL,
      trainer_id INT REFERENCES users(id) ON DELETE SET NULL,
      start_date DATE DEFAULT CURRENT_DATE,
      end_date DATE,
      status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'EXPIRED', 'SUSPENDED')),
      qr_code_token VARCHAR(100) UNIQUE,
      emergency_phone VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 4. Trainers Table
    CREATE TABLE IF NOT EXISTS trainers (
      id SERIAL PRIMARY KEY,
      user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      specialization VARCHAR(200),
      experience_years INT DEFAULT 1,
      monthly_rate NUMERIC(10, 2) DEFAULT 2500,
      bio TEXT,
      rating NUMERIC(3, 2) DEFAULT 5.0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 5. Attendance Table
    CREATE TABLE IF NOT EXISTS attendance (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      date DATE DEFAULT CURRENT_DATE,
      check_in TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      check_out TIMESTAMP,
      status VARCHAR(20) DEFAULT 'PRESENT' CHECK (status IN ('PRESENT', 'LATE', 'ABSENT')),
      qr_hash VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, date)
    );

    -- 6. Workout Plans Table
    CREATE TABLE IF NOT EXISTS workout_plans (
      id SERIAL PRIMARY KEY,
      member_id INT REFERENCES users(id) ON DELETE CASCADE,
      trainer_id INT REFERENCES users(id) ON DELETE SET NULL,
      title VARCHAR(150) NOT NULL,
      day_of_week VARCHAR(20) NOT NULL,
      exercises JSONB DEFAULT '[]',
      is_completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 7. Diet Plans Table
    CREATE TABLE IF NOT EXISTS diet_plans (
      id SERIAL PRIMARY KEY,
      member_id INT REFERENCES users(id) ON DELETE CASCADE,
      trainer_id INT REFERENCES users(id) ON DELETE SET NULL,
      title VARCHAR(150) NOT NULL,
      target_calories INT DEFAULT 2200,
      target_protein_g INT DEFAULT 140,
      target_carbs_g INT DEFAULT 200,
      target_fat_g INT DEFAULT 60,
      meals JSONB DEFAULT '[]',
      water_liters NUMERIC(3, 1) DEFAULT 3.5,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 8. Progress Tracking Table
    CREATE TABLE IF NOT EXISTS progress_logs (
      id SERIAL PRIMARY KEY,
      member_id INT REFERENCES users(id) ON DELETE CASCADE,
      log_date DATE DEFAULT CURRENT_DATE,
      weight_kg NUMERIC(5, 2),
      height_cm NUMERIC(5, 2),
      bmi NUMERIC(4, 1),
      body_fat_pct NUMERIC(4, 1),
      chest_cm NUMERIC(5, 2),
      waist_cm NUMERIC(5, 2),
      arms_cm NUMERIC(5, 2),
      thigh_cm NUMERIC(5, 2),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 9. Payments Table
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      membership_plan_id INT REFERENCES membership_plans(id) ON DELETE SET NULL,
      amount NUMERIC(10, 2) NOT NULL,
      payment_method VARCHAR(50) DEFAULT 'RAZORPAY',
      razorpay_payment_id VARCHAR(100),
      razorpay_order_id VARCHAR(100),
      status VARCHAR(20) DEFAULT 'SUCCESS' CHECK (status IN ('SUCCESS', 'PENDING', 'FAILED', 'REFUNDED')),
      invoice_number VARCHAR(100) UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 10. Messages (Chat) Table
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      sender_id INT REFERENCES users(id) ON DELETE CASCADE,
      receiver_id INT REFERENCES users(id) ON DELETE CASCADE,
      room_id VARCHAR(100) NOT NULL,
      content TEXT NOT NULL,
      is_read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 11. Blogs Table
    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      content TEXT NOT NULL,
      excerpt TEXT,
      cover_image VARCHAR(255),
      author VARCHAR(100) DEFAULT 'AK FITNESS ZONE Team',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 12. Announcements Table
    CREATE TABLE IF NOT EXISTS announcements (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      content TEXT NOT NULL,
      priority VARCHAR(20) DEFAULT 'NORMAL' CHECK (priority IN ('LOW', 'NORMAL', 'HIGH', 'URGENT')),
      target_role VARCHAR(20) DEFAULT 'ALL',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 13. Contact Inquiries Table
    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      message TEXT NOT NULL,
      status VARCHAR(20) DEFAULT 'NEW',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 14. Transformations Table
    CREATE TABLE IF NOT EXISTS transformations (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      member_name VARCHAR(100) NOT NULL,
      weight_loss_kg VARCHAR(50) DEFAULT '15 kg',
      time_frame VARCHAR(50) DEFAULT '6 Months',
      description TEXT,
      image_url TEXT NOT NULL,
      is_featured BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await query(schemaSQL);
    console.log('[PostgreSQL Schema] All tables initialized successfully.');
    await seedDefaultData();
  } catch (error) {
    console.error('[PostgreSQL Schema Initialization Error]:', error.message);
  }
};

// Seed initial default plans & demo accounts
export const seedDefaultData = async () => {
  try {
    // 1. Seed Membership Plans
    const existingPlans = await query('SELECT COUNT(*) FROM membership_plans');
    if (parseInt(existingPlans.rows[0].count, 10) === 0) {
      console.log('[PostgreSQL Seeder] Seeding default AK FITNESS ZONE membership plans...');

      const insertPlanSQL = `
        INSERT INTO membership_plans (name, duration_months, price, original_price, description, features, is_popular, tag)
        VALUES 
        ('1 Month Standard', 1, 999.00, 1200.00, 'Monthly access to imported bio-mechanical equipment', '["Full Gym Access", "General Trainer Guidance", "Locker Room", "Cardio Zone"]', false, null),
        ('3 Months Quarterly', 3, 2499.00, 3000.00, '3 Months complete fitness transformation', '["Full Gym Access", "Diet Consultation", "Progress Tracking", "Save ₹500"]', false, null),
        ('6 Months Half-Yearly', 6, 4999.00, 6000.00, 'Best Value 6-month body sculpting package', '["Full Gym Access", "Custom PT Workout Plan", "Custom Diet Plan", "Free Water Bottle", "Save ₹1000"]', true, 'Best Value'),
        ('1 Year Annual', 12, 8999.00, 12000.00, 'Maximum savings full year commitment', '["Unlimited Gym Access", "Dedicated PT Assessment", "Custom Diet & Exercise", "VIP Locker", "Save ₹3000"]', false, null),
        ('Personal Trainer Addon', 1, 2500.00, 3500.00, '1-on-1 Personal Trainer Coaching', '["Daily 1-on-1 Coaching", "Custom Bodybuilding Workouts", "Strict Macro Diet Chart", "Fast Results"]', false, 'Popular Addon'),
        ('Group Sessions Addon', 1, 2000.00, 2800.00, 'High-intensity group fitness training', '["Group Strength Training", "Functional Bodybuilding", "Fat Loss Bootcamps"]', false, null);
      `;
      await query(insertPlanSQL);
      console.log('[PostgreSQL Seeder] Default membership plans seeded!');
    }

    // 2. Seed Default Accounts (Admin, Trainer, Member)
    const adminCheck = await query(`SELECT id FROM users WHERE email = 'admin@akfitnesszone.com'`);
    if (adminCheck.rows.length === 0) {
      console.log('[PostgreSQL Seeder] Seeding default Admin, Trainer, and Member accounts...');
      
      const adminPass = await bcrypt.hash('adminpassword123', 10);
      const trainerPass = await bcrypt.hash('trainerpassword123', 10);
      const memberPass = await bcrypt.hash('memberpassword123', 10);

      await query(
        `INSERT INTO users (name, email, password_hash, role, phone, is_verified) VALUES
         ('AK Gym Admin', 'admin@akfitnesszone.com', $1, 'ADMIN', '+91 9944788047', true),
         ('Head Coach Alex', 'trainer@akfitnesszone.com', $2, 'TRAINER', '+91 8428863100', true),
         ('John Doe', 'member@akfitnesszone.com', $3, 'MEMBER', '+91 9000000000', true)`,
        [adminPass, trainerPass, memberPass]
      );
      console.log('[PostgreSQL Seeder] Default demo accounts created!');
    }

    // 3. Seed Default Transformation
    const transCheck = await query('SELECT COUNT(*) FROM transformations');
    if (parseInt(transCheck.rows[0].count, 10) === 0) {
      console.log('[PostgreSQL Seeder] Seeding default real-time transformation...');
      await query(
        `INSERT INTO transformations (title, member_name, weight_loss_kg, time_frame, description, image_url, is_featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          'Real-Time Body Sculpting Transformation',
          'Ramesh Kumar',
          '18 kg Fat Loss',
          '6 Months',
          'Achieved dramatic waist reduction, belly fat loss, and core muscle toning with AK Fitness Zone imported bio-mechanical machinery & customized high-protein nutrition plan.',
          '/transformation-1.jpg',
          true
        ]
      );
      console.log('[PostgreSQL Seeder] Default real-time transformation seeded!');
    }
  } catch (err) {
    console.error('[PostgreSQL Seeder Error]:', err.message);
  }
};
