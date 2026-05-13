// mentor-dashboard.js — Mentor-specific dashboard: upload lectures, manage earnings, wallet

/* ============================================================
   MENTOR LECTURE STORAGE
   ============================================================ */
function getMentorLectures() {
  const u = GS.getUser(); if (!u) return [];
  try { return JSON.parse(localStorage.getItem(`gs_mentor_lectures_${u.id}`)) || []; } catch { return []; }
}
function saveMentorLectures(arr) {
  const u = GS.getUser(); if (!u) return;
  localStorage.setItem(`gs_mentor_lectures_${u.id}`, JSON.stringify(arr));
}

/* ============================================================
   RENDER MENTOR OVERVIEW STATS
   ============================================================ */
function renderMentorOverview() {
  const earnings = GS.getMentorEarnings();
  const lectures = getMentorLectures();
  const coins = GS.getCoins();

  const el = id => document.getElementById(id);
  if (el('m-stat-uploads')) el('m-stat-uploads').textContent = lectures.length;
  if (el('m-stat-students')) el('m-stat-students').textContent = earnings.totalStudents || 0;
  if (el('m-stat-coins')) el('m-stat-coins').textContent = coins.toLocaleString();
  if (el('m-stat-earnings')) el('m-stat-earnings').textContent = '₹' + Math.floor(coins / 100);
}

/* ============================================================
   RENDER MENTOR LECTURES TABLE
   ============================================================ */
function renderMentorLectures() {
  const lectures = getMentorLectures();
  const container = document.getElementById('mentorLecturesTable');
  if (!container) return;

  if (!lectures.length) {
    container.innerHTML = `<div class="mentor-empty-state">
      <div style="font-size:3rem;margin-bottom:1rem">📤</div>
      <h3>No lectures uploaded yet</h3>
      <p>Use the form above to upload your first lecture.</p>
    </div>`;
    return;
  }

  container.innerHTML = `
    <table class="mentor-table">
      <thead><tr>
        <th>Title</th><th>Domain</th><th>Type</th><th>YouTube URL</th><th>Coins Earned</th><th>Actions</th>
      </tr></thead>
      <tbody>
        ${lectures.map((l, i) => `
          <tr>
            <td><strong>${l.title}</strong></td>
            <td><span class="mentor-tag-pill">${l.domain}</span></td>
            <td><span class="mentor-type-pill ${l.type === 'free' ? 'free' : 'paid'}">${l.type === 'free' ? '🆓 Free' : '💎 Paid ₹' + l.price}</span></td>
            <td><a href="${l.youtubeUrl}" target="_blank" style="color:var(--primary-light);font-size:0.8rem">▶ Watch</a></td>
            <td style="color:var(--amber);font-weight:700">+200 🪙</td>
            <td>
              <button class="mentor-del-btn" onclick="deleteMentorLecture(${i})">🗑</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

function deleteMentorLecture(idx) {
  if (!confirm('Delete this lecture?')) return;
  const arr = getMentorLectures();
  arr.splice(idx, 1);
  saveMentorLectures(arr);
  renderMentorLectures();
  renderMentorOverview();
  showToast('Lecture deleted', 'The lecture has been removed.', 'info');
}

/* ============================================================
   UPLOAD LECTURE FORM HANDLER
   ============================================================ */
function initUploadForm() {
  const form = document.getElementById('uploadLectureForm');
  if (!form) return;

  // Toggle price field
  document.querySelectorAll('input[name="lectureType"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const priceRow = document.getElementById('priceRow');
      if (priceRow) priceRow.style.display = radio.value === 'paid' ? 'block' : 'none';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.lectureTitle.value.trim();
    const domain = form.lectureDomain.value;
    const type = form.lectureType.value;
    const price = type === 'paid' ? parseInt(form.lecturePrice.value || 499) : 0;
    const youtubeUrl = form.lectureUrl.value.trim();
    const description = form.lectureDesc.value.trim();

    if (!title || !domain || !youtubeUrl) {
      showToast('Missing fields', 'Please fill in all required fields.', 'error');
      return;
    }

    const lecture = {
      id: Date.now(),
      title, domain, type, price, youtubeUrl, description,
      uploadedAt: new Date().toISOString()
    };

    const arr = getMentorLectures();
    arr.unshift(lecture);
    saveMentorLectures(arr);

    // Award coins
    GS.awardMentorUploadCoins();

    form.reset();
    document.getElementById('priceRow').style.display = 'none';
    renderMentorLectures();
    renderMentorOverview();
    showToast('🎉 Lecture Uploaded!', 'Your lecture is live. +200 GyanCoins earned!', 'success');
  });
}

