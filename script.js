/* ═══════════════════════════════════════════════════════════════════════════
   DOWNLOAD — Main Script
   ═══════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ─── CONSTANTS ─────────────────────────────────────────────────────────── */
const CREDIT_COSTS = { videoShort: 15, videoMedium: 20, videoLong: 25, audio: 10, image: 5, document: 5 };
const MAX_CREDITS  = 500;
const COOLDOWN_SEC = 5;

const PLATFORM_MAP = {
  'youtube.com': 'YouTube',     'youtu.be': 'YouTube',
  'tiktok.com': 'TikTok',
  'instagram.com': 'Instagram',
  'facebook.com': 'Facebook',   'fb.watch': 'Facebook',
  'twitter.com': 'X',           'x.com': 'X',
  'pinterest.com': 'Pinterest',
  'vimeo.com': 'Vimeo',
  'dailymotion.com': 'Dailymotion',
  'twitch.tv': 'Twitch',
  'reddit.com': 'Reddit',
  't.me': 'Telegram',
  'linkedin.com': 'LinkedIn',
  'soundcloud.com': 'SoundCloud',
  'threads.net': 'Threads',
};

const PLATFORM_COLORS = {
  YouTube: '#ff0000', TikTok: '#69C9D0', Instagram: '#E1306C',
  Facebook: '#1877F2', X: '#000000', Pinterest: '#BD081C',
  Vimeo: '#1AB7EA', Dailymotion: '#0066DC', Twitch: '#9146FF',
  Reddit: '#FF4500', Telegram: '#0088CC', LinkedIn: '#0077B5',
  SoundCloud: '#FF5500', Threads: '#000000',
};

const PLATFORM_ICONS = {
  YouTube: 'fa-brands fa-youtube', TikTok: 'fa-brands fa-tiktok',
  Instagram: 'fa-brands fa-instagram', Facebook: 'fa-brands fa-facebook',
  X: 'fa-brands fa-x-twitter', Pinterest: 'fa-brands fa-pinterest',
  Vimeo: 'fa-brands fa-vimeo', Dailymotion: 'fa-solid fa-circle-play',
  Twitch: 'fa-brands fa-twitch', Reddit: 'fa-brands fa-reddit',
  Telegram: 'fa-brands fa-telegram', LinkedIn: 'fa-brands fa-linkedin',
  SoundCloud: 'fa-brands fa-soundcloud', Threads: 'fa-brands fa-threads',
};

const VIDEO_FORMATS = [
  { id: 'mp4_360', label: 'MP4 360p', type: 'video', size: '~25 MB' },
  { id: 'mp4_480', label: 'MP4 480p', type: 'video', size: '~45 MB' },
  { id: 'mp4_720', label: 'MP4 720p', type: 'video', size: '~80 MB' },
  { id: 'mp4_1080', label: 'MP4 1080p', type: 'video', size: '~150 MB' },
  { id: 'mp4_2k', label: 'MP4 2K', type: 'video', size: '~280 MB' },
  { id: 'mp4_4k', label: 'MP4 4K', type: 'video', size: '~500 MB' },
  { id: 'mp3_128', label: 'MP3 128kbps', type: 'audio', size: '~5 MB' },
  { id: 'mp3_192', label: 'MP3 192kbps', type: 'audio', size: '~7 MB' },
  { id: 'mp3_320', label: 'MP3 320kbps', type: 'audio', size: '~12 MB' },
  { id: 'wav', label: 'WAV', type: 'audio', size: '~40 MB' },
  { id: 'flac', label: 'FLAC', type: 'audio', size: '~30 MB' },
];
const AUDIO_FORMATS = [
  { id: 'mp3_128', label: 'MP3 128kbps', size: '~5 MB' },
  { id: 'mp3_192', label: 'MP3 192kbps', size: '~7 MB' },
  { id: 'mp3_320', label: 'MP3 320kbps', size: '~12 MB' },
  { id: 'wav', label: 'WAV', size: '~40 MB' },
  { id: 'flac', label: 'FLAC', size: '~30 MB' },
];
const IMAGE_FORMATS = [
  { id: 'jpg', label: 'JPG', size: '~2 MB' },
  { id: 'png', label: 'PNG', size: '~3 MB' },
  { id: 'webp', label: 'WEBP', size: '~1.5 MB' },
];
const DOC_FORMATS = [
  { id: 'pdf', label: 'PDF', size: '~8 MB' },
  { id: 'docx', label: 'DOCX', size: '~3 MB' },
  { id: 'pptx', label: 'PPTX', size: '~12 MB' },
  { id: 'xlsx', label: 'XLSX', size: '~2 MB' },
  { id: 'zip', label: 'ZIP', size: '~50 MB' },
];

