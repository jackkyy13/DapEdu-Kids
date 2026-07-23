/* DapEdu */

/* BANK SOAL */
// Modul Baca - Susun Suku Kata (67 kata unik)
const DATA_SUKU_KATA = [
  { kata: "BUKU", suku: ["BU", "KU"], emoji: "📚" },
  { kata: "KAKI", suku: ["KA", "KI"], emoji: "🦶" },
  { kata: "SAPI", suku: ["SA", "PI"], emoji: "🐄" },
  { kata: "KUDA", suku: ["KU", "DA"], emoji: "🐴" },
  { kata: "AYAM", suku: ["A", "YAM"], emoji: "🐔" },
  { kata: "BEBEK", suku: ["BE", "BEK"], emoji: "🦆" },
  { kata: "BAJU", suku: ["BA", "JU"], emoji: "👕" },
  { kata: "SAPU", suku: ["SA", "PU"], emoji: "🧹" },
  { kata: "ROTI", suku: ["RO", "TI"], emoji: "🍞" },
  { kata: "SATE", suku: ["SA", "TE"], emoji: "🍢" },
  { kata: "BOLA", suku: ["BO", "LA"], emoji: "⚽" },
  { kata: "GIGI", suku: ["GI", "GI"], emoji: "🦷" },
  { kata: "TIKUS", suku: ["TI", "KUS"], emoji: "🐭" },
  { kata: "KUCING", suku: ["KU", "CING"], emoji: "🐱" },
  { kata: "BUNGA", suku: ["BU", "NGA"], emoji: "🌸" },
  { kata: "BULAN", suku: ["BU", "LAN"], emoji: "🌙" },
  { kata: "BINTANG", suku: ["BIN", "TANG"], emoji: "⭐" },
  { kata: "AWAN", suku: ["A", "WAN"], emoji: "☁️" },
  { kata: "HUJAN", suku: ["HU", "JAN"], emoji: "🌧️" },
  { kata: "GUNUNG", suku: ["GU", "NUNG"], emoji: "🏔️" },
  { kata: "LAUT", suku: ["LA", "UT"], emoji: "🌊" },
  { kata: "PESAWAT", suku: ["PE", "SA", "WAT"], emoji: "✈️" },
  { kata: "MOBIL", suku: ["MO", "BIL"], emoji: "🚗" },
  { kata: "SEPEDA", suku: ["SE", "PE", "DA"], emoji: "🚲" },
  { kata: "KAPAL", suku: ["KA", "PAL"], emoji: "🚢" },
  { kata: "RUMAH", suku: ["RU", "MAH"], emoji: "🏠" },
  { kata: "PINTU", suku: ["PIN", "TU"], emoji: "🚪" },
  { kata: "JENDELA", suku: ["JEN", "DE", "LA"], emoji: "🪟" },
  { kata: "MEJA", suku: ["ME", "JA"], emoji: "🪑" },
  { kata: "PENSIL", suku: ["PEN", "SIL"], emoji: "✏️" },
  { kata: "LEBAH", suku: ["LE", "BAH"], emoji: "🐝" },
  { kata: "SEMUT", suku: ["SE", "MUT"], emoji: "🐜" },
  { kata: "LALAT", suku: ["LA", "LAT"], emoji: "🪰" },
  { kata: "NYAMUK", suku: ["NYA", "MUK"], emoji: "🦟" },
  { kata: "KELINCI", suku: ["KE", "LIN", "CI"], emoji: "🐰" },
  { kata: "BERUANG", suku: ["BE", "RU", "ANG"], emoji: "🐻" },
  { kata: "GAJAH", suku: ["GA", "JAH"], emoji: "🐘" },
  { kata: "HARIMAU", suku: ["HA", "RI", "MAU"], emoji: "🐯" },
  { kata: "SINGA", suku: ["SI", "NGA"], emoji: "🦁" },
  { kata: "ZEBRA", suku: ["ZE", "BRA"], emoji: "🦓" },
  { kata: "PANDA", suku: ["PAN", "DA"], emoji: "🐼" },
  { kata: "KOALA", suku: ["KO", "A", "LA"], emoji: "🐨" },
  { kata: "BURUNG", suku: ["BU", "RUNG"], emoji: "🐦" },
  { kata: "KUPU", suku: ["KU", "PU"], emoji: "🦋" },
  { kata: "IKAN", suku: ["I", "KAN"], emoji: "🐟" },
  { kata: "KEPITING", suku: ["KE", "PI", "TING"], emoji: "🦀" },
  { kata: "CUMI", suku: ["CU", "MI"], emoji: "🦑" },
  { kata: "UBI", suku: ["U", "BI"], emoji: "🍠" },
  { kata: "APEL", suku: ["A", "PEL"], emoji: "🍎" },
  { kata: "JERUK", suku: ["JE", "RUK"], emoji: "🍊" },
  { kata: "MANGGA", suku: ["MANG", "GA"], emoji: "🥭" },
  { kata: "PISANG", suku: ["PI", "SANG"], emoji: "🍌" },
  { kata: "ANGGUR", suku: ["ANG", "GUR"], emoji: "🍇" },
  { kata: "SEMANGKA", suku: ["SE", "MANG", "KA"], emoji: "🍉" },
  { kata: "MELON", suku: ["ME", "LON"], emoji: "🍈" },
  { kata: "NANAS", suku: ["NA", "NAS"], emoji: "🍍" },
  { kata: "TOMAT", suku: ["TO", "MAT"], emoji: "🍅" },
  { kata: "WORTEL", suku: ["WOR", "TEL"], emoji: "🥕" },
  { kata: "JAGUNG", suku: ["JA", "GUNG"], emoji: "🌽" },
  { kata: "CABAI", suku: ["CA", "BAI"], emoji: "🌶️" },
  { kata: "BAWANG", suku: ["BA", "WANG"], emoji: "🧅" },
  { kata: "TOPI", suku: ["TO", "PI"], emoji: "🎩" },
  { kata: "CELANA", suku: ["CE", "LA", "NA"], emoji: "👖" },
  { kata: "SEPATU", suku: ["SE", "PA", "TU"], emoji: "👟" },
  { kata: "BONEKA", suku: ["BO", "NE", "KA"], emoji: "🧸" },
  { kata: "BALON", suku: ["BA", "LON"], emoji: "🎈" },
  { kata: "PAYUNG", suku: ["PA", "YUNG"], emoji: "☂️" },
  { kata: "TOPI", suku: ["TO", "PI"], emoji: "🧢" }
];

