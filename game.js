/* ============================================================
   «Вирус, брысь!» — новогодняя тапалка
   ============================================================ */
(() => {
'use strict';

/* ---------- Настройки баланса ---------- */
const CONFIG = {
  heroMax: 100,
  baseDamage: 10,
  comboWindow: 1.25,
  comboStep: 0.04,
  comboBonusMax: 0.5,
  critChance: 0.12,
  critMult: 2,
  vitaminDuration: 6,
  vitaminExtend: 3.5,
  vitaminMax: 10.5,
  vitaminMult: 2,
  teaHeal: 25,
  windup: 0.58,
  firstAttack: 4.3,
  firstBuff: 1.7,
  buffFallTime: 3.1,
  tutorialMs: 8500,
  winOverlayDelay: 1550,
  loseOverlayDelay: 950,
  storageBest: 'virusBrys.best.v1',
  storageMute: 'virusBrys.muted.v1',
  storageProfile: 'virusBrys.profile.v1',
  shopMultStep: 0.2,
  shopCritStep: 0.04,
  shopVitStep: 1,
  shopTeaStep: 5,
  shopTimeStep: 4,
  replayRewardRate: 0.4
};

const PHASE_LABELS = ['Фаза 1 · Наглый вирус', 'Фаза 2 · Вирус злится', 'Фаза 3 · Последний рывок'];

/* ---------- Боевая связка приёмов в стиле файтинга ---------- */
const MOVE_CHAIN = [
  { id: 'jab', name: 'ДЖЕБ', sub: 'JAB', ms: 240 },
  { id: 'hook', name: 'ХУК', sub: 'HOOK', ms: 300 },
  { id: 'kick', name: 'УДАР С НОГИ', sub: 'ROUNDHOUSE', ms: 390, heavy: true },
  { id: 'jab', name: 'ДЖЕБ', sub: 'JAB', ms: 230 },
  { id: 'upper', name: 'АППЕРКОТ', sub: 'UPPERCUT', ms: 350, heavy: true },
  { id: 'spin', name: 'ВЕРТУШКА', sub: 'SPIN KICK', ms: 540, heavy: true }
];
const MOVE_CLASSES = ['is-move-jab', 'is-move-hook', 'is-move-kick', 'is-move-upper', 'is-move-spin', 'is-move-alt'];

/* ---------- 6 уровней кампании ---------- */
const LEVELS = [
  {
    num: 1, name: 'Первый чих', tagline: 'Знакомство с Простудой',
    timeLimit: 90, bossHp: 3600, hitMult: 1.0, reward: 60,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [5.2, 6.4], damage: 9, buffEvery: [3.9, 4.7] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [4.0, 5.0], damage: 11, buffEvery: [3.5, 4.3] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [2.9, 3.8], damage: 13, buffEvery: [3.1, 3.9] }
    ]
  },
  {
    num: 2, name: 'Насморк-задира', tagline: 'Вирус чихает чаще',
    timeLimit: 90, bossHp: 6000, hitMult: 1.2, reward: 90,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [4.8, 6.0], damage: 10, buffEvery: [3.8, 4.6] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [3.7, 4.7], damage: 12, buffEvery: [3.4, 4.2] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [2.7, 3.6], damage: 14, buffEvery: [3.0, 3.8] }
    ]
  },
  {
    num: 3, name: 'Ледяной ветер', tagline: 'Держи иммунитет в тепле',
    timeLimit: 90, bossHp: 9000, hitMult: 1.45, reward: 130,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [4.4, 5.6], damage: 11, buffEvery: [3.7, 4.5] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [3.4, 4.4], damage: 13, buffEvery: [3.3, 4.1] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [2.5, 3.4], damage: 15, buffEvery: [2.9, 3.7] }
    ]
  },
  {
    num: 4, name: 'Метель за окном', tagline: 'Атаки всё злее',
    timeLimit: 90, bossHp: 12800, hitMult: 1.75, reward: 180,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [4.1, 5.2], damage: 12, buffEvery: [3.6, 4.4] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [3.2, 4.1], damage: 14, buffEvery: [3.2, 4.0] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [2.3, 3.2], damage: 16, buffEvery: [2.8, 3.6] }
    ]
  },
  {
    num: 5, name: 'Мороз-проказник', tagline: 'Почти главный босс',
    timeLimit: 90, bossHp: 17500, hitMult: 2.1, reward: 240,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [3.8, 4.9], damage: 13, buffEvery: [3.5, 4.3] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [3.0, 3.9], damage: 15, buffEvery: [3.1, 3.9] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [2.1, 3.0], damage: 17, buffEvery: [2.7, 3.5] }
    ]
  },
  {
    num: 6, name: 'Главный вирус', tagline: 'Простуда атакует всерьёз',
    timeLimit: 90, bossHp: 23500, hitMult: 2.5, reward: 320,
    phases: [
      { num: 1, label: PHASE_LABELS[0], attackEvery: [3.5, 4.6], damage: 14, buffEvery: [3.4, 4.2] },
      { num: 2, label: PHASE_LABELS[1], attackEvery: [2.8, 3.7], damage: 16, buffEvery: [3.0, 3.8] },
      { num: 3, label: PHASE_LABELS[2], attackEvery: [1.9, 2.8], damage: 18, buffEvery: [2.6, 3.4] }
    ]
  }
];

/* ---------- Магазин улучшений ---------- */
const SHOP = [
  {
    id: 'mult', name: 'Множитель удара', desc: '+20% к урону каждого тапа', icon: 'ico-mult',
    max: 5, costs: [40, 70, 110, 160, 230],
    effect: (lv) => '+' + (lv * 20) + '% урона', short: (lv) => '×' + (1 + lv * 0.2).toFixed(2).replace('.', ',')
  },
  {
    id: 'crit', name: 'Меткий удар', desc: '+4% к шансу крита (урон ×2)', icon: 'ico-crit',
    max: 5, costs: [35, 60, 90, 130, 180],
    effect: (lv) => '+' + (lv * 4) + '% крита'
  },
  {
    id: 'vit', name: 'Витаминный запас', desc: '+1 с к действию витаминки', icon: 'ico-vit',
    max: 5, costs: [35, 55, 85, 120, 170],
    effect: (lv) => '+' + lv + ' с'
  },
  {
    id: 'tea', name: 'Крепкий чай', desc: '+5 к иммунитету за чашку чая', icon: 'ico-tea',
    max: 5, costs: [30, 50, 80, 115, 160],
    effect: (lv) => '+' + (lv * 5) + ' к чаю'
  },
  {
    id: 'time', name: 'Быстрые часы', desc: '+4 с к времени боя', icon: 'ico-clock',
    max: 5, costs: [45, 75, 110, 150, 200],
    effect: (lv) => '+' + (lv * 4) + ' с'
  }
];

const CLOCK_START = 23 * 3600 + 58 * 60 + 30; // 23:58:30
const CLOCK_END = 24 * 3600;                 // 00:00:00
const REDUCED_MOTION = (() => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
})();

/* ---------- Утилиты ---------- */
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const phaseCfg = (num) => {
  const lv = LEVELS[clamp((state.level || 1), 1, LEVELS.length) - 1];
  return lv.phases[clamp((num || state.phase), 1, lv.phases.length) - 1];
};
const fmtMult = (n) => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
const fmtInt = (n) => Math.max(0, Math.round(n)).toLocaleString('ru-RU');
const fmtBattleTime = (sec) => {
  sec = Math.max(0, sec);
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + String(s).padStart(2, '0');
};
const fmtCountdown = (sec) => {
  const total = Math.max(0, Math.ceil(sec));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
};

/* ---------- DOM ---------- */
const els = {
  game: $('game'),
  hud: $('hud'),
  bossPanel: document.querySelector('.boss-panel'),
  bossName: $('bossName'),
  clockPill: $('clockPill'),
  timerText: $('timerText'),
  scoreText: $('scoreText'),
  phaseLabel: $('phaseLabel'),
  bossBar: $('bossBar'),
  bossFill: $('bossFill'),
  bossHpText: $('bossHpText'),
  muteBtn: $('muteBtn'),
  muteIcon: $('muteIcon'),
  pauseBtn: $('pauseBtn'),
  hintPill: $('hintPill'),
  phaseBanner: $('phaseBanner'),
  phaseKicker: $('phaseKicker'),
  phaseTitle: $('phaseTitle'),
  heroPanel: $('heroPanel'),
  hpText: $('hpText'),
  hpBar: $('hpBar'),
  hpFill: $('hpFill'),
  vitaminChip: $('vitaminChip'),
  vitaminTime: $('vitaminTime'),
  multText: $('multText'),
  stateChip: $('stateChip'),
  snowCanvas: $('snowCanvas'),
  fxCanvas: $('fxCanvas'),
  girlActor: $('girlActor'),
  girlBubble: $('girlBubble'),
  girlBob: document.querySelector('.girl-bob'),
  girlSvg: $('girlSvg'),
  virusActor: $('virusActor'),
  virusBubble: $('virusBubble'),
  virusBtn: $('virusBtn'),
  virusSvg: $('virusSvg'),
  virusSpikes: $('virusSpikes'),
  garlandDeco: $('garlandDeco'),
  clockHour: $('clockHour'),
  clockMin: $('clockMin'),
  clockSec: $('clockSec'),
  comboBadge: $('comboBadge'),
  comboNum: $('comboNum'),
  moveCallout: $('moveCallout'),
  moveName: $('moveName'),
  moveSub: $('moveSub'),
  koBanner: $('koBanner'),
  koKicker: $('koKicker'),
  koTitle: $('koTitle'),
  koSub: $('koSub'),
  buffsLayer: $('buffsLayer'),
  fxLayer: $('fxLayer'),
  introOverlay: $('introOverlay'),
  bestChip: $('bestChip'),
  bestScore: $('bestScore'),
  introCoins: $('introCoins'),
  tabLevels: $('tabLevels'),
  tabShop: $('tabShop'),
  panelLevels: $('panelLevels'),
  panelShop: $('panelShop'),
  levelGrid: $('levelGrid'),
  levelSummary: $('levelSummary'),
  levelsProgress: $('levelsProgress'),
  shopTabCoins: $('shopTabCoins'),
  shopCoins: $('shopCoins'),
  shopList: $('shopList'),
  menuToast: $('menuToast'),
  startBtn: $('startBtn'),
  pauseOverlay: $('pauseOverlay'),
  resumeBtn: $('resumeBtn'),
  restartFromPauseBtn: $('restartFromPauseBtn'),
  pauseMenuBtn: $('pauseMenuBtn'),
  resultOverlay: $('resultOverlay'),
  resultCard: $('resultCard'),
  resultRibbon: $('resultRibbon'),
  resultBadgeUse: document.querySelector('#resultBadge use'),
  resultEyebrow: $('resultEyebrow'),
  resultTitle: $('resultTitle'),
  resultLead: $('resultLead'),
  statScore: $('statScore'),
  statTime: $('statTime'),
  statCombo: $('statCombo'),
  statBuffs: $('statBuffs'),
  statRank: $('statRank'),
  recoveredChip: $('recoveredChip'),
  newRecord: $('newRecord'),
  resultReward: $('resultReward'),
  statCoins: $('statCoins'),
  unlockNote: $('unlockNote'),
  nextLevelBtn: $('nextLevelBtn'),
  againBtn: $('againBtn'),
  resultShopBtn: $('resultShopBtn'),
  resultMenuBtn: $('resultMenuBtn'),
  live: $('live'),
  tplVitamin: $('tplVitamin'),
  tplTea: $('tplTea')
};

/* ---------- Хранилище ---------- */
function readBest() {
  try { return Math.max(0, parseInt(localStorage.getItem(CONFIG.storageBest), 10) || 0); } catch (e) { return 0; }
}
function saveBest(value) {
  try { localStorage.setItem(CONFIG.storageBest, String(value)); } catch (e) { /* приватный режим */ }
}
let bestScore = readBest();

/* ---------- Прогресс: уровни, монеты, магазин ---------- */
function levelByNum(num) {
  return LEVELS[clamp(parseInt(num, 10) || 1, 1, LEVELS.length) - 1];
}
function shopDef(id) {
  return SHOP.find((s) => s.id === id) || null;
}
function defaultProfile() {
  const shop = {};
  SHOP.forEach((s) => { shop[s.id] = 0; });
  return { coins: 0, unlocked: 1, selected: 1, shop, won: {} };
}
function readProfile() {
  const base = defaultProfile();
  try {
    const raw = JSON.parse(localStorage.getItem(CONFIG.storageProfile) || 'null');
    if (!raw || typeof raw !== 'object') return base;
    base.coins = Math.max(0, Math.floor(Number(raw.coins) || 0));
    base.unlocked = clamp(parseInt(raw.unlocked, 10) || 1, 1, LEVELS.length);
    base.selected = clamp(parseInt(raw.selected, 10) || 1, 1, base.unlocked);
    SHOP.forEach((s) => {
      base.shop[s.id] = clamp(parseInt(raw.shop && raw.shop[s.id], 10) || 0, 0, s.max);
    });
    if (raw.won && typeof raw.won === 'object') {
      LEVELS.forEach((lv) => { if (raw.won[lv.num]) base.won[lv.num] = true; });
    }
    return base;
  } catch (e) {
    return base;
  }
}
let profile = readProfile();
function saveProfile() {
  try { localStorage.setItem(CONFIG.storageProfile, JSON.stringify(profile)); } catch (e) { /* приватный режим */ }
}
function shopLv(id) {
  const def = shopDef(id);
  if (!def) return 0;
  return clamp(parseInt(profile.shop[id], 10) || 0, 0, def.max);
}
function computeRound(levelNum) {
  const lv = levelByNum(levelNum);
  const vitLv = shopLv('vit');
  return {
    level: lv.num,
    timeLimit: lv.timeLimit + shopLv('time') * CONFIG.shopTimeStep,
    bossHp: lv.bossHp,
    levelHitMult: lv.hitMult,
    shopHitBonus: shopLv('mult') * CONFIG.shopMultStep,
    hitMult: lv.hitMult + shopLv('mult') * CONFIG.shopMultStep,
    critChance: clamp(CONFIG.critChance + shopLv('crit') * CONFIG.shopCritStep, 0, 1),
    vitDuration: CONFIG.vitaminDuration + vitLv * CONFIG.shopVitStep,
    vitMax: CONFIG.vitaminMax + vitLv * CONFIG.shopVitStep,
    teaHeal: CONFIG.teaHeal + shopLv('tea') * CONFIG.shopTeaStep
  };
}
function wonCount() {
  return LEVELS.reduce((n, lv) => n + (profile.won[lv.num] ? 1 : 0), 0);
}

/* ---------- Таймеры (сбрасываются при рестарте) ---------- */
const timers = new Set();
function later(fn, ms) {
  const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
  timers.add(id);
  return id;
}
function clearLater() {
  timers.forEach((id) => clearTimeout(id));
  timers.clear();
}
function retrigger(node, cls, ms) {
  if (!node) return;
  node.classList.remove(cls);
  void node.offsetWidth;
  node.classList.add(cls);
  later(() => node.classList.remove(cls), ms);
}

/* ---------- Состояние игры ---------- */
const state = {
  mode: 'intro',
  level: 1,
  round: null,
  gameTime: 0,
  timeLeft: 0,
  hp: CONFIG.heroMax,
  bossHp: 0,
  bossMax: 0,
  score: 0,
  combo: 0,
  maxCombo: 0,
  lastHitAt: -99,
  vitaminTime: 0,
  buffsCaught: 0,
  vitaminCaught: 0,
  teaCaught: 0,
  damageDealt: 0,
  hits: 0,
  crits: 0,
  phase: 1,
  attackTimer: CONFIG.firstAttack,
  winding: false,
  buffTimer: CONFIG.firstBuff,
  lastBuffType: 'tea',
  buffs: [],
  buffSeq: 0,
  projectiles: [],
  particles: [],
  flashes: [],
  tickSecond: null,
  loseReason: null,
  newRecord: false,
  prevBest: 0,
  winBonus: 0,
  coinsEarned: 0,
  unlockLevel: 0,
  moveIndex: 0,
  moveSeq: 0,
  calloutUntil: 0,
  celebration: null
};

