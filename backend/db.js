// db.js — JSON file-based storage (no native dependencies, works on any platform)
const fs   = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'gyansetu-db.json');

const EMPTY_DB = {
  users: [],
  coin_transactions: [],
  mentor_lectures: [],
  certificates: []
};

/* ---- Read / Write ---- */
function read() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(EMPTY_DB, null, 2));
    return JSON.parse(JSON.stringify(EMPTY_DB));
  }
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')); }
  catch { return JSON.parse(JSON.stringify(EMPTY_DB)); }
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* ============================================================
   USER HELPERS
   ============================================================ */
const users = {
  findByEmail(email) {
    return read().users.find(u => u.email === email) || null;
  },
  findById(id) {
    return read().users.find(u => u.id === id) || null;
  },
  create(user) {
    const db = read();
    db.users.push(user);
    write(db);
    return user;
  },
  update(id, changes) {
    const db = read();
    const idx = db.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    db.users[idx] = { ...db.users[idx], ...changes };
    write(db);
    return db.users[idx];
  }
};

/* ============================================================
   COIN TRANSACTION HELPERS
   ============================================================ */
const coins = {
  getHistory(userId, limit = 50) {
    return read().coin_transactions
      .filter(t => t.user_id === userId)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, limit);
  },
  add(tx) {
    const db = read();
    tx.id = Date.now();
    tx.created_at = new Date().toISOString();
    db.coin_transactions.push(tx);
    write(db);
    return tx;
  },
  /** Award coins to a user — returns new balance or null if user not found */
  award(userId, amount, reason) {
    const user = users.findById(userId);
    if (!user) return null;
    const newBal = (user.coins || 0) + amount;
    users.update(userId, { coins: newBal });
    coins.add({ user_id: userId, type: 'credit', amount, reason, balance_after: newBal });
    return newBal;
  },
  /** Deduct coins — returns new balance or false if insufficient */
  deduct(userId, amount, reason) {
    const user = users.findById(userId);
    if (!user || user.coins < amount) return false;
    const newBal = user.coins - amount;
    users.update(userId, { coins: newBal });
    coins.add({ user_id: userId, type: 'debit', amount, reason, balance_after: newBal });
    return newBal;
  }
};

/* ============================================================
   MENTOR LECTURE HELPERS
   ============================================================ */
const lectures = {
  getByMentor(mentorId) {
    return read().mentor_lectures
      .filter(l => l.mentor_id === mentorId)
      .sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
  },
  getAll() {
    return read().mentor_lectures.sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
  },
  add(lecture) {
    const db = read();
    lecture.id = Date.now();
    lecture.uploaded_at = new Date().toISOString();
    db.mentor_lectures.push(lecture);
    write(db);
    return lecture;
  }
};

/* ============================================================
   CERTIFICATE HELPERS
   ============================================================ */
const certificates = {
  findByUserAndCourse(userId, courseId) {
    return read().certificates.find(c => c.user_id === userId && c.course_id === courseId) || null;
  },
  getByUser(userId) {
    return read().certificates
      .filter(c => c.user_id === userId)
      .sort((a, b) => new Date(b.issued_at) - new Date(a.issued_at));
  },
  add(cert) {
    const db = read();
    cert.id = Date.now();
    cert.issued_at = new Date().toISOString();
    db.certificates.push(cert);
    write(db);
    return cert;
  }
};

module.exports = { users, coins, lectures, certificates };
