// chatbot.js — GyanSetu AI Assistant (Bilingual: English + Hindi)

const CHATBOT_MENTORS = {
  'Technology':[ {id:'m1',name:'Prof. Ramesh Iyer',expertise:'Python & Automation',age:72,rating:4.9,reviews:234,online:true,avatar:'🧑‍💻',color:'#3b82f6',bio:'40 years at TCS & ISRO. Expert in automation and algorithms.'},{id:'m2',name:'Dr. Anita Krishnan',expertise:'Web Development',age:65,rating:4.8,reviews:189,online:false,avatar:'👩‍💻',color:'#8b5cf6',bio:'Former Lead Engineer at Infosys. Web tech expert.'},{id:'m3',name:'Vijay Sharma',expertise:'Data Science & ML',age:68,rating:4.7,reviews:156,online:true,avatar:'🔬',color:'#06b6d4',bio:'Ex-Microsoft data scientist.'} ],
  'Finance':[ {id:'m4',name:'C.A. Govind Pillai',expertise:'Investment & Tax',age:67,rating:5.0,reviews:412,online:true,avatar:'💰',color:'#10b981',bio:'35 years as Chartered Accountant.'},{id:'m5',name:'Sunita Krishnan',expertise:'Retirement Planning',age:64,rating:4.9,reviews:287,online:true,avatar:'🏦',color:'#f59e0b',bio:'Certified Financial Planner.'},{id:'m6',name:'Ashok Trivedi',expertise:'Stock Market',age:71,rating:4.8,reviews:334,online:false,avatar:'📊',color:'#ef4444',bio:'25 years of active trading.'} ],
  'Arts & Crafts':[ {id:'m7',name:'Saraswati Devi',expertise:'Madhubani & Folk Art',age:75,rating:5.0,reviews:178,online:true,avatar:'🎨',color:'#ec4899',bio:'National Award winner in Folk Art.'},{id:'m8',name:'Vikram Mehta',expertise:'Pottery & Sculpture',age:63,rating:4.7,reviews:134,online:false,avatar:'🏺',color:'#d97706',bio:'Professional ceramics artist.'} ],
  'Music':[ {id:'m10',name:'Pandit Mohan Das',expertise:'Hindustani Classical',age:78,rating:5.0,reviews:523,online:true,avatar:'🎵',color:'#f59e0b',bio:'50 years of performance.'},{id:'m11',name:'Sushila Gupta',expertise:'Harmonium & Bhajan',age:66,rating:4.8,reviews:198,online:false,avatar:'🎹',color:'#7c3aed',bio:'Retired music teacher.'} ],
  'Wellness':[ {id:'m13',name:'Yogi Chandrakant',expertise:'Yoga & Pranayama',age:73,rating:5.0,reviews:891,online:true,avatar:'🧘',color:'#059669',bio:'50 years of yogic practice.'},{id:'m14',name:'Dr. Padmavathi',expertise:'Ayurveda & Nutrition',age:70,rating:4.9,reviews:345,online:false,avatar:'🌿',color:'#16a34a',bio:'Ayurvedic physician, 30 years.'} ],
  'Language':[ {id:'m15',name:'Prof. Krishnamurthy',expertise:'Sanskrit & Vedic',age:76,rating:4.9,reviews:213,online:true,avatar:'🕉️',color:'#b45309',bio:'Retired Sanskrit professor from BHU.'},{id:'m16',name:"Margaret D'Souza",expertise:'English Communication',age:65,rating:5.0,reviews:567,online:true,avatar:'🗣️',color:'#1d4ed8',bio:'Former English professor.'} ],
  'Cooking':[ {id:'m17',name:'Vimala Nair',expertise:'South Indian Cuisine',age:68,rating:5.0,reviews:723,online:true,avatar:'🍛',color:'#b45309',bio:'50 years of cooking mastery.'},{id:'m18',name:'Rosy Mathew',expertise:'Baking & Confectionery',age:64,rating:4.8,reviews:289,online:false,avatar:'🎂',color:'#db2777',bio:'Trained in Paris.'} ],
  'Business':[ {id:'m19',name:'S.K. Malhotra',expertise:'Entrepreneurship',age:69,rating:4.9,reviews:401,online:true,avatar:'🚀',color:'#7c3aed',bio:'Serial entrepreneur, 4 successful exits.'},{id:'m20',name:'Priya Venkat',expertise:'Marketing & Branding',age:62,rating:4.8,reviews:334,online:true,avatar:'📣',color:'#dc2626',bio:'Ex-VP Marketing at HUL.'} ]
};

