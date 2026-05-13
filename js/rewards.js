// rewards.js — Reward system: GyanSetu Coins + gift vouchers + challenges & coupons

/* ============================================================
   REWARD DATA
   ============================================================ */

const MENTOR_REWARDS = [
  { rank: 1, label: '🥇 Top Mentor', voucher: '₹500 Amazon Gift Voucher', code: 'GYANTOP500', color: '#f59e0b' },
  { rank: 2, label: '🥈 2nd Rank',   voucher: '₹300 Flipkart Voucher',    code: 'GYAN2ND300', color: '#94a3b8' },
  { rank: 3, label: '🥉 3rd Rank',   voucher: '₹200 Swiggy Voucher',      code: 'GYAN3RD200', color: '#cd7c2f' },
];

const STUDENT_CHALLENGES = [
  { id: 'watch_lecture',   label: 'Watch your first lecture',       icon: '🎥', reward: '10% OFF Coupon',        code: 'GYANWATCH10' },
  { id: 'enroll_course',  label: 'Enroll in a course',              icon: '📚', reward: 'Free Resource Pack',   code: 'GYANENROLL' },
  { id: 'complete_module',label: 'Complete a course module',         icon: '✅', reward: '₹50 Paytm Coupon',    code: 'GYANMOD50' },
  { id: 'chat_mentor',    label: 'Chat with a mentor',              icon: '💬', reward: 'Study Kit Coupon',     code: 'GYANCHAT' },
  { id: 'get_star',       label: 'Earn a 5-star review from a mentor', icon: '⭐', reward: 'Premium Badge + ₹100', code: 'GYANSTAR100' },
];

/* ============================================================
   REWARD HELPERS — attached to GS object
   ============================================================ */

GS.getRewards = function () {
  try { return JSON.parse(localStorage.getItem('gs_rewards')) || {}; } catch { return {}; }
};
GS.saveRewards = function (data) {
  localStorage.setItem('gs_rewards', JSON.stringify(data));
};

// Get completed challenges for current user
GS.getChallenges = function () {
  const user = GS.getUser();
  if (!user) return {};
  const rewards = GS.getRewards();
  return (rewards[user.id] && rewards[user.id].challenges) || {};
};

// Mark a challenge complete, save coupon, AND award coins
GS.completeChallenge = function (challengeId) {
  const user = GS.getUser();
  if (!user) return;
  const rewards = GS.getRewards();
  if (!rewards[user.id]) rewards[user.id] = { challenges: {}, coupons: [] };
  if (rewards[user.id].challenges[challengeId]) return; // already done

  rewards[user.id].challenges[challengeId] = true;
  const ch = STUDENT_CHALLENGES.find(c => c.id === challengeId);
  if (ch && !rewards[user.id].coupons.includes(ch.code)) {
    rewards[user.id].coupons.push(ch.code);
  }
  GS.saveRewards(rewards);
};

/* GyanSetu Coin award helpers */
GS.awardLectureCoins = function () {
  const newBal = GS.addCoins(50, 'Lecture completed');
  showToast('🪙 +50 GyanCoins!', `Lecture complete! Balance: ${newBal} coins`, 'success', 3000);
};

GS.awardCourseCoins = function (courseName) {
  const newBal = GS.addCoins(500, `Course completed: ${courseName}`);
  showToast('🏆 +500 GyanCoins!', `Congrats on finishing ${courseName}! Balance: ${newBal} coins`, 'success', 4000);
};

GS.awardMentorUploadCoins = function () {
  const newBal = GS.addCoins(200, 'Lecture uploaded');
  showToast('🪙 +200 GyanCoins!', `Lecture uploaded! Balance: ${newBal} coins`, 'success', 3000);
  // Update earnings tracker
  const earnings = GS.getMentorEarnings();
  earnings.totalCoins = (earnings.totalCoins || 0) + 200;
  earnings.uploads = (earnings.uploads || 0) + 1;
  GS.saveMentorEarnings(earnings);
};

GS.awardMentorEnrollmentCoins = function () {
  const newBal = GS.addCoins(100, 'Student enrolled in your course');
  const earnings = GS.getMentorEarnings();
  earnings.totalCoins = (earnings.totalCoins || 0) + 100;
  earnings.totalStudents = (earnings.totalStudents || 0) + 1;
  GS.saveMentorEarnings(earnings);
  return newBal;
};

GS.getCoupons = function () {
  const user = GS.getUser();
  if (!user) return [];
  const rewards = GS.getRewards();
  return (rewards[user.id] && rewards[user.id].coupons) || [];
};

// Compute mentor leaderboard from MENTORS data
GS.getMentorLeaderboard = function () {
  if (typeof CHATBOT_MENTORS === 'undefined') return [];
  const all = [];
  Object.values(CHATBOT_MENTORS).forEach(arr => arr.forEach(m => all.push(m)));
  return all
    .map(m => ({ ...m, score: Math.round(m.rating * m.reviews) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};

/* ============================================================
   AUTO-TRIGGER CHALLENGES based on page visits / actions
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;

  // Trigger "watch_lecture" if on lectures page
  if (path.includes('lectures')) {
    setTimeout(() => GS.completeChallenge('watch_lecture'), 5000);
  }

  // Trigger "enroll_course" on courses page (when enrolled event fires)
  if (path.includes('courses') || path.includes('dashboard')) {
    const user = GS.getUser();
    if (user && user.enrolled && user.enrolled.length > 0) {
      GS.completeChallenge('enroll_course');
    }
  }
});

// Exposed so chatbot.js can call after mentor chat starts
function rewardChatMentor() {
  GS.completeChallenge('chat_mentor');
}
