import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Initialize Socket.io Server
export const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    console.log(`[Socket.io] User ${socket.id} joined room: ${roomId}`);
  });

  socket.on('send_message', (data) => {
    io.to(data.roomId).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// Connect to Database & Start Server
connectDB().then(async () => {
  try {
    const fs = await import('fs');
    const path = await import('path');
    const publicDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/public';
    const assetsDir = 'c:/Users/muthu/OneDrive/Desktop/AK/frontend/src/assets';
    fs.default.mkdirSync(publicDir, { recursive: true });
    fs.default.mkdirSync(assetsDir, { recursive: true });

    const brainDir = 'C:/Users/muthu/.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58';
    if (fs.default.existsSync(brainDir)) {
      const files = fs.default.readdirSync(brainDir);
      files.forEach(file => {
        if (file === 'media__1785304344871.jpg' || (file.startsWith('media__') && file.endsWith('.jpg'))) {
          fs.default.copyFileSync(path.default.join(brainDir, file), path.default.join(publicDir, 'about-gym.jpg'));
          fs.default.copyFileSync(path.default.join(brainDir, file), path.default.join(assetsDir, 'about-gym.jpg'));
          console.log('[Asset Sync] Copied about-gym.jpg successfully from', file);
        }
        if (file === 'media__1785304526803.png' || (file.startsWith('media__') && file.endsWith('.png'))) {
          fs.default.copyFileSync(path.default.join(brainDir, file), path.default.join(publicDir, 'ak-logo.png'));
          fs.default.copyFileSync(path.default.join(brainDir, file), path.default.join(assetsDir, 'ak-logo.png'));
          console.log('[Asset Sync] Copied ak-logo.png successfully from', file);
        }
      });
    }
  } catch (e) {
    console.error('[Asset Sync Error]:', e.message);
  }

  server.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 AK FITNESS ZONE API Server running on port ${PORT}`);
    console.log(`💪 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`====================================================`);
  });
});