const DOMAIN_KEYWORDS = {
  'Technology':['tech','technology','python','coding','code','programming','web','data','ml','ai','software','computer','laptop','app','java','html','css','javascript','it','computer science','teknologi','coding sikhna','programming sikhna','code sikhna','software'],
  'Finance':['finance','money','investment','tax','stock','mutual fund','sip','retirement','saving','financial','budget','paisa','paisā','nivesh','bachat','tax','share market','trading','paise'],
  'Arts & Crafts':['art','craft','painting','draw','sketch','rangoli','madhubani','pottery','sculpture','embroidery','kala','chitrakari','kalakar'],
  'Music':['music','sing','song','guitar','harmonium','tabla','classical','bhajan','raga','sangeet','gaana','gana'],
  'Wellness':['yoga','wellness','health','meditation','ayurveda','pranayama','fitness','swasthya','swasth','swasthya','yog'],
  'Language':['language','english','sanskrit','hindi','speak','communication','grammar','bhasha','bolna','english sikhna'],
  'Cooking':['cook','cooking','recipe','food','kitchen','bake','cuisine','khana','khana banana','rasoi','pakana'],
  'Business':['business','startup','entrepreneur','marketing','brand','management','vyapar','business sikhna','dukan']
};

const MENTOR_REPLIES = {
  'Technology':["Great question! In programming, consistency is everything. Start small and build up!","I always tell my students: understand logic, not syntax. The rest follows naturally.","I've seen tech evolve tremendously. But fundamentals never change."],
  'Finance':["The best time to invest was yesterday. Second best is today.","Compound interest is the eighth wonder of the world!","Financial planning is just consistent small decisions over time."],
  'Arts & Crafts':["Every great artist started with crooked lines. Perfection comes with practice!","Take your time. Good craft work cannot be rushed."],
  'Music':["Music is the language of the soul. Feel the rhythm first!","Consistent practice for 30 minutes beats sporadic 3-hour sessions."],
  'Wellness':["The body and mind are one. Yoga helps bridge that gap.","Start with just 10 minutes of pranayama each morning."],
  'Language':["Language learning is about feeling comfortable with being imperfect.","Speak every day, even to yourself. Consistency beats intensity."],
  'Cooking':["Cooking is love made visible. The secret ingredient is patience!","Don't worry if it's not perfect the first time. Every cook fails. It's how we learn."],
  'Business':["Every successful business solves a real problem.","Execute imperfectly rather than plan perfectly."]
};

// Intent patterns — English + Hindi + Hinglish
const INTENTS = [
  { name:'greet',      patterns:[/^(hi|hello|hey|namaste|namaskar|hii+|good\s*(morning|evening|afternoon)|jai hind|helo|hlo|hanji)/i] },
  { name:'help',       patterns:[/help|support|problem|issue|not working|kaise|help chahiye|samajh nahi|bata|batao|guide|guidance|madad|pareshani|dikkatt?/i] },
  { name:'courses',    patterns:[/course|class|learn|sikhna|subject|topic|padna|padhai|syllabus|curriculum|lesson/i] },
  { name:'mentor',     patterns:[/mentor|expert|teacher|guru|coach|guide|sir|madam|talk to|connect|find.*mentor|mentor.*find|koi.*sikhaye|sikhane wala|mujhe.*mentor/i] },
  { name:'reward',     patterns:[/reward|coupon|voucher|gift|points|prize|challenge|inaam|inam|puri.*kar|puraskar|offer|discount/i] },
  { name:'facetime',   patterns:[/video|call|facetime|face time|video call|baat|talk/i] },
  { name:'register',   patterns:[/register|sign up|join|account|create|enroll|enrollment|registration|banana|account banana/i] },
  { name:'login',      patterns:[/login|sign in|log in|password|email|forgot|forgot password/i] },
  { name:'dashboard',  patterns:[/dashboard|profile|my.*course|progress|enrolled|meri.*course/i] },
  { name:'about',      patterns:[/about|gyansetu.*kya|what is gyansetu|platform|website|site|kaun sa platform/i] },
  { name:'bye',        patterns:[/bye|goodbye|thanks|thank you|dhanyawad|shukriya|alvida|shukriya|theek hai|thoda baad|baad mein/i] },
  { name:'hindi',      patterns:[/hindi mein|hindi me|hindi|हिंदी/i] },
];