/* ============================================================
   Статичные SVG-генераторы
   ============================================================ */
function buildGarland() {
  const W = 1600;
  const swags = [
    [-30, 10, 190, 118, 420, 14],
    [390, 14, 590, 130, 830, 20],
    [800, 20, 1020, 132, 1240, 16],
    [1210, 16, 1410, 122, 1630, 10]
  ];
  const colors = ['#ffcf5c', '#ff4d5e', '#ff9a3c', '#ffe6a8', '#ff7a45', '#ffd35c'];
  let wires = '', hi = '', bulbs = '', n = 0;
  swags.forEach((s, si) => {
    wires += `<path class="garland-wire" d="M${s[0]} ${s[1]} Q${s[2]} ${s[3]} ${s[4]} ${s[5]}"/>`;
    hi += `<path class="garland-wire-hi" d="M${s[0]} ${s[1]} Q${s[2]} ${s[3]} ${s[4]} ${s[5]}"/>`;
    for (let i = 1; i <= 7; i++) {
      const t = i / 8;
      const mt = 1 - t;
      const x = mt * mt * s[0] + 2 * mt * t * s[2] + t * t * s[4];
      const y = mt * mt * s[1] + 2 * mt * t * s[3] + t * t * s[5];
      const c = colors[(n + si) % colors.length];
      const delay = (-(n * 0.37 + si * 0.22) % 2.8).toFixed(2);
      bulbs += `<g class="garland-bulb" style="color:${c};animation-delay:${delay}s">`
        + `<path d="M${(x - 2.5).toFixed(1)} ${(y + 1).toFixed(1)} h5 v7 h-5 z" fill="#2a1630" opacity=".85"/>`
        + `<circle class="halo" cx="${x.toFixed(1)}" cy="${(y + 13).toFixed(1)}" r="13" fill="${c}"/>`
        + `<circle class="core" cx="${x.toFixed(1)}" cy="${(y + 13).toFixed(1)}" r="5.6" fill="${c}"/>`
        + `<circle cx="${(x - 1.8).toFixed(1)}" cy="${(y + 11).toFixed(1)}" r="1.7" fill="#fff" opacity=".72"/>`
        + `</g>`;
      n++;
    }
  });
  els.garlandDeco.innerHTML = `<svg viewBox="0 0 ${W} 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`
    + wires + hi + bulbs + '</svg>';
}

function buildVirusSpikes() {
  const cx = 220, cy = 234;
  const knobs = [
    [-168, 171, 18], [-144, 180, 20], [-120, 176, 19], [-96, 174, 20], [-70, 181, 18],
    [-44, 176, 21], [-18, 174, 18], [8, 180, 21], [34, 174, 18], [60, 180, 20],
    [86, 174, 18], [112, 180, 20], [138, 174, 19], [164, 178, 20]
  ];
  let out = '';
  knobs.forEach(([deg, dist, r], i) => {
    const a = deg * Math.PI / 180;
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist;
    const x2 = cx + Math.cos(a) * (dist - 34);
    const y2 = cy + Math.sin(a) * (dist - 34);
    const rot = (deg + 90).toFixed(1);
    out += `<g class="virus-spike" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">`
      + `<line x1="0" y1="34" x2="0" y2="0" stroke="#31106f" stroke-width="13" stroke-linecap="round"/>`
      + `<line x1="3" y1="30" x2="3" y2="4" stroke="#b48cff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>`
      + `<circle r="${r}" fill="url(#vKnob)" stroke="#2a0b63" stroke-width="5"/>`
      + `<ellipse cx="${-r * 0.28}" cy="${-r * 0.32}" rx="${r * 0.32}" ry="${r * 0.22}" fill="#fff" opacity=".38"/>`
      + `<circle cx="${r * 0.25}" cy="${r * 0.3}" r="${r * 0.17}" fill="#2f8f3f" opacity=".45"/>`
      + `<circle cx="${x2 * 0}" cy="0" r="0" fill="none"/>`
      + `</g>`;
  });
  els.virusSpikes.innerHTML = out;
}

/* ---------- Часы на стене ---------- */
let clockSpin = null;
function setClockAngles(totalSec) {
  const hourDeg = ((totalSec / 3600) % 12) * 30;
  const minDeg = ((totalSec % 3600) / 60) * 6;
  const secDeg = (totalSec % 60) * 6;
  if (els.clockHour) els.clockHour.setAttribute('transform', `rotate(${hourDeg.toFixed(2)} 60 70)`);
  if (els.clockMin) els.clockMin.setAttribute('transform', `rotate(${minDeg.toFixed(2)} 60 70)`);
  if (els.clockSec) els.clockSec.setAttribute('transform', `rotate(${secDeg.toFixed(2)} 60 70)`);
}
function updateClockForBattle() {
  if (clockSpin) return;
  const limit = state.round ? state.round.timeLimit : 0;
  setClockAngles(CLOCK_START + clamp(state.gameTime, 0, limit));
}
function startClockSpinToMidnight() {
  const limit = state.round ? state.round.timeLimit : 0;
  const from = CLOCK_START + clamp(state.gameTime, 0, limit);
  clockSpin = { start: performance.now(), dur: REDUCED_MOTION ? 300 : 1250, from, to: CLOCK_END };
}
function updateClockSpin(now) {
  if (!clockSpin) return;
  const p = clamp((now - clockSpin.start) / clockSpin.dur, 0, 1);
  const e = 1 - Math.pow(1 - p, 3);
  setClockAngles(lerp(clockSpin.from, clockSpin.to, e));
  if (p >= 1) clockSpin = null;
}

buildGarland();
buildVirusSpikes();
setClockAngles(CLOCK_START);

/* ============================================================
   Звук: всё синтезируется через Web Audio API
   ============================================================ */
const Sound = (() => {
  let ctx = null;
  let master = null, musicBus = null, sfxBus = null, reverb = null;
  let musicRun = null, musicTimer = null, musicPlaying = false, nextBarTime = 0, barIndex = 0;
  let noiseBuffer = null;
  let muted = false;
  try { muted = localStorage.getItem(CONFIG.storageMute) === '1'; } catch (e) { /* ок */ }

  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  function makeImpulse(seconds, decay) {
    const rate = ctx.sampleRate;
    const len = Math.max(1, Math.floor(rate * seconds));
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);

      reverb = ctx.createConvolver();
      reverb.buffer = makeImpulse(2.1, 2.9);
      const revOut = ctx.createGain();
      revOut.gain.value = 0.46;
      reverb.connect(revOut);
      revOut.connect(master);

      musicBus = ctx.createGain();
      musicBus.gain.value = 0.52;
      musicBus.connect(master);
      const musicSend = ctx.createGain();
      musicSend.gain.value = 0.5;
      musicBus.connect(musicSend);
      musicSend.connect(reverb);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.82;
      sfxBus.connect(master);
      const sfxSend = ctx.createGain();
      sfxSend.gain.value = 0.28;
      sfxBus.connect(sfxSend);
      sfxSend.connect(reverb);

      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuffer.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) {
      ctx = null;
      return null;
    }
    return ctx;
  }

  function osc(dest, o) {
    if (!ctx) return;
    const t0 = o.at;
    const dur = Math.max(0.02, o.dur);
    const node = ctx.createOscillator();
    const gain = ctx.createGain();
    node.type = o.type || 'sine';
    node.frequency.setValueAtTime(Math.max(20, o.f0), t0);
    if (o.f1) node.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t0 + dur);
    if (o.detune) node.detune.setValueAtTime(o.detune, t0);
    const attack = Math.min(o.attack == null ? 0.008 : o.attack, dur * 0.5);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, o.vol), t0 + Math.max(0.002, attack));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    node.connect(gain);
    gain.connect(dest);
    node.start(t0);
    node.stop(t0 + dur + 0.04);
  }

  function noise(dest, o) {
    if (!ctx || !noiseBuffer) return;
    const t0 = o.at;
    const dur = Math.max(0.02, o.dur);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = o.type || 'bandpass';
    flt.Q.value = o.q == null ? 1 : o.q;
    flt.frequency.setValueAtTime(Math.max(40, o.f0), t0);
    if (o.f1) flt.frequency.exponentialRampToValueAtTime(Math.max(40, o.f1), t0 + dur);
    const gain = ctx.createGain();
    const attack = Math.min(o.attack == null ? 0.006 : o.attack, dur * 0.5);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, o.vol), t0 + Math.max(0.002, attack));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt);
    flt.connect(gain);
    gain.connect(dest);
    src.start(t0, Math.random() * 0.5);
    src.stop(t0 + dur + 0.04);
  }

  function bell(dest, freq, at, dur, vol) {
    const partials = [[1, 1], [2.01, 0.32], [3.02, 0.15], [4.19, 0.075], [5.43, 0.04]];
    partials.forEach(([ratio, amp], i) => {
      osc(dest, { type: 'sine', f0: freq * ratio, at, dur: dur * (1 - i * 0.13), vol: vol * amp, attack: 0.006 });
    });
  }

  function sfx(fn) {
    if (muted) return;
    const c = ensure();
    if (!c) return;
    try { fn(c.currentTime, c); } catch (e) { /* звук не критичен */ }
  }

  /* ---------- Музыка: нежные колокольчики и пэд ---------- */
  const BAR_DUR = 2.5; // 96 BPM, 4/4
  const BARS = [
    { bass: 41, pad: [53, 57, 60, 64], mel: [72, 0, 76, 81, 0, 79, 76, 0] },
    { bass: 36, pad: [48, 52, 55, 62], mel: [79, 0, 76, 74, 0, 72, 76, 0] },
    { bass: 38, pad: [50, 53, 57, 60], mel: [77, 0, 81, 0, 84, 81, 77, 0] },
    { bass: 34, pad: [46, 50, 53, 55], mel: [74, 0, 77, 0, 79, 77, 74, 0] },
    { bass: 41, pad: [53, 57, 60, 64], mel: [72, 0, 76, 81, 0, 79, 76, 72] },
    { bass: 45, pad: [45, 52, 57, 60], mel: [76, 0, 72, 0, 69, 72, 76, 0] },
    { bass: 34, pad: [46, 50, 53, 55], mel: [74, 0, 77, 79, 0, 77, 74, 0] },
    { bass: 36, pad: [48, 52, 55, 60], mel: [76, 0, 79, 0, 84, 79, 76, 0] }
  ];

  function scheduleBar(at, idx, bus) {
    const bar = BARS[idx];
    // мягкий бас
    osc(bus, { type: 'sine', f0: midi(bar.bass), at, dur: 1.55, vol: 0.11, attack: 0.035 });
    osc(bus, { type: 'sine', f0: midi(bar.bass), at: at + 1.25, dur: 0.95, vol: 0.065, attack: 0.05 });
    // тёплый пэд
    bar.pad.forEach((note, i) => {
      const f = midi(note);
      const det = (i - 1.5) * 3.5;
      [-1, 1].forEach((side) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, at);
        o.detune.setValueAtTime(det + side * 4, at);
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(0.026, at + 0.55);
        g.gain.setValueAtTime(0.026, at + BAR_DUR - 0.55);
        g.gain.linearRampToValueAtTime(0.0001, at + BAR_DUR + 0.35);
        o.connect(g);
        g.connect(bus);
        o.start(at);
        o.stop(at + BAR_DUR + 0.4);
      });
    });
    // колокольчики
    const step = BAR_DUR / 8;
    bar.mel.forEach((note, i) => {
      if (!note) return;
      const when = at + i * step + (i % 2 ? 0.012 : 0);
      const loud = i === 0 ? 0.105 : 0.08;
      bell(bus, midi(note), when, 1.32, loud);
      if (i === 0 || i === 4) bell(bus, midi(note + 12), when + 0.02, 0.9, 0.028);
    });
  }

  function scheduleLoop() {
    if (!ctx || !musicPlaying || !musicRun || ctx.state !== 'running') return;
    const bus = musicRun;
    const horizon = ctx.currentTime + 0.7;
    let guard = 0;
    while (nextBarTime < horizon && guard++ < 4) {
      scheduleBar(nextBarTime, barIndex, bus);
      nextBarTime += BAR_DUR;
      barIndex = (barIndex + 1) % BARS.length;
    }
  }

  function startMusic() {
    const c = ensure();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    stopMusicRun();
    musicPlaying = true;
    musicRun = c.createGain();
    musicRun.gain.value = 0.0001;
    musicRun.gain.setTargetAtTime(1, c.currentTime, 0.25);
    musicRun.connect(musicBus);
    barIndex = Math.floor(Math.random() * 0); // всегда начинаем с первой полосы
    nextBarTime = c.currentTime + 0.14;
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = setInterval(scheduleLoop, 140);
    scheduleLoop();
  }

  function stopMusicRun() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (ctx && musicRun) {
      const old = musicRun;
      musicRun = null;
      try {
        old.gain.cancelScheduledValues(ctx.currentTime);
        old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
        setTimeout(() => { try { old.disconnect(); } catch (e) { /* ок */ } }, 900);
      } catch (e) { /* ок */ }
    }
  }

  function stopMusic() {
    musicPlaying = false;
    stopMusicRun();
  }

  function setPaused(paused) {
    if (!ctx) return;
    if (paused) {
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      if (ctx.state === 'running') { try { ctx.suspend().catch(() => {}); } catch (e) { /* ок */ } }
    } else {
      try {
        ctx.resume().then(() => {
          if (musicPlaying && !musicTimer) {
            if (nextBarTime < ctx.currentTime + 0.08) nextBarTime = ctx.currentTime + 0.08;
            musicTimer = setInterval(scheduleLoop, 140);
            scheduleLoop();
          }
        }).catch(() => {});
      } catch (e) { /* ок */ }
    }
  }

  function setMuted(next) {
    muted = !!next;
    try { localStorage.setItem(CONFIG.storageMute, muted ? '1' : '0'); } catch (e) { /* ок */ }
    if (ctx && master) {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(muted ? 0.0001 : 0.9, ctx.currentTime, 0.025);
      } catch (e) { /* ок */ }
    }
    return muted;
  }

  /* ---------- Разовые эффекты ---------- */
  const effects = {
    unlock() {
      const c = ensure();
      if (!c) return;
      if (c.state === 'suspended') {
        try { c.resume().catch(() => {}); } catch (e) { /* ок */ }
      }
    },
    click() {
      sfx((t) => osc(sfxBus, { type: 'triangle', f0: 640, f1: 760, at: t, dur: 0.06, vol: 0.09 }));
    },
    start() {
      sfx((t) => {
        const notes = [69, 72, 77, 81];
        notes.forEach((n, i) => bell(sfxBus, midi(n), t + i * 0.075, 0.6, 0.11));
        osc(sfxBus, { type: 'triangle', f0: midi(53), at: t, dur: 0.55, vol: 0.07, attack: 0.04 });
        noise(sfxBus, { at: t, dur: 0.4, vol: 0.045, type: 'highpass', f0: 1800, f1: 5200, q: 0.6, attack: 0.15 });
      });
    },
    hit(combo, crit, vit) {
      sfx((t) => {
        const p = clamp(combo || 1, 1, 30);
        const base = 335 + Math.min(p, 18) * 12 + rand(-14, 14);
        osc(sfxBus, { type: 'triangle', f0: base * 1.75, f1: base * 0.58, at: t, dur: 0.085, vol: 0.19 });
        osc(sfxBus, { type: 'sine', f0: base * 2.5, f1: base * 0.95, at: t, dur: 0.06, vol: 0.075 });
        noise(sfxBus, { at: t, dur: 0.045, vol: 0.08, f0: 1500 + Math.min(p, 16) * 85, f1: 620, q: 0.9 });
        if (vit) osc(sfxBus, { type: 'sine', f0: base * 3.1, f1: base * 4.2, at: t, dur: 0.12, vol: 0.05 });
        if (crit) {
          noise(sfxBus, { at: t, dur: 0.13, vol: 0.13, f0: 4300, f1: 1400, q: 0.7 });
          bell(sfxBus, 1568, t + 0.004, 0.28, 0.07);
          bell(sfxBus, 2093, t + 0.035, 0.3, 0.045);
          osc(sfxBus, { type: 'square', f0: 880, f1: 1400, at: t, dur: 0.1, vol: 0.045 });
        }
      });
    },
    vitamin() {
      sfx((t) => {
        const notes = [1046.5, 1318.5, 1568, 2093, 2637];
        notes.forEach((f, i) => bell(sfxBus, f, t + i * 0.055, 0.65, 0.1 - i * 0.01));
        osc(sfxBus, { type: 'triangle', f0: 523.25, at: t, dur: 0.45, vol: 0.07, attack: 0.015 });
        osc(sfxBus, { type: 'sine', f0: 784, at: t + 0.03, dur: 0.5, vol: 0.055, attack: 0.02 });
        noise(sfxBus, { at: t, dur: 0.42, vol: 0.04, type: 'highpass', f0: 3000, f1: 7600, q: 0.5, attack: 0.12 });
      });
    },
    tea() {
      sfx((t) => {
        [659.25, 987.77, 1318.5].forEach((f, i) => bell(sfxBus, f, t + i * 0.035, 0.95, 0.105 - i * 0.012));
        osc(sfxBus, { type: 'triangle', f0: 329.63, at: t, dur: 0.85, vol: 0.075, attack: 0.05 });
        osc(sfxBus, { type: 'sine', f0: 493.88, at: t + 0.04, dur: 0.8, vol: 0.06, attack: 0.06 });
        noise(sfxBus, { at: t + 0.02, dur: 0.4, vol: 0.035, type: 'highpass', f0: 3400, f1: 6200, q: 0.4, attack: 0.16 });
      });
    },
    charge() {
      sfx((t) => {
        noise(sfxBus, { at: t, dur: 0.5, vol: 0.1, type: 'bandpass', f0: 330, f1: 1900, q: 2.4, attack: 0.18 });
        osc(sfxBus, { type: 'sine', f0: 170, f1: 540, at: t, dur: 0.48, vol: 0.035, attack: 0.2 });
      });
    },
    sneeze() {
      sfx((t) => {
        noise(sfxBus, { at: t, dur: 0.3, vol: 0.22, f0: 1900, f1: 380, q: 0.8 });
        osc(sfxBus, { type: 'sawtooth', f0: 330, f1: 105, at: t, dur: 0.25, vol: 0.075 });
        osc(sfxBus, { type: 'sine', f0: 135, f1: 52, at: t, dur: 0.24, vol: 0.16 });
        noise(sfxBus, { at: t + 0.08, dur: 0.24, vol: 0.08, f0: 900, f1: 2400, q: 1.6, attack: 0.04 });
      });
    },
    hurt() {
      sfx((t) => {
        osc(sfxBus, { type: 'triangle', f0: 520, f1: 255, at: t, dur: 0.2, vol: 0.15 });
        osc(sfxBus, { type: 'triangle', f0: 390, f1: 205, at: t + 0.09, dur: 0.22, vol: 0.11 });
        osc(sfxBus, { type: 'sine', f0: 140, f1: 58, at: t, dur: 0.2, vol: 0.16 });
      });
    },
    phase() {
      sfx((t) => {
        osc(sfxBus, { type: 'sine', f0: 165, f1: 46, at: t, dur: 0.42, vol: 0.24 });
        osc(sfxBus, { type: 'sawtooth', f0: 150, f1: 470, at: t, dur: 0.34, vol: 0.05, attack: 0.04 });
        noise(sfxBus, { at: t, dur: 0.45, vol: 0.11, f0: 700, f1: 3200, q: 1.1, attack: 0.05 });
        bell(sfxBus, 392, t + 0.05, 0.7, 0.085);
        bell(sfxBus, 587.33, t + 0.1, 0.65, 0.06);
      });
    },
    tick(urgent) {
      sfx((t) => {
        const f = urgent ? 1320 : 1040;
        osc(sfxBus, { type: 'sine', f0: f, f1: f * 0.82, at: t, dur: 0.045, vol: urgent ? 0.085 : 0.055 });
        noise(sfxBus, { at: t, dur: 0.025, vol: urgent ? 0.05 : 0.028, f0: urgent ? 3600 : 2600, q: 2.2 });
      });
    },
    buffSpawn() {
      sfx((t) => {
        bell(sfxBus, 1174.66, t + 0.08, 0.35, 0.035);
        bell(sfxBus, 1567.98, t + 0.16, 0.35, 0.03);
      });
    },
    buy() {
      sfx((t) => {
        [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(sfxBus, f, t + i * 0.055, 0.5 + i * 0.06, 0.11 - i * 0.012));
        osc(sfxBus, { type: 'triangle', f0: 523.25, at: t, dur: 0.45, vol: 0.085, attack: 0.015 });
        noise(sfxBus, { at: t + 0.05, dur: 0.38, vol: 0.04, type: 'highpass', f0: 3600, f1: 7800, q: 0.5, attack: 0.12 });
      });
    },
    deny() {
      sfx((t) => {
        osc(sfxBus, { type: 'triangle', f0: 250, f1: 200, at: t, dur: 0.14, vol: 0.13 });
        osc(sfxBus, { type: 'triangle', f0: 195, f1: 155, at: t + 0.12, dur: 0.18, vol: 0.11 });
      });
    },
    win() {
      sfx((t) => {
        // фанфары в фа мажоре
        const melody = [
          [0.00, 72, 0.28], [0.12, 77, 0.28], [0.24, 81, 0.3], [0.36, 84, 0.75],
          [0.72, 82, 0.26], [0.84, 84, 0.26], [0.96, 89, 1.25]
        ];
        melody.forEach(([dt, n, d]) => {
          bell(sfxBus, midi(n), t + dt, d + 0.55, 0.13);
          bell(sfxBus, midi(n + 12), t + dt + 0.008, d * 0.8, 0.04);
          osc(sfxBus, { type: 'triangle', f0: midi(n - 12), at: t + dt, dur: d, vol: 0.085, attack: 0.02 });
        });
        // аккорды
        [[0, [53, 57, 60, 65]], [0.72, [46, 50, 53, 58, 62]], [0.96, [41, 48, 53, 57, 60, 65]]].forEach(([dt, notes]) => {
          notes.forEach((n, i) => {
            osc(sfxBus, { type: 'triangle', f0: midi(n), at: t + dt + i * 0.012, dur: 1.5, vol: 0.07, attack: 0.025 });
            osc(sfxBus, { type: 'sine', f0: midi(n + 12), at: t + dt + i * 0.012, dur: 1.15, vol: 0.035, attack: 0.02 });
          });
        });
        osc(sfxBus, { type: 'sine', f0: 150, f1: 48, at: t, dur: 0.38, vol: 0.24 });
        osc(sfxBus, { type: 'sine', f0: 150, f1: 46, at: t + 0.96, dur: 0.5, vol: 0.25 });
        noise(sfxBus, { at: t + 0.96, dur: 1.5, vol: 0.075, type: 'highpass', f0: 5200, f1: 8500, q: 0.5, attack: 0.02 });
        [1046.5, 1318.5, 1568, 2093, 2637, 3136].forEach((f, i) => bell(sfxBus, f, t + 1.08 + i * 0.07, 0.85, 0.05));
      });
    },
    lose() {
      sfx((t) => {
        const melody = [[0, 69, 0.36], [0.28, 65, 0.36], [0.56, 62, 0.36], [0.84, 57, 1.05]];
        melody.forEach(([dt, n, d]) => {
          bell(sfxBus, midi(n), t + dt, d + 0.45, 0.12);
          osc(sfxBus, { type: 'triangle', f0: midi(n - 12), at: t + dt, dur: d * 0.95, vol: 0.075, attack: 0.025 });
        });
        [50, 57, 62, 65].forEach((n) => osc(sfxBus, { type: 'triangle', f0: midi(n), at: t + 0.8, dur: 1.7, vol: 0.045, attack: 0.2 }));
        osc(sfxBus, { type: 'sine', f0: 130, f1: 46, at: t + 0.84, dur: 0.55, vol: 0.18 });
      });
    }
  };

  return Object.assign(effects, {
    ensure,
    startMusic,
    stopMusic,
    setPaused,
    setMuted,
    toggleMute() { return setMuted(!muted); },
    isMuted() { return muted; },
    get context() { return ctx; }
  });
})();