// Pool suku kata distraktor
const SUKU_DISTRAKTOR = ["BU","KA","KI","MA","PA","SA","TA","NA","GA","DA","LA","BA","RA","NGA","YA","WA","GU","RU","PI","TU","ME","JA","SE","MO","BI","LO"];

// Modul Baca - Cari Huruf Hilang (65 kata, multi-posisi vokal → 130+ soal)
const DATA_HURUF_HILANG = [
  { kata: "BUKU", emoji: "📚" },{ kata: "KAKI", emoji: "🦶" },
  { kata: "SAPI", emoji: "🐄" },{ kata: "KUDA", emoji: "🐴" },
  { kata: "AYAM", emoji: "🐔" },{ kata: "BEBEK", emoji: "🦆" },
  { kata: "BAJU", emoji: "👕" },{ kata: "SAPU", emoji: "🧹" },
  { kata: "ROTI", emoji: "🍞" },{ kata: "SATE", emoji: "🍢" },
  { kata: "BOLA", emoji: "⚽" },{ kata: "GIGI", emoji: "🦷" },
  { kata: "TIKUS", emoji: "🐭" },{ kata: "BUNGA", emoji: "🌸" },
  { kata: "BULAN", emoji: "🌙" },{ kata: "BINTANG", emoji: "⭐" },
  { kata: "AWAN", emoji: "☁️" },{ kata: "HUJAN", emoji: "🌧️" },
  { kata: "GUNUNG", emoji: "🏔️" },{ kata: "LAUT", emoji: "🌊" },
  { kata: "PESAWAT", emoji: "✈️" },{ kata: "MOBIL", emoji: "🚗" },
  { kata: "SEPEDA", emoji: "🚲" },{ kata: "KAPAL", emoji: "🚢" },
  { kata: "RUMAH", emoji: "🏠" },{ kata: "PINTU", emoji: "🚪" },
  { kata: "MEJA", emoji: "🪑" },{ kata: "PENSIL", emoji: "✏️" },
  { kata: "LEBAH", emoji: "🐝" },{ kata: "SEMUT", emoji: "🐜" },
  { kata: "KELINCI", emoji: "🐰" },{ kata: "BERUANG", emoji: "🐻" },
  { kata: "GAJAH", emoji: "🐘" },{ kata: "HARIMAU", emoji: "🐯" },
  { kata: "SINGA", emoji: "🦁" },{ kata: "ZEBRA", emoji: "🦓" },
  { kata: "PANDA", emoji: "🐼" },{ kata: "KOALA", emoji: "🐨" },
  { kata: "BURUNG", emoji: "🐦" },{ kata: "KUPU", emoji: "🦋" },
  { kata: "IKAN", emoji: "🐟" },{ kata: "KEPITING", emoji: "🦀" },
  { kata: "UBI", emoji: "🍠" },{ kata: "APEL", emoji: "🍎" },
  { kata: "JERUK", emoji: "🍊" },{ kata: "MANGGA", emoji: "🥭" },
  { kata: "PISANG", emoji: "🍌" },{ kata: "ANGGUR", emoji: "🍇" },
  { kata: "SEMANGKA", emoji: "🍉" },{ kata: "MELON", emoji: "🍈" },
  { kata: "NANAS", emoji: "🍍" },{ kata: "TOMAT", emoji: "🍅" },
  { kata: "WORTEL", emoji: "🥕" },{ kata: "JAGUNG", emoji: "🌽" },
  { kata: "CABAI", emoji: "🌶️" },{ kata: "BAWANG", emoji: "🧅" },
  { kata: "TOPI", emoji: "🎩" },{ kata: "CELANA", emoji: "👖" },
  { kata: "SEPATU", emoji: "👟" },{ kata: "JAM", emoji: "⏰" },
  { kata: "BONEKA", emoji: "🧸" },{ kata: "BALON", emoji: "🎈" },
  { kata: "PAYUNG", emoji: "☂️" },{ kata: "TANGAN", emoji: "✋" },
  { kata: "HIJAU", emoji: "🟢" },{ kata: "MERAH", emoji: "🔴" }
];