let chatLang = 'en'; // 'en' or 'hi'
let currentMentorChat = null;
let mcMsgCount = 0;

/* ============================================================
   RESPONSE GENERATOR
   ============================================================ */
function detectDomain(text) {
  const t = text.toLowerCase();
  for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS)) {
    if (keywords.some(k => t.includes(k))) return domain;
  }
  return null;
}

function detectIntent(text) {
  for (const intent of INTENTS) {
    if (intent.patterns.some(p => p.test(text))) return intent.name;
  }
  return 'unknown';
}

function isHindi(text) {
  return /[\u0900-\u097F]/.test(text) || /\b(mujhe|kaise|kya|hai|hain|nahi|aur|lekin|par|main|hum|aap|tum|yahan|wahan|bata|batao|chahiye|karo|karna|sikhna|sikhana|madad|help chahiye|ek|do|teen|samajh|samjha|samjho)\b/i.test(text);
}

function getBotResponse(userMsg) {
  const isHi = isHindi(userMsg) || chatLang === 'hi';
  const intent = detectIntent(userMsg);
  const domain = detectDomain(userMsg);

  // If mentor intent, try domain-specific first
  if (intent === 'mentor' || (intent === 'unknown' && domain)) {
    const d = domain || null;
    if (d) return { type:'mentors', domain:d, text: isHi
      ? `${d} field ke liye maine kuch best mentors dhundhe hain aapke liye 👇`
      : `Here are the best mentors I found for **${d}** 👇`, chips:[] };
    return { type:'text', text: isHi
      ? 'Aap kis field mein mentor dhundh rahe hain? Technology, Finance, Music, Yoga, Cooking, Business, Arts, ya Language?'
      : 'Which field are you looking for a mentor in? Technology, Finance, Music, Yoga, Cooking, Business, Arts, or Language?',
      chips:['Technology','Finance','Music','Wellness','Cooking','Business','Arts & Crafts','Language'] };
  }

  switch(intent) {
    case 'greet':
      return { type:'text', text: isHi
        ? 'Namaste! \uD83D\uDE4F Main GyanSetu ka AI assistant hoon. Main aapki kaise madad kar sakta hoon?\n\n\u2022 \uD83D\uDC68\u200D\uD83C\uDFEB Mentor dhundhna\n\u2022 \uD83D\uDCDA Courses dekhna\n\u2022 \uD83C\uDF81 Rewards aur challenges\n\u2022 \uD83D\uDCAC Koi bhi sawal poochhein!'
        : 'Hello! \uD83D\uDC4B I\'m GyanSetu\'s AI assistant. How can I help you?\n\n\u2022 \uD83D\uDC68\u200D\uD83C\uDFEB Find a mentor\n\u2022 \uD83D\uDCDA Browse courses\n\u2022 \uD83C\uDF81 View rewards & challenges\n\u2022 \uD83D\uDCAC Ask me anything!',
        chips: isHi ? ['Mentor chahiye','Courses dikhao','Mere rewards','Help chahiye'] : ['Find a Mentor','Browse Courses','My Rewards','I need help'] };
    case 'courses':
      return { type:'text', text: isHi
        ? 'GyanSetu par 200+ courses hain \u2014 Technology, Finance, Music, Yoga, Cooking aur bahut kuch! \uD83C\uDF93\n\nCourses dekhne ke liye Courses page par jayein.'
        : 'GyanSetu has 200+ courses across Technology, Finance, Music, Yoga, Cooking & more! \uD83C\uDF93\n\nVisit the Courses page to explore.',
        chips: isHi ? ['Courses page kholein','Mentor dhundhein'] : ['Open Courses Page','Find a Mentor'] };
    case 'reward':
      return { type:'rewards', text: isHi ? 'Yahan aapki rewards aur challenges hain \uD83C\uDF81' : 'Here are your rewards & challenges \uD83C\uDF81' };
    case 'register':
      return { type:'text', text: isHi
        ? 'GyanSetu join karna bahut aasaan hai! Register page par jayein aur Learner ya Mentor ke roop mein sign up karein. Bilkul free hai! \uD83D\uDE80'
        : 'Joining GyanSetu is easy! Head to the Register page and sign up as a Learner or Mentor. It\'s completely free! \uD83D\uDE80',
        chips: isHi ? ['Register karo'] : ['Go to Register'] };
    case 'login':
      return { type:'text', text: isHi
        ? 'Login karne ke liye apna email aur password daalo. Password bhool gaye? Reset kar sakte hain.'
        : 'To log in, enter your registered email and password. Forgot your password? You can reset it from the login page.',
        chips: isHi ? ['Login page kholein'] : ['Open Login Page'] };
    case 'dashboard':
      return { type:'text', text: isHi
        ? 'Aapka dashboard aapke courses, progress aur profile dikhata hai. Login ke baad dashboard access karein.'
        : 'Your dashboard shows your enrolled courses, progress, and profile. Access it after logging in.',
        chips: isHi ? ['Dashboard kholein'] : ['Open Dashboard'] };
    case 'about':
      return { type:'text', text: isHi
        ? 'GyanSetu ek intergenerational learning platform hai jahan retired experts apni life skills young learners ke saath share karte hain. Yahan wisdom milti hai ambition se! \uD83C\uDF93'
        : 'GyanSetu is an intergenerational learning platform where retired experts share real-world skills with young learners. Where Wisdom Meets Ambition! \uD83C\uDF93',
        chips: isHi ? ['About page kholein','Mentor chahiye'] : ['Open About Page','Find a Mentor'] };
    case 'bye':
      return { type:'text', text: isHi
        ? 'Shukriya GyanSetu use karne ke liye! \uD83D\uDE4F Agar koi aur help chahiye toh main yahaan hoon. Shubh kamnayein! \u2728'
        : 'Thank you for using GyanSetu! \uD83D\uDE4F I\'m here if you need anything else. Good luck with your learning journey! \u2728' };
    case 'hindi':
      chatLang = 'hi';
      return { type:'text', text: 'Zaroor! Ab main Hindi mein baat karoon ga. \uD83D\uDE4F Batayein, main aapki kaise madad kar sakta hoon?',
        chips: ['Mentor chahiye','Courses dikhao','Mere rewards','Help chahiye'] };
    case 'help':
      return { type:'text', text: isHi
        ? 'Main aapki in cheezon mein madad kar sakta hoon:\n\n\u2022 \uD83D\uDC68\u200D\uD83C\uDFEB Mentor dhundhna\n\u2022 \uD83D\uDCDA Courses & lectures\n\u2022 \uD83C\uDF81 Rewards & coupons\n\u2022 \uD83D\uDCCA Dashboard & profile\n\u2022 \u2139\uFE0F Platform ke baare mein\n\nKya poochhna chahenge?'
        : 'I can help you with:\n\n\u2022 \uD83D\uDC68\u200D\uD83C\uDFEB Finding a mentor\n\u2022 \uD83D\uDCDA Courses & lectures\n\u2022 \uD83C\uDF81 Rewards & coupons\n\u2022 \uD83D\uDCCA Dashboard & profile\n\u2022 \u2139\uFE0F About the platform\n\nWhat would you like to know?',
        chips: isHi ? ['Mentor chahiye','Courses dikhao','Mere rewards'] : ['Find a Mentor','Browse Courses','My Rewards'] };
    default:
      return { type:'text', text: isHi
        ? 'Samjha nahi! \uD83D\uDE0A Kripya in options mein se kuch choose karein ya alag tarike se poochhein:'
        : 'I\'m not sure I understood that \uD83D\uDE0A. Please choose an option or rephrase:',
        chips: isHi ? ['Mentor chahiye','Courses dikhao','Mere rewards','Help chahiye'] : ['Find a Mentor','Browse Courses','My Rewards','Get Help'] };
  }
}
function getNavAction(text) {
  const t = text.toLowerCase();
  if (t.includes('courses page') || t === 'courses dikhao') return 'courses.html';
  if (t.includes('register')) return 'register.html';
  if (t.includes('login page')) return 'login.html';
  if (t.includes('dashboard')) return 'dashboard.html';
  if (t.includes('about page')) return 'about.html';
  return null;
}

