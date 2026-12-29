'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const BN = '০১২৩৪৫৬৭৮৯';
const bn = n => String(n).replace(/\d/g, d => BN[d]);
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'studyhome.black7.v1';

const QUOTES = [
  ['ছোট ছোট সেশনই বড় ফল আনে — এখনই এক সেশন শুরু করো।', 'আজকের ২৫ মিনিট আগামী দিনের আত্মবিশ্বাস।'],
  ['"নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।"', '— সূরা আশ-শারহ (৯৪:৬)'],
  ['একটি অধ্যায় শেষ করো, দেখবে মন নিজেই হালকা হয়ে যাবে।', 'নিয়মিততা প্রতিভার চেয়েও শক্তিশালী।'],
  ['"আর যে ব্যক্তি আল্লাহর ওপর ভরসা করে, তিনিই তার জন্য যথেষ্ট।"', '— সূরা আত-তালাক (৬৫:৩)'],
  ['ফোন দূরে রাখো, টাইমার চালু করো — তুমি পারবে।', 'প্রতিটি সেশন তোমার লক্ষ্যের এক ধাপ কাছে।'],
  ['"হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দিন।"', '— সূরা ত্বহা (২০:১১৪)'],
  ['কঠিন টপিকটা আজই ছুঁয়ে দেখো, কাল আর ভয় লাগবে না।', 'শুরু করাটাই আসল জয়।'],
  ['"নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।"', '— সূরা আল-বাকারা (২:১৫৩)'],
  ['যারা আজ পরিশ্রম করে, কাল তারাই আত্মবিশ্বাসের সাথে হাসে।', 'তোমার স্বপ্ন তোমার ফোকাসের অপেক্ষায়।'],
  ['"মানুষ তাই পায়, যার জন্য সে চেষ্টা করে।"', '— সূরা আন-নাজম (৫৩:৩৯)'],
  ['বিরতি নাও, কিন্তু হাল ছেড়ো না।', 'ধারাবাহিকতাই সফলতার আসল চাবিকাঠি।'],
  ['"আল্লাহ কোনো আত্মাকে তার সাধ্যের অতিরিক্ত বোঝা চাপিয়ে দেন না।"', '— সূরা আল-বাকারা (২:২৮৬)'],
  ['মনোযোগ দিয়ে পড়া ১ ঘণ্টা, বিক্ষিপ্ত ৫ ঘণ্টার চেয়েও মূল্যবান।', 'গুণগত মানই আসল শক্তি।'],
  ['"আর তোমরা হতাশ হয়ো না, দুঃখিতও হয়ো না; তোমরাই বিজয়ী হবে যদি তোমরা মুমিন হও।"', '— সূরা আলে ইমরান (৩:১৩৯)'],
  ['আজকে যেটুকু শিখলে, কাল তা-ই তোমাকে অন্যদের চেয়ে এগিয়ে রাখবে।', 'নিজের সাথে প্রতিদিন প্রতিযোগিতা করো।'],
  ['"অতএব, তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।"', '— সূরা আল-বাকারা (২:১৫২)'],
  ['ভুল থেকে শেখাটাই প্রকৃত উন্নতির লক্ষণ।', 'প্রতিটি ভুল তোমাকে আরও দক্ষ করে তোলে।'],
  ['"নিশ্চয়ই সৎকর্মশীলদের প্রতিদান আল্লাহ নষ্ট করেন না।"', '— সূরা হুদ (১১:১১৫)'],
  ['যে কাজটা আজ ফেলে রাখবে, কাল সেটা আরও বড় বোঝা হয়ে দাঁড়াবে।', 'এখনই শুরু করো, পরে নিজেকে ধন্যবাদ দেবে।'],
  ['"সুতরাং যখন তুমি অবসর পাবে, তখন পরিশ্রম করো।"', '— সূরা আশ-শারহ (৯৪:৭)']
];

const QUICK_CHEERS = [
  'শাবাশ! চালিয়ে যাও 🔥',
  'দারুণ ফোকাস! আজকে কোপিয়ে দাও 💪',
  'একটু পানি খেয়ে নাও, তারপর আবার পড়ো 💧',
  'তুমি পারবে, আমিও পড়ছি! 📚',
  'বিরতির পর আবার শুরু করো ✨'
];

const DEMO_FRIENDS = [
  { id: 'f1', name: 'রাফি', avatar: '👨‍💻', color: '#00E59B', status: 'study', subject: 'পদার্থবিজ্ঞান', todayMin: 135, lastSeen: 'এইমাত্র সক্রিয়' },
  { id: 'f2', name: 'তানিয়া', avatar: '👩‍🎓', color: '#FF4D94', status: 'study', subject: 'গণিত', todayMin: 110, lastSeen: '২ মিনিট আগে সক্রিয়' },
  { id: 'f3', name: 'নাহিদ', avatar: '🧑‍🔬', color: '#FFC83D', status: 'away', subject: 'রসায়ন', todayMin: 65, lastSeen: '১৫ মিনিট আগে' },
  { id: 'f4', name: 'সাদিয়া', avatar: '👩‍🏫', color: '#00C2FF', status: 'study', subject: 'ইংরেজি', todayMin: 95, lastSeen: 'এইমাত্র সক্রিয়' }
];