// Modul Hitung - Kasih Makan Hewan (8 hewan × 25 kombinasi angka = 200 soal)
const DATA_HEWAN_MAKAN = [
  { hewan: "MONYET", emoji: "🐵", makanan: "PISANG", foodEmoji: "🍌" },
  { hewan: "KELINCI", emoji: "🐰", makanan: "WORTEL", foodEmoji: "🥕" },
  { hewan: "KUCING", emoji: "🐱", makanan: "IKAN", foodEmoji: "🐟" },
  { hewan: "GAJAH", emoji: "🐘", makanan: "DAUN", foodEmoji: "🍃" },
  { hewan: "SAPI", emoji: "🐄", makanan: "RUMPUT", foodEmoji: "🌿" },
  { hewan: "AYAM", emoji: "🐔", makanan: "JAGUNG", foodEmoji: "🌽" },
  { hewan: "BERUANG", emoji: "🐻", makanan: "MADU", foodEmoji: "🍯" },
  { hewan: "KAMBING", emoji: "🐐", makanan: "RUMPUT", foodEmoji: "🌿" }
];

// Modul Hitung - Timbangan Angka (10 objek × 90 pasangan × 2 = 900+ soal)
const DATA_TIMBANGAN = [
  { nama: "APEL", emoji: "🍎" },{ nama: "JERUK", emoji: "🍊" },
  { nama: "BINTANG", emoji: "⭐" },{ nama: "HATI", emoji: "❤️" },
  { nama: "BUNGA", emoji: "🌸" },{ nama: "BALON", emoji: "🎈" },
  { nama: "PERMEN", emoji: "🍬" },{ nama: "DONAT", emoji: "🍩" },
  { nama: "COKLAT", emoji: "🍫" },{ nama: "KUE", emoji: "🍪" }
];