const I18N = {
  id: {
    heroBadge: 'Platform Unduhan #1 Indonesia',
    heroTitle: 'Unduh Video, Musik,',
    heroSubtitle: 'Tempel link dari YouTube, TikTok, Instagram, dan 10+ platform lainnya.',
    btnGenerate: 'Generate',
    btnDownload: 'Unduh Sekarang',
    tabVideo: 'Video', tabAudio: 'Audio', tabImage: 'Gambar', tabDoc: 'Dokumen',
    credits: 'Kredit:', creditsUnit: 'kredit', costLabel: 'Biaya:',
    inputLabel: 'URL / Link Konten',
    noActivity: 'Belum ada aktivitas',
    noHistory: 'Belum ada riwayat unduhan',
    noBookmark: 'Belum ada bookmark',
    notifSuccess: 'Unduhan berhasil!',
    notifCreditDec: 'Kredit berkurang',
    notifError: 'Link tidak valid atau tidak didukung!',
    notifEmpty: 'Masukkan URL terlebih dahulu!',
    notifCooldown: 'Harap tunggu sebelum generate ulang!',
    notifNeedLogin: 'Silakan masuk atau daftar terlebih dahulu!',
    notifInsufficient: 'Kredit tidak cukup! Upgrade paket Anda.',
    notifCopied: 'Link disalin ke clipboard!',
    notifBookmarked: 'Link disimpan ke bookmark!',
    notifContactSent: 'Pesan berhasil dikirim!',
    notifProfileSaved: 'Profil berhasil disimpan!',
    notifLogout: 'Berhasil keluar.',
    notifLogin: 'Selamat datang kembali!',
    notifRegister: 'Akun berhasil dibuat!',
    notifHistoryCleared: 'Riwayat dihapus.',
    notifPlanSelected: 'Paket berhasil diaktifkan (Demo)!',
  },
  en: {
    heroBadge: '#1 Download Platform in Indonesia',
    heroTitle: 'Download Videos, Music,',
    heroSubtitle: 'Paste a link from YouTube, TikTok, Instagram, and 10+ other platforms.',
    btnGenerate: 'Generate',
    btnDownload: 'Download Now',
    tabVideo: 'Video', tabAudio: 'Audio', tabImage: 'Image', tabDoc: 'Document',
    credits: 'Credits:', creditsUnit: 'credits', costLabel: 'Cost:',
    inputLabel: 'URL / Content Link',
    noActivity: 'No activity yet',
    noHistory: 'No download history',
    noBookmark: 'No bookmarks saved',
    notifSuccess: 'Download successful!',
    notifCreditDec: 'Credits deducted',
    notifError: 'Invalid or unsupported URL!',
    notifEmpty: 'Please enter a URL first!',
    notifCooldown: 'Please wait before generating again!',
    notifNeedLogin: 'Please sign in or register first!',
    notifInsufficient: 'Insufficient credits! Please upgrade.',
    notifCopied: 'Link copied to clipboard!',
    notifBookmarked: 'Link saved to bookmarks!',
    notifContactSent: 'Message sent successfully!',
    notifProfileSaved: 'Profile saved successfully!',
    notifLogout: 'Signed out successfully.',
    notifLogin: 'Welcome back!',
    notifRegister: 'Account created successfully!',
    notifHistoryCleared: 'History cleared.',
    notifPlanSelected: 'Plan activated (Demo)!',
  }
};

const FAQ_DATA = {
  id: [
    { q: 'Apa itu DOWNLOAD?', a: 'DOWNLOAD adalah platform unduhan konten digital yang memungkinkan pengguna mengunduh video, audio, gambar, dan dokumen dari berbagai platform media sosial secara mudah dan cepat.' },
    { q: 'Platform apa saja yang didukung?', a: 'Kami mendukung 13+ platform termasuk YouTube, TikTok, Instagram, Facebook, X (Twitter), Pinterest, Vimeo, Twitch, Reddit, Telegram Public, LinkedIn, Dailymotion, dan SoundCloud.' },
    { q: 'Bagaimana sistem kredit bekerja?', a: 'Setiap akun gratis mendapatkan 500 kredit per bulan. Setiap operasi generate menggunakan kredit. Kredit direset otomatis setiap bulan. Anda dapat upgrade ke paket berbayar untuk mendapatkan lebih banyak kredit.' },
    { q: 'Apakah unduhan ini legal?', a: 'Penggunaan harus sesuai dengan syarat dan ketentuan masing-masing platform. Hanya unduh konten yang Anda miliki atau yang mengizinkan pengunduhan. Jangan gunakan untuk pelanggaran hak cipta.' },
    { q: 'Bagaimana cara upgrade ke paket premium?', a: 'Pergi ke halaman Harga, pilih paket yang sesuai, dan klik tombol pilih. Ini adalah versi demo sehingga upgrade bersifat simulasi.' },
    { q: 'Apakah data saya aman?', a: 'Di versi demo ini, semua data disimpan secara lokal di browser Anda menggunakan LocalStorage. Tidak ada data yang dikirim ke server eksternal.' },
    { q: 'Kenapa unduhan saya lambat?', a: 'Kecepatan unduhan tergantung pada koneksi internet Anda dan kondisi server platform tujuan. Pengguna premium mendapat prioritas server lebih tinggi.' },
    { q: 'Apakah bisa mengunduh tanpa akun?', a: 'Anda harus login untuk menggunakan fitur unduhan. Daftar gratis hanya membutuhkan beberapa detik!' },
  ],
  en: [
    { q: 'What is DOWNLOAD?', a: 'DOWNLOAD is a digital content download platform that lets users download videos, audio, images, and documents from various social media platforms quickly and easily.' },
    { q: 'Which platforms are supported?', a: 'We support 13+ platforms including YouTube, TikTok, Instagram, Facebook, X (Twitter), Pinterest, Vimeo, Twitch, Reddit, Telegram Public, LinkedIn, Dailymotion, and SoundCloud.' },
    { q: 'How does the credit system work?', a: 'Every free account gets 500 credits per month. Each generate operation uses credits. Credits reset automatically every month. Upgrade to a paid plan for more credits.' },
    { q: 'Is downloading legal?', a: 'Usage must comply with each platform\'s terms of service. Only download content you own or that permits downloading. Do not use for copyright infringement.' },
    { q: 'How do I upgrade to a premium plan?', a: 'Go to the Pricing page, choose your plan, and click select. This is a demo version so upgrades are simulated.' },
    { q: 'Is my data safe?', a: 'In this demo version, all data is stored locally in your browser using LocalStorage. No data is sent to external servers.' },
    { q: 'Why is my download slow?', a: 'Download speed depends on your internet connection and the target platform\'s server conditions. Premium users get higher server priority.' },
    { q: 'Can I download without an account?', a: 'You must be logged in to use download features. Registration is free and only takes a few seconds!' },
  ]
};

