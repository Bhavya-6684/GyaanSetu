// server.js — GyanSetu Express REST API (port 3001)
const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');

const usersRouter        = require('./routes/users');
const coinsRouter        = require('./routes/coins');
const lecturesRouter     = require('./routes/lectures');
const certificatesRouter = require('./routes/certificates');

const app  = express();
const PORT = process.env.PORT || 3001;

/* ---- Middleware ---- */
app.use(cors({ origin: '*' }));
app.use(bodyParser.json());

/* ---- Routes ---- */
app.use('/api/users',        usersRouter);
app.use('/api/auth',         usersRouter);   // /api/auth/register & /api/auth/login
app.use('/api/coins',        coinsRouter);
app.use('/api/lectures',     lecturesRouter);
app.use('/api/certificates', certificatesRouter);

/* ---- Root — API status page ---- */
app.get('/', (_req, res) => {
  res.send(`<!DOCTYPE html><html><head><title>GyanSetu API</title>
  <style>body{font-family:system-ui,sans-serif;background:#0d0821;color:#e2d9ff;padding:3rem;max-width:700px;margin:0 auto}
  h1{background:linear-gradient(135deg,#c4b5fd,#a5f3fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:2.2rem}
  .badge{display:inline-block;background:#10b981;color:#fff;padding:3px 12px;border-radius:99px;font-size:0.8rem;font-weight:700;margin-left:0.75rem;vertical-align:middle}
  table{width:100%;border-collapse:collapse;margin-top:1.5rem}
  th{text-align:left;padding:0.6rem 1rem;font-size:0.75rem;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;border-bottom:1px solid #2d1f5e}
  td{padding:0.7rem 1rem;border-bottom:1px solid rgba(255,255,255,0.06);font-size:0.9rem}
  .method{background:rgba(124,92,252,0.2);border:1px solid rgba(124,92,252,0.4);border-radius:4px;padding:2px 8px;font-size:0.75rem;font-weight:700;color:#c4b5fd;font-family:monospace}
  .method.post{background:rgba(16,185,129,0.15);border-color:rgba(16,185,129,0.3);color:#6ee7b7}
  .method.patch{background:rgba(251,191,36,0.15);border-color:rgba(251,191,36,0.3);color:#fcd34d}
  code{background:rgba(255,255,255,0.08);padding:2px 6px;border-radius:4px;font-size:0.85rem}</style></head>
  <body><h1>🎓 GyanSetu API <span class="badge">● ONLINE</span></h1>
  <p style="color:#94a3b8">RESTful backend for GyanSetu · Port 3001 · JSON file storage</p>
  <table><thead><tr><th>Method</th><th>Endpoint</th><th>Description</th></tr></thead><tbody>
  <tr><td><span class="method">GET</span></td><td><code>/api/health</code></td><td>Health check</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/auth/register</code></td><td>Register user</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/auth/login</code></td><td>Login</td></tr>
  <tr><td><span class="method">GET</span></td><td><code>/api/users/:id</code></td><td>Get user</td></tr>
  <tr><td><span class="method">GET</span></td><td><code>/api/coins/:userId</code></td><td>Get coin balance + history</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/coins/award</code></td><td>Award coins</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/coins/withdraw</code></td><td>Withdraw ₹10 (1000 coins)</td></tr>
  <tr><td><span class="method">GET</span></td><td><code>/api/lectures</code></td><td>List lectures</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/lectures</code></td><td>Upload lecture (+200 coins)</td></tr>
  <tr><td><span class="method patch">PATCH</span></td><td><code>/api/lectures/:id/complete</code></td><td>Complete lecture (+50 coins)</td></tr>
  <tr><td><span class="method post">POST</span></td><td><code>/api/certificates</code></td><td>Issue certificate (+500 coins)</td></tr>
  <tr><td><span class="method">GET</span></td><td><code>/api/certificates/:userId</code></td><td>Get certificates</td></tr>
  </tbody></table></body></html>`);
});

/* ---- Health check ---- */
app.get('/api/health', (_req, res) => res.json({ status: 'ok', server: 'GyanSetu API v1.0', timestamp: new Date().toISOString() }));

/* ---- 404 fallback ---- */
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

/* ---- Start ---- */
app.listen(PORT, () => {
  console.log(`\n🚀  GyanSetu API running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