/* ============================================================
   MESSAGE RENDERERS
   ============================================================ */
function addUserMessage(text) {
  const container = document.getElementById('gsChatMessages');
  const user = GS.getUser();
  const initials = user ? user.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() : 'Me';
  const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = 'cw-msg sent';
  div.innerHTML = `<div class="cw-msg-avatar" style="background:var(--grad-primary)">${initials}</div>
    <div class="cw-msg-body"><div class="cw-bubble">${escHtml(text)}</div><span class="cw-time">${time}</span></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addBotMessage(response) {
  const container = document.getElementById('gsChatMessages');
  const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = 'cw-msg received';

  let innerHtml = '';
  if (response.type === 'mentors') {
    const mentors = CHATBOT_MENTORS[response.domain] || [];
    const cards = mentors.map(m => `
      <div class="cw-mentor-card" data-mid="${m.id}" data-domain="${response.domain}">
        <div class="cw-mentor-top">
          <div class="cw-mentor-avatar" style="background:${m.color}22">${m.avatar}</div>
          <div><div class="cw-mentor-name">${m.name}</div><div class="cw-mentor-exp">${m.expertise}</div></div>
        </div>
        <div class="cw-mentor-rating">${'&#9733;'.repeat(Math.floor(m.rating))} ${m.rating} (${m.reviews} reviews)</div>
        <button class="cw-chat-btn" data-mid="${m.id}" data-domain="${response.domain}">&#128172; Chat with ${m.name.split(' ')[0]}</button>
      </div>`).join('');
    innerHtml = `<div class="cw-bubble">${response.text}</div><div>${cards}</div>`;
  } else if (response.type === 'rewards') {
    innerHtml = `<div class="cw-bubble">${response.text}</div>${buildRewardHTML()}`;
  } else {
    innerHtml = `<div class="cw-bubble">${response.text.replace(/\n/g,'<br>')}</div>`;
  }

  if (response.chips && response.chips.length) {
    innerHtml += `<div class="cw-chips">${response.chips.map(c=>`<button class="cw-chip">${c}</button>`).join('')}</div>`;
  }

  div.innerHTML = `<div class="cw-msg-avatar" style="background:var(--grad-primary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="white"/><circle cx="12" cy="10" r="1" fill="white"/><circle cx="15" cy="10" r="1" fill="white"/></svg></div>
    <div class="cw-msg-body">${innerHtml}<span class="cw-time">${time}</span></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;

  // Bind mentor chat buttons
  div.querySelectorAll('.cw-chat-btn').forEach(btn => {
    btn.addEventListener('click', () => openMentorChat(btn.dataset.mid, btn.dataset.domain));
  });
  // Bind chips
  div.querySelectorAll('.cw-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('gsChatInput').value = chip.textContent;
      handleUserSend();
    });
  });
  // Bind challenges
  div.querySelectorAll('.cw-challenge-check').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      GS.completeChallenge(id);
      btn.classList.add('done');
      btn.textContent = '?';
      if (typeof showToast === 'function') {
        const ch = STUDENT_CHALLENGES.find(c=>c.id===id);
        if(ch) showToast('Challenge Complete! \uD83C\uDF89', `Reward: ${ch.reward}`, 'success');
      }
    });
  });
}

