import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { existsSync } from 'fs';
import { resolve } from 'path';

function portfolioAssetsPlugin(): Plugin {
  const virtualModuleId = 'virtual:portfolio-assets';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  const detectAssets = () => {
    const rootDir = import.meta.dirname;
    const headshotCandidates = [
      'ansh-headshot.avif',
      'ansh-headshot.webp',
      'ansh-headshot.jpg',
      'ansh-headshot.jpeg',
      'ansh-headshot.png',
    ];
    const foundHeadshot = headshotCandidates.find((file) =>
      existsSync(resolve(rootDir, 'public', 'images', file))
    );
    const hasResumePdf = existsSync(
      resolve(rootDir, 'public', 'resume', 'Ansh-Gangwar-Resume.pdf')
    );

    return {
      hasHeadshot: Boolean(foundHeadshot),
      headshotPath: foundHeadshot ? `/images/${foundHeadshot}` : null,
      hasResumePdf,
      resumePdfPath: '/resume/Ansh-Gangwar-Resume.pdf',
    };
  };

  return {
    name: 'portfolio-assets-detector',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const assets = detectAssets();
        return `export default ${JSON.stringify(assets)};`;
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioAssetsPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@react-three')) {
              return 'r3f-vendor';
            }
            if (id.includes('three')) {
              return 'three-core';
            }
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'charts-vendor';
            }
            if (id.includes('framer-motion') || id.includes('gsap')) {
              return 'motion-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
  },
});
