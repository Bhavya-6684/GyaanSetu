// mentor-connect.js — Domain containers, mentor cards, live chat

const MENTORS = {
  'Technology': [
    { id:'m1', name:'Prof. Ramesh Iyer', expertise:'Python & Automation', age:72, rating:4.9, reviews:234, online:true, avatar:'🧑‍💻', color:'#3b82f6', tags:['Python','Java','Linux'], bio:'40 years at TCS & ISRO. Expert in automation, algorithms, and mentoring career changers.' },
    { id:'m2', name:'Dr. Anita Krishnan', expertise:'Web Development', age:65, rating:4.8, reviews:189, online:false, avatar:'👩‍💻', color:'#8b5cf6', tags:['HTML','CSS','React'], bio:'Former Lead Engineer at Infosys. Passionate about making web tech accessible to all.' },
    { id:'m3', name:'Vijay Sharma', expertise:'Data Science & ML', age:68, rating:4.7, reviews:156, online:true, avatar:'🔬', color:'#06b6d4', tags:['Python','ML','SQL'], bio:'Ex-Microsoft data scientist. Now teaching the next generation of data thinkers.' },
  ],
  'Finance': [
    { id:'m4', name:'C.A. Govind Pillai', expertise:'Investment & Tax Planning', age:67, rating:5.0, reviews:412, online:true, avatar:'💰', color:'#10b981', tags:['Stocks','Tax','MF'], bio:'35 years as a Chartered Accountant. Helped 500+ families plan their financial future.' },
    { id:'m5', name:'Sunita Krishnan', expertise:'Retirement Planning', age:64, rating:4.9, reviews:287, online:true, avatar:'🏦', color:'#f59e0b', tags:['Retirement','Pension','Insurance'], bio:'Certified Financial Planner with deep expertise in post-retirement income strategies.' },
    { id:'m6', name:'Ashok Trivedi', expertise:'Stock Market Trading', age:71, rating:4.8, reviews:334, online:false, avatar:'📊', color:'#ef4444', tags:['NSE','BSE','F&O'], bio:'25 years of active trading. Teaches technical analysis and market psychology.' },
  ],
  'Arts & Crafts': [
    { id:'m7', name:'Saraswati Devi', expertise:'Madhubani & Folk Art', age:75, rating:5.0, reviews:178, online:true, avatar:'🎨', color:'#ec4899', tags:['Madhubani','Warli','Rangoli'], bio:'National Award winner in Folk Art. Keeping ancient Indian traditions alive through teaching.' },
    { id:'m8', name:'Vikram Mehta', expertise:'Pottery & Sculpture', age:63, rating:4.7, reviews:134, online:false, avatar:'🏺', color:'#d97706', tags:['Clay','Pottery','Sculpture'], bio:'Professional ceramics artist. Studio in Jaipur. Teaching hands-on craft for 20 years.' },
    { id:'m9', name:'Lalita Rao', expertise:'Textile & Embroidery', age:69, rating:4.8, reviews:201, online:true, avatar:'🧵', color:'#8b5cf6', tags:['Embroidery','Weaving','Fabric'], bio:'Master weaver from Varanasi. Expert in Banarasi silk, Kantha, and Chikankari.' },
  ],
  'Music': [
    { id:'m10', name:'Pandit Mohan Das', expertise:'Hindustani Classical Vocals', age:78, rating:5.0, reviews:523, online:true, avatar:'🎵', color:'#f59e0b', tags:['Khayal','Thumri','Ragas'], bio:'Disciple of the Kirana Gharana. 50 years of performance and 30 years of teaching.' },
    { id:'m11', name:'Sushila Gupta', expertise:'Harmonium & Bhajan', age:66, rating:4.8, reviews:198, online:false, avatar:'🎹', color:'#7c3aed', tags:['Harmonium','Bhajan','Devotional'], bio:'Retired music teacher with a talent for making harmonium accessible to absolute beginners.' },
    { id:'m12', name:'Rajan Pillai', expertise:'Carnatic Music', age:71, rating:4.9, reviews:267, online:true, avatar:'🪗', color:'#dc2626', tags:['Carnatic','Veena','Thevaram'], bio:'Trained under Sangita Kalanidhi awardee. Expert in Carnatic vocal and veena.' },
  ],
  'Wellness': [
    { id:'m13', name:'Yogi Chandrakant', expertise:'Yoga & Pranayama', age:73, rating:5.0, reviews:891, online:true, avatar:'🧘', color:'#059669', tags:['Yoga','Pranayama','Meditation'], bio:'50 years of yogic practice. Certified from Kaivalyadhama. Helped thousands find inner peace.' },
    { id:'m14', name:'Dr. Padmavathi', expertise:'Ayurveda & Nutrition', age:70, rating:4.9, reviews:345, online:false, avatar:'🌿', color:'#16a34a', tags:['Ayurveda','Diet','Herbs'], bio:'Ayurvedic physician with 30 years of clinical practice. Author of "Kitchen as Medicine".' },
  ],
  'Language': [
    { id:'m15', name:'Prof. Krishnamurthy', expertise:'Sanskrit & Vedic Studies', age:76, rating:4.9, reviews:213, online:true, avatar:'🕉️', color:'#b45309', tags:['Sanskrit','Vedas','Grammar'], bio:'Retired Sanskrit professor from BHU. Makes ancient language approachable and relevant.' },
    { id:'m16', name:"Margaret D'Souza", expertise:'English Communication', age:65, rating:5.0, reviews:567, online:true, avatar:'🗣️', color:'#1d4ed8', tags:['English','Speaking','Writing'], bio:'Former English professor and corporate trainer. Specialized in accent and confidence building.' },
  ],
  'Cooking': [
    { id:'m17', name:'Vimala Nair', expertise:'South Indian Cuisine', age:68, rating:5.0, reviews:723, online:true, avatar:'🍛', color:'#b45309', tags:['Kerala','Tamil','Andhra'], bio:'50 years of cooking mastery. Former head chef at a 5-star hotel in Kerala.' },
    { id:'m18', name:'Rosy Mathew', expertise:'Baking & Confectionery', age:64, rating:4.8, reviews:289, online:false, avatar:'🎂', color:'#db2777', tags:['Cakes','Bread','Pastry'], bio:'Trained in Paris. Runs a home bakery. Passionate about teaching the science of baking.' },
  ],
  'Business': [
    { id:'m19', name:'S.K. Malhotra', expertise:'Entrepreneurship & Startups', age:69, rating:4.9, reviews:401, online:true, avatar:'🚀', color:'#7c3aed', tags:['Startup','Strategy','Funding'], bio:'Serial entrepreneur with 4 successful exits. Mentor at IIM Bangalore. 40 years in business.' },
    { id:'m20', name:'Priya Venkat', expertise:'Marketing & Branding', age:62, rating:4.8, reviews:334, online:true, avatar:'📣', color:'#dc2626', tags:['Digital','Brand','Strategy'], bio:'Ex-VP Marketing at HUL. Expert in brand building, digital marketing, and customer psychology.' },
  ],
};

