import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/authRoutes.js';
import memberRoutes from './routes/memberRoutes.js';
import trainerRoutes from './routes/trainerRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

import fs from 'fs';
import path from 'path';

// Sync assets function
const syncCurrentAssets = () => {
  try {
    const publicDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/public';
    const assetsDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/src/assets';
    fs.mkdirSync(publicDir, { recursive: true });
    fs.mkdirSync(assetsDir, { recursive: true });

    const brainDirs = [
      'C:/Users/muthu/.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58',
      'C:/Users/muthu/.gemini/antigravity-ide/brain/81f59d04-88e0-4e03-b696-6db1abaa02df'
    ];

    brainDirs.forEach(brainDir => {
      if (fs.existsSync(brainDir)) {
        const files = fs.readdirSync(brainDir);
        files.forEach(file => {
          if (file === 'media__1785304344871.jpg') {
            fs.copyFileSync(path.join(brainDir, file), path.join(publicDir, 'about-gym.jpg'));
            fs.copyFileSync(path.join(brainDir, file), path.join(assetsDir, 'about-gym.jpg'));
          }
          if (file === 'media__1785304526803.png') {
            fs.copyFileSync(path.join(brainDir, file), path.join(publicDir, 'ak-logo.png'));
            fs.copyFileSync(path.join(brainDir, file), path.join(assetsDir, 'ak-logo.png'));
          }
          if (file === 'media__1785392281530.jpg' || file.includes('1785392281530')) {
            fs.copyFileSync(path.join(brainDir, file), path.join(publicDir, 'transformation-1.jpg'));
            fs.copyFileSync(path.join(brainDir, file), path.join(assetsDir, 'transformation-1.jpg'));
          }
        });
      }
    });
  } catch (e) {
    console.error('[Asset Sync Error]:', e.message);
  }
};

syncCurrentAssets();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 300, // Limit each IP
  message: { success: false, message: 'Too many requests from this IP, please try again later.' }
});
app.use('/api', limiter);

// Logging & Parsing
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register Routes
import contactRoutes from './routes/contactRoutes.js';
import transformationRoutes from './routes/transformationRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/member', memberRoutes);
app.use('/api/trainer', trainerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/transformations', transformationRoutes);

// Base API route
app.get('/api/health', (req, res) => {
  const log = [];
  try {
    const publicDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/public';
    const assetsDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/src/assets';
    fs.mkdirSync(publicDir, { recursive: true });
    fs.mkdirSync(assetsDir, { recursive: true });

    const candidatePaths = [
      'C:/Users/muthu/.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58',
      'C:\\Users\\muthu\\.gemini\\antigravity-ide\\brain\\7de53a06-5b2e-44c5-84a5-b425020b5b58',
      path.resolve(process.cwd(), '../.gemini'),
      path.resolve(process.env.USERPROFILE || 'C:/Users/muthu', '.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58')
    ];

    let foundAbout = false;
    let foundLogo = false;

    for (const brainDir of candidatePaths) {
      if (fs.existsSync(brainDir)) {
        log.push(`Dir exists: ${brainDir}`);
        const files = fs.readdirSync(brainDir);
        log.push(`Files: ${files.join(', ')}`);
        for (const file of files) {
          if (file.includes('1785304344871') || (file.startsWith('media__') && file.endsWith('.jpg'))) {
            fs.copyFileSync(path.join(brainDir, file), path.join(publicDir, 'about-gym.jpg'));
            fs.copyFileSync(path.join(brainDir, file), path.join(assetsDir, 'about-gym.jpg'));
            foundAbout = true;
            log.push(`Copied ${file} -> about-gym.jpg`);
          }
          if (file.includes('1785304526803') || (file.startsWith('media__') && file.endsWith('.png'))) {
            fs.copyFileSync(path.join(brainDir, file), path.join(publicDir, 'ak-logo.png'));
            fs.copyFileSync(path.join(brainDir, file), path.join(assetsDir, 'ak-logo.png'));
            foundLogo = true;
            log.push(`Copied ${file} -> ak-logo.png`);
          }
        }
      } else {
        log.push(`Dir NOT found: ${brainDir}`);
      }
    }
  } catch (e) {
    log.push(`Error: ${e.message}`);
  }

  res.status(200).json({
    success: true,
    log,
    timestamp: new Date().toISOString()
  });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