/* ============================================================
   Канвасы, снег и частицы
   ============================================================ */
const TAU = Math.PI * 2;
const view = { w: window.innerWidth, h: window.innerHeight, dpr: 1 };
const snowCtx = els.snowCanvas ? els.snowCanvas.getContext('2d') : null;
const fxCtx = els.fxCanvas ? els.fxCanvas.getContext('2d') : null;
let snowflakes = [];
let snowTime = 0;

function measureView() {
  view.w = Math.max(280, window.innerWidth || 360);
  view.h = Math.max(300, window.innerHeight || 640);
  view.dpr = Math.min(2, window.devicePixelRatio || 1);
  [els.snowCanvas, els.fxCanvas].forEach((c) => {
    if (!c) return;
    c.width = Math.max(1, Math.floor(view.w * view.dpr));
    c.height = Math.max(1, Math.floor(view.h * view.dpr));
  });
}

function makeFlake(initial) {
  const layer = Math.random();
  return {
    x: rand(-10, view.w + 10),
    y: initial ? rand(0, view.h) : rand(-30, -6),
    r: 0.85 + layer * 2.5,
    vy: 22 + layer * 54 + rand(0, 16),
    vx: rand(-12, 8) + layer * 8,
    sway: rand(8, 24),
    phase: rand(0, TAU),
    freq: rand(0.5, 1.35),
    alpha: 0.3 + layer * 0.46,
    tw: rand(0, TAU)
  };
}

function initSnow() {
  const count = REDUCED_MOTION ? 24 : clamp(Math.round((view.w * view.h) / 15000), 38, 120);
  snowflakes = [];
  for (let i = 0; i < count; i++) snowflakes.push(makeFlake(true));
  // немного снега на «стекле» — статичные точки для глубины
  for (let i = 0; i < Math.round(count * 0.16); i++) {
    const f = makeFlake(true);
    f.y = rand(0, view.h * 0.7);
    f.r *= 0.55;
    f.alpha *= 0.65;
    f.vy *= 0.3;
    f.vx *= 0.3;
    f.sway *= 0.35;
    snowflakes.push(f);
  }
}