const DOMAIN_ICONS = {
  'Technology':'💻', 'Finance':'💰', 'Arts & Crafts':'🎨', 'Music':'🎵',
  'Wellness':'🧘', 'Language':'🗣️', 'Cooking':'🍛', 'Business':'🚀'
};

const AUTO_REPLIES = {
  'Technology': [
    "Great question! In programming, consistency is everything. Start with small projects and build up!",
    "I always tell my students: don't memorize syntax, understand logic. The rest follows naturally.",
    "At my age, I've seen technology evolve tremendously. The fundamentals never change though.",
    "I'd be happy to walk you through that concept. Let's start from the basics and build up.",
  ],
  'Finance': [
    "The best time to start investing was yesterday. The second best time is today.",
    "Compound interest is the eighth wonder of the world. Let me show you why with some numbers.",
    "Financial planning isn't complicated — it's just consistent small decisions over time.",
    "I've helped hundreds of families with this exact question. Here's what usually works best...",
  ],
  'Arts & Crafts': [
    "Every great artist started with crooked lines. Perfection comes with practice!",
    "The beauty of this art form is that there are no mistakes, only happy accidents.",
    "I learned this technique from my grandmother. Let me share it with you just as she taught me.",
    "Take your time. Good craft work cannot be rushed. What materials are you working with?",
  ],
  'Music': [
    "Music is the language of the soul. Don't worry about perfection — feel the rhythm first.",
    "I've been singing for 50 years, and I still get nervous sometimes. That nervousness is energy!",
    "Let's start with the fundamentals of the raag. Once you understand the mood, everything else flows.",
    "Consistent practice for 30 minutes beats sporadic 3-hour sessions. Little every day is the key.",
  ],
  'Wellness': [
    "The body and mind are one. What troubles the mind, the body feels. Yoga helps bridge that gap.",
    "Start with just 10 minutes of pranayama each morning. You'll notice a difference within a week.",
    "Wellness is not a destination, it's a daily practice. Be gentle with yourself.",
    "Breathe deeply. Most modern ailments come from shallow, rapid breathing. Let's fix that first.",
  ],
  'Language': [
    "Language learning is not about memorizing — it's about feeling comfortable with being imperfect.",
    "Every word you learn is a window into a new culture. Sanskrit especially connects you to our roots.",
    "Speak every day, even if just to yourself. Consistency beats intensity in language learning.",
    "I've been teaching languages for 30 years. Your biggest enemy is the fear of making mistakes.",
  ],
  'Cooking': [
    "Cooking is love made visible. The secret ingredient is always patience!",
    "I learned this recipe from my mother, who learned it from hers. Let me share the real secret.",
    "Don't worry if it doesn't look perfect the first time. Every cook has their failures. It's how we learn.",
    "The best spice blend comes from understanding the flavors first. Let me explain the base masala.",
  ],
  'Business': [
    "Every successful business solves a real problem. What problem are you passionate about solving?",
    "I've started four businesses. The biggest lesson: execute imperfectly rather than plan perfectly.",
    "Your network is your net worth. But build genuine relationships, not transactional ones.",
    "Cash flow is king. Many businesses fail not because of bad ideas, but bad financial management.",
  ],
};

