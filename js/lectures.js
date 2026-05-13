// lectures.js — Free lectures grid + course lecture player

const FREE_LECTURES = [
  { id:'fl1', title:'Introduction to Python Programming', instructor:'Prof. Ramesh Iyer', domain:'Technology', emoji:'🐍', duration:'45 min', views:'12.4K', description:'Learn variables, data types, and your first Python program from a retired computer science professor with 40 years of industry experience.' },
  { id:'fl2', title:'Understanding the Stock Market', instructor:'Ashok Trivedi', domain:'Finance', emoji:'📈', duration:'38 min', views:'23.1K', description:'Demystify NSE and BSE, understand how stocks work, and learn the basics of reading a stock chart from a veteran trader.' },
  { id:'fl3', title:'Yoga for Beginners — Morning Routine', instructor:'Yogi Chandrakant', domain:'Wellness', emoji:'🧘', duration:'55 min', views:'45.6K', description:'A gentle 55-minute morning yoga flow designed for all ages and flexibility levels. Breathe, stretch, and start your day right.' },
  { id:'fl4', title:'Madhubani Art — History & Basic Strokes', instructor:'Saraswati Devi', domain:'Arts & Crafts', emoji:'🎨', duration:'42 min', views:'8.9K', description:'Discover the ancient folk art of Madhubani painting, its cultural significance, and practice the five foundational strokes.' },
  { id:'fl5', title:'Personal Finance Basics for Young Adults', instructor:'C.A. Govind Pillai', domain:'Finance', emoji:'💰', duration:'50 min', views:'31.2K', description:'Learn budgeting, emergency funds, and the power of compound interest from a Chartered Accountant with 35 years of practice.' },
  { id:'fl6', title:'Raag Bhairav — Classical Vocal Introduction', instructor:'Pandit Mohan Das', domain:'Music', emoji:'🎵', duration:'60 min', views:'6.7K', description:'An introduction to the morning raag Bhairav. Learn the aroha-avaroha, characteristic phrases, and meditative quality of this raag.' },
  { id:'fl7', title:'South Indian Cooking — Masala Dosa Secrets', instructor:'Vimala Nair', domain:'Cooking', emoji:'🍛', duration:'35 min', views:'52.3K', description:'The authentic Masala Dosa recipe with the perfect crispy batter, spiced potato filling, and coconut chutney from a home cook with 50 years of mastery.' },
  { id:'fl8', title:'Sanskrit — Reading the Devanagari Script', instructor:'Prof. Krishnamurthy', domain:'Language', emoji:'🕉️', duration:'48 min', views:'5.4K', description:'Start reading Sanskrit in just one session. Learn the 14 vowels and consonants with simple memory techniques from a retired Sanskrit scholar.' },
  { id:'fl9', title:'How to Start a Small Business with ₹10,000', instructor:'S.K. Malhotra', domain:'Business', emoji:'🚀', duration:'40 min', views:'18.7K', description:'A practical guide to low-investment business ideas, micro-entrepreneurship, and the first steps to registering your business in India.' },
  { id:'fl10', title:'Excel Basics — Formulas That Save Hours', instructor:'Dr. Suresh Patel', domain:'Technology', emoji:'📊', duration:'52 min', views:'28.9K', description:'Master SUM, VLOOKUP, IF, COUNTIF, and pivot tables. Stop doing manually what Excel can do in seconds.' },
  { id:'fl11', title:'Pranayama for Stress Relief', instructor:'Yogi Chandrakant', domain:'Wellness', emoji:'🌬️', duration:'30 min', views:'34.5K', description:'Three powerful breathing techniques — Anulom Vilom, Kapalbhati, and Bhramari — to calm the nervous system and relieve anxiety.' },
  { id:'fl12', title:'Ayurvedic Kitchen Remedies', instructor:'Dr. Padmavathi', domain:'Wellness', emoji:'🌿', duration:'44 min', views:'15.2K', description:'Common kitchen ingredients as medicine — turmeric, ginger, neem, and amla — and how to use them safely for everyday ailments.' },
];