/* ─── STATE ─────────────────────────────────────────────────────────────── */
let state = {
  currentPage: 'home',
  currentTab: 'video',
  currentUser: null,
  lang: 'id',
  theme: 'dark',
  cooldownActive: false,
  cooldownTimer: null,
  currentResult: null,
  selectedFormat: null,
  selectedPlan: null,
  charts: { activity: null, platform: null },
  userRating: 0,
};

/* ─── STORAGE HELPERS ───────────────────────────────────────────────────── */
const ls = {
  get: (k, def = null) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} },
};

function getUsers()    { return ls.get('dl_users', {}); }
function saveUsers(u)  { ls.set('dl_users', u); }
function getCurrentUser() {
  const email = ls.get('dl_session', null);
  if (!email) return null;
  const users = getUsers();
  return users[email] || null;
}
function saveCurrentUser(u) {
  const users = getUsers();
  users[u.email] = u;
  saveUsers(users);
}

function getUserHistory(email) { return ls.get(`dl_history_${email}`, []); }
function saveUserHistory(email, h) { ls.set(`dl_history_${email}`, h); }
function getUserBookmarks(email) { return ls.get(`dl_bookmarks_${email}`, []); }
function saveUserBookmarks(email, b) { ls.set(`dl_bookmarks_${email}`, b); }
function getUserActivity(email) { return ls.get(`dl_activity_${email}`, []); }
function saveUserActivity(email, a) { ls.set(`dl_activity_${email}`, a); }

/* ─── INIT ───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Load preferences
  state.theme = ls.get('dl_theme', 'dark');
  state.lang  = ls.get('dl_lang', 'id');
  applyTheme();
  applyLang();

  // Check session
  state.currentUser = getCurrentUser();
  updateAuthUI();

  // Build FAQ
  buildFAQ();

  // Animate counters
  setTimeout(animateCounters, 500);

  // Navbar scroll
  window.addEventListener('scroll', () => {
    const nb = document.getElementById('navbar');
    if (nb) nb.style.boxShadow = window.scrollY > 10 ? 'var(--shadow-md)' : 'none';
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    const dd = document.getElementById('userDropdown');
    const av = document.getElementById('userAvatar');
    if (dd && av && !dd.contains(e.target) && !av.contains(e.target)) {
      dd.classList.add('hidden');
    }
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    const mm = document.getElementById('mobileMenu');
    const hb = document.getElementById('hamburger');
    if (mm && hb && !mm.contains(e.target) && !hb.contains(e.target)) {
      mm.classList.add('hidden');
    }
  });
});

/* ─── NAVIGATION ─────────────────────────────────────────────────────────── */
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    state.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });

  // Page-specific init
  if (page === 'dashboard') initDashboard();
  if (page === 'profile') initProfile();
  if (page === 'history') renderHistory();
  if (page === 'bookmark') renderBookmarks();
  if (page === 'faq') buildFAQ();
}

function closeMobileMenu() { document.getElementById('mobileMenu')?.classList.add('hidden'); }
function closeDropdown()   { document.getElementById('userDropdown')?.classList.add('hidden'); }

/* ─── THEME ──────────────────────────────────────────────────────────────── */
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  ls.set('dl_theme', state.theme);
  applyTheme();
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

/* ─── LANGUAGE ───────────────────────────────────────────────────────────── */
function toggleLang() {
  state.lang = state.lang === 'id' ? 'en' : 'id';
  ls.set('dl_lang', state.lang);
  applyLang();
  buildFAQ();
}
function applyLang() {
  const label = document.getElementById('langLabel');
  if (label) label.textContent = state.lang.toUpperCase();
  // Apply i18n keys
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[state.lang] && I18N[state.lang][key]) {
      el.textContent = I18N[state.lang][key];
    }
  });
}
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }

/* ─── AUTH ───────────────────────────────────────────────────────────────── */
function handleLogin(e) {
  e.preventDefault();
  const email = sanitize(document.getElementById('loginEmail').value.trim());
  const pass  = document.getElementById('loginPassword').value;
  const users = getUsers();

  if (!users[email] || users[email].password !== btoa(pass)) {
    showNotif('error', 'Email atau password salah!');
    return;
  }
  ls.set('dl_session', email);
  state.currentUser = users[email];
  closeModal('loginModal');
  updateAuthUI();
  showNotif('success', t('notifLogin'));
  showPage('dashboard');
}

function handleRegister(e) {
  e.preventDefault();
  const name  = sanitize(document.getElementById('registerName').value.trim());
  const email = sanitize(document.getElementById('registerEmail').value.trim());
  const pass  = document.getElementById('registerPassword').value;
  const users = getUsers();

  if (users[email]) {
    showNotif('error', 'Email sudah terdaftar!');
    return;
  }

  const now = new Date();
  const nextReset = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const newUser = {
    name, email,
    password: btoa(pass),
    plan: 'free',
    credits: MAX_CREDITS,
    creditsUsed: 0,
    totalDownloads: 0,
    joinDate: now.toLocaleDateString('id-ID'),
    resetDate: nextReset.toLocaleDateString('id-ID'),
  };
  users[email] = newUser;
  saveUsers(users);
  ls.set('dl_session', email);
  state.currentUser = newUser;
  closeModal('registerModal');
  updateAuthUI();
  showNotif('success', t('notifRegister'));
  showPage('dashboard');
}