let currentMentor = null;
let chatMentorDomain = null;
let messageCount = 0;

document.addEventListener('DOMContentLoaded', () => {
  buildNavbar('mentor-connect');
  buildFooter();
  renderAllDomains();
  initDomainFilter();
});

function renderAllDomains() {
  const container = document.getElementById('domainsContainer');
  if (!container) return;

  container.innerHTML = Object.entries(MENTORS).map(([domain, mentors]) => `
    <div class="domain-section" data-domain="${domain}">
      <div class="domain-header">
        <div class="domain-header-icon">${DOMAIN_ICONS[domain] || '📚'}</div>
        <div>
          <h2>${domain}</h2>
          <p>${mentors.length} mentor${mentors.length !== 1 ? 's' : ''} available</p>
        </div>
      </div>
      <div class="mentor-cards-row">
        ${mentors.map(m => renderMentorCard(m, domain)).join('')}
      </div>
    </div>`).join('');

  container.querySelectorAll('.mentor-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      const domain = card.dataset.domain;
      selectMentor(id, domain);
      container.querySelectorAll('.mentor-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });
}

function renderMentorCard(m, domain) {
  const onlineHTML = m.online
    ? `<span style="color:var(--emerald);font-size:0.75rem">● Online now</span>`
    : `<span style="color:var(--text-faint);font-size:0.75rem">○ Offline</span>`;

  return `<div class="mentor-card" data-id="${m.id}" data-domain="${domain}">
    <div class="mentor-avatar" style="background:${m.color}22;border:2px solid ${m.color}44">
      <span style="font-size:1.8rem">${m.avatar}</span>
      ${m.online ? '<div class="mentor-online-dot"></div>' : ''}
    </div>
    <div class="mentor-name">${m.name}</div>
    <div class="mentor-expertise">${m.expertise}</div>
    <div class="mentor-rating">
      <span class="stars">${'★'.repeat(Math.floor(m.rating))}</span>
      <span style="margin-left:4px">${m.rating} (${m.reviews} reviews)</span>
    </div>
    <div class="mentor-tags">
      ${m.tags.map(t => `<span class="mentor-tag">${t}</span>`).join('')}
    </div>
    ${onlineHTML}
    <button class="btn btn-primary btn-sm" style="width:100%;margin-top:0.75rem">
      💬 Chat Now
    </button>
  </div>`;
}

function selectMentor(mentorId, domain) {
  const domainMentors = MENTORS[domain] || [];
  const mentor = domainMentors.find(m => m.id === mentorId);
  if (!mentor) return;

  currentMentor = mentor;
  chatMentorDomain = domain;
  messageCount = 0;

  // Update chat header
  document.getElementById('chatHeaderAvatar').textContent = mentor.avatar;
  document.getElementById('chatHeaderAvatar').style.background = mentor.color + '33';
  document.getElementById('chatMentorName').textContent = mentor.name;
  document.getElementById('chatMentorStatus').textContent = mentor.online ? 'Online now' : 'Offline';
  document.getElementById('chatMentorStatus').style.color = mentor.online ? 'var(--emerald)' : 'var(--text-faint)';

  // Clear messages and show welcome
  const msgContainer = document.getElementById('chatMessages');
  msgContainer.innerHTML = '';
  document.getElementById('chatEmpty').style.display = 'none';
  msgContainer.style.display = 'flex';

  // Welcome message from mentor
  setTimeout(() => addMessage(
    `Hello! I'm ${mentor.name}. ${mentor.bio} How can I help you today?`,
    'received', mentor
  ), 400);

  // Enable input
  document.getElementById('chatInput').disabled = false;
  document.getElementById('chatSendBtn').disabled = false;
  document.getElementById('chatInput').placeholder = `Message ${mentor.name}...`;

  // Scroll panel into view on mobile
  document.getElementById('chatPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function addMessage(text, type, mentor) {
  const msgContainer = document.getElementById('chatMessages');
  const user = GS.getUser();
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = `msg ${type}`;

  const avatarContent = type === 'received'
    ? `<div class="msg-avatar" style="background:${mentor ? mentor.color + '33' : '#444'}">${mentor ? mentor.avatar : '?'}</div>`
    : `<div class="msg-avatar" style="background:var(--primary)">${user ? user.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) : 'Me'}</div>`;

  div.innerHTML = `${avatarContent}
    <div>
      <div class="msg-bubble">${text}</div>
      <span class="msg-time">${time}</span>
    </div>`;

  msgContainer.appendChild(div);
  msgContainer.scrollTop = msgContainer.scrollHeight;
}

function showTyping() {
  const msgContainer = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg received';
  div.id = 'typingIndicator';
  div.innerHTML = `<div class="msg-avatar" style="background:${currentMentor ? currentMentor.color + '33' : '#444'}">${currentMentor ? currentMentor.avatar : '?'}</div>
    <div class="typing-indicator">
      <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
    </div>`;
  msgContainer.appendChild(div);
  msgContainer.scrollTop = msgContainer.scrollHeight;
  return div;
}

function initDomainFilter() {
  document.querySelectorAll('.mentor-filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mentor-filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const domain = tab.dataset.domain;
      document.querySelectorAll('.domain-section').forEach(sec => {
        sec.style.display = (domain === 'All' || sec.dataset.domain === domain) ? 'block' : 'none';
      });
    });
  });

  // Chat send
  const sendBtn = document.getElementById('chatSendBtn');
  const input = document.getElementById('chatInput');
  if (!sendBtn || !input) return;

  function sendMessage() {
    if (!currentMentor) return;
    const text = input.value.trim();
    if (!text) return;

    if (!GS.isLoggedIn()) {
      showToast('Sign In Required', 'Please sign in to chat with mentors', 'info');
      setTimeout(() => { window.location.href = 'login.html'; }, 1200);
      return;
    }

    addMessage(text, 'sent', null);
    input.value = '';
    messageCount++;

    const typingDiv = showTyping();
    const delay = 1200 + Math.random() * 1000;

    setTimeout(() => {
      typingDiv.remove();
      const replies = AUTO_REPLIES[chatMentorDomain] || ["That's a great point! Let me help you with that."];
      const reply = replies[messageCount % replies.length];
      addMessage(reply, 'received', currentMentor);
    }, delay);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
}
