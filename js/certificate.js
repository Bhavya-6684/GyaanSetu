// certificate.js — Canvas-drawn GyanSetu certificate

const params = new URLSearchParams(window.location.search);
const STUDENT = params.get('student') || 'Student Name';
const COURSE  = params.get('course')  || 'Course Name';
const MENTOR  = params.get('mentor')  || 'GyanSetu Mentor';
const DATE    = params.get('date')    || new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

const canvas = document.getElementById('certCanvas');
const ctx    = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

function drawCertificate() {
  ctx.clearRect(0, 0, W, H);

  /* ---- Background ---- */
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0,   '#0d0821');
  bgGrad.addColorStop(0.4, '#120d2e');
  bgGrad.addColorStop(1,   '#0d1a2e');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  /* ---- Radial glow center ---- */
  const radial = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, 500);
  radial.addColorStop(0, 'rgba(124,92,252,0.12)');
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, W, H);

  /* ---- Outer border ---- */
  ctx.strokeStyle = '#7c5cfc';
  ctx.lineWidth = 3;
  roundRect(ctx, 24, 24, W - 48, H - 48, 20, false, true);

  /* ---- Inner border ---- */
  ctx.strokeStyle = 'rgba(124,92,252,0.35)';
  ctx.lineWidth = 1;
  roundRect(ctx, 38, 38, W - 76, H - 76, 14, false, true);

  /* ---- Corner ornaments ---- */
  drawCornerOrnament(ctx, 44, 44, 1, 1);
  drawCornerOrnament(ctx, W - 44, 44, -1, 1);
  drawCornerOrnament(ctx, 44, H - 44, 1, -1);
  drawCornerOrnament(ctx, W - 44, H - 44, -1, -1);

  /* ---- Top logo icon ---- */
  const iconGrad = ctx.createLinearGradient(W/2 - 30, 70, W/2 + 30, 130);
  iconGrad.addColorStop(0, '#7c5cfc');
  iconGrad.addColorStop(1, '#06b6d4');
  ctx.fillStyle = iconGrad;
  roundRect(ctx, W/2 - 30, 70, 60, 60, 14, true, false);
  ctx.font = '30px serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎓', W/2, 114);

  /* ---- GyanSetu wordmark ---- */
  ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e2d9ff';
  ctx.fillText('GyanSetu', W/2, 162);

  /* ---- "Certificate of Completion" header ---- */
  ctx.font = 'bold 44px "Segoe UI", Georgia, serif';
  const hGrad = ctx.createLinearGradient(W/2 - 300, 0, W/2 + 300, 0);
  hGrad.addColorStop(0, '#c4b5fd');
  hGrad.addColorStop(0.5, '#ffffff');
  hGrad.addColorStop(1, '#a5f3fc');
  ctx.fillStyle = hGrad;
  ctx.fillText('Certificate of Completion', W/2, 220);

  /* ---- Decorative divider ---- */
  drawDivider(ctx, W/2, 238, 340);

  /* ---- "This certifies that" ---- */
  ctx.font = '20px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = 'rgba(226,217,255,0.7)';
  ctx.fillText('This certifies that', W/2, 286);

  /* ---- Student name ---- */
  ctx.font = 'bold 52px "Segoe UI", Georgia, serif';
  const nameGrad = ctx.createLinearGradient(W/2 - 260, 0, W/2 + 260, 0);
  nameGrad.addColorStop(0, '#fbbf24');
  nameGrad.addColorStop(0.5, '#fef3c7');
  nameGrad.addColorStop(1, '#f59e0b');
  ctx.fillStyle = nameGrad;
  ctx.fillText(STUDENT, W/2, 356);

  /* ---- Underline for name ---- */
  const ul = ctx.measureText(STUDENT).width;
  ctx.beginPath();
  ctx.moveTo(W/2 - ul/2, 368);
  ctx.lineTo(W/2 + ul/2, 368);
  ctx.strokeStyle = 'rgba(251,191,36,0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  /* ---- "has successfully completed" ---- */
  ctx.font = '20px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = 'rgba(226,217,255,0.7)';
  ctx.fillText('has successfully completed the course', W/2, 412);

  /* ---- Course name ---- */
  ctx.font = 'bold 30px "Segoe UI", Georgia, serif';
  const cgGrad = ctx.createLinearGradient(W/2 - 280, 0, W/2 + 280, 0);
  cgGrad.addColorStop(0, '#a5f3fc');
  cgGrad.addColorStop(1, '#7c5cfc');
  ctx.fillStyle = cgGrad;
  wrapText(ctx, COURSE, W/2, 458, 700, 38);

  /* ---- Divider ---- */
  drawDivider(ctx, W/2, 510, 280);

  /* ---- Mentor and Date section ---- */
  // Left: Mentor
  ctx.textAlign = 'left';
  ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#e2d9ff';
  ctx.fillText('Instructor', 140, 570);
  ctx.font = '22px "Segoe UI", Georgia, serif';
  ctx.fillStyle = '#a5f3fc';
  ctx.fillText(MENTOR, 140, 600);
  ctx.beginPath();
  ctx.moveTo(140, 610); ctx.lineTo(380, 610);
  ctx.strokeStyle = 'rgba(165,243,252,0.4)'; ctx.lineWidth = 1;
  ctx.stroke();

  // Right: Date
  ctx.textAlign = 'right';
  ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#e2d9ff';
  ctx.fillText('Date of Completion', W - 140, 570);
  ctx.font = '22px "Segoe UI", Georgia, serif';
  ctx.fillStyle = '#a5f3fc';
  ctx.fillText(DATE, W - 140, 600);
  ctx.beginPath();
  ctx.moveTo(W - 380, 610); ctx.lineTo(W - 140, 610);
  ctx.strokeStyle = 'rgba(165,243,252,0.4)'; ctx.lineWidth = 1;
  ctx.stroke();

  // Center seal
  ctx.textAlign = 'center';
  drawSeal(ctx, W/2, 600);

  /* ---- Footer ---- */
  ctx.font = '13px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = 'rgba(226,217,255,0.4)';
  ctx.fillText('Issued by GyanSetu · Bridging Generations Through Knowledge', W/2, H - 52);

  // Stars decoration at footer
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#fbbf24';
    ctx.font = '14px serif';
    ctx.fillText('★', W/2 - 56 + i * 28, H - 34);
  }
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function drawCornerOrnament(ctx, x, y, dx, dy) {
  ctx.save();
  ctx.strokeStyle = '#7c5cfc';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 30); ctx.lineTo(x, y); ctx.lineTo(x + dx * 30, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + dx * 10, y); ctx.lineTo(x, y + dy * 10);
  ctx.strokeStyle = 'rgba(124,92,252,0.4)';
  ctx.stroke();
  ctx.restore();
}

