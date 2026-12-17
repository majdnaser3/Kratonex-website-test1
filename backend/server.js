// Kratonex web server. Zero dependencies, Node 18+.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const PORT = +process.env.PORT || 3000, PUB = path.join(__dirname, '..'), DATA = path.join(__dirname, 'data');
const ADMIN = process.env.ADMIN_TOKEN || '', HOOK = process.env.WEBHOOK_URL || '', PROXY = process.env.TRUST_PROXY === '1';
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };
const SEC = { 'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'", 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' };
const send = (res, code, body, type = 'application/json', extra = {}) => { res.writeHead(code, { ...SEC, 'Content-Type': type, ...extra }); res.end(body); };
const json = (res, code, obj) => send(res, code, JSON.stringify(obj), 'application/json', { 'Cache-Control': 'no-store' });
const content = () => JSON.parse(fs.readFileSync(path.join(DATA, 'content.json'), 'utf8'));

const hits = new Map();
function limited(ip) { const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 3600e3); a.push(now); hits.set(ip, a); return a.length > 5; }
setInterval(() => { const n = Date.now(); for (const [k, v] of hits) if (!v.some(t => n - t < 3600e3)) hits.delete(k); }, 600e3).unref();

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n);
function validate(b) {
  const d = { name: clean(b.name, 100), email: clean(b.email, 160), company: clean(b.company, 120), type: clean(b.type, 60), message: clean(b.message, 4000) };
  if (!d.name) return ['Enter your name.'];
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return ['Enter a valid email address.'];
  if (!d.type) return ['Choose a project type.'];
  if (d.message.length < 20) return ['Write at least 20 characters about your project.'];
  return [null, d];
}
function body(req) {
  return new Promise((ok, no) => { let n = 0; const c = []; req.on('data', x => { n += x.length; if (n > 16384) { no(Object.assign(new Error('big'), { code: 413 })); req.destroy(); } else c.push(x); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(c).toString() || '{}')); } catch { no(Object.assign(new Error('bad'), { code: 400 })); } }); });
}

async function api(req, res, url) {
  const ip = (PROXY && req.headers['x-forwarded-for']?.split(',')[0].trim()) || req.socket.remoteAddress || '';
  if (url.pathname === '/api/health') return json(res, 200, { status: 'ok', time: new Date().toISOString() });
  const m = url.pathname.match(/^\/api\/(services|work|team)$/);
  if (m && req.method === 'GET') return json(res, 200, content()[m[1]]);
  if (url.pathname === '/api/contact') {
    if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' });
    if (!(req.headers['content-type'] || '').includes('application/json')) return json(res, 415, { error: 'Send JSON.' });
    if (limited(ip)) return json(res, 429, { error: 'Too many messages from this address. Try again in an hour.' });
    let b; try { b = await body(req); } catch (e) { return json(res, e.code || 400, { error: e.code === 413 ? 'Message is too large.' : 'Invalid request.' }); }
    if (b.website) return json(res, 201, { ok: true }); // honeypot: pretend success
    const [err, d] = validate(b); if (err) return json(res, 422, { error: err });
    const rec = { id: crypto.randomUUID(), at: new Date().toISOString(), ipHash: crypto.createHash('sha256').update(ip + 'kx').digest('hex').slice(0, 16), ...d };
    fs.mkdirSync(DATA, { recursive: true }); fs.appendFileSync(path.join(DATA, 'messages.jsonl'), JSON.stringify(rec) + '\n');
    if (HOOK) fetch(HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `New Kratonex enquiry from ${d.name} <${d.email}> (${d.type}): ${d.message}` }) }).catch(e => console.error('webhook failed', e.message));
    return json(res, 201, { ok: true, id: rec.id });
  }
  if (url.pathname === '/api/admin/messages') {
    const t = (req.headers.authorization || '').replace(/^Bearer /, ''), a = Buffer.from(t), z = Buffer.from(ADMIN);
    if (!ADMIN || a.length !== z.length || !crypto.timingSafeEqual(a, z)) return json(res, 401, { error: 'Unauthorized.' });
    const f = path.join(DATA, 'messages.jsonl');
    return json(res, 200, fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).reverse() : []);
  }
  return json(res, 404, { error: 'Not found.' });
}

function serve(req, res, url) {
  if (!['GET', 'HEAD'].includes(req.method)) return send(res, 405, 'Method not allowed', 'text/plain');
  let p; try { p = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Bad request', 'text/plain'); }
  if (p.endsWith('/')) p += 'index';
  let f = path.join(PUB, path.normalize(p));
  if (!f.startsWith(PUB + path.sep) && f !== PUB) return send(res, 403, 'Forbidden', 'text/plain');
  if (!path.extname(f)) f += '.html';
  if (/[\\/](backend|node_modules)[\\/]/.test(f)) { f = path.join(PUB, '404.html'); }
  let code = 200;
  if (!fs.existsSync(f) || !fs.statSync(f).isFile() || path.basename(f) === '404.html' && p !== '/404') { f = path.join(PUB, '404.html'); code = 404; }
  const ext = path.extname(f), type = MIME[ext] || 'application/octet-stream';
  const cache = ext === '.html' ? 'no-cache' : ext === '.woff2' ? 'public, max-age=31536000, immutable' : 'public, max-age=86400';
  let buf = fs.readFileSync(f); const h = { 'Cache-Control': cache };
  if (/^(text|application\/(json|javascript))|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) { buf = zlib.gzipSync(buf); h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  send(res, code, req.method === 'HEAD' ? '' : buf, type, h);
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  (url.pathname.startsWith('/api/') ? api(req, res, url) : Promise.resolve(serve(req, res, url)))
    .catch(e => { console.error(e); if (!res.headersSent) json(res, 500, { error: 'Server error.' }); });
}).listen(PORT, () => console.log(`Kratonex running on http://localhost:${PORT}`));
