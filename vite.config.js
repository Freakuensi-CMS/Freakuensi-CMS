import { defineConfig } from 'vite';

// Saat `npm run dev`, panggilan /api dan /files diteruskan ke backend lokal.
// Di produksi dilakukan vercel.json (Vercel) atau functions/_middleware.js (Cloudflare Pages).
const backend = 'https://freakuensi-backend.vercel.app';
export default defineConfig({
  server: { proxy: { '/api': backend, '/files': backend } }
});