function logout() {
  ls.del('dl_session');
  state.currentUser = null;
  closeDropdown();
  updateAuthUI();
  showNotif('info', t('notifLogout'));
  showPage('home');
}

function updateAuthUI() {
  const ab = document.getElementById('authButtons');
  const um = document.getElementById('userMenu');
  const u  = state.currentUser;
  if (u) {
    ab?.classList.add('hidden');
    um?.classList.remove('hidden');
    document.getElementById('userInitial').textContent = u.name.charAt(0).toUpperCase();
    document.getElementById('dropdownName').textContent = u.name;
    document.getElementById('dropdownCredits').textContent = u.plan === 'unlimited' ? '∞' : u.credits;
    document.getElementById('panelCredits').textContent = u.plan === 'unlimited' ? '∞' : u.credits;
  } else {
    ab?.classList.remove('hidden');
    um?.classList.add('hidden');
  }
}

function toggleUserDropdown() {
  document.getElementById('userDropdown')?.classList.toggle('hidden');
}

function togglePw(id, btn) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
  btn.querySelector('i').className = input.type === 'password' ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash';
}

function saveProfile(e) {
  e.preventDefault();
  if (!state.currentUser) return;
  const name  = sanitize(document.getElementById('editName').value.trim());
  const email = sanitize(document.getElementById('editEmail').value.trim());
  state.currentUser.name  = name;
  state.currentUser.email = email;
  saveCurrentUser(state.currentUser);
  closeModal('editProfileModal');
  initProfile();
  updateAuthUI();
  showNotif('success', t('notifProfileSaved'));
}

/* ─── MODALS ─────────────────────────────────────────────────────────────── */
function showModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('hidden');
  // Pre-fill edit profile
  if (id === 'editProfileModal' && state.currentUser) {
    document.getElementById('editName').value  = state.currentUser.name;
    document.getElementById('editEmail').value = state.currentUser.email;
  }
}
function closeModal(id) {
  document.getElementById(id)?.classList.add('hidden');
}
function switchModal(from, to) {
  closeModal(from);
  showModal(to);
}

/* ─── TOGGLE MOBILE MENU ─────────────────────────────────────────────────── */
function toggleMobileMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('hidden');
}

