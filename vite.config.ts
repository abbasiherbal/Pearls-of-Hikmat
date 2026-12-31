import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Injects a deterministic build hash and complete precache asset list
      // into dist/pwabuilder-sw.js after copy-unbundled-src-assets completes.
      {
        name: 'pwabuilder-sw-manifest',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const swPath = path.join(distDir, 'pwabuilder-sw.js');
          if (!fs.existsSync(swPath)) {
            throw new Error('Expected dist/pwabuilder-sw.js to exist for PWABuilder precache injection.');
          }

          const allowedExtensions = new Set([
            '.html',
            '.js',
            '.css',
            '.ico',
            '.png',
            '.svg',
            '.jpg',
            '.jpeg',
            '.webp',
            '.woff',
            '.woff2',
            '.webmanifest',
          ]);
          const excludedBasenames = new Set(['pwabuilder-sw.js', 'sw.js', 'registerSW.js']);

          const discoveredUrls: string[] = [];
          const hash = crypto.createHash('sha256');

          const walk = (dir: string): void => {
            const entries = fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name));
            for (const entry of entries) {
              const fullPath = path.join(dir, entry.name);
              if (entry.isDirectory()) {
                walk(fullPath);
                continue;
              }
              if (excludedBasenames.has(entry.name) || /^workbox-.*\.js$/.test(entry.name)) {
                continue;
              }
              const ext = path.extname(entry.name).toLowerCase();
              if (!allowedExtensions.has(ext)) {
                continue;
              }
              const relUrl = '/' + path.relative(distDir, fullPath).split(path.sep).join('/');
              const stat = fs.statSync(fullPath);
              discoveredUrls.push(relUrl);
              hash.update(`${relUrl}:${stat.size}`);
              if (stat.size <= 12 * 1024 * 1024) {
                hash.update(fs.readFileSync(fullPath));
              }
            }
          };

          walk(distDir);

          const precacheUrls = Array.from(new Set(['/', '/index.html', '/offline.html', ...discoveredUrls]));
          const cacheVersion = hash.digest('hex').slice(0, 12);

          let swSource = fs.readFileSync(swPath, 'utf8');
          const versionPlaceholder = "const CACHE_VERSION = '__BUILD_CACHE_VERSION__';";
          const precachePlaceholder = '/*__PRECACHE_URLS__*/[]';
          if (!swSource.includes(versionPlaceholder) || !swSource.includes(precachePlaceholder)) {
            throw new Error('Missing PWABuilder SW placeholders in dist/pwabuilder-sw.js.');
          }

          swSource = swSource
            .replace(versionPlaceholder, `const CACHE_VERSION = '${cacheVersion}';`)
            .replace(precachePlaceholder, JSON.stringify(precacheUrls, null, 2));

          fs.writeFileSync(swPath, swSource, 'utf8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