const COURSE_LECTURES = {
  c2: [
    { id:1, title:'HTML Foundations & Document Structure', duration:'42 min', free:true },
    { id:2, title:'CSS Selectors, Box Model & Flexbox', duration:'55 min', free:true },
    { id:3, title:'CSS Grid & Responsive Design', duration:'48 min', free:false },
    { id:4, title:'JavaScript Variables, Functions & DOM', duration:'60 min', free:false },
    { id:5, title:'Events, Forms & Validation', duration:'50 min', free:false },
    { id:6, title:'Fetch API & Working with JSON', duration:'45 min', free:false },
    { id:7, title:'Building Your First Full Website', duration:'90 min', free:false },
  ],
  c9: [
    { id:1, title:'How the Stock Market Works', duration:'40 min', free:true },
    { id:2, title:'Reading Candlestick Charts', duration:'50 min', free:true },
    { id:3, title:'Fundamental Analysis Basics', duration:'55 min', free:false },
    { id:4, title:'Technical Analysis & Indicators', duration:'60 min', free:false },
    { id:5, title:'Options & Futures — Introduction', duration:'65 min', free:false },
    { id:6, title:'Building a Portfolio Strategy', duration:'45 min', free:false },
  ],
  c1: [
    { id:1, title:'Installing Python & Your First Program', duration:'35 min', free:true },
    { id:2, title:'Variables, Strings & Numbers', duration:'40 min', free:true },
    { id:3, title:'Lists, Tuples & Dictionaries', duration:'45 min', free:false },
    { id:4, title:'Functions & Modules', duration:'50 min', free:false },
    { id:5, title:'File Handling & Exceptions', duration:'42 min', free:false },
    { id:6, title:'Automation Scripts — Real Projects', duration:'60 min', free:false },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  buildNavbar('lectures');
  buildFooter();

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get('course');

  if (courseId) {
    renderCourseLectures(courseId);
  } else {
    renderFreeLectures();
    initSearch();
    initDomainFilter();
  }
});

/* ============================================================
   FREE LECTURES GRID
   ============================================================ */
let activeFilter = 'All';
let searchQ = '';