function drawSnow(dt) {
  if (!snowCtx || !els.snowCanvas) return;
  const ctx = snowCtx;
  const slow = REDUCED_MOTION ? 0.42 : 1;
  snowTime += dt;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, els.snowCanvas.width, els.snowCanvas.height);
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.fillStyle = '#eef7ff';
  for (let i = 0; i < snowflakes.length; i++) {
    const f = snowflakes[i];
    f.y += f.vy * slow * dt;
    f.x += (f.vx * slow + Math.sin(snowTime * f.freq + f.phase) * f.sway * slow) * dt;
    if (f.y > view.h + 12) { f.y = -12; f.x = rand(-10, view.w + 10); }
    if (f.x < -16) f.x = view.w + 12;
    if (f.x > view.w + 16) f.x = -12;
    const a = f.alpha * (0.72 + 0.28 * Math.sin(snowTime * 1.6 + f.tw));
    ctx.globalAlpha = clamp(a, 0.12, 0.95);
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function handleResize() {
  const oldW = view.w, oldH = view.h;
  measureView();
  if (oldW !== view.w || oldH !== view.h) initSnow();
}

/* ---------- Частицы ---------- */
const FW_COLORS = ['#ffd36e', '#ff7086', '#8fe8ff', '#b8ff78', '#d7a8ff', '#fff4dd', '#ffad5c'];
const HIT_COLORS = ['#ffffff', '#fff1c9', '#ffd35c', '#ff7a45'];
const CRIT_COLORS = ['#fff3b0', '#ffcf5c', '#ff3d4e', '#ffffff'];
const VIT_COLORS = ['#ffe27a', '#ffd35c', '#fff8d8', '#ffb547', '#b8ff78'];
const TEA_COLORS = ['#fff4d6', '#ffd27a', '#bdf2a0', '#fffbe8', '#9df2b1'];
const HURT_COLORS = ['#ff8fa3', '#ffb3a6', '#ff6b7d', '#ffe0d6'];
const CONFETTI_COLORS = ['#ffd35c', '#ff6b7d', '#8fe8ff', '#a8f7b0', '#d3a3ff', '#fff4dd', '#ffad5c'];

function addParticle(p) {
  const max = p.max || p.life || 0.6;
  const q = Object.assign({
    kind: 'dot', x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0, life: max, max,
    size: 4, color: '#ffd36e', rot: 0, vr: 0, grow: 0, alpha: 1, width: 3,
    w: 6, h: 10, sway: 0, swayFreq: 2.4, phase: 0
  }, p, { max, life: p.life || max });
  if (state.particles.length > 760) state.particles.splice(0, 48);
  state.particles.push(q);
  return q;
}

function emit(x, y, o) {
  const n = o.count || 8;
  const hasAngle = o.angle != null;
  const jitter = o.jitter || 0;
  const colors = o.colors || [o.color || '#ffd36e'];
  for (let i = 0; i < n; i++) {
    const a = hasAngle
      ? o.angle + rand(-(o.spread || 0) / 2, (o.spread || 0) / 2)
      : (i / n) * TAU + rand(-0.28, 0.28);
    const sp = rand(o.speedMin == null ? 60 : o.speedMin, o.speedMax == null ? 260 : o.speedMax);
    const life = rand(o.lifeMin == null ? 0.35 : o.lifeMin, o.lifeMax == null ? 0.75 : o.lifeMax);
    addParticle({
      kind: o.kind || 'dot',
      x: x + rand(-jitter, jitter),
      y: y + rand(-jitter, jitter),
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (o.up || 0),
      g: o.g == null ? 380 : o.g,
      drag: o.drag == null ? 1.2 : o.drag,
      life,
      size: rand(o.sizeMin == null ? 2 : o.sizeMin, o.sizeMax == null ? 5 : o.sizeMax),
      color: pick(colors),
      rot: rand(0, TAU),
      vr: rand(-(o.vr == null ? 6 : o.vr), o.vr == null ? 6 : o.vr),
      grow: o.grow || 0,
      alpha: o.alpha == null ? 1 : o.alpha
    });
  }
}

function spawnRing(x, y, color, o) {
  o = o || {};
  addParticle({
    kind: 'ring', x, y, color,
    size: o.size == null ? 10 : o.size,
    grow: o.grow == null ? 50 : o.grow,
    life: o.life == null ? 0.32 : o.life,
    width: o.width == null ? 3.5 : o.width,
    alpha: o.alpha == null ? 1 : o.alpha
  });
}

function addFlash(color, alpha, dur) {
  if (REDUCED_MOTION) alpha *= 0.35;
  state.flashes.push({ color, alpha, life: dur, dur });
  if (state.flashes.length > 5) state.flashes.shift();
}

function spawnConfetti(x, y, count, strength) {
  strength = strength || 1;
  for (let i = 0; i < count; i++) {
    const a = rand(-Math.PI * 0.94, -Math.PI * 0.06);
    const sp = rand(90, 410) * strength;
    const life = rand(2.2, 3.9);
    addParticle({
      kind: 'confetti', x: x + rand(-24, 24), y: y + rand(-16, 16),
      vx: Math.cos(a) * sp * 0.9 + rand(-40, 40),
      vy: Math.sin(a) * sp,
      g: rand(230, 330), drag: rand(1.45, 2.05), life, max: life,
      color: pick(CONFETTI_COLORS), w: rand(5, 8.5), h: rand(8, 14.5),
      rot: rand(0, TAU), vr: rand(-8, 8),
      sway: rand(12, 42), swayFreq: rand(1.8, 3.6), phase: rand(0, TAU)
    });
  }
}

function spawnConfettiRain(count) {
  for (let i = 0; i < count; i++) {
    const life = rand(4.2, 6.2);
    addParticle({
      kind: 'confetti', x: rand(-20, view.w + 20), y: rand(-56, -12),
      vx: rand(-34, 34), vy: rand(28, 110), g: rand(80, 150), drag: rand(0.7, 1.25),
      life, max: life, color: pick(CONFETTI_COLORS),
      w: rand(5, 8.5), h: rand(8.5, 15), rot: rand(0, TAU), vr: rand(-6.5, 6.5),
      sway: rand(16, 46), swayFreq: rand(1.5, 3.1), phase: rand(0, TAU)
    });
  }
}

function spawnFirework() {
  const x = rand(view.w * 0.1, view.w * 0.9);
  const y = rand(view.h * 0.11, view.h * 0.46);
  const col = pick(FW_COLORS);
  const col2 = pick(FW_COLORS);
  spawnRing(x, y, col, { size: 4, grow: rand(55, 96), life: 0.42, width: 3.4 });
  emit(x, y, {
    count: REDUCED_MOTION ? 12 : 30, colors: [col, col2, '#fff6dd'],
    speedMin: 80, speedMax: rand(200, 315), sizeMin: 1.8, sizeMax: 4,
    lifeMin: 0.55, lifeMax: 1.15, g: 175, drag: 1.5, jitter: 2
  });
  emit(x, y, {
    count: REDUCED_MOTION ? 3 : 8, kind: 'star', colors: [col, '#fff6dd', col2],
    speedMin: 60, speedMax: 205, sizeMin: 5, sizeMax: 10,
    lifeMin: 0.5, lifeMax: 0.95, g: 125, drag: 1.4, vr: 6
  });
  addFlash(col, 0.075, 0.24);
}

/* ---------- Готовые всплески ---------- */
function fxHit(x, y, crit, vit) {
  const colors = crit ? CRIT_COLORS : vit ? VIT_COLORS : HIT_COLORS;
  emit(x, y, {
    count: crit ? 18 : 9, colors,
    speedMin: crit ? 130 : 70, speedMax: crit ? 430 : 265,
    sizeMin: 2, sizeMax: crit ? 5.4 : 4.2,
    lifeMin: 0.24, lifeMax: crit ? 0.6 : 0.43, g: 380, drag: 2.4, jitter: 10
  });
  emit(x, y, {
    count: crit ? 5 : 2, kind: 'star', colors,
    speedMin: 80, speedMax: crit ? 320 : 195,
    sizeMin: crit ? 7 : 4.5, sizeMax: crit ? 12 : 7.2,
    lifeMin: 0.28, lifeMax: 0.52, g: 180, drag: 1.6, vr: 6, jitter: 8
  });
  spawnRing(x, y, vit ? '#ffd35c' : crit ? '#ffe9a6' : '#ffcf5c', {
    size: crit ? 16 : 10, grow: crit ? 72 : 44, life: crit ? 0.36 : 0.28, width: crit ? 4.5 : 3
  });
  if (crit) spawnRing(x, y, '#ff4d5e', { size: 6, grow: 84, life: 0.32, width: 2 });
}

function fxAttackTrail(x0, y0, x1, y1, crit, vit) {
  const colors = crit ? CRIT_COLORS : vit ? VIT_COLORS : ['#ffcf5c', '#ff7a45', '#ffffff'];
  const dx = x1 - x0, dy = y1 - y0;
  const n = crit ? 5 : 3;
  for (let i = 0; i < n; i++) {
    const t = rand(0.55, 0.93);
    const a = Math.atan2(dy, dx) + rand(-0.07, 0.07);
    const sp = rand(420, 760);
    const life = rand(0.12, 0.22);
    addParticle({
      kind: i === 0 ? 'star' : 'line',
      x: x0 + dx * t + rand(-12, 12),
      y: y0 + dy * t + rand(-12, 12),
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      g: 0, drag: 1.2, life, max: life, size: i === 0 ? rand(4.5, 7.5) : rand(1.8, 3.4),
      color: pick(colors), rot: rand(0, TAU), vr: rand(-5, 5)
    });
  }
}

function fxCollect(kind, x, y, gx, gy) {
  const isVit = kind === 'vit';
  const colors = isVit ? VIT_COLORS : TEA_COLORS;
  emit(x, y, {
    count: 15, colors, speedMin: 70, speedMax: 300, sizeMin: 2, sizeMax: 4.8,
    lifeMin: 0.35, lifeMax: 0.72, g: 240, drag: 1.7, jitter: 8
  });
  emit(x, y, {
    count: 5, kind: 'star', colors, speedMin: 70, speedMax: 230,
    sizeMin: 5.5, sizeMax: 10, lifeMin: 0.35, lifeMax: 0.65, g: 150, drag: 1.5, vr: 6, jitter: 6
  });
  spawnRing(x, y, isVit ? '#ffe27a' : '#ffd9a0', { size: 16, grow: 78, life: 0.36, width: 4 });
  spawnRing(x, y, isVit ? '#ffffff' : '#bdf2a0', { size: 6, grow: 96, life: 0.42, width: 2.2 });
  // искорки вокруг героини
  emit(gx, gy, {
    count: isVit ? 9 : 11, colors, angle: -Math.PI / 2, spread: Math.PI * 1.5,
    up: 30, speedMin: 45, speedMax: 175, sizeMin: 2, sizeMax: 4.4,
    lifeMin: 0.4, lifeMax: 0.85, g: 140, drag: 1.4, jitter: 26
  });
  if (!isVit) {
    emit(gx, gy, {
      count: 4, kind: 'star', colors: ['#bdf2a0', '#fff4d6', '#ffd27a'],
      speedMin: 50, speedMax: 150, sizeMin: 4.5, sizeMax: 7.5,
      lifeMin: 0.45, lifeMax: 0.8, g: 80, drag: 1.3, vr: 5, jitter: 20
    });
  }
}

function fxHurt(x, y) {
  emit(x, y, {
    count: 13, colors: HURT_COLORS, speedMin: 80, speedMax: 310,
    sizeMin: 2, sizeMax: 4.6, lifeMin: 0.3, lifeMax: 0.62, g: 520, drag: 1.6, jitter: 14
  });
  emit(x, y, {
    count: 4, kind: 'star', colors: ['#ffd6c9', '#ff8c9f'], speedMin: 90, speedMax: 265,
    sizeMin: 5, sizeMax: 8.2, lifeMin: 0.25, lifeMax: 0.46, g: 160, drag: 1.5, vr: 6
  });
  spawnRing(x, y, '#ff8c9f', { size: 12, grow: 56, life: 0.35, width: 3.6 });
}

function fxDefeat(x, y) {
  addFlash('#fff1c9', 0.58, 0.5);
  spawnRing(x, y, '#ffffff', { size: 28, grow: 260, life: 0.66, width: 8 });
  spawnRing(x, y, '#ffd35c', { size: 18, grow: 330, life: 0.82, width: 6 });
  spawnRing(x, y, '#b487ff', { size: 8, grow: 390, life: 0.74, width: 5 });
  emit(x, y, {
    count: REDUCED_MOTION ? 24 : 48,
    colors: ['#ffe27a', '#ffffff', '#ff4d5e', '#ffcf5c', '#ff9a3c', '#ffd35c'],
    speedMin: 140, speedMax: 640, sizeMin: 2.4, sizeMax: 6.4,
    lifeMin: 0.5, lifeMax: 1.28, g: 430, drag: 1.5, jitter: 30
  });
  emit(x, y, {
    count: REDUCED_MOTION ? 8 : 16, kind: 'star',
    colors: ['#ffe27a', '#ffffff', '#ffcf5c', '#ff7a45'],
    speedMin: 120, speedMax: 530, sizeMin: 8, sizeMax: 16,
    lifeMin: 0.55, lifeMax: 1.15, g: 260, drag: 1.3, vr: 7, jitter: 28
  });
  spawnConfetti(x, y - 20, REDUCED_MOTION ? 26 : 82, 1.25);
}

/* ---------- Обновление и отрисовка эффектов ---------- */
function updateParticles(dt) {
  const arr = state.particles;
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i];
    p.life -= dt;
    if (p.life <= 0) { arr.splice(i, 1); continue; }
    p.vy += p.g * dt;
    if (p.drag) {
      const f = Math.max(0, 1 - p.drag * dt);
      p.vx *= f;
      p.vy *= f;
    }
    if (p.kind === 'confetti') {
      p.x += (p.vx + Math.sin((p.max - p.life) * p.swayFreq + p.phase) * p.sway) * dt;
      p.y += p.vy * dt;
    } else {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    p.rot += p.vr * dt;
  }
  for (let i = state.flashes.length - 1; i >= 0; i--) {
    const f = state.flashes[i];
    f.life -= dt;
    if (f.life <= 0) state.flashes.splice(i, 1);
  }
}

function updateCelebration(dt) {
  const c = state.celebration;
  if (!c) return;
  c.time += dt;
  if (c.time >= c.duration) { state.celebration = null; return; }
  c.fireworkTimer -= dt;
  if (c.fireworkTimer <= 0) {
    c.fireworkTimer = REDUCED_MOTION ? rand(0.85, 1.3) : rand(0.3, 0.56);
    spawnFirework();
  }
  c.confettiTimer -= dt;
  if (c.confettiTimer <= 0) {
    c.confettiTimer = rand(0.14, 0.32);
    spawnConfettiRain(REDUCED_MOTION ? 2 : randInt(4, 9));
  }
}

function starPath(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 === 0 ? r : r * 0.27;
    const a = i * Math.PI / 4;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function renderFx() {
  if (!fxCtx || !els.fxCanvas) return;
  const ctx = fxCtx;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.lineCap = 'round';

  // снаряд вируса
  drawProjectiles(ctx);

  const arr = state.particles;
  for (let i = 0; i < arr.length; i++) {
    const p = arr[i];
    const k = clamp(p.life / p.max, 0, 1);
    const fade = k < 0.32 ? k / 0.32 : 1;
    if (p.kind === 'ring') {
      const prog = 1 - k;
      ctx.globalAlpha = clamp(p.alpha * k, 0, 1);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(0.6, p.width * (0.35 + 0.65 * k));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size + prog * p.grow, 0, TAU);
      ctx.stroke();
    } else if (p.kind === 'puff') {
      ctx.globalAlpha = clamp(p.alpha * Math.pow(k, 1.2) * 0.45, 0, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size + (1 - k) * p.grow, 0, TAU);
      ctx.fill();
    } else if (p.kind === 'star') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = clamp(p.alpha * (k < 0.5 ? Math.pow(k * 2, 0.65) : 1), 0, 1);
      ctx.fillStyle = p.color;
      starPath(ctx, p.size * (0.62 + 0.48 * k));
      ctx.fill();
      ctx.restore();
    } else if (p.kind === 'confetti') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.max(0.18, Math.abs(Math.cos(p.rot * 1.35 + p.phase))));
      ctx.globalAlpha = clamp(p.alpha * (k < 0.16 ? k / 0.16 : 1), 0, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    } else if (p.kind === 'line') {
      ctx.globalAlpha = clamp(p.alpha * k, 0, 1);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(0.8, p.size * (0.4 + 0.6 * k));
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
      ctx.stroke();
    } else {
      const rr = p.size * (0.45 + 0.55 * k);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = clamp(p.alpha * Math.pow(k, 0.55) * 0.24, 0, 1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, rr * 2.15, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = clamp(p.alpha * Math.pow(k, 0.55), 0, 1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, rr, 0, TAU);
      ctx.fill();
    }
  }

  for (let i = 0; i < state.flashes.length; i++) {
    const f = state.flashes[i];
    ctx.globalAlpha = clamp((f.life / f.dur) * f.alpha, 0, 1);
    ctx.fillStyle = f.color;
    ctx.fillRect(0, 0, view.w, view.h);
  }
  ctx.globalAlpha = 1;
}

/* ============================================================
   Координаты, реплики, всплывающие числа и HUD
   ============================================================ */
function getGirlAnchor() {
  const r = els.girlSvg.getBoundingClientRect();
  return {
    rect: r,
    x: r.left + r.width * 0.53,
    headY: r.top + r.height * 0.37,
    bodyY: r.top + r.height * 0.56,
    orbX: r.left + r.width * 0.885,
    orbY: r.top + r.height * 0.465,
    footX: r.left + r.width * 0.60,
    footY: r.top + r.height * 0.86,
    kickX: r.left + r.width * 0.95,
    kickY: r.top + r.height * 0.72,
    w: r.width,
    h: r.height
  };
}

function getVirusAnchor() {
  const r = els.virusBtn.getBoundingClientRect();
  return {
    rect: r,
    x: r.left + r.width * 0.5,
    y: r.top + r.height * 0.52,
    mouthX: r.left + r.width * 0.5,
    mouthY: r.top + r.height * 0.7,
    hitX: r.left + r.width * 0.33,
    hitY: r.top + r.height * 0.5,
    w: r.width,
    h: r.height
  };
}

const bubbleSeq = { girl: 0, virus: 0 };
function say(who, text, ms) {
  const node = who === 'girl' ? els.girlBubble : els.virusBubble;
  if (!node) return;
  const seq = ++bubbleSeq[who];
  const show = () => {
    if (seq !== bubbleSeq[who]) return;
    node.textContent = text;
    node.classList.add('is-show');
    later(() => {
      if (seq === bubbleSeq[who]) node.classList.remove('is-show');
    }, ms || 1600);
  };
  // Реплика героини не перекрывает крик приёма: договаривает, когда удар завершён
  const wait = who === 'girl' && state.mode === 'playing'
    ? Math.max(0, (state.calloutUntil || 0) - performance.now() + 40) : 0;
  if (wait > 60) later(show, wait);
  else show();
}
function hideBubbles() {
  bubbleSeq.girl++;
  bubbleSeq.virus++;
  els.girlBubble.classList.remove('is-show');
  els.virusBubble.classList.remove('is-show');
}

function floatText(text, x, y, cls) {
  const div = document.createElement('div');
  div.className = 'float-text' + (cls ? ' ' + cls : '');
  div.textContent = text;
  div.style.left = clamp(x, 84, view.w - 84) + 'px';
  div.style.top = clamp(y, 90, view.h - 60) + 'px';
  els.fxLayer.appendChild(div);
  const cleanup = () => { if (div.parentNode) div.parentNode.removeChild(div); };
  div.addEventListener('animationend', cleanup, { once: true });
  later(cleanup, 1300);
}

function showDamage(amount, crit, vit) {
  const v = getVirusAnchor();
  const div = document.createElement('div');
  div.className = 'dmg' + (crit ? ' dmg--crit' : '') + (vit ? ' dmg--vit' : '');
  div.style.left = clamp(v.x + rand(-v.w * 0.14, v.w * 0.2), 58, view.w - 58) + 'px';
  div.style.top = (v.rect.top + v.h * 0.17 + rand(-12, 20)) + 'px';
  div.style.setProperty('--dx', rand(-26, 26).toFixed(0) + 'px');
  if (crit) {
    div.appendChild(document.createTextNode(String(amount)));
    const small = document.createElement('small');
    small.textContent = 'крит!';
    div.appendChild(small);
  } else {
    div.textContent = String(amount);
  }
  els.fxLayer.appendChild(div);
  const cleanup = () => { if (div.parentNode) div.parentNode.removeChild(div); };
  div.addEventListener('animationend', cleanup, { once: true });
  later(cleanup, 1000);
}