function showChatTyping() {
  const container = document.getElementById('gsChatMessages');
  const div = document.createElement('div');
  div.className = 'cw-msg received';
  div.innerHTML = `<div class="cw-msg-avatar" style="background:var(--grad-primary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="white"/><circle cx="12" cy="10" r="1" fill="white"/><circle cx="15" cy="10" r="1" fill="white"/></svg></div>
    <div class="cw-typing"><div class="cw-dot"></div><div class="cw-dot"></div><div class="cw-dot"></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function buildRewardHTML() {
  const user = GS.getUser();
  if (!user) return `<div class="cw-reward-card"><div class="cw-reward-title">\uD83D\uDD12 Please log in to view rewards</div></div>`;

  const challenges = GS.getChallenges();
  const coupons = GS.getCoupons();
  const leaderboard = GS.getMentorLeaderboard();

  // Mentor rewards section (if user is mentor)
  let mentorSection = '';
  if (user.role === 'mentor') {
    const myRank = leaderboard.findIndex(m => m.name === user.name) + 1;
    const rewardItem = MENTOR_REWARDS.find(r => r.rank === myRank);
    mentorSection = `<div class="cw-reward-card">
      <div class="cw-reward-title">\uD83C\uDFC6 Mentor Leaderboard</div>
      ${leaderboard.map((m,i) => `<div class="cw-reward-item"><span>${MENTOR_REWARDS[i].label} ${m.name}</span><span class="cw-reward-badge">${MENTOR_REWARDS[i].voucher}</span></div>`).join('')}
      ${rewardItem ? `<div class="cw-coupon">YOUR CODE: ${rewardItem.code}</div>` : ''}
    </div>`;
  }

  // Student challenges
  const challengeItems = STUDENT_CHALLENGES.map(ch => `
    <div class="cw-challenge-item">
      <div class="cw-challenge-check ${challenges[ch.id]?'done':''}" data-id="${ch.id}">${challenges[ch.id]?'?':''}</div>
      <div style="flex:1"><div style="font-size:0.8rem">${ch.icon} ${ch.label}</div><div style="font-size:0.7rem;color:var(--text-muted)">${ch.reward}</div></div>
    </div>`).join('');

  const couponSection = coupons.length ? `<div style="margin-top:0.5rem">${coupons.map(c=>`<div class="cw-coupon">${c}</div>`).join('')}</div>` : '';

  return `${mentorSection}<div class="cw-reward-card">
    <div class="cw-reward-title">\uD83C\uDFAF Your Challenges</div>
    ${challengeItems}
    ${couponSection}
  </div>`;
}

/* ============================================================
   MENTOR CHAT POPUP
   ============================================================ */
function openMentorChat(mentorId, domain) {
  let mentor = null;
  const mentors = CHATBOT_MENTORS[domain] || [];
  mentor = mentors.find(m => m.id === mentorId);
  if (!mentor) { Object.values(CHATBOT_MENTORS).forEach(arr => { const f=arr.find(m=>m.id===mentorId); if(f){mentor=f;} }); }
  if (!mentor) return;

  currentMentorChat = mentor;
  mcMsgCount = 0;

  document.getElementById('mcAvatar').textContent = mentor.avatar;
  document.getElementById('mcAvatar').style.background = mentor.color + '22';
  document.getElementById('mcName').textContent = mentor.name;
  document.getElementById('mcExpertise').textContent = mentor.expertise;
  document.getElementById('mcOnline').style.display = mentor.online ? 'flex' : 'none';

  const mcMessages = document.getElementById('mcMessages');
  mcMessages.innerHTML = '';

  // FaceTime � only for mentors
  const user = GS.getUser();
  const ftBtn = document.getElementById('mcFacetimeBtn');
  if (user && user.role === 'mentor') {
    ftBtn.style.display = 'flex';
  } else {
    ftBtn.style.display = 'none';
  }

  document.getElementById('mentorChatOverlay').classList.add('open');

  // Welcome message
  setTimeout(() => addMcMessage(
    `Hello! I am ${mentor.name}. ${mentor.bio} How can I help you today?`,
    'received', mentor
  ), 500);

  // Award chat reward
  if (typeof rewardChatMentor === 'function') rewardChatMentor();
}

function bindMentorChatEvents() {
  document.getElementById('mcClose').addEventListener('click', () => {
    document.getElementById('mentorChatOverlay').classList.remove('open');
  });
  document.getElementById('mentorChatOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('mentorChatOverlay'))
      document.getElementById('mentorChatOverlay').classList.remove('open');
  });

  document.getElementById('mcSend').addEventListener('click', sendMcMessage);
  document.getElementById('mcInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMcMessage();
  });

  // FaceTime button
  document.getElementById('mcFacetimeBtn').addEventListener('click', startFaceTime);

  // FaceTime end / mute
  document.getElementById('ftEnd').addEventListener('click', () => {
    document.getElementById('ftOverlay').classList.remove('open');
  });
  document.getElementById('ftMute').addEventListener('click', function() {
    this.innerHTML = this.innerHTML.includes('2612') ? '&#127908;' : '&#10060;';
  });
}

function sendMcMessage() {
  if (!currentMentorChat) return;
  const input = document.getElementById('mcInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addMcMessage(text, 'sent', null);
  mcMsgCount++;

  const typing = showMcTyping();
  const delay = 1000 + Math.random() * 800;
  setTimeout(() => {
    typing.remove();
    const domain = Object.keys(CHATBOT_MENTORS).find(d => CHATBOT_MENTORS[d].some(m=>m.id===currentMentorChat.id));
    const replies = MENTOR_REPLIES[domain] || ["That's a great point! Let me help you."];
    addMcMessage(replies[mcMsgCount % replies.length], 'received', currentMentorChat);
  }, delay);
}

function addMcMessage(text, type, mentor) {
  const container = document.getElementById('mcMessages');
  const user = GS.getUser();
  const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = `mc-msg ${type}`;
  const avatarContent = type === 'received'
    ? `<div class="mc-msg-avatar" style="background:${mentor?mentor.color+'22':'#444'}">${mentor?mentor.avatar:'?'}</div>`
    : `<div class="mc-msg-avatar" style="background:var(--grad-primary)">${user?user.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase():'Me'}</div>`;
  div.innerHTML = `${avatarContent}
    <div class="mc-msg-body"><div class="mc-bubble">${escHtml(text)}</div><span class="mc-time">${time}</span></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showMcTyping() {
  const container = document.getElementById('mcMessages');
  const div = document.createElement('div');
  div.className = 'mc-msg received';
  div.innerHTML = `<div class="mc-msg-avatar" style="background:${currentMentorChat?currentMentorChat.color+'22':'#444'}">${currentMentorChat?currentMentorChat.avatar:'?'}</div>
    <div class="mc-typing"><div class="mc-dot"></div><div class="mc-dot"></div><div class="mc-dot"></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

/* ============================================================
   FACETIME (mentor-only)
   ============================================================ */
function startFaceTime() {
  if (!currentMentorChat) return;
  const user = GS.getUser();
  const ft = document.getElementById('ftOverlay');
  document.getElementById('ftAvatar').textContent = currentMentorChat.avatar;
  document.getElementById('ftStudentName').textContent = user ? user.name : 'Student';
  document.getElementById('ftStatus').textContent = 'Connecting to student...';
  ft.classList.add('open');
  setTimeout(() => {
    document.getElementById('ftStatus').textContent = '? Live � FaceTime Active';
    document.getElementById('ftStatus').style.color = '#10b981';
  }, 2500);
}


/* ============================================================
   DOM BUILDER - Creates the chatbot bubble + window
   ============================================================ */
function buildChatbotWidget() {
  // Floating bubble
  const bubble = document.createElement('div');
  bubble.id = 'gsChatBubble';
  bubble.title = 'GyanSetu AI Assistant';
  bubble.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="white"/><circle cx="12" cy="10" r="1" fill="white"/><circle cx="15" cy="10" r="1" fill="white"/></svg><span class="chat-badge">AI</span>';

  // Chat window
  const win = document.createElement('div');
  win.id = 'gsChatWindow';
  win.innerHTML = '<div class="chat-win-header"><div class="chat-win-avatar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="white"/><circle cx="12" cy="10" r="1" fill="white"/><circle cx="15" cy="10" r="1" fill="white"/></svg></div><div class="chat-win-info"><div class="chat-win-name">GyanSetu Assistant</div><div class="chat-win-status">Online &bull; English / Hindi</div></div><div class="chat-win-actions"><button class="chat-win-btn chat-lang-btn" id="gsLangToggle">EN/HI</button><button class="chat-win-btn" id="gsChatClose" title="Close"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/></svg></button></div></div><div class="chat-win-messages" id="gsChatMessages"></div><div class="chat-win-input"><input type="text" id="gsChatInput" placeholder="Ask me anything... / kuch bhi poochhen..." autocomplete="off"/><button id="gsChatSend"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="white"/></svg></button></div>';

  // Mentor chat overlay
  const mcOverlay = document.createElement('div');
  mcOverlay.id = 'mentorChatOverlay';
  mcOverlay.innerHTML = '<div id="mentorChatModal"><div class="mc-header"><div class="mc-avatar" id="mcAvatar">&#128172;</div><div class="mc-info"><div class="mc-name" id="mcName">Mentor</div><div class="mc-expertise" id="mcExpertise"></div><div class="mc-online" id="mcOnline">Online</div></div><div class="mc-header-btns"><button id="mcFacetimeBtn">&#128249; FaceTime</button><div class="mc-close" id="mcClose"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/></svg></div></div></div><div class="mc-messages" id="mcMessages"></div><div class="mc-input-area"><input type="text" id="mcInput" placeholder="Message mentor..." autocomplete="off"/><button id="mcSend"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="white"/></svg></button></div></div>';

  // FaceTime overlay
  const ftOverlay = document.createElement('div');
  ftOverlay.id = 'ftOverlay';
  ftOverlay.innerHTML = '<div class="ft-video-area"><div class="ft-wave"></div><div class="ft-avatar-large" id="ftAvatar">&#128105;&#8205;&#128187;</div><div class="ft-connecting-text" id="ftStatus">Connecting...</div><div class="ft-student-name" id="ftStudentName">Student</div></div><div class="ft-controls"><button class="ft-ctrl-btn mute" id="ftMute" title="Mute">&#127908;</button><button class="ft-ctrl-btn end" id="ftEnd" title="End Call">&#128245;</button></div>';

  document.body.appendChild(bubble);
  document.body.appendChild(win);
  document.body.appendChild(mcOverlay);
  document.body.appendChild(ftOverlay);

  bindChatbotEvents();
  bindMentorChatEvents();
}

/* ============================================================
   CHATBOT EVENTS
   ============================================================ */
function bindChatbotEvents() {
  const bubble = document.getElementById('gsChatBubble');
  const win    = document.getElementById('gsChatWindow');
  const close  = document.getElementById('gsChatClose');
  const input  = document.getElementById('gsChatInput');
  const send   = document.getElementById('gsChatSend');
  const langBtn= document.getElementById('gsLangToggle');

  bubble.addEventListener('click', function() {
    const isOpen = win.classList.toggle('open');
    if (isOpen && document.getElementById('gsChatMessages').children.length === 0) {
      setTimeout(function() { addBotMessage(getBotResponse('hello')); }, 400);
    }
  });
  close.addEventListener('click', function() { win.classList.remove('open'); });
  send.addEventListener('click', handleUserSend);
  input.addEventListener('keydown', function(e) { if (e.key === 'Enter') handleUserSend(); });
  langBtn.addEventListener('click', function() {
    chatLang = chatLang === 'en' ? 'hi' : 'en';
    langBtn.textContent = chatLang === 'en' ? 'EN/HI' : 'HI/EN';
    addBotMessage({ type:'text', text: chatLang === 'hi' ? 'Ab main Hindi mein baat karoon ga! Namaste!' : 'Switched to English! Hello!' });
  });
}

function handleUserSend() {
  const input = document.getElementById('gsChatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);
  var nav = getNavAction(text);
  if (nav) { window.location.href = nav; return; }
  var typingEl = showChatTyping();
  setTimeout(function() {
    typingEl.remove();
    addBotMessage(getBotResponse(text));
  }, 900 + Math.random() * 600);
}
/* ============================================================
   UTILITY
   ============================================================ */
function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  buildChatbotWidget();
});
