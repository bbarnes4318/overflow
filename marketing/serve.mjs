// Local preview of the built site, resolving addresses the way nginx does and
// passing /api/ to the messaging app when it is running.
//   node marketing/build.mjs && node marketing/serve.mjs      http://localhost:4180
import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), process.argv.includes('--release') ? 'dist-release' : 'dist');
const legal = join(root, '../../legal');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp':'image/webp', '.json':'application/json', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((req, res) => {
  const path = normalize(decodeURIComponent(req.url.split('?')[0]));
  if (path.startsWith('/api/')) {
    const up = http.request({ host: '127.0.0.1', port: process.env.API_PORT || 3100, method: req.method, path: req.url, headers: req.headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
    up.on('error', () => { res.writeHead(502, { 'Content-Type': 'application/json' }); res.end('{"error":"The messaging app is not running on this computer."}'); });
    return void req.pipe(up);
  }
  const hit = [path === '/' ? '/index.html' : path, path + '.html', path.replace(/\/$/,'') + '/index.html'].map((p) => join(root, p)).concat(join(legal, path + '.html'), join(legal, path)).find((p) => existsSync(p) && statSync(p).isFile());
  res.writeHead(hit ? 200 : 404, { 'Content-Type': hit ? TYPES[extname(hit)] || 'application/octet-stream' : 'text/plain' });
  res.end(hit ? readFileSync(hit) : 'Not found');
}).listen(process.env.PORT || 4180, '127.0.0.1', () => console.log('http://localhost:' + (process.env.PORT || 4180)));