/* ─── DOWNLOADER ─────────────────────────────────────────────────────────── */
function setTab(tab) {
  state.currentTab = tab;
  // Update tab buttons
  document.querySelectorAll('.dl-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`tab-${tab}`)?.classList.add('active');
  // Update hints
  document.querySelectorAll('.input-hint span').forEach(s => s.classList.add('hidden'));
  document.querySelector(`.hint-${tab}`)?.classList.remove('hidden');
  // Update credit cost
  const costMap = { video: 15, audio: 10, image: 5, document: 5 };
  document.getElementById('costValue').textContent = costMap[tab] || 5;
  // Reset result
  document.getElementById('resultArea')?.classList.add('hidden');
  document.getElementById('urlInput').value = '';
}

function clearInput() {
  document.getElementById('urlInput').value = '';
  document.getElementById('resultArea')?.classList.add('hidden');
  state.currentResult = null;
}

function heroGenerate() {
  const val = document.getElementById('heroInput').value.trim();
  if (!val) { showNotif('warning', t('notifEmpty')); return; }
  showPage('downloader');
  setTab('video');
  document.getElementById('urlInput').value = val;
  setTimeout(handleGenerate, 300);
}

function handleGenerate() {
  if (!state.currentUser) { showNotif('warning', t('notifNeedLogin')); showModal('loginModal'); return; }
  if (state.cooldownActive) { showNotif('warning', t('notifCooldown')); return; }

  const url = document.getElementById('urlInput').value.trim();
  if (!url) { showNotif('warning', t('notifEmpty')); return; }
  if (!isValidUrl(url)) { showNotif('error', t('notifError')); return; }

  const u = state.currentUser;
  const cost = getCost();
  if (u.plan !== 'unlimited' && u.credits < cost) {
    showNotif('error', t('notifInsufficient'));
    showPage('pricing');
    return;
  }

  startCooldown();
  generateResult(url);
}

function getCost() {
  const t = state.currentTab;
  if (t === 'audio') return CREDIT_COSTS.audio;
  if (t === 'image') return CREDIT_COSTS.image;
  if (t === 'document') return CREDIT_COSTS.document;
  return CREDIT_COSTS.videoMedium;
}

function startCooldown() {
  state.cooldownActive = true;
  const btn  = document.getElementById('generateBtn');
  const bar  = document.getElementById('cooldownBar');
  const fill = document.getElementById('cooldownFill');
  const text = document.getElementById('cooldownText');
  if (btn) btn.disabled = true;
  if (bar) bar.classList.remove('hidden');

  let elapsed = 0;
  const interval = setInterval(() => {
    elapsed += 100;
    const pct = (elapsed / (COOLDOWN_SEC * 1000)) * 100;
    if (fill) fill.style.width = pct + '%';
    const remain = Math.ceil((COOLDOWN_SEC * 1000 - elapsed) / 1000);
    if (text) text.textContent = `Tunggu ${remain} detik...`;
    if (elapsed >= COOLDOWN_SEC * 1000) {
      clearInterval(interval);
      state.cooldownActive = false;
      if (btn) btn.disabled = false;
      if (bar) bar.classList.add('hidden');
      if (fill) fill.style.width = '0%';
    }
  }, 100);
}

function generateResult(url) {
  const platform = detectPlatform(url);
  const tab      = state.currentTab;
  const mockData = buildMockData(url, platform, tab);
  state.currentResult = mockData;

  // Render result
  document.getElementById('resultThumbnail').src = mockData.thumbnail;
  document.getElementById('resultTitle').textContent = mockData.title;
  document.getElementById('resultDuration').querySelector('span').textContent = mockData.duration;
  document.getElementById('resultSize').querySelector('span').textContent = mockData.fileSize;
  document.getElementById('resultPlatform').querySelector('span').textContent = mockData.platform;

  const badge = document.getElementById('resultPlatformBadge');
  badge.textContent = mockData.platform;
  badge.style.background = PLATFORM_COLORS[mockData.platform] || '#333';

  renderFormats(tab);
  document.getElementById('resultArea').classList.remove('hidden');
}

function buildMockData(url, platform, tab) {
  const titles = {
    video: ['Tutorial Cara Membuat Website dari Nol', 'Vlog Perjalanan ke Bali 2024', 'Review Smartphone Terbaru', 'Resep Masakan Nusantara Terlengkap', 'Highlight Pertandingan Final'],
    audio: ['Lo-Fi Hip Hop Mix 3 Hours', 'Podcast: Teknologi Masa Depan', 'Ambient Study Music', 'Motivational Speech Compilation', 'Jazz Relaxing Collection'],
    image: ['Sunset Photography Collection', 'Architecture Design Inspiration', 'Food Photography Masterpiece', 'Travel Photo Highlights', 'Portrait Series 2024'],
    document: ['Annual Report 2024.pdf', 'Proposal Bisnis Digital.docx', 'Presentasi Marketing Q4.pptx', 'Data Analitik 2024.xlsx', 'Project Files Archive.zip'],
  };
  const durations = ['3:45', '12:30', '45:12', '1:23:05', '8:17'];
  const sizes     = ['35 MB', '78 MB', '142 MB', '215 MB', '450 MB'];

  const titleArr = titles[tab] || titles.video;
  const title = titleArr[Math.floor(Math.random() * titleArr.length)];

  return {
    url, platform, title,
    thumbnail: `https://picsum.photos/seed/${Math.floor(Math.random()*9999)}/400/250`,
    duration: tab === 'image' || tab === 'document' ? '—' : durations[Math.floor(Math.random() * durations.length)],
    fileSize: sizes[Math.floor(Math.random() * sizes.length)],
    tab,
    timestamp: new Date().toLocaleString('id-ID'),
  };
}

function renderFormats(tab) {
  const grid = document.getElementById('formatGrid');
  if (!grid) return;
  grid.innerHTML = '';

  let formats;
  if (tab === 'video') formats = VIDEO_FORMATS;
  else if (tab === 'audio') formats = AUDIO_FORMATS;
  else if (tab === 'image') formats = IMAGE_FORMATS;
  else formats = DOC_FORMATS;

  state.selectedFormat = formats[0].id;

  formats.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'format-btn' + (f.id === formats[0].id ? ' selected' : '');
    btn.dataset.id = f.id;
    btn.innerHTML = `${f.label} <span style="opacity:.5;font-size:.7rem">${f.size}</span>`;
    btn.onclick = () => {
      document.querySelectorAll('.format-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.selectedFormat = f.id;
    };
    grid.appendChild(btn);
  });
}

function startDownload() {
  if (!state.currentResult || !state.selectedFormat) return;
  const u    = state.currentUser;
  const cost = getCost();

  // Deduct credits
  if (u.plan !== 'unlimited') {
    u.credits     = Math.max(0, u.credits - cost);
    u.creditsUsed = (u.creditsUsed || 0) + cost;
  }
  u.totalDownloads = (u.totalDownloads || 0) + 1;
  saveCurrentUser(u);
  state.currentUser = u;
  updateAuthUI();

  // Save history
  const histItem = {
    id: Date.now(),
    name: state.currentResult.title,
    platform: state.currentResult.platform,
    format: state.selectedFormat.toUpperCase(),
    size: state.currentResult.fileSize,
    date: new Date().toLocaleDateString('id-ID'),
    tab: state.currentTab,
  };
  const history = getUserHistory(u.email);
  history.unshift(histItem);
  if (history.length > 50) history.pop();
  saveUserHistory(u.email, history);

  // Save activity
  const actItem = {
    id: Date.now(),
    type: 'download',
    label: `Unduh: ${state.currentResult.title.substring(0, 40)}...`,
    credit: cost,
    date: new Date().toLocaleString('id-ID'),
    platform: state.currentResult.platform,
  };
  const activity = getUserActivity(u.email);
  activity.unshift(actItem);
  if (activity.length > 100) activity.pop();
  saveUserActivity(u.email, activity);

  // Show download manager
  addToDownloadManager(histItem);

  showNotif('success', t('notifSuccess'));
  if (u.plan !== 'unlimited') showNotif('warning', `${t('notifCreditDec')}: -${cost} (${u.credits} sisa)`);
}

