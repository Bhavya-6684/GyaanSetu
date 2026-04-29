// ============================================================
// RAZORPAY CONFIG
// Official public test key — works immediately for testing
// Replace with your own key from: https://dashboard.razorpay.com/app/keys
// ============================================================
const RAZORPAY_KEY_ID = 'rzp_test_1DP5mmOlF5G5ag';

const COURSES = [
  // TECHNOLOGY
  { id:'c1', domain:'Technology', title:'Python for Beginners — From Zero to Automation', instructor:'Prof. Ramesh Iyer', age:'72', type:'free', price:0, emoji:'🐍', rating:4.8, students:1240, lessons:18, duration:'6h 30m', tags:['Python','Automation','Beginners'] },
  { id:'c2', domain:'Technology', title:'Web Development Masterclass: HTML, CSS & JS', instructor:'Kavya Nair', age:'68', type:'paid', price:799, emoji:'💻', rating:4.9, students:2100, lessons:32, duration:'12h', tags:['HTML','CSS','JavaScript'] },
  { id:'c3', domain:'Technology', title:'Excel & Data Analysis for Non-Techies', instructor:'Dr. Suresh Patel', age:'65', type:'free', price:0, emoji:'📊', rating:4.7, students:890, lessons:14, duration:'4h', tags:['Excel','Data','Analysis'] },
  { id:'c4', domain:'Technology', title:'Smartphone Photography & Editing', instructor:'Meena Sharma', age:'70', type:'paid', price:499, emoji:'📱', rating:4.6, students:540, lessons:10, duration:'3h', tags:['Photography','Mobile','Editing'] },

  // ARTS & CRAFTS
  { id:'c5', domain:'Arts & Crafts', title:'Madhubani Painting: Ancient Art for Modern Minds', instructor:'Saraswati Devi', age:'75', type:'free', price:0, emoji:'🎨', rating:4.9, students:670, lessons:12, duration:'5h', tags:['Painting','Traditional','Art'] },
  { id:'c6', domain:'Arts & Crafts', title:'Pottery & Clay Work for Beginners', instructor:'Vikram Mehta', age:'63', type:'paid', price:999, emoji:'🏺', rating:4.8, students:320, lessons:16, duration:'8h', tags:['Pottery','Clay','Craft'] },
  { id:'c7', domain:'Arts & Crafts', title:'Embroidery & Textile Art Masterclass', instructor:'Lalita Rao', age:'69', type:'paid', price:699, emoji:'🧵', rating:4.7, students:450, lessons:20, duration:'7h', tags:['Embroidery','Textile','Craft'] },

  // FINANCE
  { id:'c8', domain:'Finance', title:'Personal Finance & Investment Basics', instructor:'C.A. Govind Pillai', age:'67', type:'free', price:0, emoji:'💰', rating:4.9, students:3400, lessons:15, duration:'5h 30m', tags:['Finance','Investment','Savings'] },
  { id:'c9', domain:'Finance', title:'Stock Market for Beginners — Indian Markets', instructor:'Ashok Trivedi', age:'71', type:'paid', price:1299, emoji:'📈', rating:4.8, students:1800, lessons:24, duration:'9h', tags:['Stocks','NSE','BSE','Investing'] },
  { id:'c10', domain:'Finance', title:'Retirement Planning & Pension Optimization', instructor:'Sunita Krishnan', age:'64', type:'paid', price:899, emoji:'🏦', rating:4.9, students:620, lessons:10, duration:'3h 30m', tags:['Retirement','Pension','Planning'] },

  // MUSIC
  { id:'c11', domain:'Music', title:'Classical Hindustani Vocals — Foundation', instructor:'Pandit Mohan Das', age:'78', type:'free', price:0, emoji:'🎵', rating:5.0, students:780, lessons:20, duration:'10h', tags:['Hindustani','Vocals','Classical'] },
  { id:'c12', domain:'Music', title:'Harmonium for Beginners', instructor:'Sushila Gupta', age:'66', type:'paid', price:599, emoji:'🎹', rating:4.7, students:340, lessons:14, duration:'6h', tags:['Harmonium','Beginners','Music'] },

  // WELLNESS
  { id:'c13', domain:'Wellness', title:'Yoga & Pranayama for All Ages', instructor:'Yogi Chandrakant', age:'73', type:'free', price:0, emoji:'🧘', rating:4.9, students:5600, lessons:25, duration:'8h', tags:['Yoga','Pranayama','Health'] },
  { id:'c14', domain:'Wellness', title:'Ayurvedic Home Remedies & Nutrition', instructor:'Dr. Padmavathi', age:'70', type:'paid', price:699, emoji:'🌿', rating:4.8, students:1200, lessons:18, duration:'6h', tags:['Ayurveda','Nutrition','Health'] },

  // LANGUAGE
  { id:'c15', domain:'Language', title:'Sanskrit for Everyday Life', instructor:'Prof. Krishnamurthy', age:'76', type:'free', price:0, emoji:'🕉️', rating:4.8, students:410, lessons:16, duration:'7h', tags:['Sanskrit','Language','Culture'] },
  { id:'c16', domain:'Language', title:'English Communication for Confident Speaking', instructor:"Margaret D'Souza", age:'65', type:'paid', price:799, emoji:'🗣️', rating:4.9, students:2300, lessons:22, duration:'8h', tags:['English','Communication','Speaking'] },

  // COOKING
  { id:'c17', domain:'Cooking', title:'Authentic South Indian Cooking Secrets', instructor:'Vimala Nair', age:'68', type:'free', price:0, emoji:'🍛', rating:5.0, students:4200, lessons:20, duration:'6h', tags:['Cooking','South Indian','Recipes'] },
  { id:'c18', domain:'Cooking', title:'Baking & Confectionery — From Scratch', instructor:'Rosy Mathew', age:'64', type:'paid', price:599, emoji:'🎂', rating:4.8, students:870, lessons:15, duration:'5h', tags:['Baking','Sweets','Confectionery'] },

  // BUSINESS
  { id:'c19', domain:'Business', title:'Start Your Business at Any Age', instructor:'S.K. Malhotra', age:'69', type:'free', price:0, emoji:'🚀', rating:4.7, students:1500, lessons:12, duration:'4h 30m', tags:['Entrepreneurship','Startup','Business'] },
  { id:'c20', domain:'Business', title:'Marketing & Branding for Small Businesses', instructor:'Priya Venkat', age:'62', type:'paid', price:999, emoji:'📣', rating:4.8, students:740, lessons:18, duration:'7h', tags:['Marketing','Branding','SMB'] },
];