function showHurtNumber(amount, x, y) {
  const div = document.createElement('div');
  div.className = 'dmg dmg--hurt';
  div.style.left = clamp(x, 52, view.w - 52) + 'px';
  div.style.top = clamp(y, 86, view.h - 70) + 'px';
  div.style.setProperty('--dx', rand(-18, 18).toFixed(0) + 'px');
  div.textContent = '−' + amount;
  els.fxLayer.appendChild(div);
  const cleanup = () => { if (div.parentNode) div.parentNode.removeChild(div); };
  div.addEventListener('animationend', cleanup, { once: true });
  later(cleanup, 1000);
}

function updateScoreUI() {
  els.scoreText.textContent = fmtInt(state.score);
}
function addScore(points) {
  state.score += Math.round(points);
  updateScoreUI();
}

function updateTimerUI() {
  const limit = state.round ? state.round.timeLimit : 90;
  const left = Math.max(0, limit - state.gameTime);
  state.timeLeft = left;
  els.timerText.textContent = fmtCountdown(left);
  const urgent = left <= 10 && left > 0 && state.mode === 'playing';
  els.clockPill.classList.toggle('is-urgent', urgent);
}

function updateBossUI() {
  const pct = clamp((state.bossHp / state.bossMax) * 100, 0, 100);
  els.bossFill.style.width = pct.toFixed(2) + '%';
  els.bossBar.setAttribute('aria-valuenow', String(Math.round(pct)));
  els.bossHpText.textContent = fmtInt(Math.max(0, Math.ceil(state.bossHp))) + ' / ' + fmtInt(state.bossMax);
  els.bossPanel.dataset.phase = String(state.phase);
  els.bossName.textContent = 'Ур. ' + state.level + ' · ' + levelByNum(state.level).name;
  els.phaseLabel.textContent = phaseCfg(state.phase).label;
}

function updateHeroUI() {
  const hp = Math.max(0, Math.round(state.hp));
  els.hpText.textContent = String(hp);
  els.hpFill.style.width = clamp((state.hp / CONFIG.heroMax) * 100, 0, 100).toFixed(1) + '%';
  els.hpBar.setAttribute('aria-valuenow', String(hp));
  els.heroPanel.classList.toggle('is-mid', hp <= 60 && hp > 30);
  els.heroPanel.classList.toggle('is-low', hp <= 30 && state.mode !== 'win');
  els.game.classList.toggle('is-low-health', hp <= 30 && state.mode === 'playing');
  els.girlSvg.classList.toggle('is-sick', hp <= 42 && state.mode !== 'win');

  let label = 'Боевой настрой';
  let tone = 'is-good';
  if (hp <= 30) { label = 'Совсем расклеилась!'; tone = 'is-warn'; }
  else if (hp <= 55) { label = 'Простуда подступает'; tone = 'is-warn'; }
  else if (hp < 85) { label = 'Держится молодцом'; tone = ''; }
  els.stateChip.textContent = label;
  els.stateChip.classList.toggle('is-warn', tone === 'is-warn');
  els.stateChip.classList.toggle('is-good', tone === 'is-good');

  const active = state.vitaminTime > 0.001;
  els.vitaminChip.hidden = !active;
  if (active) els.vitaminTime.textContent = String(Math.max(1, Math.ceil(state.vitaminTime)));
  els.girlBob.classList.toggle('has-vitamin', active && state.mode !== 'lose' && state.mode !== 'intro');
  if (els.multText) els.multText.textContent = '×' + fmtMult(state.round ? state.round.hitMult : 1);
}

/* ---------- Баннер фазы ---------- */
let bannerSeq = 0;
function showBanner(kicker, title, tone) {
  els.phaseKicker.textContent = kicker;
  els.phaseTitle.textContent = title;
  els.phaseBanner.classList.remove('is-show', 'is-danger', 'is-good', 'is-fight');
  if (tone === 'danger') els.phaseBanner.classList.add('is-danger');
  if (tone === 'good') els.phaseBanner.classList.add('is-good');
  if (tone === 'fight') els.phaseBanner.classList.add('is-fight');
  void els.phaseBanner.offsetWidth;
  els.phaseBanner.classList.add('is-show');
  const seq = ++bannerSeq;
  later(() => {
    if (seq === bannerSeq) els.phaseBanner.classList.remove('is-show');
  }, tone === 'fight' ? 1550 : 1950);
}

/* ---------- Финишный баннер K.O. ---------- */
function showKo(win, reason) {
  if (!els.koBanner) return;
  els.koKicker.textContent = win ? 'финиш' : (reason === 'time' ? 'время вышло' : 'поражение');
  els.koTitle.textContent = win ? 'K.O.' : 'ПОРАЖЕНИЕ';
  els.koSub.textContent = win
    ? 'Вирус повержен — Новый год спасён!'
    : (reason === 'time' ? 'Полночь наступила…' : 'Простуда одолела…');
  els.koBanner.classList.remove('is-show', 'is-lose');
  if (!win) els.koBanner.classList.add('is-lose');
  void els.koBanner.offsetWidth;
  els.koBanner.classList.add('is-show');
  els.game.classList.remove('is-ko', 'is-ko-lose');
  els.game.classList.add(win ? 'is-ko' : 'is-ko-lose');
  later(() => {
    els.koBanner.classList.remove('is-show', 'is-lose');
    els.game.classList.remove('is-ko', 'is-ko-lose');
  }, win ? 1450 : 880);
}

function setPhase(num, announce) {
  if (num === state.phase) return;
  state.phase = num;
  els.virusActor.classList.remove('phase-2', 'phase-3');
  if (num >= 2) els.virusActor.classList.add('phase-' + num);
  els.bossPanel.dataset.phase = String(num);
  els.phaseLabel.textContent = phaseCfg(num).label;
  if (!announce || state.mode !== 'playing') return;
  const second = num === 2;
  showBanner(second ? 'Фаза 2' : 'Фаза 3', second ? 'Вирус злится!' : 'Последний рывок!', second ? '' : 'danger');
  say('virus', second
    ? pick(['Ха! Сейчас как зачихаю!', 'Вирус злится — берегись!'])
    : pick(['А-а-апчхи! Я так просто не сдамся!', 'Последний рывок! Чих-чих!']), 1900);
  Sound.phase();
  const v = getVirusAnchor();
  spawnRing(v.x, v.y, second ? '#ff9f6a' : '#ff6b7d', { size: 40, grow: 225, life: 0.56, width: 6 });
  emit(v.x, v.y, {
    count: 16,
    colors: second ? ['#ffd35c', '#ff8a5c', '#fff3d0'] : ['#ff6b7d', '#ffd35c', '#fff3d0'],
    speedMin: 110, speedMax: 435, sizeMin: 2, sizeMax: 5,
    lifeMin: 0.4, lifeMax: 0.82, g: 260, drag: 1.6, jitter: 20
  });
  if (!state.winding) state.attackTimer = Math.min(state.attackTimer, CONFIG.windup + 0.8);
  state.buffTimer = Math.min(state.buffTimer, 1.35);
}

/* ============================================================
   Падающие бафы
   ============================================================ */
function computeBuffPath() {
  const g = getGirlAnchor();
  const br = els.bossPanel.getBoundingClientRect();
  const startY = clamp(br.bottom + 26, 72, view.h * 0.34);
  const targetY = clamp(g.rect.top + g.h * (0.55 + rand(-0.03, 0.06)), 180, view.h - 120);
  const targetX = clamp(g.x + rand(-g.w * 0.17, g.w * 0.19), 50, view.w - 50);
  const startX = clamp(g.x + rand(-g.w * 1.05, g.w * 1.05), 88, view.w - 88);
  return { startX, startY: Math.min(startY, targetY - 140), targetX, targetY };
}

function positionBuff(buff, rot) {
  buff.el.style.transform = 'translate3d(' + (buff.x - buff.half).toFixed(1) + 'px,'
    + (buff.y - buff.half).toFixed(1) + 'px,0) rotate(' + (rot || 0).toFixed(2) + 'deg)';
}

function spawnBuff() {
  if (state.mode !== 'playing') return;
  let type = state.lastBuffType === 'tea' ? 'vit' : 'tea';
  if (type === 'vit' && state.hp <= 50) {
    const chance = state.hp <= 32 ? 0.85 : 0.62;
    if (state.lastBuffType !== 'tea' || Math.random() < chance) type = 'tea';
  }
  const tpl = type === 'vit' ? els.tplVitamin : els.tplTea;
  if (!tpl) return;
  const node = tpl.content.firstElementChild.cloneNode(true);
  const path = computeBuffPath();
  els.buffsLayer.appendChild(node);
  const half = node.offsetWidth / 2 || 40;
  const buff = {
    id: ++state.buffSeq,
    type,
    el: node,
    x: path.startX, y: path.startY,
    half,
    startX: path.startX, startY: path.startY,
    targetX: path.targetX, targetY: path.targetY,
    born: state.gameTime,
    dur: CONFIG.buffFallTime * (type === 'tea' ? 1.05 : 1) * (state.phase === 3 ? 0.93 : 1),
    phase: rand(0, TAU),
    sway: rand(9, 21),
    collected: false
  };
  positionBuff(buff, 0);
  node.addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    collectBuff(buff, false);
  });
  node.addEventListener('click', (ev) => {
    ev.preventDefault();
    collectBuff(buff, false);
  });
  state.buffs.push(buff);
  state.lastBuffType = type;
  Sound.buffSpawn();
}

function updateBuffs() {
  const list = state.buffs.slice();
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (b.collected) continue;
    const p = (state.gameTime - b.born) / b.dur;
    if (p >= 1) {
      b.x = b.targetX;
      b.y = b.targetY;
      collectBuff(b, true);
      continue;
    }
    const e = p * p * (3 - 2 * p);
    b.x = lerp(b.startX, b.targetX, e) + Math.sin(p * TAU * 1.15 + b.phase) * b.sway * (1 - p * 0.62);
    b.y = lerp(b.startY, b.targetY, Math.pow(p, 1.08));
    positionBuff(b, Math.sin(p * TAU * 2 + b.phase) * 7);
  }
}

function collectBuff(buff, auto) {
  if (buff.collected || state.mode !== 'playing') return;
  buff.collected = true;
  const idx = state.buffs.indexOf(buff);
  if (idx >= 0) state.buffs.splice(idx, 1);
  const el = buff.el;
  el.classList.add('is-collected');
  later(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 300);

  const g = getGirlAnchor();
  state.buffsCaught++;
  fxCollect(buff.type, buff.x, buff.y, g.x, g.headY + 42);

  if (buff.type === 'vit') {
    state.vitaminCaught++;
    const wasActive = state.vitaminTime > 0;
    const beforeVit = state.vitaminTime;
    state.vitaminTime = wasActive
      ? Math.min(state.round.vitMax, state.vitaminTime + CONFIG.vitaminExtend)
      : state.round.vitDuration;
    const extended = state.vitaminTime - beforeVit > 0.05;
    addScore(120);
    floatText(wasActive && extended ? 'Витаминка! Ещё +3,5 с' : 'Витаминка! Урон ×2', g.x, g.headY - 4, 'float-text--vit');
    say('girl', wasActive ? 'Ещё витаминок! Урон ×2!' : 'Витаминка! Теперь урон ×2!', 1300);
    Sound.vitamin();
  } else {
    state.teaCaught++;
    const before = state.hp;
    const heal = state.round ? state.round.teaHeal : CONFIG.teaHeal;
    state.hp = Math.min(CONFIG.heroMax, state.hp + heal);
    const healed = Math.round(state.hp - before);
    addScore(100);
    if (healed > 0) {
      floatText('+' + healed + ' иммунитета', g.x, g.headY - 4, 'float-text--tea');
      say('girl', 'Какой тёплый лимонный чай!', 1400);
    } else {
      floatText('Иммунитет полный! +очки', g.x, g.headY - 4, 'float-text--tea');
      say('girl', 'Ещё чаю — для настроения!', 1400);
    }
    els.girlBob.classList.add('has-tea');
    later(() => els.girlBob.classList.remove('has-tea'), 950);
    Sound.tea();
  }
  updateHeroUI();
  els.live.textContent = buff.type === 'vit' ? 'Витаминка поймана: урон удвоен.' : 'Лимонный чай пойман: иммунитет укреплён.';
}

function fadeBuffs() {
  const list = state.buffs.slice();
  state.buffs.length = 0;
  list.forEach((b) => {
    b.collected = true;
    if (b.el) {
      b.el.classList.add('is-collected');
      const el = b.el;
      later(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }
  });
}

function tickVitamin(dt) {
  if (state.vitaminTime <= 0) return;
  const beforeSec = Math.ceil(state.vitaminTime);
  state.vitaminTime = Math.max(0, state.vitaminTime - dt);
  const nowSec = Math.ceil(state.vitaminTime);
  if (state.vitaminTime <= 0) {
    state.vitaminTime = 0;
    updateHeroUI();
  } else if (nowSec !== beforeSec) {
    updateHeroUI();
  }
}

function updateBuffSpawning(dt) {
  state.buffTimer -= dt;
  if (state.buffTimer > 0) return;
  if (state.buffs.length < 2) {
    spawnBuff();
    const range = phaseCfg().buffEvery;
    state.buffTimer = rand(range[0], range[1]);
  } else {
    state.buffTimer = 0.5;
  }
}

/* ============================================================
   Снаряд вируса («апчхи»)
   ============================================================ */
function launchSneeze() {
  const v = getVirusAnchor();
  const g = getGirlAnchor();
  const targetX = g.x + rand(-g.w * 0.07, g.w * 0.07);
  const targetY = g.rect.top + g.h * 0.41;
  const sx = v.mouthX, sy = v.mouthY;
  const arc = clamp(view.h * 0.16, 68, 150);
  state.projectiles.push({
    sx, sy,
    cx: (sx + targetX) / 2 + rand(-18, 18),
    cy: Math.min(sy, targetY) - arc,
    tx: targetX, ty: targetY,
    t: 0,
    dur: state.phase === 3 ? 0.86 : state.phase === 2 ? 0.96 : 1.06,
    radius: 18,
    wobble: rand(11, 18),
    seed: rand(0, TAU),
    trail: 0,
    damage: phaseCfg().damage
  });
  emit(sx, sy, {
    count: 10, colors: ['#c9ff64', '#b487ff', '#e9d4ff', '#9dffa8'],
    angle: rand(0.15, 0.45) + Math.PI * 0.85, spread: 0.85,
    speedMin: 80, speedMax: 240, sizeMin: 2.2, sizeMax: 5,
    lifeMin: 0.3, lifeMax: 0.55, g: 160, drag: 2, jitter: 4
  });
  Sound.sneeze();
  say('virus', pick(['АПЧХИ!', 'Кхе-кхе! Апчхи!', 'Лови подарочек!']), 950);
}

function projectilePos(p, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p.sx + 2 * mt * t * p.cx + t * t * p.tx,
    y: mt * mt * p.sy + 2 * mt * t * p.cy + t * t * p.ty
      + Math.sin(t * Math.PI * 3.1 + p.seed) * p.wobble * Math.sin(t * Math.PI)
  };
}