function addToDownloadManager(item) {
  const mgr  = document.getElementById('downloadManager');
  const list = document.getElementById('downloadList');
  if (!mgr || !list) return;
  mgr.classList.remove('hidden');

  const el = document.createElement('div');
  el.className = 'download-item';
  el.innerHTML = `
    <div class="download-item-header">
      <span class="download-item-name">${item.name.substring(0,50)}</span>
      <span class="download-item-status" id="dlstatus_${item.id}">Memproses...</span>
    </div>
    <div class="progress-bar-wrap"><div class="progress-bar-fill" id="dlprog_${item.id}" style="width:0%"></div></div>
    <div class="download-item-meta">
      <span><i class="fa-solid fa-globe"></i> ${item.platform}</span>
      <span><i class="fa-solid fa-file"></i> ${item.format}</span>
      <span><i class="fa-solid fa-weight-hanging"></i> ${item.size}</span>
      <span id="dlspeed_${item.id}">0 MB/s</span>
    </div>
  `;
  list.prepend(el);

  // Simulate progress
  simulateProgress(item.id);
}

function simulateProgress(id) {
  const progEl   = document.getElementById(`dlprog_${id}`);
  const statusEl = document.getElementById(`dlstatus_${id}`);
  const speedEl  = document.getElementById(`dlspeed_${id}`);
  let progress = 0;
  const interval = setInterval(() => {
    const inc = Math.random() * 12 + 3;
    progress = Math.min(100, progress + inc);
    if (progEl) progEl.style.width = progress + '%';
    const speed = (Math.random() * 8 + 1).toFixed(1);
    if (speedEl) speedEl.textContent = `${speed} MB/s`;
    const remain = Math.max(0, Math.ceil((100 - progress) / 15));
    if (statusEl) statusEl.textContent = progress >= 100 ? '✅ Selesai' : `${Math.floor(progress)}% — Est. ${remain}s`;
    if (progress >= 100) clearInterval(interval);
  }, 300);
}

/* ─── DETECT PLATFORM ────────────────────────────────────────────────────── */
function detectPlatform(url) {
  try {
    const host = new URL(url).hostname.replace('www.', '');
    for (const [key, val] of Object.entries(PLATFORM_MAP)) {
      if (host.includes(key)) return val;
    }
  } catch {}
  return 'Unknown';
}

/* ─── QR CODE ────────────────────────────────────────────────────────────── */
function showQR() {
  if (!state.currentResult) return;
  const container = document.getElementById('qrCodeContainer');
  const linkText  = document.getElementById('qrLinkText');
  if (!container) return;
  container.innerHTML = '';
  const url = state.currentResult.url;
  if (linkText) linkText.textContent = url;
  try {
    new QRCode(container, { text: url, width: 160, height: 160, colorDark: '#000000', colorLight: '#ffffff' });
  } catch (err) {
    container.innerHTML = `<p style="color:var(--c-text2);font-size:.85rem;">QR Code library not loaded.</p>`;
  }
  showModal('qrModal');
}

/* ─── COPY LINK ──────────────────────────────────────────────────────────── */
function copyLink() {
  if (!state.currentResult) return;
  navigator.clipboard.writeText(state.currentResult.url)
    .then(() => showNotif('success', t('notifCopied')))
    .catch(() => {
      const ta = document.createElement('textarea');
      ta.value = state.currentResult.url;
      document.body.appendChild(ta);
      ta.select(); document.execCommand('copy');
      document.body.removeChild(ta);
      showNotif('success', t('notifCopied'));
    });
}