function drawDivider(ctx, cx, y, halfW) {
  const g = ctx.createLinearGradient(cx - halfW, y, cx + halfW, y);
  g.addColorStop(0, 'transparent');
  g.addColorStop(0.3, 'rgba(124,92,252,0.6)');
  g.addColorStop(0.5, '#7c5cfc');
  g.addColorStop(0.7, 'rgba(124,92,252,0.6)');
  g.addColorStop(1, 'transparent');
  ctx.beginPath();
  ctx.moveTo(cx - halfW, y); ctx.lineTo(cx + halfW, y);
  ctx.strokeStyle = g; ctx.lineWidth = 1.5; ctx.stroke();
  // diamond
  ctx.save();
  ctx.translate(cx, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#7c5cfc';
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();
}

function drawSeal(ctx, cx, cy) {
  // Outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, 36, 0, Math.PI * 2);
  const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 36);
  sg.addColorStop(0, 'rgba(124,92,252,0.15)');
  sg.addColorStop(1, 'rgba(124,92,252,0.05)');
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(124,92,252,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // inner ring
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(124,92,252,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // checkmark / star
  ctx.font = '28px serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦', cx, cy + 10);
  // "VERIFIED" text around
  ctx.font = 'bold 9px "Segoe UI", Arial';
  ctx.fillStyle = 'rgba(165,243,252,0.8)';
  ctx.fillText('GYANSETU CERTIFIED', cx, cy + 52);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, lineY);
      line = words[n] + ' ';
      lineY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, lineY);
}

/* ============================================================
   DRAW ON LOAD
   ============================================================ */
window.addEventListener('load', drawCertificate);

/* ============================================================
   DOWNLOAD PNG
   ============================================================ */
document.getElementById('btnDownloadPng').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = `GyanSetu_Certificate_${STUDENT.replace(/\s+/g, '_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
});

/* ============================================================
   DOWNLOAD PDF (via jsPDF CDN)
   ============================================================ */
document.getElementById('btnDownloadPdf').addEventListener('click', () => {
  const jspdfScript = document.createElement('script');
  jspdfScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  jspdfScript.onload = () => {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [W, H] });
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, W, H);
    pdf.save(`GyanSetu_Certificate_${STUDENT.replace(/\s+/g, '_')}.pdf`);
  };
  document.head.appendChild(jspdfScript);
});

/* ============================================================
   PRINT
   ============================================================ */
document.getElementById('btnPrint').addEventListener('click', () => {
  const dataUrl = canvas.toDataURL('image/png');
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>Certificate</title><style>body{margin:0;padding:0;background:#000}img{width:100%;max-width:${W}px;display:block;margin:0 auto}</style></head><body><img src="${dataUrl}"/></body></html>`);
  win.document.close();
  win.onload = () => { win.print(); };
});

/* ============================================================
   SHARE BUTTONS
   ============================================================ */
function shareLinkedIn() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
}

function shareTwitter() {
  const text = encodeURIComponent(`I just completed "${COURSE}" on @GyanSetu! 🎓 #learning #gyansetu`);
  window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    showToast('Link Copied!', 'Certificate link copied to clipboard.', 'success');
  });
}
