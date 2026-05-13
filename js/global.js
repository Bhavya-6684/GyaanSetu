// global.js — Shared utilities: auth state, navbar, toast, animations

/* API base — switch to backend URL if running server */
const GS_API_BASE = ''; // e.g. 'http://localhost:3001'

/* ============================================================
   AUTH UTILITIES
   ============================================================ */
const GS = {
  getUser() {
    try { return JSON.parse(localStorage.getItem('gs_user')) || null; } catch { return null; }
  },
  saveUser(u) { localStorage.setItem('gs_user', JSON.stringify(u)); },
  logout() { localStorage.removeItem('gs_user'); window.location.href = 'login.html'; },
  isLoggedIn() { return !!this.getUser(); },
  requireAuth() {
    if (!this.isLoggedIn()) { window.location.href = 'login.html'; return false; }
    return true;
  },
  getUsers() {
    try { return JSON.parse(localStorage.getItem('gs_users')) || []; } catch { return []; }
  },
  saveUsers(arr) { localStorage.setItem('gs_users', JSON.stringify(arr)); },
  enrollCourse(courseId) {
    const u = this.getUser();
    if (!u) return;
    if (!u.enrolled) u.enrolled = [];
    if (!u.enrolled.includes(courseId)) u.enrolled.push(courseId);
    if (!u.progress) u.progress = {};
    if (!u.progress[courseId]) u.progress[courseId] = 0;
    this.saveUser(u);
  },
  isEnrolled(courseId) {
    const u = this.getUser();
    return u && u.enrolled && u.enrolled.includes(courseId);
  },
  setProgress(courseId, pct) {
    const u = this.getUser();
    if (!u) return;
    if (!u.progress) u.progress = {};
    u.progress[courseId] = pct;
    this.saveUser(u);
  },
  getProgress(courseId) {
    const u = this.getUser();
    return (u && u.progress && u.progress[courseId]) || 0;
  },

  /* ---- COIN SYSTEM ---- */
  _coinKey() { const u = this.getUser(); return u ? `gs_coins_${u.id}` : null; },
  _histKey() { const u = this.getUser(); return u ? `gs_coin_history_${u.id}` : null; },

  getCoins() {
    const k = this._coinKey(); if (!k) return 0;
    return parseInt(localStorage.getItem(k) || '0');
  },
  saveCoins(n) {
    const k = this._coinKey(); if (!k) return;
    localStorage.setItem(k, String(n));
    // also sync into user object
    const u = this.getUser(); if (u) { u.coins = n; this.saveUser(u); }
  },
  getCoinHistory() {
    const k = this._histKey(); if (!k) return [];
    try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; }
  },
  addCoins(amount, reason = '') {
    const bal = this.getCoins() + amount;
    this.saveCoins(bal);
    const hist = this.getCoinHistory();
    hist.unshift({ type: 'credit', amount, reason, date: new Date().toISOString(), balance: bal });
    const k = this._histKey(); if (k) localStorage.setItem(k, JSON.stringify(hist.slice(0, 100)));
    return bal;
  },
  deductCoins(amount, reason = '') {
    const cur = this.getCoins();
    if (cur < amount) return false;
    const bal = cur - amount;
    this.saveCoins(bal);
    const hist = this.getCoinHistory();
    hist.unshift({ type: 'debit', amount, reason, date: new Date().toISOString(), balance: bal });
    const k = this._histKey(); if (k) localStorage.setItem(k, JSON.stringify(hist.slice(0, 100)));
    return bal;
  },

  /* ---- MENTOR EARNINGS ---- */
  getMentorEarnings() {
    const u = this.getUser(); if (!u) return { totalCoins: 0, totalStudents: 0, uploads: 0 };
    try { return JSON.parse(localStorage.getItem(`gs_mentor_earnings_${u.id}`)) || { totalCoins: 0, totalStudents: 0, uploads: 0 }; } catch { return { totalCoins: 0, totalStudents: 0, uploads: 0 }; }
  },
  saveMentorEarnings(data) {
    const u = this.getUser(); if (!u) return;
    localStorage.setItem(`gs_mentor_earnings_${u.id}`, JSON.stringify(data));
  },

  /* ---- CERTIFICATES ---- */
  getCertificates() {
    const u = this.getUser(); if (!u) return [];
    try { return JSON.parse(localStorage.getItem(`gs_certificates_${u.id}`)) || []; } catch { return []; }
  },
  issueCertificate(courseId, courseName, mentorName) {
    const u = this.getUser(); if (!u) return;
    const certs = this.getCertificates();
    if (certs.find(c => c.courseId === courseId)) return; // already issued
    const cert = { courseId, courseName, mentorName, studentName: u.name, date: new Date().toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' }), issuedAt: new Date().toISOString() };
    certs.push(cert);
    localStorage.setItem(`gs_certificates_${u.id}`, JSON.stringify(certs));
    return cert;
  },

  /* ---- API HELPER (backend first, localStorage fallback) ---- */
  async apiCall(method, endpoint, data = null) {
    if (!GS_API_BASE) return null;
    try {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (data) opts.body = JSON.stringify(data);
      const res = await fetch(GS_API_BASE + endpoint, opts);
      return await res.json();
    } catch { return null; }
  }
};

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(title, msg, type = 'info', duration = 3500) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const icons = { success: '✅', error: '❌', info: '💡', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <div><div class="toast-title">${title}</div><div class="toast-msg">${msg}</div></div>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, duration);
}