function updateProjectiles(dt) {
  const list = state.projectiles;
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.t += dt / p.dur;
    if (p.t >= 1) {
      list.splice(i, 1);
      sneezeHit(p);
      if (state.mode !== 'playing') return;
      continue;
    }
    p.trail -= dt;
    if (p.trail <= 0) {
      p.trail = REDUCED_MOTION ? 0.11 : 0.045;
      const pos = projectilePos(p, p.t);
      const life = rand(0.28, 0.5);
      addParticle({
        kind: 'dot', x: pos.x + rand(-6, 6), y: pos.y + rand(-6, 6),
        vx: rand(-28, 28), vy: rand(-40, 8), g: 40, drag: 1.1,
        life, size: rand(2.4, 5.2), color: pick(['#b6ff6a', '#9cff8a', '#cda8ff', '#e8ffb0']),
        alpha: 0.85
      });
    }
  }
}

function sneezeHit(p) {
  if (state.mode !== 'playing') return;
  const x = p.tx, y = p.ty;
  fxHurt(x, y);
  showHurtNumber(p.damage, x, y - 8);
  emit(x, y, {
    count: 8, colors: ['#b6ff6a', '#cda8ff', '#e8ffb0'],
    speedMin: 50, speedMax: 190, sizeMin: 2, sizeMax: 4.5,
    lifeMin: 0.3, lifeMax: 0.55, g: 300, drag: 1.8, jitter: 8
  });
  state.hp = Math.max(0, state.hp - p.damage);
  retrigger(els.girlSvg, 'is-hurt', 450);
  say('girl', pick(['Ой! Апчхи!', 'Бр-р, холодно!', 'Кажется, я чихаю…', 'Ну и вирус!']), 1250);
  Sound.hurt();
  updateHeroUI();
  els.live.textContent = 'Вирус атакует: иммунитет ' + Math.round(state.hp) + '%.';
  if (state.hp <= 0) loseGame('immunity');
}