function isPrivateRoom(code) {
  return !['PUBLIC', 'MAIN', 'STUDY-HOME', 'PHYSICS-18'].includes(String(code || '').trim().toUpperCase());
}

// সময় অনুযায়ী শুভেচ্ছা বার্তা
function updateGreeting() {
  const h = new Date().getHours();
  let g = 'শুভ রাত';
  if (h >= 5 && h < 12) g = 'শুভ সকাল';
  else if (h >= 12 && h < 15) g = 'শুভ দুপুর';
  else if (h >= 15 && h < 18) g = 'শুভ বিকাল';
  else if (h >= 18 && h < 20) g = 'শুভ সন্ধ্যা';
  else g = 'শুভ রাত';
  const el = $('#greet');
  if (el) el.textContent = g;
}

const defaultData = () => ({
  theme: 'dark',
  sound: true,
  dailyTarget: 4,
  weeklyTarget: 28,
  roomCode: 'MAIN',
  profile: { name: 'তুমি', avatar: '🧑‍🎓', color: '#00E59B' },
  subjects: [
    { id: 's1', name: 'Physics', color: '#00E59B' },
    { id: 's2', name: 'Mathematics', color: '#00C2FF' },
    { id: 's3', name: 'Chemistry', color: '#9B5CFF' },
    { id: 's4', name: 'English', color: '#FF4D94' }
  ],
  sessions: [],
  tasks: [
    { id: 't1', title: 'অধ্যায় ৩-এর নোট রিভিশন', subjectId: 's1', done: false },
    { id: 't2', title: '১০টি ম্যাথ অনুশীলন', subjectId: 's2', done: false },
    { id: 't3', title: 'ভোকাবুলারি তালিকা তৈরি', subjectId: 's4', done: true }
  ],
  goals: [
    { id: 'g1', title: 'সপ্তাহে ২৮ ঘণ্টা ফোকাস স্টাডি', cur: 0, max: 28 }
  ],
  friends: DEMO_FRIENDS,
  privateMembers: {},
  messages: []
});

let S = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...defaultData(), ...parsed, privateMembers: parsed.privateMembers || {} };
    }
  } catch {}
  return defaultData();
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

