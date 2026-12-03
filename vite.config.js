import { defineConfig } from 'vite';

export default defineConfig({
    base: '/internet-connection-safety/',
    server: {
        host: '0.0.0.0'
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true
    }
});
