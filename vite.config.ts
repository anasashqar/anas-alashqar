import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  // Keep private drafts and unused student media out of production.
  plugins: [preact(), {
    name: 'publish-selected-media',
    apply: 'build',
    generateBundle() {
      const files = [
        'favicon.png', 'apple-touch-icon.png',
        ...readdirSync(page('public/fonts')).filter(f => f.endsWith('.woff2')).map(f => 'fonts/' + f),
        'media/anas-portrait.webp', 'media/gal-cedare-hall.webp',
        'media/gal-watersync-cover.webp', 'media/gal-tfp-device.webp',
        'media/support/students/coach-sim.webp', 'media/support/sim.webp',
        'media/support/c-motor.webp', 'media/support/ai-classifier.webp',
      ];
      for (const fileName of files) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(page('public/' + fileName)) });
      }
    },
  }],
  build: {
    outDir: 'dist',
    copyPublicDir: false,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: { main: page('./index.html'), support: page('./support.html'), admin: page('./admin.html') },
    },
  },
});