function renderFreeLectures() {
  const grid = document.getElementById('lecturesGrid');
  if (!grid) return;

  const filtered = FREE_LECTURES.filter(l => {
    const domainOk = activeFilter === 'All' || l.domain === activeFilter;
    const searchOk = !searchQ || l.title.toLowerCase().includes(searchQ) || l.instructor.toLowerCase().includes(searchQ);
    return domainOk && searchOk;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text-muted)">
      <div style="font-size:3rem;margin-bottom:1rem">🎬</div>
      <h3>No lectures found</h3></div>`;
    return;
  }

  grid.innerHTML = filtered.map(l => `
    <div class="card lecture-grid-card" data-id="${l.id}" style="cursor:pointer;overflow:hidden">
      <div class="card-content">
        <div style="height:110px;background:linear-gradient(135deg,#1a0d3a,#0d1a2e);border-radius:var(--r-md);display:flex;align-items:center;justify-content:center;font-size:3rem;margin-bottom:1rem;position:relative">
          ${l.emoji}
          <div style="position:absolute;bottom:8px;right:8px;background:rgba(0,0,0,0.7);border-radius:var(--r-full);padding:2px 8px;font-size:0.72rem;color:#fff">▶ ${l.duration}</div>
        </div>
        <span class="badge badge-free" style="margin-bottom:0.5rem">FREE</span>
        <h3 style="font-size:0.9rem;font-weight:700;margin-bottom:0.4rem;line-height:1.4">${l.title}</h3>
        <p style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.5rem">👤 ${l.instructor}</p>
        <p style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.75rem;line-height:1.6">${l.description.slice(0,100)}...</p>
        <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--text-faint)">
          <span>👁 ${l.views} views</span><span>🏷 ${l.domain}</span>
        </div>
      </div>
    </div>`).join('');

  grid.querySelectorAll('.lecture-grid-card').forEach(card => {
    card.addEventListener('click', () => openLectureModal(card.dataset.id));
  });
}

function initSearch() {
  const input = document.getElementById('lectureSearch');
  if (!input) return;
  input.addEventListener('input', () => { searchQ = input.value.toLowerCase().trim(); renderFreeLectures(); });
}

function initDomainFilter() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      renderFreeLectures();
    });
  });
}

function openLectureModal(lectureId) {
  const l = FREE_LECTURES.find(x => x.id === lectureId);
  if (!l) return;
  document.getElementById('lModalTitle').textContent = l.title;
  document.getElementById('lModalEmoji').textContent = l.emoji;
  document.getElementById('lModalInstructor').textContent = `👤 ${l.instructor} · ${l.domain}`;
  document.getElementById('lModalDuration').textContent = `⏱ ${l.duration}`;
  document.getElementById('lModalViews').textContent = `👁 ${l.views} views`;
  document.getElementById('lModalDesc').textContent = l.description;
  openModal('lectureModal');
}

/* ============================================================
   COURSE LECTURE PLAYER
   ============================================================ */
function renderCourseLectures(courseId) {
  const section = document.getElementById('lecturesSection');
  const playerSection = document.getElementById('playerSection');
  if (!section || !playerSection) return;

  const enrolled = GS.isEnrolled(courseId);
  const lectures = COURSE_LECTURES[courseId] || generateGenericLectures(courseId);

  section.style.display = 'block';
  playerSection.style.display = 'block';

  const listEl = document.getElementById('lectureList');
  let currentIdx = 0;

  function renderList() {
    listEl.innerHTML = lectures.map((l, i) => {
      const locked = !enrolled && !l.free;
      const done = GS.getProgress(courseId) > (i / lectures.length * 100);
      return `<div class="lecture-item ${i === currentIdx ? 'active' : ''} ${locked ? 'locked' : ''}" data-idx="${i}">
        <div class="lecture-num">${i + 1}</div>
        <div class="lecture-info">
          <div class="lecture-title">${l.title}</div>
          <div class="lecture-meta">⏱ ${l.duration}${locked ? ' · Premium' : ''}</div>
        </div>
        ${locked ? '<span class="lecture-lock">🔒</span>' : done ? '<span class="lecture-done">✓</span>' : ''}
      </div>`;
    }).join('');

    listEl.querySelectorAll('.lecture-item:not(.locked)').forEach(item => {
      item.addEventListener('click', () => {
        currentIdx = parseInt(item.dataset.idx);
        updatePlayer(lectures[currentIdx]);
        listEl.querySelectorAll('.lecture-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const pct = Math.round(((currentIdx + 1) / lectures.length) * 100);
        GS.setProgress(courseId, pct);

        // Award lecture coins (only first time clicking each lecture)
        const doneKey = `gs_done_${courseId}_${currentIdx}`;
        if (!localStorage.getItem(doneKey)) {
          localStorage.setItem(doneKey, '1');
          if (typeof GS.awardLectureCoins === 'function') GS.awardLectureCoins();
        }

        // Course completion
        if (pct >= 100) {
          const completedKey = `gs_completed_${courseId}`;
          if (!localStorage.getItem(completedKey)) {
            localStorage.setItem(completedKey, '1');
            // Find course info
            const allCourses = typeof COURSES !== 'undefined' ? COURSES : [];
            const course = allCourses.find(c => c.id === courseId) || { title: courseId, instructor: 'GyanSetu Mentor' };
            if (typeof GS.awardCourseCoins === 'function') GS.awardCourseCoins(course.title);
            if (typeof GS.issueCertificate === 'function') {
              GS.issueCertificate(courseId, course.title, course.instructor);
            }
            const user = GS.getUser();
            const certUrl = `certificate.html?student=${encodeURIComponent(user ? user.name : 'Student')}&course=${encodeURIComponent(course.title)}&mentor=${encodeURIComponent(course.instructor)}&date=${encodeURIComponent(new Date().toLocaleDateString('en-IN', {year:'numeric',month:'long',day:'numeric'}))}`;
            // Show completion toast with certificate button
            const existing = document.querySelector('.toast');
            if (existing) existing.remove();
            const toast = document.createElement('div');
            toast.className = 'toast success show';
            toast.style.cssText = 'top:auto;bottom:2rem;right:2rem;max-width:380px';
            toast.innerHTML = `<span class="toast-icon">🎓</span><div><div class="toast-title">Course Complete!</div><div class="toast-msg">You've earned a certificate! <a href="${certUrl}" style="color:#7c5cfc;font-weight:700;text-decoration:underline">View Certificate 🎓</a></div></div>`;
            document.body.appendChild(toast);
            setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 8000);
          }
        }
      });
    });
    listEl.querySelectorAll('.lecture-item.locked').forEach(item => {
      item.addEventListener('click', () => {
        showToast('Premium Content', 'Enroll in this course to unlock all lectures', 'info');
      });
    });
  }

  function updatePlayer(lecture) {
    document.getElementById('playerTitle').textContent = lecture.title;
    document.getElementById('playerDesc').textContent = `This lecture covers key concepts in ${lecture.title.toLowerCase()}. Watch the full video below.`;
    document.getElementById('playerDuration').textContent = lecture.duration;
  }

  renderList();
  updatePlayer(lectures[0]);

  document.getElementById('playBtnMain').addEventListener('click', () => {
    showToast('Playing', `▶ ${lectures[currentIdx].title}`, 'info');
  });
}

function generateGenericLectures(courseId) {
  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Module ${i + 1}: Core Concepts`,
    duration: `${30 + i * 5} min`,
    free: i < 2
  }));
}