const DOMAIN_COLORS = {
  'Technology':   'linear-gradient(135deg,#1e3a5f,#0d1a2e)',
  'Arts & Crafts':'linear-gradient(135deg,#3d1a5e,#1a0d2e)',
  'Finance':      'linear-gradient(135deg,#1a3d1a,#0d200d)',
  'Music':        'linear-gradient(135deg,#3d1a1a,#200d0d)',
  'Wellness':     'linear-gradient(135deg,#1a3d30,#0d2018)',
  'Language':     'linear-gradient(135deg,#3d301a,#20180d)',
  'Cooking':      'linear-gradient(135deg,#3d2a1a,#201208)',
  'Business':     'linear-gradient(135deg,#1a2a3d,#0d1420)',
};

let activeFilter = 'All';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  buildNavbar('courses');
  buildFooter();
  initFilters();
  initSearch();
  renderCourses();
  checkURLFilter();
  initFallbackModal();
});

function checkURLFilter() {
  const params = new URLSearchParams(window.location.search);
  const domain = params.get('domain');
  if (domain) {
    const tab = Array.from(document.querySelectorAll('.filter-tab')).find(t => t.dataset.filter === domain);
    if (tab) { tab.click(); } else { activeFilter = domain; renderCourses(); }
  }
}

function initFilters() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      renderCourses();
    });
  });
}

function initSearch() {
  const input = document.getElementById('courseSearch');
  if (!input) return;
  input.addEventListener('input', () => {
    searchQuery = input.value.toLowerCase().trim();
    renderCourses();
  });
}

function getFiltered() {
  return COURSES.filter(c => {
    const domainMatch = activeFilter === 'All' || c.domain === activeFilter;
    const q = searchQuery;
    const searchMatch = !q ||
      c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.domain.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q));
    return domainMatch && searchMatch;
  });
}