/* ============================================================
   COIN WALLET
   ============================================================ */
function renderWallet() {
  const coins = GS.getCoins();
  const history = GS.getCoinHistory();

  const balEl = document.getElementById('walletBalance');
  const rupeeEl = document.getElementById('walletRupees');
  const histEl = document.getElementById('coinHistory');

  if (balEl) balEl.textContent = coins.toLocaleString();
  if (rupeeEl) rupeeEl.textContent = '₹' + Math.floor(coins / 100).toFixed(0);

  // Withdrawal eligibility
  const withdrawBtn = document.getElementById('withdrawBtn');
  if (withdrawBtn) {
    withdrawBtn.disabled = coins < 1000;
    withdrawBtn.title = coins < 1000 ? `Need ${1000 - coins} more coins to withdraw` : 'Withdraw ₹10 (1000 coins)';
  }

  if (histEl) {
    if (!history.length) {
      histEl.innerHTML = `<div class="coin-hist-empty">No transactions yet. Complete lectures to earn coins!</div>`;
    } else {
      histEl.innerHTML = history.slice(0, 20).map(h => `
        <div class="coin-hist-row ${h.type}">
          <div class="coin-hist-icon">${h.type === 'credit' ? '🟢' : '🔴'}</div>
          <div class="coin-hist-info">
            <div class="coin-hist-reason">${h.reason}</div>
            <div class="coin-hist-date">${new Date(h.date).toLocaleDateString('en-IN')}</div>
          </div>
          <div class="coin-hist-amount ${h.type === 'credit' ? 'credit' : 'debit'}">
            ${h.type === 'credit' ? '+' : '-'}${h.amount} 🪙
          </div>
        </div>`).join('');
    }
  }
}

/* ============================================================
   WITHDRAWAL MODAL
   ============================================================ */
function openWithdrawalModal() {
  const coins = GS.getCoins();
  if (coins < 1000) {
    showToast('Not enough coins', `You need at least 1000 coins. You have ${coins}.`, 'warning');
    return;
  }
  openModal('withdrawalModal');
}

function handleWithdrawal(e) {
  e.preventDefault();
  const form = document.getElementById('withdrawalForm');
  const method = form.payMethod.value;
  const detail = form.payDetail.value.trim();

  if (!detail) {
    showToast('Missing info', 'Please enter your payment details.', 'error');
    return;
  }

  // Deduct 1000 coins
  GS.deductCoins(1000, 'Withdrawal ₹10 via ' + method);
  closeModal('withdrawalModal');
  form.reset();
  renderWallet();
  renderMentorOverview();

  showToast('✅ Withdrawal Requested!', `₹10 will be sent to ${detail} in 2-3 business days.`, 'success', 5000);
}

/* ============================================================
   STUDENT ANALYTICS (simulated)
   ============================================================ */
function renderStudentAnalytics() {
  const container = document.getElementById('studentAnalyticsArea');
  if (!container) return;
  const lectures = getMentorLectures();
  if (!lectures.length) {
    container.innerHTML = `<div class="mentor-empty-state"><div style="font-size:2.5rem;margin-bottom:0.75rem">📊</div><p>Upload lectures to see student analytics.</p></div>`;
    return;
  }
  // Simulated analytics
  const rows = lectures.map(l => ({
    title: l.title,
    views: Math.floor(Math.random() * 500 + 50),
    enrolled: Math.floor(Math.random() * 80 + 10),
    rating: (4 + Math.random()).toFixed(1)
  }));
  container.innerHTML = `
    <table class="mentor-table">
      <thead><tr><th>Lecture</th><th>👁 Views</th><th>📚 Students</th><th>⭐ Rating</th></tr></thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td><strong>${r.title}</strong></td>
            <td>${r.views.toLocaleString()}</td>
            <td>${r.enrolled}</td>
            <td><span style="color:var(--amber)">${r.rating}</span></td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const user = GS.getUser();
  if (!user || user.role !== 'mentor') return;

  initUploadForm();
  renderMentorLectures();
  renderMentorOverview();
  renderWallet();
  renderStudentAnalytics();

  // Withdrawal form
  const wForm = document.getElementById('withdrawalForm');
  if (wForm) wForm.addEventListener('submit', handleWithdrawal);
});
