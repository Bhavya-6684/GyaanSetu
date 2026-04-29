// auth.js — Sign In / Sign Up logic

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  const isLogin = path.includes('login');
  const isRegister = path.includes('register');

  if (isLogin) initLogin();
  if (isRegister) initRegister();
});

/* ============================================================
   LOGIN
   ============================================================ */
function initLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  // Password toggle
  setupPassToggle('password', 'passToggle');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    let valid = true;

    if (!email || !isValidEmail(email)) {
      showFieldError('emailError', 'Please enter a valid email address');
      valid = false;
    }
    if (!password || password.length < 6) {
      showFieldError('passwordError', 'Password must be at least 6 characters');
      valid = false;
    }
    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    setLoading(btn, true);

    setTimeout(() => {
      const users = GS.getUsers();
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        setLoading(btn, false);
        showFieldError('passwordError', 'Invalid email or password');
        showToast('Login Failed', 'Check your email and password', 'error');
        return;
      }

      GS.saveUser(user);
      showToast('Welcome back!', `Great to see you, ${user.name.split(' ')[0]} 👋`, 'success');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
    }, 800);
  });
}

/* ============================================================
   REGISTER
   ============================================================ */
function initRegister() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  let selectedRole = '';

  // Role picker
  document.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedRole = card.dataset.role;
      document.getElementById('roleError').textContent = '';
    });
  });

  // Password toggle
  setupPassToggle('password', 'passToggle');
  setupPassToggle('confirmPassword', 'confirmPassToggle');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    let valid = true;

    if (!name || name.length < 2) {
      showFieldError('nameError', 'Please enter your full name (min 2 chars)');
      valid = false;
    }
    if (!email || !isValidEmail(email)) {
      showFieldError('emailError', 'Please enter a valid email address');
      valid = false;
    }
    if (!password || password.length < 6) {
      showFieldError('passwordError', 'Password must be at least 6 characters');
      valid = false;
    }
    if (password !== confirm) {
      showFieldError('confirmError', 'Passwords do not match');
      valid = false;
    }
    if (!selectedRole) {
      showFieldError('roleError', 'Please select your role');
      valid = false;
    }
    if (!valid) return;

    const users = GS.getUsers();
    if (users.find(u => u.email === email)) {
      showFieldError('emailError', 'This email is already registered');
      showToast('Account Exists', 'Try logging in instead', 'error');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    setLoading(btn, true);

    setTimeout(() => {
      const newUser = {
        id: 'u_' + Date.now(),
        name, email, password,
        role: selectedRole,
        enrolled: [],
        progress: {},
        joinedAt: new Date().toISOString()
      };
      users.push(newUser);
      GS.saveUsers(users);
      GS.saveUser(newUser);
      showToast('Welcome to GyanSetu!', `Account created successfully 🎉`, 'success');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
    }, 900);
  });
}

/* ============================================================
   HELPERS
   ============================================================ */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
  const inputId = id.replace('Error', '');
  const input = document.getElementById(inputId);
  if (input) input.classList.add('error');
}

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-input.error').forEach(el => el.classList.remove('error'));
}

function setLoading(btn, loading) {
  if (loading) {
    btn.dataset.text = btn.textContent;
    btn.innerHTML = '<div class="spinner"></div>';
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.dataset.text || btn.innerHTML;
    btn.disabled = false;
  }
}

function setupPassToggle(inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!input || !btn) return;
  btn.addEventListener('click', () => {
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.textContent = isPass ? '🙈' : '👁';
  });
}