/* ─── BOOKMARK ───────────────────────────────────────────────────────────── */
function addBookmark() {
  if (!state.currentUser) { showNotif('warning', t('notifNeedLogin')); return; }
  if (!state.currentResult) return;
  const bookmarks = getUserBookmarks(state.currentUser.email);
  if (bookmarks.some(b => b.url === state.currentResult.url)) {
    showNotif('info', 'Link sudah ada di bookmark!');
    return;
  }
  bookmarks.unshift({
    id: Date.now(),
    url: state.currentResult.url,
    title: state.currentResult.title,
    platform: state.currentResult.platform,
    date: new Date().toLocaleDateString('id-ID'),
  });
  saveUserBookmarks(state.currentUser.email, bookmarks);
  showNotif('success', t('notifBookmarked'));
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  if (!list) return;
  if (!state.currentUser) { list.innerHTML = '<div class="empty-state"><i class="fa-solid fa-lock"></i><p>Masuk untuk melihat bookmark</p></div>'; return; }
  const bm = getUserBookmarks(state.currentUser.email);
  if (!bm.length) { list.innerHTML = `<div class="empty-state"><i class="fa-solid fa-bookmark"></i><p>${t('noBookmark')}</p></div>`; return; }
  list.innerHTML = bm.map(b => `
    <div class="bookmark-item">
      <i class="${PLATFORM_ICONS[b.platform] || 'fa-solid fa-link'}" style="color:${PLATFORM_COLORS[b.platform] || 'var(--c-blue2)'}; font-size:1.2rem; flex-shrink:0"></i>
      <div style="flex:1;min-width:0">
        <div style="font-size:.85rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${b.title}</div>
        <div class="b-url">${b.url}</div>
      </div>
      <span class="b-date">${b.date}</span>
      <div class="bookmark-actions">
        <button class="btn btn-sm btn-ghost" onclick="loadBookmark('${b.url}')"><i class="fa-solid fa-download"></i></button>
        <button class="btn btn-sm btn-danger" onclick="removeBookmark(${b.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function loadBookmark(url) {
  showPage('downloader');
  document.getElementById('urlInput').value = url;
  showNotif('info', 'Link dimuat. Klik Generate untuk memproses.');
}

function removeBookmark(id) {
  if (!state.currentUser) return;
  let bm = getUserBookmarks(state.currentUser.email);
  bm = bm.filter(b => b.id !== id);
  saveUserBookmarks(state.currentUser.email, bm);
  renderBookmarks();
}

/* ─── HISTORY ────────────────────────────────────────────────────────────── */
function renderHistory() {
  const list = document.getElementById('historyList');
  if (!list) return;
  if (!state.currentUser) { list.innerHTML = '<div class="empty-state"><i class="fa-solid fa-lock"></i><p>Masuk untuk melihat riwayat</p></div>'; return; }

  const query = (document.getElementById('historySearch')?.value || '').toLowerCase();
  let history = getUserHistory(state.currentUser.email);
  if (query) history = history.filter(h => h.name.toLowerCase().includes(query) || h.platform.toLowerCase().includes(query));

  if (!history.length) { list.innerHTML = `<div class="empty-state"><i class="fa-solid fa-folder-open"></i><p>${t('noHistory')}</p></div>`; return; }

  const iconMap = { video: 'fa-solid fa-film', audio: 'fa-solid fa-music', image: 'fa-solid fa-image', document: 'fa-solid fa-file-lines' };
  const colorMap = { video: 'rgba(59,130,246,0.15)', audio: 'rgba(139,92,246,0.15)', image: 'rgba(34,197,94,0.15)', document: 'rgba(249,115,22,0.15)' };
  const textColorMap = { video: 'var(--c-blue2)', audio: 'var(--c-purple)', image: 'var(--c-green)', document: 'var(--c-orange)' };

  list.innerHTML = history.map(h => `
    <div class="history-item">
      <div class="history-icon" style="background:${colorMap[h.tab]||colorMap.video};color:${textColorMap[h.tab]||textColorMap.video}">
        <i class="${iconMap[h.tab]||iconMap.video}"></i>
      </div>
      <div class="history-info">
        <div class="h-name">${h.name}</div>
        <div class="h-meta"><i class="${PLATFORM_ICONS[h.platform]||'fa-solid fa-globe'}"></i> ${h.platform}</div>
      </div>
      <span class="history-format" style="background:${colorMap[h.tab]||colorMap.video};color:${textColorMap[h.tab]||textColorMap.video}">${h.format}</span>
      <span class="history-size">${h.size}</span>
      <span class="history-date">${h.date}</span>
    </div>
  `).join('');
}

function filterHistory() { renderHistory(); }

function clearHistory() {
  if (!state.currentUser) return;
  saveUserHistory(state.currentUser.email, []);
  renderHistory();
  showNotif('success', t('notifHistoryCleared'));
}

/* ─── DASHBOARD ──────────────────────────────────────────────────────────── */
function initDashboard() {
  const u = state.currentUser;
  if (!u) { showPage('home'); showModal('loginModal'); return; }

  document.getElementById('dashWelcome').textContent = `Selamat datang, ${u.name}!`;
  document.getElementById('dashCreditsRemain').textContent = u.plan === 'unlimited' ? '∞' : u.credits;
  document.getElementById('dashCreditsUsed').textContent = `Terpakai: ${u.creditsUsed || 0}`;
  document.getElementById('dashTotalDownloads').textContent = u.totalDownloads || 0;
  document.getElementById('dashResetDate').textContent = u.resetDate || '—';

  // Favorite platform
  const history = getUserHistory(u.email);
  const platformCount = {};
  history.forEach(h => { platformCount[h.platform] = (platformCount[h.platform] || 0) + 1; });
  const favPlatform = Object.entries(platformCount).sort((a,b) => b[1]-a[1])[0];
  document.getElementById('dashFavPlatform').textContent = favPlatform ? favPlatform[0] : '—';

  // Activity list
  const activity = getUserActivity(u.email).slice(0, 6);
  const actList  = document.getElementById('activityList');
  if (actList) {
    if (!activity.length) {
      actList.innerHTML = `<div class="empty-state"><i class="fa-solid fa-inbox"></i><p>${t('noActivity')}</p></div>`;
    } else {
      actList.innerHTML = activity.map(a => `
        <div class="activity-item">
          <div class="activity-icon download-ok"><i class="fa-solid fa-download"></i></div>
          <div class="activity-text">
            <div class="act-title">${a.label}</div>
            <div class="act-sub">${a.date} · ${a.platform}</div>
          </div>
          <span class="activity-credit minus">-${a.credit}</span>
        </div>
      `).join('');
    }
  }

  // Charts
  renderCharts(history, u);
}

function renderCharts(history, u) {
  const isDark = state.theme === 'dark';
  const gridColor   = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
  const textColor   = isDark ? '#9090b0' : '#4040a0';

  // Activity chart (last 7 days)
  const days = [];
  const counts = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('id-ID');
    days.push(d.toLocaleDateString('id-ID', { weekday: 'short' }));
    counts.push(history.filter(h => h.date === dateStr).length);
  }

  const actCtx = document.getElementById('activityChart');
  if (actCtx) {
    if (state.charts.activity) state.charts.activity.destroy();
    state.charts.activity = new Chart(actCtx, {
      type: 'bar',
      data: {
        labels: days,
        datasets: [{ label: 'Unduhan', data: counts, backgroundColor: 'rgba(59,130,246,0.7)', borderRadius: 6 }]
      },
      options: {
        responsive: true, plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: textColor } },
          y: { grid: { color: gridColor }, ticks: { color: textColor, stepSize: 1 }, beginAtZero: true }
        }
      }
    });
  }

  // Platform donut chart
  const platformCount = {};
  history.forEach(h => { platformCount[h.platform] = (platformCount[h.platform] || 0) + 1; });
  const labels = Object.keys(platformCount);
  const data   = Object.values(platformCount);
  const colors = labels.map(l => PLATFORM_COLORS[l] || '#888');

  const platCtx = document.getElementById('platformChart');
  if (platCtx) {
    if (state.charts.platform) state.charts.platform.destroy();
    state.charts.platform = new Chart(platCtx, {
      type: 'doughnut',
      data: {
        labels: labels.length ? labels : ['Belum ada data'],
        datasets: [{ data: data.length ? data : [1], backgroundColor: colors.length ? colors : ['#333'], borderWidth: 0, hoverOffset: 8 }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 }, padding: 12 } }
        },
        cutout: '65%'
      }
    });
  }
}

/* ─── PROFILE ────────────────────────────────────────────────────────────── */
function initProfile() {
  const u = state.currentUser;
  if (!u) return;
  document.getElementById('profileAvatarBig').textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('profileName').textContent   = u.name;
  document.getElementById('profileEmail').textContent  = u.email;
  document.getElementById('profilePlan').innerHTML     = `<i class="fa-solid fa-crown"></i> ${u.plan.charAt(0).toUpperCase() + u.plan.slice(1)}`;
  document.getElementById('profileJoinDate').textContent = u.joinDate || '—';
  document.getElementById('profileTotalDl').textContent  = u.totalDownloads || 0;
  document.getElementById('profileCreditsUsed').textContent = u.creditsUsed || 0;
  document.getElementById('profileCreditsLeft').textContent = u.plan === 'unlimited' ? '∞' : u.credits;

  const maxC = { free: 500, basic: 1000, pro: 3000 }[u.plan] || 500;
  const pct  = u.plan === 'unlimited' ? 10 : Math.min(100, Math.round(((u.creditsUsed||0) / maxC) * 100));
  document.getElementById('creditPercent').textContent = u.plan === 'unlimited' ? 'Unlimited' : pct + '%';
  document.getElementById('creditProgressFill').style.width = pct + '%';
}

/* ─── PRICING ────────────────────────────────────────────────────────────── */
function selectPlan(plan) {
  if (!state.currentUser) { showModal('loginModal'); return; }
  state.selectedPlan = plan;
  const planNames = { free: 'Free (500 Kredit)', basic: 'Basic (1.000 Kredit)', pro: 'Pro (3.000 Kredit)', unlimited: 'Unlimited (∞ Kredit)' };
  document.getElementById('planModalDesc').textContent = `Anda akan mengaktifkan paket ${planNames[plan]}. Ini adalah mode demo.`;
  showModal('planModal');
}

function confirmPlan() {
  if (!state.currentUser || !state.selectedPlan) return;
  const creditMap = { free: 500, basic: 1000, pro: 3000, unlimited: Infinity };
  const plan = state.selectedPlan;
  state.currentUser.plan    = plan;
  state.currentUser.credits = plan === 'unlimited' ? Infinity : creditMap[plan];
  state.currentUser.creditsUsed = 0;
  saveCurrentUser(state.currentUser);
  closeModal('planModal');
  updateAuthUI();
  showNotif('success', t('notifPlanSelected'));
}

/* ─── RATING ─────────────────────────────────────────────────────────────── */
function setRating(val) {
  state.userRating = val;
  document.querySelectorAll('.star-btn').forEach((s, i) => {
    s.className = i < val ? 'fa-solid fa-star star-btn active' : 'fa-regular fa-star star-btn';
  });
  const msgs = ['', 'Perlu banyak peningkatan!', 'Cukup baik, masih bisa lebih!', 'Lumayan, terus berkembang!', 'Bagus sekali!', 'Luar biasa! Terima kasih! 🎉'];
  const ratingMsg = document.getElementById('ratingMsg');
  if (ratingMsg) ratingMsg.textContent = msgs[val] || '';
  ls.set('dl_rating', val);
  showNotif('success', `Terima kasih atas rating ${val} bintang!`);
}

/* ─── FAQ ────────────────────────────────────────────────────────────────── */
function buildFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  const faqs = FAQ_DATA[state.lang] || FAQ_DATA.id;
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq_${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span>${f.q}</span>
        <i class="fa-solid fa-chevron-down"></i>
      </button>
      <div class="faq-answer"><p>${f.a}</p></div>
    </div>
  `).join('');
}
function toggleFAQ(i) {
  const item = document.getElementById(`faq_${i}`);
  if (item) item.classList.toggle('open');
}