/* STATE */
let currentUser = null;
let currentGame = null;
let currentQuestion = null;
let questionCount = { 'baca-suku': 0, 'baca-huruf': 0, 'hitung-makan': 0, 'hitung-timbang': 0 };
let sessionStars = { 'baca-suku': 0, 'baca-huruf': 0, 'hitung-makan': 0, 'hitung-timbang': 0 };
let isMuted = false;
let audioCtx = null;

/* INISIALISASI */
document.addEventListener('DOMContentLoaded', () => {
  // Cek user tersimpan
  const saved = localStorage.getItem('dapedu_user');
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      closeModal('modal-login');
      updateHeader();
    } catch (e) {
      localStorage.removeItem('dapedu_user');
    }
  }

  // Form login
  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    initAudio();
    const nama = document.getElementById('input-nama').value.trim();
    const email = document.getElementById('input-email').value.trim();
    if (!nama || !email) return;
    
    // Cek apakah email sudah pernah main sebelumnya (biar bintang ga reset)
    const allUsers = JSON.parse(localStorage.getItem('dapedu_allusers') || '[]');
    const existingUser = allUsers.find(u => u.email === email);
    
    currentUser = {
      nama,
      email,
      totalBintang: existingUser ? existingUser.totalBintang : 0
    };
    
    localStorage.setItem('dapedu_user', JSON.stringify(currentUser));
    updateHeader();
    closeModal('modal-login');
    sfxPop();
    showToast(`Selamat datang, ${nama}! 🎉`);
  });

  // Klik di mana saja untuk init audio (autoplay policy)
  document.body.addEventListener('click', () => initAudio(), { once: true });
});