const FIREBASE_URL = (window.STUDY_HOME_CONFIG && window.STUDY_HOME_CONFIG.firebaseUrl || '').replace(/\/$/, '');
async function syncFirebase(path, payload) {
  if (!FIREBASE_URL) return;
  try {
    await fetch(`${FIREBASE_URL}/${path}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {}
}

async function fetchRoomMembers(code) {
  if (!FIREBASE_URL) return null;
  try {
    const r = await fetch(`${FIREBASE_URL}/rooms/${encodeURIComponent(code)}/members.json`);
    if (!r.ok) return null;
    const data = await r.json();
    if (!data || typeof data !== 'object') return [];
    return Object.entries(data).map(([name, info], idx) => ({
      id: 'fb_' + idx,
      name,
      avatar: info.avatar || '🧑‍🎓',
      color: info.color || '#00E59B',
      status: info.status || 'study',
      subject: info.subject || 'পড়াশোনা',
      todayMin: Number(info.todayMin) || 0,
      lastSeen: 'রুম কোডে যুক্ত'
    }));
  } catch {
    return null;
  }
}

// বর্তমান রুমের সদস্য তালিকা: সাধারণ রুমে ডেমো নাম থাকবে, প্রাইভেট রুমে থাকবে না
function getActiveRoomMembers() {
  const priv = isPrivateRoom(S.roomCode);
  if (!priv) {
    return S.friends && S.friends.length ? S.friends : DEMO_FRIENDS;
  }
  const saved = (S.privateMembers && S.privateMembers[S.roomCode]) || [];
  return saved;
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function beep() {
  if (!S.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.start(); o.stop(ctx.currentTime + 0.5);
  } catch {}
}

function applyTheme() {
  document.documentElement.dataset.theme = S.theme || 'dark';
  $$('#themeSeg button').forEach(b => b.classList.toggle('on', b.dataset.theme === (S.theme || 'dark')));
  $$('#soundSeg button').forEach(b => b.classList.toggle('on', String(S.sound ? 1 : 0) === b.dataset.sound));
}

function showView(v) {
  $$('.view').forEach(s => s.hidden = s.id !== 'view-' + v);
  $$('.nv').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'room') renderRoom();
  if (v === 'lb') renderLB();
  if (v === 'plan') renderTasks();
  if (v === 'goals') renderGoals();
  if (v === 'stats') renderStats();
  if (v === 'settings') renderSettings();
}

let qi = 0;
function renderMotiDots() {
  $('#motiDots').innerHTML = QUOTES.map((_, i) => `<i class="${i === qi ? 'on' : ''}"></i>`).join('');
}
function rotateQuote() {
  const qEl = $('#motiQuote');
  const pEl = $('#motiPulse');
  qEl.classList.add('moti-fade');
  pEl.classList.add('moti-fade');
  setTimeout(() => {
    let next = qi;
    if (QUOTES.length > 1) {
      while (next === qi) next = Math.floor(Math.random() * QUOTES.length);
    }
    qi = next;
    qEl.textContent = QUOTES[qi][0];
    pEl.textContent = QUOTES[qi][1];
    renderMotiDots();
    qEl.classList.remove('moti-fade');
    pEl.classList.remove('moti-fade');
  }, 260);
}
renderMotiDots();
setInterval(rotateQuote, 8000);

let mode = 'pomo';
let presetMin = 25;
let activeSubj = S.subjects[0]?.id || 's1';
let running = false;
let timerId = null;
let remainSec = 25 * 60;
let elapsedSec = 0;

function formatClock(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function updateTimerUI() {
  $('#dialCard').classList.toggle('running', running);
  $('#btnGo').textContent = running ? 'বিরতি দাও' : 'শুরু করো';
  const ring = $('#ring');
  const totalDash = 716.3;
  if (mode === 'sw') {
    $('#clock').textContent = formatClock(elapsedSec);
    $('#clockSub').textContent = running ? 'স্টপওয়াচ চলছে… ফোকাস ধরে রাখো!' : 'স্টপওয়াচ প্রস্তুত';
    ring.style.strokeDashoffset = totalDash * (1 - ((elapsedSec % 3600) / 3600));
  } else {
    const total = presetMin * 60;
    $('#clock').textContent = formatClock(remainSec);
    $('#clockSub').textContent = running ? 'ফোকাস মোড চালু ✨' : 'ফোকাস করার জন্য প্রস্তুত';
    ring.style.strokeDashoffset = totalDash * (1 - Math.max(0, Math.min(1, remainSec / total)));
  }
}

let targetEndMs = null;
let swStartMs = null;
let swAccumulatedMs = 0;

function syncFromClock() {
  if (!running) return;
  if (mode === 'sw') {
    elapsedSec = Math.floor((swAccumulatedMs + (Date.now() - swStartMs)) / 1000);
  } else {
    remainSec = Math.max(0, Math.ceil((targetEndMs - Date.now()) / 1000));
    elapsedSec = Math.max(0, (mode === 'short' ? 5 : presetMin) * 60 - remainSec);
    if (remainSec <= 0) {
      running = false;
      clearInterval(timerId);
      targetEndMs = null;
      beep();
      saveSession(mode === 'short' ? 5 : presetMin);
      remainSec = (mode === 'short' ? 5 : presetMin) * 60;
      toast('শাবাশ! একটা সেশন দারুণভাবে শেষ করেছো 🎉');
    }
  }
  updateTimerUI();
}

function toggleTimer() {
  if (running) {
    syncFromClock();
    running = false;
    clearInterval(timerId);
    if (mode === 'sw') {
      swAccumulatedMs += Date.now() - swStartMs;
      swStartMs = null;
    } else {
      remainSec = Math.max(0, Math.ceil((targetEndMs - Date.now()) / 1000));
      targetEndMs = null;
    }
    updateTimerUI();
    return;
  }
  running = true;
  if (mode === 'sw') {
    swStartMs = Date.now();
  } else {
    targetEndMs = Date.now() + remainSec * 1000;
  }
  clearInterval(timerId);
  timerId = setInterval(syncFromClock, 250);
  syncFromClock();
}

function resetTimer() {
  running = false;
  clearInterval(timerId);
  targetEndMs = null;
  swStartMs = null;
  swAccumulatedMs = 0;
  elapsedSec = 0;
  remainSec = (mode === 'short' ? 5 : presetMin) * 60;
  updateTimerUI();
}

function saveSession(forceMin) {
  if (running) syncFromClock();
  const min = forceMin || Math.max(1, Math.round(elapsedSec / 60));
  if (!forceMin && elapsedSec < 15) {
    toast('অন্তত ১৫ সেকেন্ড পড়ার পর সংরক্ষণ করো!');
    return;
  }
  const subj = S.subjects.find(x => x.id === activeSubj) || S.subjects[0];
  S.sessions.unshift({
    id: Date.now().toString(36),
    date: new Date().toISOString().slice(0, 10),
    min,
    subject: subj.name,
    color: subj.color,
    note: $('#note').value.trim()
  });
  $('#note').value = '';
  targetEndMs = null;
  swStartMs = null;
  swAccumulatedMs = 0;
  elapsedSec = 0;
  remainSec = (mode === 'short' ? 5 : presetMin) * 60;
  running = false;
  clearInterval(timerId);
  save();
  syncFirebase(`rooms/${encodeURIComponent(S.roomCode)}/members/${encodeURIComponent(S.profile.name)}`, {
    updatedAt: Date.now(),
    todayMin: todayMinutes(),
    avatar: S.profile.avatar,
    color: S.profile.color,
    subject: subj.name,
    status: 'study'
  });
  renderToday();
  updateTimerUI();
  toast(`${bn(min)} মিনিটের সেশন সংরক্ষণ হয়েছে! 🔥`);
}

function todayMinutes() {
  const today = new Date().toISOString().slice(0, 10);
  return S.sessions.filter(s => s.date === today).reduce((a, b) => a + b.min, 0);
}

function renderChips() {
  $('#chips').innerHTML = S.subjects.map(s =>
    `<button class="chip ${s.id === activeSubj ? 'on' : ''}" style="--c:${s.color}" data-subj="${s.id}"><i></i>${esc(s.name)}</button>`
  ).join('') + `<button class="chip add-chip" data-act="addSubject" title="Add Subject">+ Add</button>`;
  $$('#chips .chip[data-subj]').forEach(b => b.onclick = () => { activeSubj = b.dataset.subj; renderChips(); });
}

function renderToday() {
  const min = todayMinutes();
  const targetMin = (S.dailyTarget || 4) * 60;
  const pct = Math.min(100, Math.round((min / targetMin) * 100));
  const h = Math.floor(min / 60), m = min % 60;
  $('#todayTotal').textContent = h > 0 ? `${bn(h)} ঘণ্টা ${bn(m)} মিনিট` : `${bn(m)} মিনিট`;
  $('#todayBar').style.width = pct + '%';
  $('#todaySub').textContent = `দৈনিক লক্ষ্য: ${bn(S.dailyTarget)} ঘণ্টা (${bn(pct)}% সম্পন্ন)`;

  const today = new Date().toISOString().slice(0, 10);
  const tSess = S.sessions.filter(s => s.date === today).slice(0, 5);
  $('#todayList').innerHTML = tSess.length
    ? tSess.map(s => `<li><span class="dot" style="--c:${s.color}"></span><div class="grow"><div class="t">${esc(s.subject)}</div><div class="m">${esc(s.note || 'ফোকাস সেশন')}</div></div><span class="v">${bn(s.min)} মি.</span></li>`).join('')
    : `<li class="empty">আজ এখনো কোনো সেশন সেভ হয়নি — শুরু করো!</li>`;

  const tTasks = S.tasks.slice(0, 4);
  $('#todayTasks').innerHTML = tTasks.length
    ? tTasks.map(t => {
        const sb = S.subjects.find(x => x.id === t.subjectId) || S.subjects[0];
        return `<li><span class="dot" style="--c:${sb.color}"></span><div class="grow"><div class="t" style="${t.done ? 'text-decoration:line-through;opacity:.6' : ''}">${esc(t.title)}</div></div></li>`;
      }).join('')
    : `<li class="empty">কোনো কাজ যোগ করা হয়নি।</li>`;
}

function renderInbox() {
  const box = $('#cheerInbox');
  if (!S.messages || !S.messages.length) { box.hidden = true; return; }
  const latest = S.messages[0];
  box.hidden = false;
  box.innerHTML = `<span>💌 <b>${esc(latest.from)}:</b> ${esc(latest.text)}</span><button class="btn soft sm" id="dismissCheer">বুঝেছি ✓</button>`;
  $('#dismissCheer').onclick = () => { S.messages.shift(); save(); renderInbox(); };
}

async function renderRoom() {
  const priv = isPrivateRoom(S.roomCode);
  let members = getActiveRoomMembers();

  if (priv && FIREBASE_URL) {
    const remote = await fetchRoomMembers(S.roomCode);
    if (remote) {
      members = remote;
      S.privateMembers[S.roomCode] = remote;
      save();
    }
  }

  const studying = members.filter(f => f.status === 'study').length + (running ? 1 : 0);
  const totalMin = members.reduce((a, f) => a + f.todayMin, todayMinutes());
  const totalCount = priv
    ? (members.some(m => m.name === S.profile.name) ? members.length : members.length + 1)
    : members.length + 1;

  $('#netBanner').innerHTML = `<div class="banner">
    ${priv ? '🔒 প্রাইভেট রুম' : '🌐 সাধারণ রুম'}: <b>${esc(S.roomCode)}</b>
    — ${priv ? 'এই কোড দিয়ে যারা ঢুকবে শুধুমাত্র তাদের নামই এখানে দেখাবে।' : 'যেকোনো নতুন কোড দিলে স্বয়ংক্রিয়ভাবে প্রাইভেট রুম তৈরি হবে।'}
  </div>`;

  const displayList = priv
    ? (members.some(m => m.name === S.profile.name) ? members : [
        { id: 'me', name: S.profile.name + ' (তুমি)', avatar: S.profile.avatar, color: S.profile.color, status: running ? 'study' : 'away', subject: (S.subjects.find(x => x.id === activeSubj) || {}).name || 'পড়াশোনা', todayMin: todayMinutes(), lastSeen: 'এইমাত্র সক্রিয়', isMe: true },
        ...members
      ])
    : members;

  $('#roomBody').innerHTML = `
    <div class="room-top">
      <div class="rstat" style="--g:linear-gradient(135deg,#05382B,#00E59B)"><b>${bn(studying)} জন</b><span>এখন পড়ছে</span></div>
      <div class="rstat" style="--g:linear-gradient(135deg,#241547,#9B5CFF)"><b>${bn(totalCount)} জন</b><span>মোট সদস্য</span></div>
      <div class="rstat" style="--g:linear-gradient(135deg,#3B1028,#FF4D94)"><b>${bn(Math.round(totalMin / 60))} ঘণ্টা</b><span>আজ সবার মোট পড়া</span></div>
    </div>
    <div class="mem-grid">
      ${displayList.map(f => `
        <div class="mem tilt-3d ${f.status === 'study' ? 'study' : ''}" style="--c:${f.color}">
          <div class="mem-head">
            <div class="av">${f.avatar}</div>
            <div class="mi">
              <b>${esc(f.name)}</b>
              <div class="stl">${f.status === 'study'
                ? `<span class="badge-live">● পড়ছে • ${esc(f.subject)}</span>`
                : `<span class="badge-away">○ বিরতিতে • ${esc(f.lastSeen)}</span>`}</div>
            </div>
            <div style="text-align:right"><b>${bn(f.todayMin)} মি.</b><div class="stl">আজ</div></div>
          </div>
          ${f.isMe ? '' : `<div class="mem-actions">
            <button class="btn soft sm" data-poke="${f.id}">👋 খোঁজ দাও</button>
            <button class="btn go sm" data-cheer="${f.id}">💌 উৎসাহ পাঠাও</button>
          </div>`}
        </div>
      `).join('')}
    </div>
  `;

  $$('[data-poke]').forEach(b => b.onclick = () => {
    const f = displayList.find(x => x.id === b.dataset.poke);
    if (!f) return;
    const info = f.status === 'study'
      ? `${f.name} এখন ${f.subject} পড়ছে (${bn(f.todayMin)} মিনিট হয়েছে)`
      : `${f.name} এখন বিরতিতে আছে (${f.lastSeen})`;
    openMsgDialog(f, 'খোঁজ নাও', info, `হেই ${f.name}, তুমি কি এখন পড়ছো? চলো একসাথে পড়ি! 👋`);
  });
  $$('[data-cheer]').forEach(b => b.onclick = () => {
    const f = displayList.find(x => x.id === b.dataset.cheer);
    if (!f) return;
    openMsgDialog(f, `${f.name}-কে উৎসাহ পাঠাও`, 'তোমার মেসেজ তার স্ক্রিনে ভেসে উঠবে ✨', 'দারুণ ফোকাস! চালিয়ে যাও 🔥');
  });
  bindTilt();
}

function openMsgDialog(friend, title, info, defaultMsg) {
  const dlg = $('#dlg');
  const form = $('#dlgForm');
  form.innerHTML = `
    <h3>${esc(title)}</h3>
    <p class="sub" style="margin-bottom:10px">${esc(info)}</p>
    <div class="quick-msgs">
      ${QUICK_CHEERS.map(q => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}
    </div>
    <label>মেসেজ<textarea id="msgTxt" rows="3" maxlength="140">${esc(defaultMsg)}</textarea></label>
    <div class="row">
      <button type="button" class="btn ghost sm" id="dlgCancel">বাতিল</button>
      <button type="submit" class="btn go sm">পাঠাও</button>
    </div>
  `;
  form.querySelectorAll('[data-q]').forEach(btn => btn.onclick = () => { $('#msgTxt').value = btn.dataset.q; });
  $('#dlgCancel').onclick = () => dlg.close();
  form.onsubmit = e => {
    e.preventDefault();
    const txt = $('#msgTxt').value.trim();
    if (!txt) return;
    S.messages.unshift({ from: `${S.profile.name} → ${friend.name}`, text: txt, time: 'এইমাত্র' });
    save();
    syncFirebase(`rooms/${encodeURIComponent(S.roomCode)}/cheers/${Date.now()}`, { from: S.profile.name, to: friend.name, text: txt });
    renderInbox();
    dlg.close();
    toast(`${friend.name}-এর কাছে মেসেজ পাঠানো হয়েছে!`);
  };
  dlg.showModal();
}

let lbPeriod = 'today';

function weekMinutes() {
  const cutoff = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
  return S.sessions.filter(s => s.date >= cutoff).reduce((a, b) => a + b.min, 0);
}

function renderLB() {
  const members = getActiveRoomMembers().filter(m => m.name !== S.profile.name);
  const isWeek = lbPeriod === 'week';
  const myMin = isWeek ? weekMinutes() : todayMinutes();
  const all = [
    { name: S.profile.name + ' (তুমি)', avatar: S.profile.avatar, min: myMin, color: S.profile.color, me: true },
    ...members.map(f => ({
      name: f.name,
      avatar: f.avatar,
      min: isWeek ? (f.weekMin || f.todayMin * 5) : f.todayMin,
      color: f.color,
      me: false
    }))
  ].sort((a, b) => b.min - a.min);
  const top3 = [all[1], all[0], all[2]].filter(Boolean);
  $('#lbBody').innerHTML = `
    <div class="podium">
      ${top3.map(p => {
        const cls = p === all[0] ? 'p1' : p === all[1] ? 'p2' : 'p3';
        const rank = p === all[0] ? '১' : p === all[1] ? '২' : '৩';
        return `<div class="pod ${cls}"><div class="av" style="--c:${p.color}">${p.avatar}</div><b>${esc(p.name)}</b><span>${bn(p.min)} মি.</span><div class="blk">${rank}</div></div>`;
      }).join('')}
    </div>
    <ul class="rank-list">
      ${all.map((p, idx) => `<li class="${p.me ? 'me' : ''}"><span class="rk">${bn(idx + 1)}</span><div class="av sm" style="--c:${p.color}">${p.avatar}</div><b class="grow">${esc(p.name)}</b><span class="v">${bn(p.min)} মিনিট</span></li>`).join('')}
    </ul>
  `;
}

let planFilter = 'all';
let planSubjFilter = 'all';

function renderTasks() {
  const sel = $('#planSubjFilter');
  const curVal = sel.value || planSubjFilter;
  sel.innerHTML = `<option value="all">সব বিষয়</option>` + S.subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
  sel.value = curVal;

  const total = S.tasks.length;
  const doneCount = S.tasks.filter(t => t.done).length;
  $('#planTotal').textContent = bn(total);
  $('#planPending').textContent = bn(total - doneCount);
  $('#planDone').textContent = bn(doneCount);

  const filtered = S.tasks.filter(t => {
    if (planFilter === 'pending' && t.done) return false;
    if (planFilter === 'done' && !t.done) return false;
    if (planSubjFilter !== 'all' && t.subjectId !== planSubjFilter) return false;
    return true;
  });

  const pending = filtered.filter(t => !t.done);
  const completed = filtered.filter(t => t.done);

  const renderGroup = (title, list) => {
    if (!list.length) return '';
    return `<div class="plan-group"><div class="plan-group-h">${title} (${bn(list.length)})</div><ul class="tasks">${
      list.map(t => {
        const sb = S.subjects.find(x => x.id === t.subjectId) || S.subjects[0];
        const pMap = { high: 'জরুরি', medium: 'স্বাভাবিক', low: 'কম' };
        const pLabel = pMap[t.priority] || 'স্বাভাবিক';
        return `<li class="task ${t.done ? 'done' : ''}" style="--sc:${sb.color}">
          <button class="ck" data-tog="${t.id}">${t.done ? '✓' : ''}</button>
          <div class="grow"><div class="tt">${esc(t.title)}</div><div class="m">${esc(sb.name)} • ${pLabel}</div></div>
          <button class="icon-btn" data-del="${t.id}" title="মুছো">✕</button>
        </li>`;
      }).join('')
    }</ul></div>`;
  };

  const html = renderGroup('চলমান কাজ', pending) + renderGroup('সম্পন্ন কাজ', completed);
  $('#taskList').innerHTML = html || `<div class="panel"><p class="empty">এই ফিল্টারে কোনো কাজ নেই।</p></div>`;

  $$('[data-tog]').forEach(b => b.onclick = () => {
    const t = S.tasks.find(x => x.id === b.dataset.tog);
    if (t) { t.done = !t.done; save(); renderTasks(); renderToday(); }
  });
  $$('[data-del]').forEach(b => b.onclick = () => {
    S.tasks = S.tasks.filter(x => x.id !== b.dataset.del);
    save(); renderTasks(); renderToday();
  });
}

function renderGoals() {
  $('#inDaily').value = S.dailyTarget;
  $('#inWeekly').value = S.weeklyTarget;
  const min = todayMinutes();
  const dPct = Math.min(100, Math.round((min / (S.dailyTarget * 60)) * 100));
  $('#gDayTxt').textContent = `${bn(dPct)}%`;
  $('#gDayBar').style.width = dPct + '%';

  const totalWeek = S.sessions.reduce((a, b) => a + b.min, 0);
  const wPct = Math.min(100, Math.round((totalWeek / (S.weeklyTarget * 60)) * 100));
  $('#gWeekTxt').textContent = `${bn(wPct)}%`;
  $('#gWeekBar').style.width = wPct + '%';

  $('#goalList').innerHTML = S.goals.map(g => {
    const p = Math.min(100, Math.round((g.cur / g.max) * 100));
    return `<li class="goal"><div class="goal-top"><span>${esc(g.title)}</span><span>${bn(g.cur)}/${bn(g.max)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div><div class="goal-acts"><button class="btn soft sm" data-ginc="${g.id}">+১ বাড়াও</button></div></li>`;
  }).join('');
  $$('[data-ginc]').forEach(b => b.onclick = () => {
    const g = S.goals.find(x => x.id === b.dataset.ginc);
    if (g && g.cur < g.max) { g.cur++; save(); renderGoals(); }
  });
}

function renderStats() {
  const totalMin = S.sessions.reduce((a, b) => a + b.min, 0);
  const todayMin = todayMinutes();
  $('#kpis').innerHTML = `
    <div class="kpi"><b>${bn(Math.round(todayMin / 60 * 10) / 10)} ঘণ্টা</b><span>আজকের পড়া</span></div>
    <div class="kpi"><b>${bn(Math.round(totalMin / 60 * 10) / 10)} ঘণ্টা</b><span>মোট পড়া</span></div>
    <div class="kpi"><b>${bn(S.sessions.length)} টি</b><span>মোট সেশন</span></div>
    <div class="kpi"><b>${bn(S.tasks.filter(t => t.done).length)} টি</b><span>সম্পন্ন কাজ</span></div>
  `;
  const dayNames = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'];
  const last7 = Array.from({ length: 7 }, (_, idx) => {
    const dt = new Date(Date.now() - (6 - idx) * 86400000);
    const iso = dt.toISOString().slice(0, 10);
    const m = S.sessions.filter(s => s.date === iso).reduce((a, b) => a + b.min, 0);
    return { label: dayNames[dt.getDay()], iso, min: m };
  });
  const maxDay = Math.max(60, ...last7.map(x => x.min));
  $('#weekChart').innerHTML = `<div class="plot">${last7.map(x => {
    const h = x.min ? Math.max(8, Math.round((x.min / maxDay) * 100)) : 2;
    return `<div class="b ${x.min ? 'hit' : ''}" style="height:${h}%" title="${x.iso}: ${bn(x.min)} মি."></div>`;
  }).join('')}</div><div class="plot-l">${last7.map(x => `<div>${x.label}</div>`).join('')}</div>`;
  $('#subjBreak').innerHTML = S.subjects.map(s => {
    const sm = S.sessions.filter(x => x.subject === s.name).reduce((a, b) => a + b.min, 0);
    const pct = totalMin ? Math.round((sm / totalMin) * 100) : 0;
    return `<div style="margin-bottom:10px"><div class="prog-top"><span>${esc(s.name)}</span><b>${bn(sm)} মি. (${bn(pct)}%)</b></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${s.color}"></div></div></div>`;
  }).join('');
  $('#heat').innerHTML = Array.from({ length: 30 }, (_, idx) => {
    const iso = new Date(Date.now() - (29 - idx) * 86400000).toISOString().slice(0, 10);
    const m = S.sessions.filter(s => s.date === iso).reduce((a, b) => a + b.min, 0);
    const lvl = m === 0 ? 0 : m < 30 ? 1 : m < 60 ? 2 : m < 120 ? 3 : 4;
    return `<i data-l="${lvl}" title="${iso}: ${bn(m)} মি."></i>`;
  }).join('');
  $('#histList').innerHTML = S.sessions.slice(0, 6).map(s => `<li><span class="dot" style="--c:${s.color}"></span><div class="grow"><div class="t">${esc(s.subject)}</div><div class="m">${esc(s.date)}</div></div><span class="v">${bn(s.min)} মি.</span></li>`).join('') || `<li class="empty">এখনো কোনো সেশন নেই।</li>`;
}

function renderSettings() {
  $('#profTxt').textContent = `${S.profile.avatar} ${S.profile.name}`;
  $('#subjList').innerHTML = S.subjects.map(s => `<li><span class="swatch" style="--c:${s.color}"></span><div class="grow"><div class="t">${esc(s.name)}</div></div></li>`).join('');
}

function bindTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  $$('.tilt-3d').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });
}

