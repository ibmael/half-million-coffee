import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// halfm.sa's photos pass through this dev server, resized by their own image service.
// The live demo does the same through vercel.json: keep the two in step.
const proxy = {
  '/photo': { target: 'https://www.halfm.sa', changeOrigin: true, rewrite: (p: string) => p.replace('/photo', '/_next/image') },
  '/media': { target: 'https://halfm-cms-media-frankfurt.s3.eu-central-1.amazonaws.com', changeOrigin: true, rewrite: (p: string) => p.replace('/media', '') },
  // The cream coffee artwork (AI-made, not a real product photo) from the reference design.
  '/art': { target: 'https://half-million-coffee-story.lovable.app', changeOrigin: true, rewrite: (p: string) => p.replace('/art', '/__l5e/assets-v1/a921b387-1995-441a-9e13-fe9430064c59') },
};

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
