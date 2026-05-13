# GyanSetu — Major Feature Expansion Plan

## Overview
Adding 4 major new features to the existing GyanSetu platform (pure frontend, localStorage-backed):
1. **GyanSetu Currency System** — Students earn coins completing lectures; Mentors earn coins uploading lectures. 1000 coins = ₹10 real money (withdrawable).
2. **Mentor Dashboard** — Full mentor-specific dashboard with: upload free/paid lectures, manage courses, view earnings, currency wallet, student analytics.
3. **GyanSetu Certificate** — Auto-generated on course completion (100% progress), personalized with student name, downloadable as PNG/PDF via HTML Canvas.
4. **Backend (Node.js + Express + SQLite)** — RESTful API for users, courses, lectures, currency, certificates; replaces localStorage for production-ready deployability.

---

## User Review Required

> [!IMPORTANT]
> The existing site uses **localStorage** for all data. Adding a real backend (Node.js + Express + SQLite) will make it fully deployable. The frontend will keep working standalone too (localStorage fallback). Do you want the backend to run on **port 3001** locally?

> [!WARNING]
> The certificate download uses **HTML Canvas** to generate a beautiful PDF-ready certificate. This works in modern browsers without any library. jsPDF will be loaded from CDN for the PDF export button.

> [!NOTE]
> **Nothing** in the existing pages (index.html, about.html, courses.html, lectures.html, mentor-connect.html, login.html, register.html) will be changed. New pages/files will be added, and the **dashboard.html** will be enhanced to show mentor dashboard when user role is 'mentor'. The global.js GS object will be extended but not broken.

---

## Open Questions

> [!IMPORTANT]
> 1. Should the withdrawal (converting 1000 coins → ₹10) show a UPI/bank form, or just simulate it with a success toast? (Recommending: simulate with form UI for now)
> 2. For mentor lecture uploads — should mentors provide a YouTube URL or upload a file? (Recommending: YouTube embed URL for simplicity, since file hosting requires storage server)
> 3. Should the backend use SQLite (single file, zero config) or MongoDB? (Recommending: SQLite via better-sqlite3 for simplicity)

---

## Proposed Changes

### 1. GyanSetu Currency System

#### [MODIFY] `js/global.js`
- Add `GS.getCoins()`, `GS.addCoins(amount, reason)`, `GS.deductCoins(amount)`, `GS.getCoinHistory()` methods
- Add coin balance to user state

#### [MODIFY] `js/rewards.js`  
- Replace old challenge system with the new GyanSetu Currency system
- Students: +50 coins per lecture completed, +500 coins per course completed
- Mentors: +200 coins per lecture uploaded, +100 coins per student enrolled
- Keep old coupon system as bonus rewards alongside

#### [MODIFY] `js/lectures.js`
- Award coins when a lecture item is clicked/completed (per-lecture tracking)
- Award completion bonus when course hits 100%

---

### 2. Mentor Dashboard

#### [MODIFY] `dashboard.html`
- Add mentor-specific sidebar items: "📤 My Lectures", "💰 Earnings", "🪙 Wallet"
- Show different overview stats for mentors (uploads, students, earnings, coins)
- Student dashboard unchanged

#### [NEW] `js/mentor-dashboard.js`
- Full mentor dashboard JS: upload lecture form, manage uploaded lectures list, student analytics, earnings tracker, coin wallet with withdrawal flow
- localStorage-backed with `gs_mentor_lectures` and `gs_mentor_earnings` keys

#### [MODIFY] `css/pages.css`
- Add mentor dashboard CSS: upload form, lecture management table, wallet card, earnings chart area, withdrawal modal

---

### 3. GyanSetu Certificate

#### [NEW] `certificate.html`
- Full-page certificate viewer with:
  - Beautiful HTML Canvas-drawn certificate (ornate border, GyanSetu logo, student name, course name, completion date, mentor signature)
  - Download as PNG button
  - Download as PDF button (via jsPDF CDN)
  - Print button

#### [NEW] `js/certificate.js`
- Canvas drawing code for the certificate
- Reads studentName, courseName, mentorName, completionDate from URL params
- Share on social media button

#### [MODIFY] `js/lectures.js`
- When course progress hits 100%, show a toast with a "View Certificate 🎓" button that links to `certificate.html?student=NAME&course=TITLE&mentor=MENTOR&date=DATE`

#### [MODIFY] `dashboard.html`
- Add "🎓 Certificates" sidebar section
- Shows earned certificates for completed courses

---

### 4. Backend (Node.js + Express + SQLite)

#### [NEW] `backend/server.js`
- Express server on port 3001
- CORS enabled for local development
- Routes: `/api/users`, `/api/courses`, `/api/lectures`, `/api/coins`, `/api/certificates`

#### [NEW] `backend/db.js`
- SQLite setup via `better-sqlite3`
- Tables: `users`, `enrollments`, `coin_transactions`, `mentor_lectures`, `certificates`

#### [NEW] `backend/routes/users.js`
- POST `/api/auth/register`, POST `/api/auth/login`, GET `/api/users/:id`

#### [NEW] `backend/routes/coins.js`
- GET `/api/coins/:userId`, POST `/api/coins/award`, POST `/api/coins/withdraw`

#### [NEW] `backend/routes/lectures.js`
- GET `/api/lectures`, POST `/api/lectures` (mentor upload), PATCH `/api/lectures/:id/complete`

#### [NEW] `backend/routes/certificates.js`
- POST `/api/certificates` (issue), GET `/api/certificates/:userId`

#### [NEW] `backend/package.json`
- Dependencies: express, better-sqlite3, cors, body-parser, uuid

#### [NEW] `backend/.gitignore`
- Ignore `node_modules/` and `gyansetu.db`

#### [MODIFY] `js/global.js`
- Add `GS.API_BASE` constant
- Add `GS.apiCall(method, endpoint, data)` helper that tries backend first, falls back to localStorage

---

## Verification Plan

### Automated Tests
- Run backend: `cd backend && node server.js` → Check API responds on port 3001
- Test coin award: complete a lecture → check coin balance increases by 50
- Test mentor upload → check lecture appears in list
- Test certificate generation → check canvas renders and PNG downloads

### Manual Verification
- Open site in browser, register as student, enroll in a course, complete all lectures → verify certificate appears
- Register as mentor, upload a lecture (free + paid), check coin wallet shows earnings
- Test withdrawal flow: accumulate 1000 coins → click "Withdraw" → fill UPI form → see success
- Check certificate: name appears correctly, download PNG works
