import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
      host: true,        // binds to 0.0.0.0
      port: 4000,
      strictPort: true,  // fail if port in use
      allowedHosts: ['host.docker.internal', 'localhost']
    }
});