/* ============================================================
   NAVBAR BUILDER
   ============================================================ */
function buildNavbar(activePage) {
  const user = GS.getUser();
  const initials = user ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '';

  const navLinks = [
    { href: 'index.html', label: 'Home', id: 'home' },
    { href: 'courses.html', label: 'Courses', id: 'courses' },
    { href: 'lectures.html', label: 'Lectures', id: 'lectures' },
    { href: 'about.html', label: 'About', id: 'about' },
  ];

  const linksHTML = navLinks.map(l =>
    `<li><a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a></li>`
  ).join('');

  const mobileLinksHTML = navLinks.map(l =>
    `<a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a>`
  ).join('');

  const authSection = user
    ? `<div class="dropdown" id="userDropdown">
        <div class="nav-avatar" id="avatarBtn" title="${user.name}">${initials}</div>
        <div class="dropdown-menu">
          <div class="dropdown-item" onclick="window.location.href='dashboard.html'">
            <span>📊</span><span>Dashboard</span>
          </div>
          <div class="dropdown-divider"></div>
          <div class="dropdown-item danger" onclick="GS.logout()">
            <span>🚪</span><span>Log Out</span>
          </div>
        </div>
       </div>`
    : `<a href="login.html" class="btn btn-outline btn-sm">Sign In</a>
       <a href="register.html" class="btn btn-primary btn-sm">Join Free</a>`;

  const navbar = document.createElement('nav');
  navbar.className = 'navbar';
  navbar.innerHTML = `
    <div class="container">
      <a href="index.html" class="nav-logo">
        <div class="nav-logo-icon">🎓</div>
        <span><span class="g">Gyan</span>Setu</span>
      </a>
      <ul class="nav-links">${linksHTML}</ul>
      <div class="nav-actions">${authSection}</div>
      <div class="hamburger" id="hamburger">
        <span></span><span></span><span></span>
      </div>
    </div>`;

  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  mobileMenu.id = 'mobileMenu';
  mobileMenu.innerHTML = mobileLinksHTML +
    (user
      ? `<a href="dashboard.html">📊 Dashboard</a><a href="#" onclick="GS.logout()">🚪 Log Out</a>`
      : `<a href="login.html">Sign In</a><a href="register.html">Join Free →</a>`);

  document.body.prepend(mobileMenu);
  document.body.prepend(navbar);

  // Hamburger toggle
  document.getElementById('hamburger').addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Dropdown toggle
  const dropdown = document.getElementById('userDropdown');
  if (dropdown) {
    document.getElementById('avatarBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }
}

/* ============================================================
   FOOTER BUILDER
   ============================================================ */
function buildFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-logo">
            <div class="nav-logo-icon">🎓</div>
            <span><span class="g">Gyan</span>Setu</span>
          </div>
          <p>Bridging generations through the timeless exchange of knowledge. Where wisdom meets ambition.</p>
        </div>
        <div class="footer-col">
          <h4>Learn</h4>
          <ul>
            <li><a href="courses.html">Browse Courses</a></li>
            <li><a href="lectures.html">Free Lectures</a></li>
            <li><a href="#" onclick="document.getElementById('gsChatBubble').click();return false;">Find a Mentor 🤖</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="register.html">Become a Mentor</a></li>
            <li><a href="dashboard.html">Dashboard</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 GyanSetu. Connecting generations, one skill at a time.</p>
        <div class="footer-socials">
          <div class="footer-social-btn" title="Twitter">𝕏</div>
          <div class="footer-social-btn" title="LinkedIn">in</div>
          <div class="footer-social-btn" title="Instagram">📷</div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(footer);
}

/* ============================================================
   INTERSECTION OBSERVER — Animate on scroll
   ============================================================ */
function initAnimations() {
  const els = document.querySelectorAll('.animate-in');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.count);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, suffix);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => observer.observe(el));
}

/* ============================================================
   MODAL HELPERS
   ============================================================ */
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) overlay.classList.add('active');
}
function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) overlay.classList.remove('active');
}
function setupModals() {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  });
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('active');
    });
  });
}

/* Init on DOMContentLoaded */
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initCounters();
  setupModals();
});
