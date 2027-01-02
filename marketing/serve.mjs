// Look at the built site on this computer, with addresses resolved the way
// nginx does. /api/ goes to the messaging app when it is running.
//   node marketing/build-release.mjs && node marketing/serve.mjs     http://localhost:4180
import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), 'dist-release');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' };
const file = (p) => existsSync(p) && statSync(p).isFile();
http.createServer((req, res) => {
  const path = normalize(decodeURIComponent(req.url.split('?')[0]));
  if (path.startsWith('/api/')) {
    const up = http.request({ host: '127.0.0.1', port: process.env.API_PORT || 3100, method: req.method, path: req.url, headers: req.headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
    up.on('error', () => { res.writeHead(502, { 'Content-Type': 'application/json' }); res.end('{"error":"The messaging app is not running on this computer."}'); });
    return void req.pipe(up);
  }
  const hit = [path === '/' ? '/index.html' : path, path + '.html', path.replace(/\/$/, '') + '/index.html'].map((p) => join(root, p)).find(file);
  if (!hit) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return void res.end('Not found'); }
  const body = readFileSync(hit), type = TYPES[extname(hit)] || 'application/octet-stream', r = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (r) { const a = +r[1], b = Math.min(r[2] ? +r[2] : body.length - 1, body.length - 1); res.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${body.length}`, 'Content-Length': b - a + 1 }); return void res.end(body.subarray(a, b + 1)); }
  res.writeHead(200, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': body.length }); res.end(body);
}).listen(process.env.PORT || 4180, '127.0.0.1', () => console.log('http://localhost:' + (process.env.PORT || 4180)));
