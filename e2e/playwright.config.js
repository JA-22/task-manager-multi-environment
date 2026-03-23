import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables for the current environment (dev / qa / prod)
const nodeEnv = process.env.NODE_ENV || 'development';

// Map to env file suffixes (.env.dev / .env.qa / .env.prod)
const envSuffix = nodeEnv === 'production' ? 'prod' : nodeEnv === 'qa' ? 'qa' : 'dev';

dotenv.config({ path: `.env` });
dotenv.config({ path: `.env.${envSuffix}` });

const frontendPort = process.env.FRONTEND_PORT || 5173;
const backendPort = process.env.BACKEND_PORT || 3000;
const frontendUrl = process.env.FRONTEND_URL || `http://localhost:${frontendPort}`;

export default defineConfig({
  testDir: './tests',

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {
    baseURL: frontendUrl,
    headless: true,
  },

  webServer: [
    {
      command: 'npm run dev',
      cwd: '../frontend',
      port: Number(frontendPort),
      timeout: 120000,
      reuseExistingServer: true,
    },
    {
      command: 'node server.js',
      cwd: '../backend',
      port: Number(backendPort),
      timeout: 120000,
      reuseExistingServer: true,
    }
  ],
});