$('#btnCheckIn').onclick = () => showView('room');
$('#btnGo').onclick = toggleTimer;
$('#btnReset').onclick = resetTimer;
$('#btnSave').onclick = () => saveSession();

$$('#modeSeg button').forEach(b => b.onclick = () => {
  $$('#modeSeg button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  mode = b.dataset.mode;
  $('#cdRow').hidden = mode === 'sw';
  resetTimer();
});
$$('#cdRow .pill').forEach(b => b.onclick = () => {
  $$('#cdRow .pill').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  presetMin = Number(b.dataset.min);
  resetTimer();
});

$$('#lbPeriod button').forEach(b => b.onclick = () => {
  $$('#lbPeriod button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  lbPeriod = b.dataset.p;
  renderLB();
});

$$('#planFilter button').forEach(b => b.onclick = () => {
  $$('#planFilter button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  planFilter = b.dataset.f;
  renderTasks();
});
$('#planSubjFilter').onchange = e => { planSubjFilter = e.target.value; renderTasks(); };

$$('.nv').forEach(b => b.onclick = () => showView(b.dataset.v));
$$('#themeSeg button').forEach(b => b.onclick = () => { S.theme = b.dataset.theme; save(); applyTheme(); });
$$('#soundSeg button').forEach(b => b.onclick = () => { S.sound = b.dataset.sound === '1'; save(); applyTheme(); });

$('#inDaily').onchange = e => { S.dailyTarget = Math.max(0.5, Number(e.target.value) || 4); save(); renderToday(); renderGoals(); };
$('#inWeekly').onchange = e => { S.weeklyTarget = Math.max(1, Number(e.target.value) || 28); save(); renderGoals(); };

document.addEventListener('click', e => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'addTask') {
    const dlg = $('#dlg'), form = $('#dlgForm');
    form.innerHTML = `
      <h3>নতুন কাজ যোগ করো</h3>
      <label>কাজের নাম<input id="tkTitle" type="text" required maxlength="80" placeholder="যেমন: অধ্যায় ৪-এর ম্যাথ অনুশীলন"></label>
      <label>বিষয় (Subject)<select id="tkSubj">${S.subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
      <label>গুরুত্ব<select id="tkPrio">
        <option value="high">জরুরি (High)</option>
        <option value="medium" selected>স্বাভাবিক (Medium)</option>
        <option value="low">কম (Low)</option>
      </select></label>
      <div class="row">
        <button type="button" class="btn ghost sm" id="dlgCancel">বাতিল</button>
        <button type="submit" class="btn go sm">যোগ করো</button>
      </div>
    `;
    $('#dlgCancel').onclick = () => dlg.close();
    form.onsubmit = ev => {
      ev.preventDefault();
      const title = $('#tkTitle').value.trim();
      if (!title) return;
      S.tasks.unshift({
        id: Date.now().toString(36),
        title,
        subjectId: $('#tkSubj').value,
        priority: $('#tkPrio').value,
        done: false
      });
      save(); renderTasks(); renderToday(); dlg.close();
    };
    dlg.showModal();
  } else if (act === 'addGoal') {
    const t = prompt('নতুন লক্ষ্যের নাম লিখো:');
    if (t && t.trim()) {
      S.goals.push({ id: Date.now().toString(36), title: t.trim(), cur: 0, max: 10 });
      save(); renderGoals();
    }
  } else if (act === 'addSubject') {
    const n = prompt('নতুন বিষয়ের নাম:');
    if (n && n.trim()) {
      S.subjects.push({ id: Date.now().toString(36), name: n.trim(), color: '#00C2FF' });
      save(); renderChips(); renderSettings();
    }
  } else if (act === 'profile') {
    const n = prompt('তোমার নাম লিখো:', S.profile.name);
    if (n && n.trim()) { S.profile.name = n.trim(); save(); renderSettings(); toast('প্রোফাইল আপডেট হয়েছে!'); }
  } else if (act === 'roomNew') {
    const rand = 'PVT-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    S.roomCode = rand;
    if (!S.privateMembers[rand]) S.privateMembers[rand] = [];
    save();
    syncFirebase(`rooms/${encodeURIComponent(rand)}/members/${encodeURIComponent(S.profile.name)}`, {
      updatedAt: Date.now(), todayMin: todayMinutes(), avatar: S.profile.avatar, color: S.profile.color, status: running ? 'study' : 'away'
    });
    renderRoom();
    toast(`প্রাইভেট রুম ${rand} তৈরি হয়েছে!`);
  } else if (act === 'roomChange') {
    const c = prompt('রুম কোড লিখো (নতুন কোড দিলে প্রাইভেট রুম হবে):', S.roomCode);
    if (c && c.trim()) {
      const code = c.trim().toUpperCase();
      S.roomCode = code;
      if (isPrivateRoom(code) && !S.privateMembers[code]) S.privateMembers[code] = [];
      save();
      if (isPrivateRoom(code)) {
        syncFirebase(`rooms/${encodeURIComponent(code)}/members/${encodeURIComponent(S.profile.name)}`, {
          updatedAt: Date.now(), todayMin: todayMinutes(), avatar: S.profile.avatar, color: S.profile.color, status: running ? 'study' : 'away'
        });
      }
      renderRoom();
      toast(isPrivateRoom(code) ? `প্রাইভেট রুম ${code}-এ ঢুকেছো!` : `সাধারণ রুম ${code}-এ ঢুকেছো!`);
    }
  } else if (act === 'export') {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'study-home-black7-backup.json';
    a.click();
  } else if (act === 'resetAll') {
    if (confirm('সব তথ্য মুছে ফেলতে চাও?')) { localStorage.removeItem(KEY); location.reload(); }
  }
});

document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    toggleTimer();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && running) syncFromClock();
});

updateGreeting();
setInterval(updateGreeting, 60000);
applyTheme();
renderChips();
renderToday();
renderInbox();
updateTimerUI();
bindTilt();