function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;
  const courses = getFiltered();

  if (!courses.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text-muted)">
      <div style="font-size:3rem;margin-bottom:1rem">🔍</div>
      <h3 style="margin-bottom:0.5rem">No courses found</h3>
      <p>Try a different search or filter</p>
    </div>`;
    return;
  }

  grid.innerHTML = courses.map(c => renderCourseCard(c)).join('');
  grid.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => handleEnroll(card.dataset.id));
  });
}

function renderCourseCard(c) {
  const enrolled = GS.isEnrolled(c.id);
  const progress = GS.getProgress(c.id);
  const bg = DOMAIN_COLORS[c.domain] || 'linear-gradient(135deg,#1a1a3d,#0d0d20)';
  const btnTxt = enrolled ? '▶ Continue' : c.type === 'free' ? '🎓 Enroll Free' : `Enroll — ₹${c.price}`;
  const btnClass = enrolled ? 'btn-primary' : c.type === 'free' ? 'btn-primary' : 'btn-amber';

  return `<div class="course-card" data-id="${c.id}">
    <div class="course-thumb" style="background:${bg}">
      <span style="font-size:3.5rem;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.5))">${c.emoji}</span>
      <div class="course-thumb-overlay"></div>
      <div class="course-thumb-badge">${c.type === 'free' ? '<span class="badge badge-free">FREE</span>' : '<span class="badge badge-paid">PAID</span>'}</div>
      ${c.type === 'paid' ? `<div class="course-thumb-price">&#8377;${c.price}</div>` : ''}
    </div>
    <div class="course-body">
      <div class="course-domain">${c.domain}</div>
      <div class="course-title">${c.title}</div>
      <div class="course-instructor">&#128100; ${c.instructor} &middot; Age ${c.age}</div>
      <div class="course-stats">
        <span class="stars">${'★'.repeat(Math.floor(c.rating))}${'☆'.repeat(5 - Math.floor(c.rating))}</span>
        <span>${c.rating}</span>
        <span>&middot; ${c.students.toLocaleString()} students</span>
        <span>&middot; ${c.lessons} lessons</span>
      </div>
      ${enrolled ? `<div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
        <div class="progress-label">${progress}% complete</div>` : ''}
      <div class="course-footer" style="margin-top:1rem">
        <span style="font-size:0.78rem;color:var(--text-muted)">&#9201; ${c.duration}</span>
        <button class="btn ${btnClass} btn-sm">${btnTxt}</button>
      </div>
    </div>
  </div>`;
}

function handleEnroll(courseId) {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return;

  if (GS.isEnrolled(courseId)) {
    window.location.href = `lectures.html?course=${courseId}`;
    return;
  }

  if (!GS.isLoggedIn()) {
    showToast('Sign In Required', 'Please sign in to enroll in courses', 'info');
    setTimeout(() => { window.location.href = 'login.html'; }, 1200);
    return;
  }

  if (course.type === 'free') {
    GS.enrollCourse(courseId);
    showToast('Enrolled!', 'You\'re now enrolled in "' + course.title + '" \uD83C\uDF89', 'success');
    setTimeout(() => renderCourses(), 500);
  } else {
    showPaymentModal(course);
  }
}

// ============================================================
// PAYMENT — Razorpay on http/https, fallback modal on file://
// ============================================================
function isRunningLocally() {
  return window.location.protocol === 'file:' || window.location.hostname === '';
}

function showPaymentModal(course) {
  // file:// protocol → Razorpay blocked by browser, use fallback
  if (isRunningLocally() || typeof Razorpay === 'undefined') {
    openFallbackModal(course);
    return;
  }

  const user = GS.getUser();
  const options = {
    key: RAZORPAY_KEY_ID,
    amount: course.price * 100,
    currency: 'INR',
    name: 'GyanSetu',
    description: course.title,
    image: 'https://placehold.co/80x80/7c5cfc/ffffff?text=GS',
    handler: function (response) {
      GS.enrollCourse(course.id);
      showToast('Payment Successful!',
        'Enrolled! ID: ' + response.razorpay_payment_id, 'success', 5000);
      setTimeout(() => {
        renderCourses();
        window.location.href = 'lectures.html?course=' + course.id;
      }, 1500);
    },
    prefill: {
      name: user ? user.name : '',
      email: user ? user.email : '',
      contact: ''
    },
    notes: { course_id: course.id },
    theme: { color: '#7c5cfc' },
    modal: {
      ondismiss: function () {
        showToast('Payment Cancelled', 'You can enroll anytime.', 'info');
      }
    }
  };

  try {
    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function (r) {
      showToast('Payment Failed', r.error.description || 'Please try again.', 'error');
    });
    rzp.open();
  } catch (err) {
    openFallbackModal(course);
  }
}

// ---- Fallback payment modal (for local file:// testing) ----
var _pendingCourse = null;

function openFallbackModal(course) {
  _pendingCourse = course;
  document.getElementById('fbModalCourse').textContent = course.title;
  document.getElementById('fbModalPrice').textContent = '\u20B9' + course.price;
  document.getElementById('fbModalTotal').textContent = '\u20B9' + course.price;
  document.getElementById('fbCardNum').value = '';
  document.getElementById('fbExpiry').value = '';
  document.getElementById('fbCvv').value = '';
  document.getElementById('fbName').value = '';
  openModal('fallbackPayModal');
}

function initFallbackModal() {
  var confirmBtn = document.getElementById('fbConfirmBtn');
  if (!confirmBtn) return;

  confirmBtn.addEventListener('click', function () {
    if (!_pendingCourse) return;
    var num  = document.getElementById('fbCardNum').value.replace(/\s/g, '');
    var exp  = document.getElementById('fbExpiry').value.trim();
    var cvv  = document.getElementById('fbCvv').value.trim();
    var name = document.getElementById('fbName').value.trim();

    if (num.length < 16 || !exp || cvv.length < 3 || !name) {
      showToast('Missing Details', 'Please fill all card fields', 'error');
      return;
    }

    setLoading(confirmBtn, true);
    setTimeout(function () {
      GS.enrollCourse(_pendingCourse.id);
      closeModal('fallbackPayModal');
      setLoading(confirmBtn, false);
      showToast('Payment Successful!', 'Enrolled in "' + _pendingCourse.title + '" \uD83C\uDF89', 'success');
      var id = _pendingCourse.id;
      _pendingCourse = null;
      setTimeout(function () {
        renderCourses();
        window.location.href = 'lectures.html?course=' + id;
      }, 1200);
    }, 1400);
  });

  document.getElementById('fbCardNum').addEventListener('input', function (e) {
    var v = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  });
  document.getElementById('fbExpiry').addEventListener('input', function (e) {
    var v = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
    e.target.value = v;
  });
}