function drawProjectiles(ctx) {
  if (!state.projectiles.length) return;
  const now = performance.now() / 1000;
  for (let i = 0; i < state.projectiles.length; i++) {
    const p = state.projectiles[i];
    const pos = projectilePos(p, clamp(p.t, 0, 1));
    const pulse = Math.sin(now * 8 + p.seed) * 1.4;
    const R = p.radius + pulse;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 6; k >= 1; k--) {
      const tk = p.t - k * 0.038;
      if (tk < 0) continue;
      const tp = projectilePos(p, tk);
      ctx.globalAlpha = 0.17 * (1 - k / 8);
      ctx.fillStyle = k < 3 ? '#c9ff64' : '#9d6bff';
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, Math.max(2, R * (0.86 - k * 0.085)), 0, TAU);
      ctx.fill();
    }
    const grad = ctx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, R * 2.4);
    grad.addColorStop(0, 'rgba(255,255,226,0.98)');
    grad.addColorStop(0.3, 'rgba(194,255,102,0.95)');
    grad.addColorStop(0.58, 'rgba(138,84,255,0.55)');
    grad.addColorStop(1, 'rgba(110,55,255,0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, R * 2.4, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.save();
    for (let k = 0; k < 5; k++) {
      const a = p.seed + k * 1.2566 + p.t * 8.5;
      const rr = R * 0.92;
      const gx = pos.x + Math.cos(a) * rr;
      const gy = pos.y + Math.sin(a) * rr * 0.86;
      ctx.fillStyle = k % 2 ? '#c9ff64' : '#c59bff';
      ctx.beginPath();
      ctx.arc(gx, gy, 4.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.arc(gx - 1.3, gy - 1.3, 1.3, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#fbffdf';
    ctx.beginPath();
    ctx.arc(pos.x - 1, pos.y - 1, R * 0.32, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

/* ============================================================
   Бой: атака, комбо, ход времени
   ============================================================ */
function updateComboUI(pop) {
  const show = state.combo >= 2 && state.mode === 'playing';
  els.comboBadge.classList.toggle('is-show', show);
  if (!show) {
    els.comboBadge.classList.remove('is-hot', 'is-blaze');
    return;
  }
  els.comboNum.textContent = state.combo > 99 ? '99+' : String(state.combo);
  els.comboBadge.classList.toggle('is-hot', state.combo >= 8 && state.combo < 16);
  els.comboBadge.classList.toggle('is-blaze', state.combo >= 16);
  if (pop) {
    els.comboBadge.classList.remove('is-pop');
    void els.comboBadge.offsetWidth;
    els.comboBadge.classList.add('is-pop');
    later(() => els.comboBadge.classList.remove('is-pop'), 190);
  }
}

function updateComboWindow() {
  if (state.combo > 0 && state.gameTime - state.lastHitAt > CONFIG.comboWindow) {
    state.combo = 0;
    updateComboUI(false);
  }
}

function clearMoveState() {
  state.moveSeq++;
  state.calloutUntil = 0;
  if (els.girlSvg) els.girlSvg.classList.remove(...MOVE_CLASSES);
  if (els.girlActor) els.girlActor.classList.remove('is-striking', 'is-spinning');
  if (els.virusActor) els.virusActor.classList.remove('is-smash');
  if (els.moveCallout) els.moveCallout.classList.remove('is-show', 'is-heavy', 'is-spin');
}

function playMove(move, moveIndex) {
  const svg = els.girlSvg;
  if (!svg) return;
  const seq = ++state.moveSeq;
  svg.classList.remove(...MOVE_CLASSES);
  void svg.offsetWidth;
  svg.classList.add('is-move-' + move.id);
  if (moveIndex % 2 === 1) svg.classList.add('is-move-alt');
  els.girlActor.classList.add('is-striking');
  els.girlActor.classList.toggle('is-spinning', move.id === 'spin');
  // Реплика героини уступает место крику приёма
  if (els.girlBubble) {
    bubbleSeq.girl++;
    els.girlBubble.classList.remove('is-show');
  }

  later(() => {
    if (seq !== state.moveSeq) return;
    svg.classList.remove(...MOVE_CLASSES);
    els.girlActor.classList.remove('is-striking', 'is-spinning');
  }, move.ms + 40);

  // Клич приёма в духе файтинга
  if (els.moveCallout) {
    els.moveName.textContent = move.name;
    els.moveSub.textContent = move.sub;
    els.moveCallout.classList.remove('is-show', 'is-heavy', 'is-spin');
    if (move.heavy) els.moveCallout.classList.add('is-heavy');
    if (move.id === 'spin') els.moveCallout.classList.add('is-spin');
    void els.moveCallout.offsetWidth;
    els.moveCallout.classList.add('is-show');
    state.calloutUntil = performance.now() + move.ms + 420;
    later(() => {
      if (seq !== state.moveSeq) return;
      els.moveCallout.classList.remove('is-show', 'is-heavy', 'is-spin');
      state.calloutUntil = 0;
    }, move.ms + 420);
  }

  // Тяжёлые приёмы сильнее встряхивают вирус
  if (move.heavy) retrigger(els.virusActor, 'is-smash', 380);

  // Дуги и искры для ударов с ноги и вертушки
  const g = getGirlAnchor();
  if (move.id === 'kick' || move.id === 'spin') {
    const spin = move.id === 'spin';
    spawnRing(g.kickX, g.kickY, spin ? '#ffe39a' : '#ffcf5c', {
      size: spin ? 22 : 13, grow: spin ? 200 : 124, life: spin ? 0.48 : 0.34, width: spin ? 7 : 4.5
    });
    if (spin) {
      spawnRing(g.x, g.bodyY, '#ff4d5e', { size: 28, grow: 250, life: 0.46, width: 6 });
      spawnRing(g.x, g.bodyY, '#ffe39a', { size: 12, grow: 180, life: 0.4, width: 3 });
      emit(g.x, g.bodyY, {
        count: REDUCED_MOTION ? 8 : 20,
        colors: ['#ffcf5c', '#ff4d5e', '#fff3d0', '#ff9a3c'],
        speedMin: 140, speedMax: 470, sizeMin: 2, sizeMax: 5.4,
        lifeMin: 0.3, lifeMax: 0.64, g: 150, drag: 1.8, jitter: 16
      });
    }
  } else if (move.id === 'upper') {
    spawnRing(g.orbX, g.orbY - g.h * 0.14, '#ffcf5c', { size: 10, grow: 104, life: 0.34, width: 4.5 });
  }
}

function attack() {
  if (state.mode !== 'playing') return;
  const moveIndex = state.moveIndex++;
  const move = MOVE_CHAIN[moveIndex % MOVE_CHAIN.length];
  state.hits++;
  if (state.gameTime - state.lastHitAt <= CONFIG.comboWindow) state.combo++;
  else state.combo = 1;
  state.lastHitAt = state.gameTime;
  if (state.combo > state.maxCombo) state.maxCombo = state.combo;

  const comboMult = 1 + Math.min(CONFIG.comboBonusMax, (state.combo - 1) * CONFIG.comboStep);
  const vitActive = state.vitaminTime > 0;
  const crit = Math.random() < state.round.critChance;
  let dmg = CONFIG.baseDamage * state.round.hitMult * comboMult;
  if (vitActive) dmg *= CONFIG.vitaminMult;
  if (crit) dmg *= CONFIG.critMult;
  dmg = Math.max(1, Math.round(dmg));

  const actual = Math.min(dmg, state.bossHp);
  state.bossHp = Math.max(0, state.bossHp - dmg);
  state.damageDealt += actual;
  if (crit) state.crits++;
  addScore(actual);

  // Визуал и звук удара
  const v = getVirusAnchor();
  const g = getGirlAnchor();
  const hx = v.hitX + rand(-15, 15);
  const hy = v.hitY + rand(-17, 17);
  showDamage(dmg, crit, vitActive);
  fxHit(hx, hy, crit, vitActive);
  const footMove = move.id === 'kick' || move.id === 'spin';
  fxAttackTrail(footMove ? g.kickX : g.orbX, footMove ? g.kickY : g.orbY, hx, hy, crit, vitActive);
  playMove(move, moveIndex);
  if (!state.winding) retrigger(els.virusBtn, 'is-hit', 150);
  Sound.hit(state.combo, crit, vitActive);

  updateComboUI(true);
  if (state.combo === 10) say('girl', 'Получай, вирус!', 1100);
  else if (state.combo === 20) say('girl', 'Вот тебе новогодний удар!', 1200);
  else if (state.combo === 35) say('girl', 'Почти победа!', 1100);

  if (state.bossHp <= 0) {
    updateBossUI();
    winGame();
    return;
  }
  const pct = (state.bossHp / state.bossMax) * 100;
  const nextPhase = pct > 66 ? 1 : pct > 33 ? 2 : 3;
  if (nextPhase > state.phase) setPhase(nextPhase, true);
  updateBossUI();
}

function updateBattle(dt) {
  const limit = state.round.timeLimit;
  state.gameTime += dt;
  updateTimerUI();
  if (state.gameTime >= limit) {
    state.gameTime = limit;
    updateTimerUI();
    updateClockForBattle();
    loseGame('time');
    return;
  }

  // тиканье последних 10 секунд
  const left = limit - state.gameTime;
  if (left <= 10 && left > 0) {
    const sec = Math.ceil(left);
    if (state.tickSecond !== sec) {
      state.tickSecond = sec;
      Sound.tick(sec <= 5);
    }
  } else {
    state.tickSecond = null;
  }

  updateClockForBattle();
  updateComboWindow();
  tickVitamin(dt);
  updateBuffSpawning(dt);
  updateBuffs();
  if (state.mode !== 'playing') return;

  // Атака вируса
  state.attackTimer -= dt;
  if (!state.winding && state.attackTimer <= CONFIG.windup && state.attackTimer > 0) {
    state.winding = true;
    retrigger(els.virusBtn, 'is-windup', 650);
    say('virus', pick(['А-а-а…', 'Кхе-кхе…', 'А-а-апчхи готовится!', 'Чих-чих…']), 850);
    Sound.charge();
  }
  if (state.attackTimer <= 0) {
    state.winding = false;
    els.virusBtn.classList.remove('is-windup');
    launchSneeze();
    const range = phaseCfg().attackEvery;
    state.attackTimer = rand(range[0], range[1]);
  }

  updateProjectiles(dt);
}

/* ============================================================
   Победа, поражение и итоги
   ============================================================ */
let overlaySeq = 0;

function commitBest() {
  state.newRecord = state.score > state.prevBest && state.score > 0;
  if (state.score > bestScore) {
    bestScore = state.score;
    saveBest(bestScore);
  }
}

function rankForWin() {
  const ratio = state.score / Math.max(1, state.bossMax);
  if (ratio >= 6600 / 3600) return 'Легенда Нового года';
  if (ratio >= 6100 / 3600) return 'Гроза вирусов';
  if (ratio >= 5550 / 3600) return 'Зимняя героиня';
  return 'Стойкий боец';
}

function rankForLose() {
  const pct = (state.bossHp / state.bossMax) * 100;
  if (state.loseReason === 'immunity') {
    if (pct <= 20) return 'Ещё чуть-чуть!';
    if (pct <= 50) return 'Боевой настрой';
    return 'Срочно чай и отдых';
  }
  if (pct <= 15) return 'На волоске от победы!';
  if (pct <= 40) return 'Настойчивый боец';
  if (pct <= 70) return 'Разогрелась — и в бой!';
  return 'Начало положено';
}

function winGame() {
  if (state.mode !== 'playing') return;
  state.mode = 'win';
  state.winTime = state.gameTime;
  state.timeLeft = Math.max(0, state.round.timeLimit - state.gameTime);
  state.hpAtWin = state.hp;
  state.winBonus = Math.round(state.timeLeft * 25 + state.hpAtWin * 8 + 300);
  addScore(state.winBonus);

  // Монеты, открытие следующего уровня и сохранение прогресса
  const lv = levelByNum(state.level);
  const firstClear = !profile.won[lv.num];
  const baseCoins = firstClear ? lv.reward : Math.ceil(lv.reward * CONFIG.replayRewardRate);
  const extraCoins = Math.ceil(state.timeLeft) + Math.round(state.hpAtWin * 0.4);
  state.coinsEarned = baseCoins + extraCoins;
  profile.coins += state.coinsEarned;
  profile.won[lv.num] = true;
  state.unlockLevel = 0;
  if (firstClear && lv.num < LEVELS.length && profile.unlocked <= lv.num) {
    profile.unlocked = lv.num + 1;
    state.unlockLevel = lv.num + 1;
    profile.selected = profile.unlocked;
  }
  saveProfile();

  const v = getVirusAnchor();
  state.bossHp = 0;
  state.winding = false;
  state.combo = 0;
  state.vitaminTime = 0;
  state.hp = CONFIG.heroMax; // вирус побеждён — девочка снова здорова!
  state.projectiles.length = 0;

  els.game.dataset.state = 'win';
  els.game.classList.add('is-win');
  els.game.classList.remove('is-low-health');

  clearMoveState();
  els.virusBtn.classList.remove('is-windup', 'is-hit');
  els.virusBtn.disabled = true;
  els.virusActor.classList.remove('is-smash');
  els.virusActor.classList.add('is-dead');

  els.girlActor.classList.remove('is-lose', 'is-striking', 'is-spinning');
  els.girlActor.classList.add('is-win');
  els.girlSvg.classList.remove('is-hurt', 'is-attack', ...MOVE_CLASSES);
  els.girlSvg.classList.add('is-win');
  els.girlBob.classList.remove('has-tea');

  els.phaseBanner.classList.remove('is-show', 'is-fight');
  els.hintPill.classList.remove('is-show');
  els.comboBadge.classList.remove('is-show', 'is-pop', 'is-hot', 'is-blaze');
  els.clockPill.classList.remove('is-urgent');
  els.timerText.textContent = '00:00';
  els.bossFill.style.width = '0%';
  els.bossBar.setAttribute('aria-valuenow', '0');
  els.bossHpText.textContent = '0 / ' + fmtInt(state.bossMax);
  els.bossPanel.dataset.phase = 'win';
  els.phaseLabel.textContent = 'Побеждён!';
  updateHeroUI();
  els.stateChip.textContent = 'Вирус побеждён!';
  els.stateChip.classList.remove('is-warn');
  els.stateChip.classList.add('is-good');
  els.heroPanel.classList.remove('is-mid', 'is-low');

  fadeBuffs();
  hideBubbles();
  later(() => say('girl', 'Ура! Я снова здорова!', 2700), 420);

  Sound.stopMusic();
  Sound.win();
  startClockSpinToMidnight();
  fxDefeat(v.x, v.y);
  showKo(true);
  state.celebration = { time: 0, duration: 9.5, fireworkTimer: 0.16, confettiTimer: 0.25 };

  commitBest();
  els.live.textContent = 'Нокаут! Вирус побеждён, девочка снова здорова. С Новым годом!';

  const seq = ++overlaySeq;
  later(() => {
    if (state.mode === 'win' && seq === overlaySeq) showResult(true);
  }, CONFIG.winOverlayDelay);
}

function loseGame(reason) {
  if (state.mode !== 'playing') return;
  state.mode = 'lose';
  state.loseReason = reason;
  state.coinsEarned = 0;
  state.unlockLevel = 0;
  if (reason === 'time') state.gameTime = state.round.timeLimit;
  state.timeLeft = Math.max(0, state.round.timeLimit - state.gameTime);
  state.winding = false;
  state.combo = 0;
  state.vitaminTime = 0;
  state.celebration = null;
  state.projectiles.length = 0;
  state.moveIndex = 0;
  clearMoveState();

  els.game.dataset.state = 'lose';
  els.game.classList.remove('is-win', 'is-low-health');
  els.virusBtn.classList.remove('is-windup', 'is-hit');
  els.virusBtn.disabled = true;
  els.virusActor.classList.remove('is-smash');
  els.girlActor.classList.remove('is-win', 'is-striking', 'is-spinning');
  els.girlActor.classList.add('is-lose');
  els.girlSvg.classList.remove('is-win', 'is-attack', 'is-hurt', 'is-sick', ...MOVE_CLASSES);
  hideBubbles();

  els.phaseBanner.classList.remove('is-show', 'is-fight');
  els.hintPill.classList.remove('is-show');
  els.comboBadge.classList.remove('is-show', 'is-pop', 'is-hot', 'is-blaze');
  els.clockPill.classList.remove('is-urgent');
  if (reason === 'time') {
    els.timerText.textContent = '00:00';
    updateClockForBattle();
  } else {
    updateTimerUI();
  }

  updateHeroUI();
  els.stateChip.textContent = reason === 'time' ? 'Не успела до полуночи' : 'Простуда одолела';
  els.stateChip.classList.remove('is-good');
  els.stateChip.classList.add('is-warn');

  fadeBuffs();
  Sound.stopMusic();
  Sound.lose();
  addFlash('#5a7dff', 0.1, 0.45);
  showKo(false, reason);

  if (reason === 'time') {
    els.live.textContent = 'Полночь наступила, а вирус не побеждён. Попробуй ещё раз!';
    later(() => say('virus', 'Ха-ха! Куранты бьют, а я всё ещё здесь!', 2100), 120);
    later(() => say('girl', 'Ой, уже полночь…', 2100), 260);
  } else {
    els.live.textContent = 'Иммунитет на нуле. Вирус одолел девочку — попробуй ещё раз!';
    later(() => say('virus', 'Ха-ха! Я победил!', 2000), 120);
    later(() => say('girl', 'Кажется, я совсем заболела…', 2000), 260);
  }

  commitBest();
  const seq = ++overlaySeq;
  later(() => {
    if (state.mode === 'lose' && seq === overlaySeq) showResult(false);
  }, CONFIG.loseOverlayDelay);
}

function showResult(win) {
  els.resultOverlay.hidden = false;
  els.resultOverlay.classList.remove('is-open');
  els.resultOverlay.classList.toggle('is-lose', !win);
  els.resultCard.classList.toggle('is-lose', !win);
  if (els.resultBadgeUse) els.resultBadgeUse.setAttribute('href', win ? '#ico-dragon' : '#ico-heart');

  const lv = levelByNum(state.level);
  const limit = state.round.timeLimit;
  els.statScore.textContent = fmtInt(state.score);
  els.statTime.textContent = fmtBattleTime(win ? state.winTime : Math.min(state.gameTime, limit));
  els.statCombo.textContent = '×' + Math.max(1, state.maxCombo);
  els.statBuffs.textContent = String(state.buffsCaught);

  if (win) {
    const final = state.level >= LEVELS.length;
    els.resultRibbon.textContent = final ? 'Финал пройден!' : 'Победа!';
    els.resultEyebrow.textContent = 'Уровень ' + state.level + ' · куранты бьют · 00:00';
    els.resultTitle.textContent = 'С Новым годом!';
    els.resultLead.textContent = final
      ? 'Главный вирус «Простуда» побеждён — все 6 уровней пройдены!'
      : 'Уровень ' + state.level + ' пройден — вирус «Простуда» побеждён!';
    els.statRank.textContent = rankForWin();
    els.recoveredChip.hidden = false;
    els.recoveredChip.textContent = 'Иммунитет ' + Math.round(state.hp) + '% · Здорова!';
    els.newRecord.hidden = !state.newRecord;

    els.resultReward.hidden = false;
    els.statCoins.textContent = '+' + fmtInt(state.coinsEarned);
    if (state.unlockLevel) {
      const next = levelByNum(state.unlockLevel);
      els.unlockNote.hidden = false;
      els.unlockNote.textContent = 'Открыт уровень ' + next.num + ' · ' + next.name;
    } else if (final) {
      els.unlockNote.hidden = false;
      els.unlockNote.textContent = 'Все 6 уровней пройдены!';
    } else {
      els.unlockNote.hidden = true;
    }

    const hasNext = state.level < LEVELS.length;
    els.nextLevelBtn.hidden = !hasNext;
    if (hasNext) els.nextLevelBtn.querySelector('span').textContent = 'Уровень ' + (state.level + 1);
    els.againBtn.classList.toggle('btn-main', !hasNext);
    els.againBtn.classList.toggle('btn-ghost', hasNext);
    els.againBtn.querySelector('span').textContent = hasNext ? 'Ещё раз' : 'Играть ещё';
  } else {
    const byTime = state.loseReason === 'time';
    els.resultReward.hidden = true;
    els.unlockNote.hidden = true;
    els.nextLevelBtn.hidden = true;
    els.againBtn.classList.add('btn-main');
    els.againBtn.classList.remove('btn-ghost');
    els.resultRibbon.textContent = byTime ? 'Полночь наступила' : 'Простуда одолела';
    els.resultEyebrow.textContent = 'Уровень ' + state.level + (byTime ? ' · 00:00 · без победы' : ' · иммунитет 0%');
    els.resultTitle.textContent = byTime ? 'Не успела…' : 'Вирус победил… пока';
    els.resultLead.textContent = byTime
      ? 'Куранты бьют, а вирус всё ещё здесь. Тапай быстрее, лови витаминки и загляни в магазин!'
      : 'Девочка совсем расклеилась. Лови лимонный чай и витаминки — или прокачай иммунитет в магазине!';
    els.statRank.textContent = rankForLose();
    els.recoveredChip.hidden = true;
    els.newRecord.hidden = true;
    els.againBtn.querySelector('span').textContent = 'Попробовать ещё';
  }

  void els.resultOverlay.offsetWidth;
  els.resultOverlay.classList.add('is-open');
  const focusBtn = (win && state.level < LEVELS.length) ? els.nextLevelBtn : els.againBtn;
  later(() => {
    if (els.resultOverlay.hidden) return;
    try { focusBtn.focus({ preventScroll: true }); } catch (e) { focusBtn.focus(); }
  }, 90);
}

/* ============================================================
   Меню: уровни, магазин, прогресс
   ============================================================ */
let menuTab = 'levels';
let toastTimer = null;

function showMenuToast(text) {
  if (!els.menuToast) return;
  els.menuToast.textContent = text;
  els.menuToast.classList.remove('is-show');
  void els.menuToast.offsetWidth;
  els.menuToast.classList.add('is-show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastTimer = null;
    if (els.menuToast) els.menuToast.classList.remove('is-show');
  }, 2300);
}

function updateMenuCoins() {
  const txt = fmtInt(profile.coins);
  if (els.introCoins) els.introCoins.textContent = txt;
  if (els.shopCoins) els.shopCoins.textContent = txt;
  if (els.shopTabCoins) els.shopTabCoins.textContent = txt;
}

function switchMenuTab(tab, focusTab) {
  menuTab = tab === 'shop' ? 'shop' : 'levels';
  const isShop = menuTab === 'shop';
  if (els.tabLevels) {
    els.tabLevels.classList.toggle('is-active', !isShop);
    els.tabLevels.setAttribute('aria-selected', String(!isShop));
    els.tabLevels.tabIndex = isShop ? -1 : 0;
  }
  if (els.tabShop) {
    els.tabShop.classList.toggle('is-active', isShop);
    els.tabShop.setAttribute('aria-selected', String(isShop));
    els.tabShop.tabIndex = isShop ? 0 : -1;
  }
  if (els.panelLevels) els.panelLevels.hidden = isShop;
  if (els.panelShop) els.panelShop.hidden = !isShop;
  if (els.startBtn) els.startBtn.hidden = isShop;
  if (focusTab) {
    const t = isShop ? els.tabShop : els.tabLevels;
    if (t) { try { t.focus({ preventScroll: true }); } catch (e) { /* ок */ } }
  }
}

function renderLevels(focusLevel) {
  const done = wonCount();
  if (els.levelsProgress) els.levelsProgress.textContent = done + ' / ' + LEVELS.length;
  const selNum = clamp(profile.selected, 1, profile.unlocked);
  els.levelGrid.innerHTML = LEVELS.map((lv) => {
    const unlocked = lv.num <= profile.unlocked;
    const isDone = !!profile.won[lv.num];
    const isSel = lv.num === selNum;
    const lvRound = computeRound(lv.num);
    const icon = !unlocked ? 'ico-lock' : isDone ? 'ico-check' : '';
    const cls = 'level-card' + (isSel ? ' is-selected' : '') + (unlocked ? '' : ' is-locked') + (isDone ? ' is-done' : '');
    const status = unlocked ? (isDone ? 'Пройден. ' : 'Открыт. ') : 'Закрыт. ';
    const tagline = unlocked ? lv.tagline : 'Пройди ур. ' + (lv.num - 1);
    return '<button class="' + cls + '" type="button" data-level="' + lv.num + '" aria-pressed="' + isSel + '"'
      + (unlocked ? '' : ' aria-disabled="true"')
      + ' aria-label="Уровень ' + lv.num + '. ' + lv.name + '. ' + status + 'Здоровье вируса ' + fmtInt(lvRound.bossHp)
      + ', время ' + lvRound.timeLimit + ' секунд, награда ' + lv.reward + ' монет.">'
      + '<span class="level-top"><span class="level-num">' + lv.num + '</span>'
      + '<span class="level-state">' + (icon ? '<svg viewBox="0 0 96 96" aria-hidden="true"><use href="#' + icon + '"/></svg>' : '') + '</span></span>'
      + '<span class="level-name">' + lv.name + '</span>'
      + '<span class="level-tag">' + tagline + '</span>'
      + '<span class="level-foot"><span class="level-meta">' + fmtInt(lvRound.bossHp) + ' HP · ' + lvRound.timeLimit + ' с</span>'
      + '<span class="level-reward"><svg viewBox="0 0 96 96" aria-hidden="true"><use href="#ico-coin"/></svg><b>+' + lv.reward + '</b></span></span>'
      + '</button>';
  }).join('');
  if (focusLevel) {
    const card = els.levelGrid.querySelector('.level-card[data-level="' + focusLevel + '"]');
    if (card) { try { card.focus({ preventScroll: true }); } catch (e) { /* ок */ } }
  }

  const sel = levelByNum(selNum);
  const sr = computeRound(sel.num);
  const shopPart = sr.shopHitBonus > 0
    ? 'уровень ×' + fmtMult(sr.levelHitMult) + ' + магазин +' + fmtMult(sr.shopHitBonus)
    : 'множитель уровня';
  els.levelSummary.innerHTML = 'Уровень ' + sel.num + ' · <b>' + sel.name + '</b>: урон <b>×' + fmtMult(sr.hitMult) + '</b>'
    + ' <span>(' + shopPart + ')</span>, здоровье вируса <b>' + fmtInt(sr.bossHp) + '</b>, время <b>' + sr.timeLimit + ' с</b>.';
  els.startBtn.querySelector('span').textContent = (profile.won[sel.num] ? 'Играть ещё' : 'Начать бой') + ' · Ур. ' + sel.num;
}

function renderShop() {
  updateMenuCoins();
  let anyOffer = false;
  els.shopList.innerHTML = SHOP.map((def) => {
    const lv = shopLv(def.id);
    const maxed = lv >= def.max;
    const cost = maxed ? 0 : def.costs[lv];
    const can = !maxed && profile.coins >= cost;
    if (can) anyOffer = true;
    const shortBy = maxed ? 0 : Math.max(0, cost - profile.coins);
    let pips = '';
    for (let i = 0; i < def.max; i++) pips += '<i class="' + (i < lv ? 'is-on' : '') + '"></i>';
    const now = lv > 0 ? ' · сейчас ' + def.effect(lv) : '';
    const costTxt = maxed ? 'Максимум' : '<span>Купить</span><b><svg viewBox="0 0 96 96" aria-hidden="true"><use href="#ico-coin"/></svg>' + fmtInt(cost) + '</b>';
    const label = maxed
      ? def.name + ': максимальный уровень'
      : 'Купить ' + def.name + ' за ' + cost + ' монет' + (can ? '' : ', не хватает ' + shortBy);
    return '<div class="shop-item' + (maxed ? ' is-maxed' : '') + (can ? ' is-affordable' : '') + '" data-item="' + def.id + '">'
      + '<span class="shop-ico"><svg viewBox="0 0 96 96" aria-hidden="true"><use href="#' + def.icon + '"/></svg></span>'
      + '<div class="shop-info"><div class="shop-name-row"><b>' + def.name + '</b><span class="shop-lv">ур. ' + lv + '/' + def.max + '</span></div>'
      + '<span class="shop-desc">' + def.desc + now + '</span>'
      + '<span class="shop-pips" aria-hidden="true">' + pips + '</span></div>'
      + '<button class="shop-buy" type="button" data-buy="' + def.id + '"' + (maxed || !can ? ' disabled' : '') + ' aria-label="' + label + '">' + costTxt + '</button>'
      + '</div>';
  }).join('');
  if (els.tabShop) els.tabShop.classList.toggle('has-offer', anyOffer);
}

function refreshMenu() {
  renderLevels(false);
  renderShop();
  refreshBestUI();
}

function selectLevel(num) {
  const n = clamp(parseInt(num, 10) || 1, 1, LEVELS.length);
  if (n > profile.unlocked) {
    showMenuToast('Уровень ' + n + ' закрыт — сначала победи на уровне ' + profile.unlocked + '!');
    Sound.deny();
    const card = els.levelGrid.querySelector('.level-card[data-level="' + n + '"]');
    if (card) {
      card.classList.remove('is-shake');
      void card.offsetWidth;
      card.classList.add('is-shake');
      setTimeout(() => card.classList.remove('is-shake'), 420);
    }
    return;
  }
  if (profile.selected !== n) {
    profile.selected = n;
    saveProfile();
  }
  Sound.click();
  renderLevels(true);
}

function buyUpgrade(id) {
  const def = shopDef(id);
  if (!def) return;
  const lv = shopLv(id);
  if (lv >= def.max) return;
  const cost = def.costs[lv];
  if (profile.coins < cost) {
    showMenuToast('Не хватает ' + fmtInt(cost - profile.coins) + ' монет — сыграй ещё!');
    Sound.deny();
    return;
  }
  profile.coins -= cost;
  profile.shop[id] = lv + 1;
  saveProfile();
  Sound.buy();
  renderShop();
  renderLevels(false);
  showMenuToast(def.name + ': уровень ' + (lv + 1) + '! Теперь ' + def.effect(lv + 1));
  const item = els.shopList.querySelector('.shop-item[data-item="' + id + '"]');
  const btn = item ? item.querySelector('.shop-buy') : null;
  if (btn && !btn.disabled) {
    try { btn.focus({ preventScroll: true }); } catch (e) { /* ок */ }
  } else if (els.tabShop) {
    try { els.tabShop.focus({ preventScroll: true }); } catch (e) { /* ок */ }
  }
}

function applyRoundConfig(num) {
  state.level = clamp(parseInt(num, 10) || 1, 1, LEVELS.length);
  state.round = computeRound(state.level);
  state.bossMax = state.round.bossHp;
  state.bossHp = state.round.bossHp;
  state.timeLeft = state.round.timeLimit;
}

function showMenu(tab) {
  clearLater();
  overlaySeq++;
  bubbleSeq.girl++;
  bubbleSeq.virus++;
  bannerSeq++;
  if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
  els.menuToast.classList.remove('is-show');

  els.resultOverlay.hidden = true;
  els.resultOverlay.classList.remove('is-open', 'is-lose');
  els.resultCard.classList.remove('is-lose');
  els.pauseOverlay.hidden = true;
  els.pauseOverlay.classList.remove('is-open');
  els.introOverlay.hidden = false;
  els.introOverlay.classList.add('is-open');
  els.introOverlay.style.display = '';

  els.buffsLayer.innerHTML = '';
  els.fxLayer.innerHTML = '';
  els.phaseBanner.classList.remove('is-show', 'is-danger', 'is-good', 'is-fight');
  els.hintPill.classList.remove('is-show');
  els.comboBadge.classList.remove('is-show', 'is-pop', 'is-hot', 'is-blaze');
  els.koBanner.classList.remove('is-show', 'is-lose');
  els.girlBubble.classList.remove('is-show');
  els.virusBubble.classList.remove('is-show');

  state.particles.length = 0;
  state.flashes.length = 0;
  state.projectiles.length = 0;
  state.buffs.length = 0;
  state.celebration = null;
  clockSpin = null;
  setClockAngles(CLOCK_START);

  state.mode = 'intro';
  applyRoundConfig(profile.selected);
  state.gameTime = 0;
  state.hp = CONFIG.heroMax;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.lastHitAt = -99;
  state.vitaminTime = 0;
  state.phase = 1;
  state.winding = false;
  state.tickSecond = null;
  state.loseReason = null;
  state.winBonus = 0;
  state.coinsEarned = 0;
  state.unlockLevel = 0;
  state.moveIndex = 0;
  clearMoveState();

  els.game.classList.remove('is-win', 'is-low-health', 'is-ko', 'is-ko-lose');
  els.game.dataset.state = 'intro';
  els.girlActor.classList.remove('is-win', 'is-lose', 'is-striking', 'is-spinning');
  els.girlSvg.classList.remove('is-win', 'is-attack', 'is-hurt', 'is-sick', ...MOVE_CLASSES);
  els.girlBob.classList.remove('has-vitamin', 'has-tea');
  els.virusActor.classList.remove('is-dead', 'is-smash', 'phase-2', 'phase-3');
  els.virusBtn.classList.remove('is-windup', 'is-hit');
  els.virusBtn.disabled = false;
  els.clockPill.classList.remove('is-urgent');
  els.heroPanel.classList.remove('is-mid', 'is-low');

  Sound.stopMusic();
  Sound.setPaused(false);

  updateScoreUI();
  updateBossUI();
  updateTimerUI();
  updateHeroUI();
  updateClockForBattle();

  switchMenuTab(tab || 'levels', false);
  refreshMenu();
  els.live.textContent = 'Главное меню. Выбери уровень или загляни в магазин.';
  const activeTab = menuTab === 'shop' ? els.tabShop : els.tabLevels;
  try { activeTab.focus({ preventScroll: true }); } catch (e) { /* ок */ }
}

/* ============================================================
   Сброс раунда, пауза, управление
   ============================================================ */
let lastKeyAttackTime = -9999;
let lastPointerAttackTime = -9999;
let lastTs = performance.now();

function refreshBestUI() {
  if (bestScore > 0) {
    els.bestChip.hidden = false;
    els.bestScore.textContent = fmtInt(bestScore);
  } else {
    els.bestChip.hidden = true;
  }
}

function syncMuteUI() {
  const m = Sound.isMuted();
  if (els.muteIcon) els.muteIcon.setAttribute('href', m ? '#ico-sound-off' : '#ico-sound-on');
  els.muteBtn.classList.toggle('is-muted', m);
  els.muteBtn.setAttribute('aria-label', m ? 'Включить звук' : 'Выключить звук');
  els.muteBtn.setAttribute('aria-pressed', String(m));
  els.muteBtn.title = m ? 'Звук выключен' : 'Звук';
}

function resetRound() {
  clearLater();
  overlaySeq++;
  bubbleSeq.girl++;
  bubbleSeq.virus++;
  bannerSeq++;

  // Прячем оверлеи и чистим сцену
  els.introOverlay.hidden = true;
  els.introOverlay.classList.remove('is-open');
  els.pauseOverlay.hidden = true;
  els.pauseOverlay.classList.remove('is-open');
  els.resultOverlay.hidden = true;
  els.resultOverlay.classList.remove('is-open', 'is-lose');
  els.resultCard.classList.remove('is-lose');
  els.introOverlay.style.display = '';
  els.buffsLayer.innerHTML = '';
  els.fxLayer.innerHTML = '';
  els.phaseBanner.classList.remove('is-show', 'is-danger', 'is-good', 'is-fight');
  els.hintPill.classList.remove('is-show');
  els.comboBadge.classList.remove('is-show', 'is-pop', 'is-hot', 'is-blaze');
  els.koBanner.classList.remove('is-show', 'is-lose');
  els.girlBubble.classList.remove('is-show');
  els.virusBubble.classList.remove('is-show');
  clearMoveState();

  state.particles.length = 0;
  state.flashes.length = 0;
  state.projectiles.length = 0;
  state.buffs.length = 0;
  state.celebration = null;
  clockSpin = null;
  setClockAngles(CLOCK_START);

  // Состояние
  state.mode = 'playing';
  state.moveIndex = 0;
  applyRoundConfig(state.level);
  state.gameTime = 0;
  state.hp = CONFIG.heroMax;
  state.hpAtWin = CONFIG.heroMax;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.lastHitAt = -99;
  state.vitaminTime = 0;
  state.buffsCaught = 0;
  state.vitaminCaught = 0;
  state.teaCaught = 0;
  state.damageDealt = 0;
  state.hits = 0;
  state.crits = 0;
  state.phase = 1;
  state.attackTimer = CONFIG.firstAttack;
  state.winding = false;
  state.buffTimer = CONFIG.firstBuff;
  state.lastBuffType = 'tea';
  state.buffSeq = 0;
  state.tickSecond = null;
  state.loseReason = null;
  state.newRecord = false;
  state.prevBest = bestScore;
  state.winBonus = 0;
  state.winTime = 0;
  state.coinsEarned = 0;
  state.unlockLevel = 0;
  lastKeyAttackTime = -9999;
  lastPointerAttackTime = -9999;

  // Шаблон чая показывает текущее лечение с учётом магазина
  if (els.tplTea) {
    const teaB = els.tplTea.content.querySelector('.buff-tag b');
    if (teaB) teaB.textContent = '+' + state.round.teaHeal;
  }

  // Классы
  els.game.classList.remove('is-win', 'is-low-health', 'is-ko', 'is-ko-lose');
  els.game.dataset.state = 'playing';
  els.girlActor.classList.remove('is-win', 'is-lose', 'is-striking', 'is-spinning');
  els.girlSvg.classList.remove('is-win', 'is-attack', 'is-hurt', 'is-sick', ...MOVE_CLASSES);
  els.girlBob.classList.remove('has-vitamin', 'has-tea');
  els.virusActor.classList.remove('is-dead', 'is-smash', 'phase-2', 'phase-3');
  els.virusBtn.classList.remove('is-windup', 'is-hit');
  els.virusBtn.disabled = false;
  els.clockPill.classList.remove('is-urgent');
  els.heroPanel.classList.remove('is-mid', 'is-low');
  els.bossPanel.dataset.phase = '1';

  updateScoreUI();
  updateBossUI();
  updateTimerUI();
  updateHeroUI();
  updateClockForBattle();

  later(() => showBanner('турнир', 'БОЙ!', 'fight'), 180);
  later(() => els.hintPill.classList.add('is-show'), 1450);
  later(() => els.hintPill.classList.remove('is-show'), 1450 + CONFIG.tutorialMs);
  later(() => say('virus', 'Кхе-кхе! Я — вирус «Простуда»! Испорчу тебе Новый год!', 2050), 1500);
  later(() => say('girl', 'А ну брысь, вирус! Мне ещё Новый год встречать!', 2250), 3600);

  els.live.textContent = 'Бой начался! Тапай по вирусу, бей серией приёмов, лови витаминки и лимонный чай.';
  try { els.virusBtn.focus({ preventScroll: true }); } catch (e) { /* ок */ }
}

function startRound(levelNum) {
  const n = clamp(parseInt(levelNum, 10) || state.level || profile.selected || 1, 1, LEVELS.length);
  if (n > profile.unlocked) return;
  state.level = n;
  if (profile.selected !== n) {
    profile.selected = n;
    saveProfile();
  }
  resetRound();
  Sound.unlock();
  Sound.startMusic();
  Sound.start();
}

function pauseGame() {
  if (state.mode !== 'playing') return;
  state.mode = 'paused';
  els.game.dataset.state = 'paused';
  els.pauseOverlay.hidden = false;
  els.pauseOverlay.classList.remove('is-open');
  void els.pauseOverlay.offsetWidth;
  els.pauseOverlay.classList.add('is-open');
  Sound.setPaused(true);
  later(() => {
    if (state.mode === 'paused') {
      try { els.resumeBtn.focus({ preventScroll: true }); } catch (e) { els.resumeBtn.focus(); }
    }
  }, 50);
}

function resumeGame() {
  if (state.mode !== 'paused') return;
  els.pauseOverlay.hidden = true;
  els.pauseOverlay.classList.remove('is-open');
  state.mode = 'playing';
  els.game.dataset.state = 'playing';
  Sound.setPaused(false);
  Sound.click();
  try { els.virusBtn.focus({ preventScroll: true }); } catch (e) { /* ок */ }
}

function onVirusPointerDown(ev) {
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  if (state.mode !== 'playing') return;
  ev.preventDefault();
  ev.stopPropagation();
  lastPointerAttackTime = performance.now();
  attack();
}

function onVirusClick(ev) {
  if (state.mode !== 'playing') return;
  const now = performance.now();
  if (now - lastPointerAttackTime < 700) return;
  if (now - lastKeyAttackTime < 550) return;
  ev.preventDefault();
  attack();
}

function onKeyDown(e) {
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (e.repeat) return;
    if (state.mode === 'playing') {
      e.preventDefault();
      pauseGame();
    } else if (state.mode === 'paused') {
      e.preventDefault();
      resumeGame();
    }
    return;
  }
  if (e.code === 'Space' || e.code === 'Enter') {
    if (state.mode !== 'playing') return;
    const ae = document.activeElement;
    const interactiveOther = ae && ae !== els.virusBtn && ae !== document.body && ae !== document.documentElement
      && (ae.tagName === 'BUTTON' || ae.tagName === 'A' || ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT');
    if (interactiveOther) return;
    if (e.repeat) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    lastKeyAttackTime = performance.now();
    attack();
  }
}

function bindEvents() {
  els.startBtn.addEventListener('click', () => startRound(profile.selected));
  els.againBtn.addEventListener('click', () => startRound(state.level));
  els.nextLevelBtn.addEventListener('click', () => startRound(Math.min(LEVELS.length, state.level + 1)));
  els.resultMenuBtn.addEventListener('click', () => showMenu('levels'));
  els.resultShopBtn.addEventListener('click', () => showMenu('shop'));
  els.resumeBtn.addEventListener('click', (e) => { e.stopPropagation(); resumeGame(); });
  els.restartFromPauseBtn.addEventListener('click', () => startRound(state.level));
  els.pauseMenuBtn.addEventListener('click', () => showMenu('levels'));
  els.pauseBtn.addEventListener('click', (e) => { e.stopPropagation(); pauseGame(); });

  els.tabLevels.addEventListener('click', () => { Sound.click(); switchMenuTab('levels'); });
  els.tabShop.addEventListener('click', () => { Sound.click(); switchMenuTab('shop'); });
  const onTabKey = (e) => {
    let next = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') next = menuTab === 'levels' ? 'shop' : 'levels';
    else if (e.key === 'Home') next = 'levels';
    else if (e.key === 'End') next = 'shop';
    if (!next) return;
    e.preventDefault();
    Sound.click();
    switchMenuTab(next, true);
  };
  els.tabLevels.addEventListener('keydown', onTabKey);
  els.tabShop.addEventListener('keydown', onTabKey);

  els.levelGrid.addEventListener('click', (ev) => {
    const t = ev.target;
    const card = t && t.closest ? t.closest('.level-card') : null;
    if (card) selectLevel(card.getAttribute('data-level'));
  });
  els.shopList.addEventListener('click', (ev) => {
    const t = ev.target;
    const btn = t && t.closest ? t.closest('.shop-buy') : null;
    if (btn && !btn.disabled) buyUpgrade(btn.getAttribute('data-buy'));
  });

  els.muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    Sound.ensure();
    const nowMuted = Sound.toggleMute();
    if (!nowMuted) Sound.click();
    syncMuteUI();
  });
  els.virusBtn.addEventListener('pointerdown', onVirusPointerDown);
  els.virusBtn.addEventListener('click', onVirusClick);
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.mode === 'playing') pauseGame();
  });
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => setTimeout(handleResize, 180));
  els.game.addEventListener('contextmenu', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('.virus-btn,.buff')) e.preventDefault();
  });
  els.introOverlay.addEventListener('pointerdown', () => Sound.unlock(), { once: true });
}