/* ─── CONTACT ────────────────────────────────────────────────────────────── */
function submitContact(e) {
  e.preventDefault();
  const name = sanitize(document.getElementById('contactName').value.trim());
  const email = sanitize(document.getElementById('contactEmail').value.trim());
  const msg = sanitize(document.getElementById('contactMessage').value.trim());
  if (!name || !email || !msg) return;
  // In demo: just notify
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMessage').value = '';
  showNotif('success', t('notifContactSent'));
}

/* ─── COUNTER ANIMATION ──────────────────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      el.textContent = formatNumber(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}
function formatNumber(n) {
  if (n >= 1000000) return (n/1000000).toFixed(1) + 'Jt';
  if (n >= 1000)    return (n/1000).toFixed(0) + 'K';
  return n.toString();
}

/* ─── NOTIFICATION ───────────────────────────────────────────────────────── */
function showNotif(type, message) {
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info', warning: 'fa-triangle-exclamation' };
  const container = document.getElementById('notif-container');
  if (!container) return;

  const el = document.createElement('div');
  el.className = `notif ${type}`;
  el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
  container.appendChild(el);

  setTimeout(() => {
    el.classList.add('notif-fade');
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

/* ─── UTILS ──────────────────────────────────────────────────────────────── */
function isValidUrl(s) {
  try { const u = new URL(s); return u.protocol === 'http:' || u.protocol === 'https:'; }
  catch { return false; }
}

function sanitize(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

