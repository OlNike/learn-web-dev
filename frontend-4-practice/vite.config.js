import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mockBookingServer from './server/server.js';

export default defineConfig({
  plugins: [react(), mockBookingServer()],
  base: './'
});