/* ============================================================
   Главный цикл и запуск
   ============================================================ */
function frame(ts) {
  requestAnimationFrame(frame);
  const rawDt = (ts - lastTs) / 1000;
  lastTs = ts;
  const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0, 0.05);

  updateClockSpin(ts);
  if (state.mode === 'playing') updateBattle(dt);
  if (state.mode !== 'paused' && state.mode !== 'intro') {
    updateParticles(dt);
    if (state.celebration) updateCelebration(dt);
  }
  drawSnow(dt);
  renderFx();
}

function init() {
  measureView();
  initSnow();
  syncMuteUI();

  state.mode = 'intro';
  state.level = clamp(profile.selected, 1, LEVELS.length);
  applyRoundConfig(state.level);
  state.gameTime = 0;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.vitaminTime = 0;
  state.phase = 1;
  state.hp = CONFIG.heroMax;
  els.game.dataset.state = 'intro';
  switchMenuTab('levels', false);
  refreshMenu();
  updateScoreUI();
  updateBossUI();
  updateTimerUI();
  updateHeroUI();
  updateClockForBattle();

  els.introOverlay.hidden = false;
  els.introOverlay.classList.add('is-open');
  bindEvents();
  lastTs = performance.now();
  requestAnimationFrame(frame);
}

init();
})();