/* AUDIO */
function initAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playTone(freq, duration, type = 'sine', vol = 0.18, startTime = 0) {
  if (isMuted || !audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.type = type;
  const t = audioCtx.currentTime + startTime;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.start(t);
  osc.stop(t + duration);
}

function sfxPop() {
  if (isMuted) return; initAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(700, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  osc.start(); osc.stop(audioCtx.currentTime + 0.1);
}

function sfxCorrect() {
  if (isMuted) return; initAudio();
  // C-E-G chord arpeggio (ceria)
  [523.25, 659.25, 783.99].forEach((f, i) => {
    playTone(f, 0.25, 'triangle', 0.16, i * 0.08);
  });
  // Sparkle di akhir
  setTimeout(() => playTone(1046.5, 0.15, 'sine', 0.1), 280);
}

function sfxWrong() {
  if (isMuted) return; initAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(280, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
  osc.start(); osc.stop(audioCtx.currentTime + 0.35);
}

function toggleMute() {
  isMuted = !isMuted;
  document.getElementById('btn-mute').textContent = isMuted ? '🔇' : '🔊';
  if (!isMuted) { initAudio(); sfxPop(); }
}

/* BINTANG & STORAGE */
function addBintang(jumlah) {
  if (!currentUser) return;
  currentUser.totalBintang = Math.max(0, (currentUser.totalBintang || 0) + jumlah);
  localStorage.setItem('dapedu_user', JSON.stringify(currentUser));

  // Update session stars per game
  if (currentGame) {
    sessionStars[currentGame] = Math.max(0, sessionStars[currentGame] + jumlah);
    const el = document.getElementById(currentGame.split('-').slice(0, 2).join('-').replace('baca','baca').replace('hitung','hitung') + '-session');
    // cari elemen session yang benar
    const gamePrefix = currentGame.includes('suku') ? 'suku'
                     : currentGame.includes('huruf') ? 'huruf'
                     : currentGame.includes('makan') ? 'makan'
                     : 'timbang';
    const sessionEl = document.getElementById(gamePrefix + '-session');
    if (sessionEl) sessionEl.textContent = sessionStars[currentGame];
  }
  updateHeader();
  updateLeaderboard();
}

function updateHeader() {
  if (!currentUser) return;
  document.getElementById('header-nama').textContent = currentUser.nama;
  document.getElementById('header-bintang').textContent = currentUser.totalBintang || 0;
  document.getElementById('hero-nama').textContent = currentUser.nama;
}

function logout() {
  if (!confirm('Yakin mau ganti pemain? Data bintang tetap tersimpan di browser ini.')) return;
  localStorage.removeItem('dapedu_user');
  currentUser = null;
  sessionStars = { 'baca-suku': 0, 'baca-huruf': 0, 'hitung-makan': 0, 'hitung-timbang': 0 };
  questionCount = { 'baca-suku': 0, 'baca-huruf': 0, 'hitung-makan': 0, 'hitung-timbang': 0 };
  document.getElementById('form-login').reset();
  openModal('modal-login');
}

/* NAVIGASI */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  sfxPop();
  showScreen('home');
  currentGame = null;
}

function openModal(id) { document.getElementById(id).classList.add('active'); sfxPop(); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

/* TOAST */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

/* CONFETTI */
function showConfetti() {
  const colors = ['#FFD93D', '#FF8FB1', '#4ECDC4', '#95E1A3', '#FFB347', '#B19CD9'];
  const container = document.getElementById('confetti-container');
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDelay = Math.random() * 0.4 + 's';
    c.style.animationDuration = (1.4 + Math.random() * 1.2) + 's';
    if (Math.random() > 0.5) c.style.borderRadius = '50%';
    else if (Math.random() > 0.5) c.style.transform = 'rotate(45deg)';
    container.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}

/* UTILS */
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

/* START GAME */
function startGame(gameId) {
  if (!currentUser) { openModal('modal-login'); return; }
  initAudio();
  sfxPop();
  currentGame = gameId;
  questionCount[gameId] = 0;
  showScreen(gameId);
  setTimeout(() => nextQuestion(gameId), 200);
}

function nextQuestion(gameId) {
  // Reset UI
  const prefix = gameId.includes('suku') ? 'suku'
              : gameId.includes('huruf') ? 'huruf'
              : gameId.includes('makan') ? 'makan'
              : 'timbang';
  const fb = document.getElementById(prefix + '-feedback');
  fb.textContent = '';
  fb.className = 'feedback';
  document.getElementById(prefix + '-next').classList.add('hidden');

  questionCount[gameId]++;
  document.getElementById(prefix + '-qnum').textContent = questionCount[gameId];

  // Update progress bar (cycle 10 soal)
  const progress = ((questionCount[gameId] - 1) % 10 + 1) * 10;
  document.getElementById(prefix + '-progress').style.width = progress + '%';

  switch (gameId) {
    case 'baca-suku': renderSuku(); break;
    case 'baca-huruf': renderHuruf(); break;
    case 'hitung-makan': renderMakan(); break;
    case 'hitung-timbang': renderTimbang(); break;
  }
}

/* GAME 1: SUSUN SUKU KATA */
function renderSuku() {
  const q = pickRandom(DATA_SUKU_KATA);
  currentQuestion = q;
  document.getElementById('suku-emoji').textContent = q.emoji;

  // Slots kosong
  const slotsEl = document.getElementById('suku-slots');
  slotsEl.innerHTML = '';
  slotsEl.classList.remove('shake');
  q.suku.forEach((s, i) => {
    const slot = document.createElement('div');
    slot.className = 'word-slot';
    slot.dataset.index = i;
    slot.onclick = () => removeSukuSlot(i);
    slotsEl.appendChild(slot);
  });

  // Options (correct + distractors)
  const numDistractors = q.suku.length === 2 ? 2 : (q.suku.length === 3 ? 2 : 1);
  const distractors = [];
  while (distractors.length < numDistractors) {
    const d = pickRandom(SUKU_DISTRAKTOR);
    if (!q.suku.includes(d) && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffle([...q.suku, ...distractors]);

  const optsEl = document.getElementById('suku-options');
  optsEl.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'syllable-btn';
    btn.textContent = opt;
    btn.onclick = () => placeSuku(opt, btn);
    optsEl.appendChild(btn);
  });
}

function placeSuku(syllable, btn) {
  const slots = document.querySelectorAll('#suku-slots .word-slot');
  for (let slot of slots) {
    if (!slot.classList.contains('filled')) {
      slot.textContent = syllable;
      slot.classList.add('filled');
      slot.dataset.value = syllable;
      btn.classList.add('used');
      btn.disabled = true;
      sfxPop();
      if ([...slots].every(s => s.classList.contains('filled'))) {
        setTimeout(checkSuku, 350);
      }
      return;
    }
  }
}

function removeSukuSlot(idx) {
  const slot = document.querySelectorAll('#suku-slots .word-slot')[idx];
  if (!slot.classList.contains('filled')) return;
  const value = slot.dataset.value;
  slot.textContent = '';
  slot.classList.remove('filled');
  delete slot.dataset.value;
  document.querySelectorAll('#suku-options .syllable-btn').forEach(btn => {
    if (btn.textContent === value && btn.classList.contains('used')) {
      btn.classList.remove('used');
      btn.disabled = false;
    }
  });
  sfxPop();
}

function checkSuku() {
  const slots = document.querySelectorAll('#suku-slots .word-slot');
  const answer = [...slots].map(s => s.dataset.value).join('');
  const fb = document.getElementById('suku-feedback');
  if (answer === currentQuestion.kata) {
    sfxCorrect();
    showConfetti();
    addBintang(5);
    fb.textContent = `Hebat! "${currentQuestion.kata}" benar! 🎉 +5 bintang`;
    fb.className = 'feedback success';
    document.getElementById('suku-next').classList.remove('hidden');
  } else {
    sfxWrong();
    addBintang(-2);
    fb.textContent = `Yah, belum tepat. 😅 -2 bintang. Coba lagi!`;
    fb.className = 'feedback error';
    document.getElementById('suku-slots').classList.add('shake');
    setTimeout(() => {
      document.getElementById('suku-slots').classList.remove('shake');
      slots.forEach(s => {
        s.textContent = '';
        s.classList.remove('filled');
        delete s.dataset.value;
      });
      document.querySelectorAll('#suku-options .syllable-btn').forEach(btn => {
        btn.classList.remove('used');
        btn.disabled = false;
      });
    }, 900);
  }
}

/* GAME 2: CARI HURUF HILANG */
function renderHuruf() {
  const q = pickRandom(DATA_HURUF_HILANG);
  // Cari semua posisi vokal
  const vowels = [];
  for (let i = 0; i < q.kata.length; i++) {
    if ('AIUEO'.includes(q.kata[i])) vowels.push(i);
  }
  const hideIdx = pickRandom(vowels);
  currentQuestion = { ...q, hideIdx, hidden: q.kata[hideIdx] };

  document.getElementById('huruf-emoji').textContent = q.emoji;
  const wordEl = document.getElementById('huruf-word');
  wordEl.innerHTML = '';
  for (let i = 0; i < q.kata.length; i++) {
    const span = document.createElement('span');
    if (i === hideIdx) {
      span.className = 'letter-hidden';
      span.textContent = '?';
    } else {
      span.className = 'letter';
      span.textContent = q.kata[i];
    }
    wordEl.appendChild(span);
  }

  // Opsi: benar + 2 distractor vokal
  const correct = q.kata[hideIdx];
  const distractors = [];
  while (distractors.length < 2) {
    const d = 'AIUEO'[randInt(0, 4)];
    if (d !== correct && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffle([correct, ...distractors]);

  const optsEl = document.getElementById('huruf-options');
  optsEl.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'letter-btn';
    btn.textContent = opt;
    btn.onclick = () => answerHuruf(opt, btn);
    optsEl.appendChild(btn);
  });
}

function answerHuruf(letter, btn) {
  const fb = document.getElementById('huruf-feedback');
  if (letter === currentQuestion.hidden) {
    sfxCorrect();
    showConfetti();
    addBintang(5);
    fb.textContent = `Hebat! "${currentQuestion.kata}" benar! 🎉 +5 bintang`;
    fb.className = 'feedback success';
    document.querySelectorAll('#huruf-word .letter-hidden').forEach(s => {
      s.classList.remove('letter-hidden');
      s.classList.add('letter', 'reveal');
      s.textContent = letter;
    });
    document.querySelectorAll('#huruf-options .letter-btn').forEach(b => b.disabled = true);
    document.getElementById('huruf-next').classList.remove('hidden');
  } else {
    sfxWrong();
    addBintang(-2);
    fb.textContent = `Yah, belum tepat. 😅 -2 bintang. Coba lagi!`;
    fb.className = 'feedback error';
    btn.classList.add('wrong');
    setTimeout(() => btn.classList.remove('wrong'), 600);
  }
}

/* GAME 3: KASIH MAKAN HEWAN */
function renderMakan() {
  const q = pickRandom(DATA_HEWAN_MAKAN);
  const n1 = randInt(1, 4);
  const n2 = randInt(1, 4);
  const total = n1 + n2;
  currentQuestion = { ...q, n1, n2, total, fed: 0 };

  document.getElementById('makan-emoji').textContent = q.emoji;
  document.getElementById('makan-instruction').innerHTML =
    `Kasih makan <strong>${q.hewan}</strong>: ${n1} ${q.foodEmoji} + ${n2} ${q.foodEmoji}`;

  const foodsEl = document.getElementById('makan-foods');
  foodsEl.innerHTML = '';
  for (let i = 0; i < n1; i++) {
    const btn = document.createElement('button');
    btn.className = 'food-btn';
    btn.textContent = q.foodEmoji;
    btn.onclick = () => feedAnimal(btn);
    foodsEl.appendChild(btn);
  }
  const sep = document.createElement('div');
  sep.className = 'food-separator';
  sep.textContent = '+';
  foodsEl.appendChild(sep);
  for (let i = 0; i < n2; i++) {
    const btn = document.createElement('button');
    btn.className = 'food-btn';
    btn.textContent = q.foodEmoji;
    btn.onclick = () => feedAnimal(btn);
    foodsEl.appendChild(btn);
  }

  document.getElementById('makan-counter').textContent = '0';

  // Opsi angka
  const distractors = [];
  while (distractors.length < 2) {
    const d = randInt(Math.max(2, total - 2), Math.min(10, total + 2));
    if (d !== total && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffle([total, ...distractors]);

  const optsEl = document.getElementById('makan-options');
  optsEl.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'number-btn';
    btn.textContent = opt;
    btn.onclick = () => answerMakan(opt, btn);
    optsEl.appendChild(btn);
  });
}

function feedAnimal(btn) {
  if (btn.classList.contains('fed')) return;
  btn.classList.add('fed');
  currentQuestion.fed++;
  document.getElementById('makan-counter').textContent = currentQuestion.fed;
  sfxPop();
}

function answerMakan(num, btn) {
  const fb = document.getElementById('makan-feedback');
  if (num === currentQuestion.total) {
    sfxCorrect();
    showConfetti();
    addBintang(5);
    fb.textContent = `Hebat! ${currentQuestion.n1} + ${currentQuestion.n2} = ${currentQuestion.total} 🎉 +5 bintang`;
    fb.className = 'feedback success';
    document.querySelectorAll('#makan-options .number-btn').forEach(b => b.disabled = true);
    document.getElementById('makan-next').classList.remove('hidden');
  } else {
    sfxWrong();
    addBintang(-2);
    fb.textContent = `Yah, belum tepat. 😅 -2 bintang. Coba jawaban lain!`;
    fb.className = 'feedback error';
    btn.style.background = 'var(--pink)';
    btn.style.transform = 'translateY(3px)';
    btn.style.boxShadow = '0 2px 0 var(--dark)';
    setTimeout(() => {
      btn.style.background = '';
      btn.style.transform = '';
      btn.style.boxShadow = '';
    }, 800);
  }
}

/* GAME 4: TIMBANGAN ANGKA */
function renderTimbang() {
  const q = pickRandom(DATA_TIMBANGAN);
  let n1 = randInt(2, 9);
  let n2 = randInt(2, 9);
  while (n1 === n2) n2 = randInt(2, 9);
  const askMore = Math.random() < 0.5;
  currentQuestion = { ...q, n1, n2, askMore };

  document.getElementById('timbang-instruction').innerHTML =
    askMore ? '👆 Pilih yang <u>PALING BANYAK</u>!' : '👆 Pilih yang <u>PALING SEDIKIT</u>!';

  const leftEl = document.getElementById('timbang-left');
  const rightEl = document.getElementById('timbang-right');
  leftEl.className = 'timbang-side';
  rightEl.className = 'timbang-side';

  const leftEmoji = document.getElementById('timbang-left-emoji');
  leftEmoji.innerHTML = '';
  for (let i = 0; i < n1; i++) {
    const s = document.createElement('span');
    s.textContent = q.emoji;
    s.style.animationDelay = (i * 0.05) + 's';
    leftEmoji.appendChild(s);
  }
  document.getElementById('timbang-left-count').textContent = '?';

  const rightEmoji = document.getElementById('timbang-right-emoji');
  rightEmoji.innerHTML = '';
  for (let i = 0; i < n2; i++) {
    const s = document.createElement('span');
    s.textContent = q.emoji;
    s.style.animationDelay = (i * 0.05) + 's';
    rightEmoji.appendChild(s);
  }
  document.getElementById('timbang-right-count').textContent = '?';

  leftEl.onclick = () => answerTimbang('left');
  rightEl.onclick = () => answerTimbang('right');
}

function answerTimbang(side) {
  const { n1, n2, askMore } = currentQuestion;
  const bigger = n1 > n2 ? 'left' : 'right';
  const smaller = n1 < n2 ? 'left' : 'right';
  const correct = askMore ? bigger : smaller;

  // Tampilkan jumlah
  document.getElementById('timbang-left-count').textContent = n1;
  document.getElementById('timbang-right-count').textContent = n2;

  const fb = document.getElementById('timbang-feedback');
  const sideEl = document.getElementById('timbang-' + side);

  if (side === correct) {
    sfxCorrect();
    showConfetti();
    addBintang(5);
    fb.textContent = `Hebat! ${askMore ? 'Lebih banyak' : 'Lebih sedikit'} = ${side === 'left' ? n1 : n2} 🎉 +5 bintang`;
    fb.className = 'feedback success';
    sideEl.classList.add('correct');
    document.getElementById('timbang-left').onclick = null;
    document.getElementById('timbang-right').onclick = null;
    document.getElementById('timbang-next').classList.remove('hidden');
  } else {
    sfxWrong();
    addBintang(-2);
    fb.textContent = `Yah, belum tepat. 😅 -2 bintang. Coba lagi!`;
    fb.className = 'feedback error';
    sideEl.classList.add('wrong');
    setTimeout(() => sideEl.classList.remove('wrong'), 700);
  }
}

/* LEADERBOARD */
function updateLeaderboard() {
  if (!currentUser) return;
  document.getElementById('lb-stars').textContent = currentUser.totalBintang || 0;
  document.getElementById('lb-name').textContent = currentUser.nama;

  // Ambil leaderboard lokal (semua user yang pernah main di browser ini)
  const allUsers = JSON.parse(localStorage.getItem('dapedu_allusers') || '[]');
  // Update / tambah user saat ini
  const idx = allUsers.findIndex(u => u.email === currentUser.email);
  if (idx >= 0) {
    allUsers[idx].totalBintang = currentUser.totalBintang;
    allUsers[idx].nama = currentUser.nama;
  } else {
    allUsers.push({ ...currentUser });
  }
  localStorage.setItem('dapedu_allusers', JSON.stringify(allUsers));

  // Sort & tampilkan top 10
  allUsers.sort((a, b) => (b.totalBintang || 0) - (a.totalBintang || 0));
  const listEl = document.getElementById('leaderboard-list');
  const top = allUsers.slice(0, 10);

  if (top.length === 0) {
    listEl.innerHTML = `
      <div class="lb-empty">
        <p>😴 Belum ada pemain lain di sini...</p>
        <p class="lb-small">Papan juara global akan segera hadir!</p>
      </div>`;
    return;
  }

  listEl.innerHTML = top.map((u, i) => `
    <div class="lb-row rank-${i + 1} ${u.email === currentUser.email ? 'me' : ''}">
      <div class="lb-rank">${i + 1}</div>
      <div class="lb-rowname">${u.email === currentUser.email ? '👤 ' : ''}${u.nama}</div>
      <div class="lb-rowstars">⭐ ${u.totalBintang || 0}</div>
    </div>
  `).join('');
}

// Panggil updateLeaderboard saat buka modal
const origOpenModal = openModal;
openModal = function(id) {
  origOpenModal(id);
  if (id === 'modal-leaderboard') updateLeaderboard();
};