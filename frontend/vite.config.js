import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Copy user uploaded images into public folder and remove unused section components
try {
  const publicDir = path.resolve(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const aboutSrc = 'C:/Users/muthu/.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58/media__1785304344871.jpg';
  const logoSrc = 'C:/Users/muthu/.gemini/antigravity-ide/brain/7de53a06-5b2e-44c5-84a5-b425020b5b58/media__1785304526803.png';

  if (fs.existsSync(aboutSrc)) {
    fs.copyFileSync(aboutSrc, path.join(publicDir, 'about-gym.jpg'));
    const assetsDir = path.resolve(__dirname, 'src/assets');
    if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
    fs.copyFileSync(aboutSrc, path.join(assetsDir, 'about-gym.jpg'));
    console.log('[Vite Setup] Copied about-gym.jpg');
  }
  if (fs.existsSync(logoSrc)) {
    fs.copyFileSync(logoSrc, path.join(publicDir, 'ak-logo.png'));
    const assetsDir = path.resolve(__dirname, 'src/assets');
    if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
    fs.copyFileSync(logoSrc, path.join(assetsDir, 'ak-logo.png'));
    console.log('[Vite Setup] Copied ak-logo.png');
  }

  // Delete removed section component files
  const glassStudioFile = path.resolve(__dirname, 'src/components/public/GlassmorphismStudio.jsx');
  const timingsFile = path.resolve(__dirname, 'src/components/public/ScheduleTimings.jsx');
  if (fs.existsSync(glassStudioFile)) fs.unlinkSync(glassStudioFile);
  if (fs.existsSync(timingsFile)) fs.unlinkSync(timingsFile);
} catch (err) {
  console.error('[Vite Setup Error]:', err.message);
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:5000',
        ws: true,
      },
    },
  },
});
