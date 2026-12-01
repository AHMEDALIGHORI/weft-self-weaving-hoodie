import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const ASSET_ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime'
};

function scanFiles(baseDir, relPrefix = '') {
  const out = [];
  if (!fs.existsSync(baseDir)) return out;
  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    const full = path.join(baseDir, entry.name);
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...scanFiles(full, rel));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (MIME_TYPES[ext]) {
        out.push(rel);
      }
    }
  }
  return out;
}

function weftMediaPlugin() {
  return {
    name: 'weft-media-bridge',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const urlPath = decodeURIComponent(req.url.split('?')[0]);

        if (urlPath === '/api/media-manifest') {
          const images = scanFiles(path.join(ASSET_ROOT, 'images'));
          const videos = scanFiles(path.join(ASSET_ROOT, 'videos'));
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ images, videos }));
          return;
        }

        if (urlPath.startsWith('/media/')) {
          const relPath = urlPath.replace(/^\/media\//, '');
          if (!relPath.startsWith('images/') && !relPath.startsWith('videos/')) {
            res.statusCode = 403;
            res.end('Forbidden');
            return;
          }
          const resolved = path.resolve(ASSET_ROOT, relPath);
          if (!resolved.startsWith(ASSET_ROOT) || !fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
            res.statusCode = 404;
            res.end('Not found');
            return;
          }

          const stat = fs.statSync(resolved);
          const ext = path.extname(resolved).toLowerCase();
          const contentType = MIME_TYPES[ext] || 'application/octet-stream';
          const range = req.headers.range;

          if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
            const chunkSize = end - start + 1;
            res.writeHead(206, {
              'Content-Range': `bytes ${start}-${end}/${stat.size}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': chunkSize,
              'Content-Type': contentType
            });
            fs.createReadStream(resolved, { start, end }).pipe(res);
          } else {
            res.writeHead(200, {
              'Content-Length': stat.size,
              'Accept-Ranges': 'bytes',
              'Content-Type': contentType
            });
            fs.createReadStream(resolved).pipe(res);
          }
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), weftMediaPlugin()],
  server: {
    port: 5178
  }
});
