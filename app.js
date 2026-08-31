/* ============================================================
   FitFlow — Complete Application Logic
   Personalized for Mili · Soothing Sage & Blush · Zero Emojis
   Evidence-based 4-Day Split with Adaptive Cycle Synchronization
   ============================================================ */

'use strict';

/* ============================================================
   1. EXERCISE DATABASE (Hourglass Aesthetic & Metabolic Demand)
   ============================================================ */
const WORKOUTS = [
  {
    name: 'Lower A — Glutes & Hamstrings',
    shortName: 'Lower A',
    focus: 'Gluteus Maximus · Hamstrings · Posterior Chain',
    exercises: [
      { name: 'Barbell Hip Thrust',         sets: 4, reps: '8-12',    targetReps: 12, rest: 150, cat: 'compound',  cue: 'Keep chin tucked and ribs down. Hold a 1-second squeeze at peak contraction.' },
      { name: 'Romanian Deadlift',          sets: 3, reps: '8-10',    targetReps: 10, rest: 120, cat: 'compound',  cue: 'Soft knees, push your hips back toward the wall. Feel the deep stretch in your hamstrings.' },
      { name: 'Bulgarian Split Squat',      sets: 3, reps: '10-12',   targetReps: 12, rest: 90,  cat: 'compound',  cue: 'Lean your torso slightly forward to shift the load directly into your glutes.' },
      { name: 'Lying Hamstring Curl',       sets: 3, reps: '12-15',   targetReps: 15, rest: 75,  cat: 'isolation', cue: 'Dorsiflex your toes toward your shins. Control the eccentric lowering phase slowly.' },
      { name: 'Cable Glute Kickback',       sets: 3, reps: '15-20',   targetReps: 20, rest: 45,  cat: 'isolation', cue: 'Kick diagonally outward at 30-45 degrees to target upper glute fibers.' },
    ]
  },
  {
    name: 'Upper A — Back & Lateral Delts',
    shortName: 'Upper A',
    focus: 'Lats · Lateral Delts · Upper Chest · Core',
    exercises: [
      { name: 'Neutral-Grip Lat Pulldown',  sets: 4, reps: '8-10',    targetReps: 10, rest: 120, cat: 'compound',  cue: 'Drive your elbows down into your back pockets. Focus on a full lat stretch at the top.' },
      { name: 'Incline Dumbbell Press (30°)',sets: 3, reps: '10-12',  targetReps: 12, rest: 90,  cat: 'compound',  cue: 'Retract your shoulder blades. Lower dumbbells with control to upper chest level.' },
      { name: 'Single-Arm Dumbbell Row',    sets: 3, reps: '10-12',   targetReps: 12, rest: 75,  cat: 'compound',  cue: 'Allow a full stretch at the bottom, then pull your elbow back toward your hip.' },
      { name: 'Dumbbell Lateral Raise',     sets: 4, reps: '12-15',   targetReps: 15, rest: 60,  cat: 'isolation', cue: 'Lead with your elbows in the scapular plane (15 degrees forward) for rounded shoulders.' },
      { name: 'Rope Face Pull',             sets: 3, reps: '15-20',   targetReps: 20, rest: 60,  cat: 'isolation', cue: 'Pull toward eye level with external rotation at the end. Great for posture and rear delts.' },
      { name: 'Transverse Plank Hold',      sets: 3, reps: '45-60s',  targetReps: 60, rest: 45,  cat: 'isolation', cue: 'Pull your belly button toward your spine to engage the deep transverse abdominis.' },
    ]
  },
  {
    name: 'Lower B — Glute Medius & Quads',
    shortName: 'Lower B',
    focus: 'Gluteus Medius · Quadriceps · Hip Stabilizers',
    exercises: [
      { name: 'Kas Glute Bridge',           sets: 4, reps: '10-12',   targetReps: 12, rest: 120, cat: 'compound',  cue: 'Use a compact range of motion focused entirely on the upper lockout squeeze.' },
      { name: 'Heel-Elevated Goblet Squat', sets: 3, reps: '10-12',   targetReps: 12, rest: 120, cat: 'compound',  cue: 'Elevate heels on plates. Maintain an upright torso for quad development and knee health.' },
      { name: 'Deficit Reverse Lunge',      sets: 3, reps: '10-12',   targetReps: 12, rest: 90,  cat: 'compound',  cue: 'Step back from a low elevation to increase the active range of motion at the hip.' },
      { name: 'Seated Hip Abduction',       sets: 3, reps: '15+15',   targetReps: 30, rest: 60,  cat: 'isolation', cue: 'Perform 15 reps leaning forward, followed immediately by 15 reps upright.' },
      { name: 'Glute-Biased Back Extension',sets: 3, reps: '12-15',   targetReps: 15, rest: 60,  cat: 'isolation', cue: 'Flare feet out 45 degrees and slightly round upper back to isolate glute extension.' },
    ]
  },
  {
    name: 'Upper B — Shoulders & Arms',
    shortName: 'Upper B',
    focus: 'Delts · Upper Back · Triceps · Biceps · Core',
    exercises: [
      { name: 'Dumbbell Overhead Press',    sets: 3, reps: '8-10',    targetReps: 10, rest: 120, cat: 'compound',  cue: 'Brace your core tightly. Press overhead smoothly without arching your lower back.' },
      { name: 'Wide-Grip Seated Cable Row', sets: 3, reps: '10-12',   targetReps: 12, rest: 90,  cat: 'compound',  cue: 'Flare elbows 45 degrees. Squeeze your upper back and shoulder blades together.' },
      { name: 'Cable Lateral Raise',        sets: 4, reps: '12-15',   targetReps: 15, rest: 60,  cat: 'isolation', cue: 'Maintain constant cable tension across the full arc of the movement.' },
      { name: 'Incline Rear Delt Fly',      sets: 3, reps: '15-20',   targetReps: 20, rest: 60,  cat: 'isolation', cue: 'Rest chest on 30-degree incline. Keep upper traps relaxed to isolate rear deltoids.' },
      { name: 'Bicep Curl / Tricep Superset',sets: 3, reps: '12-15',  targetReps: 15, rest: 60,  cat: 'isolation', cue: 'Controlled tempo on both movements. Focus on a clean squeeze at contraction.' },
      { name: 'Hanging Knee Raise',         sets: 3, reps: '12-15',   targetReps: 15, rest: 45,  cat: 'isolation', cue: 'Initiate with a slight posterior pelvic tilt. Exhale fully as you raise your knees.' },
    ]
  }
];

/* ============================================================
   2. ADAPTIVE MENSTRUAL CYCLE ENGINE
   ============================================================ */
const PHASES = {
  menstrual: {
    name: 'Menstrual Phase',
    color: '#c9a0a0',
    intensityMod: 0.80,
    volumeMod: 0.80,
    restMod: 1.25,
    short: 'Restorative Pace',
    badgeClass: 'phase-badge-menstrual',
    tip: 'Hormones are at baseline. Prioritize form and quality movement over heavy loads. Lighter weights and gentle movement are completely natural right now.'
  },
  follicular: {
    name: 'Follicular Phase',
    color: '#a3b18a',
    intensityMod: 1.0,
    volumeMod: 1.0,
    restMod: 1.0,
    short: 'Peak Energy Window',
    badgeClass: 'phase-badge-follicular',
    tip: 'Rising estrogen enhances strength, recovery, and pain tolerance. This is your prime window for progressive overload and chasing strength gains.'
  },
  ovulatory: {
    name: 'Ovulatory Phase',
    color: '#d4b896',
    intensityMod: 1.05,
    volumeMod: 0.85,
    restMod: 1.0,
    short: 'Max Power & Strength',
    badgeClass: 'phase-badge-ovulatory',
    tip: 'Peak estrogen and a natural surge in testosterone support maximum neuromuscular drive. Take time with your warm-up and test your top lifts.'
  },
  luteal: {
    name: 'Luteal Phase',
    color: '#a8a0b8',
    intensityMod: 0.85,
    volumeMod: 0.85,
    restMod: 1.25,
    short: 'Steady Hypertrophy',
    badgeClass: 'phase-badge-luteal',
    tip: 'Progesterone is elevated, slightly raising body temperature and metabolic rate. Maintain steady volume, stay well-hydrated, and allow for extra rest between sets.'
  }
};

/**
 * Calculates rolling average cycle length from logged period dates.
 */
function calculateAverageCycleLength(periods, defaultLength = 28) {
  if (!periods || periods.length < 2) return defaultLength;
  const sorted = [...periods].sort((a, b) => new Date(b) - new Date(a));
  let totalDays = 0;
  let intervals = 0;

  for (let i = 0; i < sorted.length - 1; i++) {
    const current = new Date(sorted[i]);
    const previous = new Date(sorted[i + 1]);
    const diffDays = Math.round((current - previous) / (1000 * 60 * 60 * 24));
    if (diffDays >= 18 && diffDays <= 50) { // filter out unrealistic interval entries
      totalDays += diffDays;
      intervals++;
    }
  }

  return intervals > 0 ? Math.round(totalDays / intervals) : defaultLength;
}

/**
 * Calculates current cycle phase with full resilience for early / late periods.
 */
function getCyclePhase(cycleData) {
  if (!cycleData) return null;
  const periods = cycleData.periods || (cycleData.lastPeriod ? [cycleData.lastPeriod] : []);
  if (periods.length === 0) return null;

  const sortedPeriods = [...periods].sort((a, b) => new Date(b) - new Date(a));
  const latestPeriodDate = new Date(sortedPeriods[0] + 'T00:00:00');
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysSince = Math.floor((today - latestPeriodDate) / (1000 * 60 * 60 * 24)) + 1;
  const cycleLen = cycleData.cycleLength || 28;

  const scale = cycleLen / 28;
  const menstrualEnd  = Math.max(3, Math.round(5  * scale));
  const follicularEnd = Math.round(13 * scale);
  const ovulatoryEnd  = Math.round(16 * scale);

  let phaseKey;
  let isOverdue = false;
  let displayDay = daysSince;

  if (daysSince <= menstrualEnd) {
    phaseKey = 'menstrual';
  } else if (daysSince <= follicularEnd) {
    phaseKey = 'follicular';
  } else if (daysSince <= ovulatoryEnd) {
    phaseKey = 'ovulatory';
  } else if (daysSince <= cycleLen) {
    phaseKey = 'luteal';
  } else {
    // Period has not started yet but is past estimated cycle length
    phaseKey = 'luteal';
    isOverdue = true;
  }

  const phase = PHASES[phaseKey];
  const progressPct = isOverdue ? 100 : Math.min(100, Math.max(0, (daysSince / cycleLen) * 100));

  return {
    key: phaseKey,
    ...phase,
    dayInCycle: displayDay,
    totalCycleDays: cycleLen,
    isOverdue,
    daysOverdue: isOverdue ? daysSince - cycleLen : 0,
    progressPct,
    latestPeriod: sortedPeriods[0],
    periodCount: sortedPeriods.length
  };
}

/* ============================================================
   3. PERSISTENCE LAYER (LocalStorage)
   ============================================================ */
const KEYS = {
  cycle:    'fitflow_cycle',
  logs:     'fitflow_logs',
  body:     'fitflow_body',
  streak:   'fitflow_streak',
  settings: 'fitflow_settings'
};

const Store = {
  _get(k) {
    try {
      const data = localStorage.getItem(k);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  _set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch(e) {
      console.warn('Storage error', e);
    }
  },

  getCycle() {
    const d = this._get(KEYS.cycle);
    if (!d) return null;
    // Migration helper if old format was single string
    if (d.lastPeriod && !d.periods) {
      d.periods = [d.lastPeriod];
      this.saveCycle(d);
    }
    return d;
  },
  saveCycle(data) {
    this._set(KEYS.cycle, data);
  },
  logNewPeriod(dateString) {
    const cycle = this.getCycle() || { periods: [], cycleLength: 28 };
    if (!cycle.periods) cycle.periods = [];
    if (!cycle.periods.includes(dateString)) {
      cycle.periods.push(dateString);
      cycle.periods.sort((a, b) => new Date(b) - new Date(a));
      // Recompute average cycle length if we have >= 2 periods
      if (cycle.periods.length >= 2) {
        cycle.cycleLength = calculateAverageCycleLength(cycle.periods, cycle.cycleLength || 28);
      }
      this.saveCycle(cycle);
    }
    return cycle;
  },

  getLogs()          { return this._get(KEYS.logs) || {}; },
  getLog(date)       { return this.getLogs()[date] || null; },
  saveLog(date, log) {
    const all = this.getLogs();
    all[date] = log;
    this._set(KEYS.logs, all);
  },

  getBody()          { return this._get(KEYS.body) || []; },
  saveBodyEntry(e)   {
    const all = this.getBody();
    all.push(e);
    this._set(KEYS.body, all);
  },

  getStreak()        { return this._get(KEYS.streak) || { current: 0, best: 0, lastDate: null }; },
  saveStreak(s)      { this._set(KEYS.streak, s); },

  getSettings()      { return this._get(KEYS.settings) || { setupDone: false, userName: 'Mili' }; },
  saveSettings(s)    { this._set(KEYS.settings, s); },

  getAllData() {
    return {
      cycle: this.getCycle(),
      logs: this.getLogs(),
      body: this.getBody(),
      streak: this.getStreak(),
      settings: this.getSettings(),
      exportDate: new Date().toISOString()
    };
  },
  importData(data) {
    if (data.cycle)    this.saveCycle(data.cycle);
    if (data.logs)     this._set(KEYS.logs, data.logs);
    if (data.body)     this._set(KEYS.body, data.body);
    if (data.streak)   this.saveStreak(data.streak);
    if (data.settings) this.saveSettings(data.settings);
  },
  clearAll() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  }
};

/* ============================================================
   4. UTILITY HELPERS
   ============================================================ */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }
function dateStr(d) { return (d || new Date()).toISOString().split('T')[0]; }
function todayStr() { return dateStr(); }

function getWeekDates() {
  const now = new Date();
  const dow = now.getDay(); // 0 = Sun
  const mon = new Date(now);
  mon.setDate(now.getDate() - ((dow + 6) % 7));
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(mon);
    d.setDate(mon.getDate() + i);
    dates.push(dateStr(d));
  }
  return dates;
}

function showToast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 2800);
}

function formatRestTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Good morning, Mili';
  if (h >= 12 && h < 17) return 'Good afternoon, Mili';
  if (h >= 17 && h < 22) return 'Good evening, Mili';
  return 'Rest well, Mili';
}

function formatDate(d) {
  return new Date(d || Date.now()).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });
}

/* ============================================================
   5. REST TIMER (With Audio Cue & Vibration)
   ============================================================ */
let audioCtx = null;
function playGentleChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.2); // E5

    gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
  } catch (e) {
    // Audio context may be restricted before user gesture
  }
}

const Timer = {
  _interval: null,
  _remaining: 0,
  _total: 0,
  _wakeLock: null,

  start(seconds) {
    this.stop();
    this._total = seconds;
    this._remaining = seconds;
    $('#timer-overlay').classList.remove('hidden');
    this._updateDisplay();

    const circumference = 2 * Math.PI * 90; // r=90
    const progress = $('#timer-progress');
    if (progress) {
      progress.style.strokeDasharray = circumference;
      progress.style.strokeDashoffset = '0';
    }

    this._interval = setInterval(() => {
      this._remaining--;
      this._updateDisplay();
      if (progress) {
        const pct = Math.max(0, this._remaining / this._total);
        progress.style.strokeDashoffset = circumference * (1 - pct);
      }

      if (this._remaining <= 0) {
        this.stop();
        this._onComplete();
      }
    }, 1000);

    this._requestWakeLock();
  },

  addTime(sec) {
    this._remaining += sec;
    this._total += sec;
    this._updateDisplay();
  },

  stop() {
    clearInterval(this._interval);
    this._interval = null;
    const overlay = $('#timer-overlay');
    if (overlay) overlay.classList.add('hidden');
    this._releaseWakeLock();
  },

  _updateDisplay() {
    const m = Math.floor(Math.max(0, this._remaining) / 60);
    const s = Math.max(0, this._remaining) % 60;
    const display = $('#timer-time');
    if (display) display.textContent = `${m}:${String(s).padStart(2, '0')}`;
  },

  _onComplete() {
    if (navigator.vibrate) navigator.vibrate([100, 80, 150]);
    playGentleChime();
    showToast('Rest complete. Ready for next set.');
    this.stop();
  },

  async _requestWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        this._wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch(e) { /* ignore */ }
  },

  _releaseWakeLock() {
    if (this._wakeLock) {
      this._wakeLock.release().catch(() => {});
      this._wakeLock = null;
    }
  }
};

/* ============================================================
   6. STREAK & CONTINUITY TRACKING
   ============================================================ */
const StreakMgr = {
  update() {
    const streak = Store.getStreak();
    const today = todayStr();
    if (streak.lastDate === today) return streak;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = dateStr(yesterday);

    if (streak.lastDate === yesterdayStr || streak.lastDate === today) {
      streak.current += 1;
    } else {
      streak.current = 1;
    }
    streak.lastDate = today;
    if (streak.current > streak.best) streak.best = streak.current;
    Store.saveStreak(streak);
    return streak;
  },

  getCurrent() {
    const streak = Store.getStreak();
    const today = todayStr();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = dateStr(yesterday);
    if (streak.lastDate !== today && streak.lastDate !== yStr) {
      return 0;
    }
    return streak.current;
  },

  getDaysSinceLastWorkout() {
    const logs = Store.getLogs();
    const sortedDates = Object.keys(logs).sort((a, b) => b.localeCompare(a));
    if (sortedDates.length === 0) return null;
    const last = new Date(sortedDates[0] + 'T00:00:00');
    const now = new Date(todayStr() + 'T00:00:00');
    return Math.floor((now - last) / (1000 * 60 * 60 * 24));
  }
};

/* ============================================================
   7. PROGRESSIVE OVERLOAD ENGINE (Double Progression)
   ============================================================ */
function getExerciseHistory(exerciseName) {
  const logs = Store.getLogs();
  const history = [];
  for (const [date, log] of Object.entries(logs)) {
    if (!log.exercises) continue;
    const ex = log.exercises.find(e => e.name === exerciseName);
    if (ex && ex.sets) {
      const completedSets = ex.sets.filter(s => s.completed && s.weight > 0);
      const maxWeight = completedSets.length > 0 ? Math.max(...completedSets.map(s => s.weight)) : 0;
      const allSetsCompleted = ex.sets.every(s => s.completed);
      if (maxWeight > 0) {
        history.push({ date, maxWeight, allSetsCompleted, sets: ex.sets });
      }
    }
  }
  history.sort((a, b) => a.date.localeCompare(b.date));
  return history;
}

function getOverloadSuggestion(exerciseName) {
  const history = getExerciseHistory(exerciseName);
  if (history.length < 2) return null;
  const last2 = history.slice(-2);
  // If completed all sets for 2 consecutive sessions at the same weight
  if (last2.every(h => h.allSetsCompleted) && last2[0].maxWeight === last2[1].maxWeight) {
    const current = last2[1].maxWeight;
    const step = current < 15 ? 1.0 : 2.5; // Micro-loading for lighter movements
    return { current, suggested: current + step };
  }
  return null;
}

function getLastWeight(exerciseName) {
  const history = getExerciseHistory(exerciseName);
  if (history.length === 0) return null;
  return history[history.length - 1].maxWeight;
}

/* ============================================================
   8. ROUTER / NAVIGATION
   ============================================================ */
let currentView = 'today';
let currentWorkoutDay = 0;
let activeWorkoutData = null;

function showView(viewName) {
  currentView = viewName;
  $$('.view').forEach(v => {
    v.classList.toggle('hidden', v.id !== `view-${viewName}` && v.id !== viewName);
  });
  $$('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === viewName);
  });

  switch(viewName) {
    case 'today':    renderDashboard(); break;
    case 'workout':  renderWorkout(currentWorkoutDay); break;
    case 'progress': renderProgress(); break;
    case 'settings': renderSettings(); break;
  }
}

/* ============================================================
   9. DASHBOARD RENDERER
   ============================================================ */
function renderDashboard() {
  $('#greeting-text').textContent = getGreeting();
  $('#date-text').textContent = formatDate();

  // Welcome back message if returning after > 3 days
  const daysAway = StreakMgr.getDaysSinceLastWorkout();
  const wbCard = $('#welcome-back');
  const wbText = $('#welcome-back-text');
  if (daysAway && daysAway >= 3) {
    wbCard.style.display = 'block';
    wbText.textContent = `Welcome back, Mili. You took a gentle ${daysAway}-day rest. Pick up right where you left off — no rush, just steady momentum.`;
  } else {
    wbCard.style.display = 'none';
  }

  // Phase Card
  const cycle = Store.getCycle();
  const phase = getCyclePhase(cycle);
  const estimatedBox = $('#phase-estimated');

  if (phase) {
    const dot = $('#phase-dot');
    dot.style.background = phase.color;
    $('#phase-name').textContent = phase.name;

    if (phase.isOverdue) {
      $('#phase-day').textContent = `Day ${phase.dayInCycle} (Late Luteal)`;
      if (estimatedBox) {
        estimatedBox.style.display = 'block';
        estimatedBox.textContent = `Your cycle is on Day ${phase.dayInCycle}. When your period arrives, tap below to recalibrate smoothly.`;
      }
    } else {
      $('#phase-day').textContent = `Day ${phase.dayInCycle} of ${phase.totalCycleDays}`;
      if (estimatedBox) estimatedBox.style.display = 'none';
    }

    $('#phase-tip').textContent = phase.tip;
    
    const badge = $('#phase-intensity');
    badge.textContent = phase.short;
    badge.style.background = `${phase.color}1c`;
    badge.style.color = phase.color;

    $('#phase-progress').style.width = `${phase.progressPct}%`;
    $('#phase-marker').style.left = `${phase.progressPct}%`;
    $('#phase-card').style.display = '';

    // Period action banner on dashboard
    const pActionText = $('#period-action-text');
    if (phase.isOverdue) {
      pActionText.textContent = 'Has your new cycle begun today?';
    } else if (phase.dayInCycle <= 5) {
      pActionText.textContent = `Period started ${phase.latestPeriod}. Tap to log a new cycle.`;
    } else {
      pActionText.textContent = `Current cycle started ${phase.latestPeriod}.`;
    }
  } else {
    $('#phase-card').style.display = 'none';
  }

  // Stats
  const logs = Store.getLogs();
  const totalWorkouts = Object.keys(logs).length;
  const weekDates = getWeekDates();
  const thisWeek = weekDates.filter(d => logs[d]).length;
  const streakCount = StreakMgr.getCurrent();

  $('#streak-count').textContent = streakCount;
  $('#total-workouts').textContent = totalWorkouts;
  $('#this-week').textContent = thisWeek;

  // Next Workout determination (seamless sequential flow)
  const sortedLogs = Object.entries(logs).sort((a, b) => b[0].localeCompare(a[0]));
  let nextDay = 0;
  if (sortedLogs.length > 0 && sortedLogs[0][1].day !== undefined) {
    nextDay = (sortedLogs[0][1].day + 1) % 4;
  }
  currentWorkoutDay = nextDay;

  const workout = WORKOUTS[nextDay];
  $('#nw-name').textContent = workout.name;
  $('#nw-muscles').textContent = workout.focus;
  $('#nw-day-badge').textContent = `Day ${nextDay + 1}`;

  // Week Dots
  const todayDow = new Date().getDay();
  $$('.day-dot').forEach((dot, i) => {
    const dow = parseInt(dot.dataset.dow);
    dot.classList.toggle('today', dow === todayDow);
    dot.classList.toggle('completed', !!logs[weekDates[i]]);
  });
}

/* ============================================================
   10. WORKOUT RENDERER
   ============================================================ */
function renderWorkout(dayIndex) {
  currentWorkoutDay = dayIndex;
  const workout = WORKOUTS[dayIndex];
  const cycle = Store.getCycle();
  const phase = getCyclePhase(cycle);

  // Update day selector
  $$('.day-sel-btn').forEach(b => {
    b.classList.toggle('active', parseInt(b.dataset.day) === dayIndex);
  });

  // Title & phase info
  $('#workout-title').textContent = workout.name;
  if (phase) {
    const restMult = phase.restMod;
    $('#workout-phase-info').textContent = `${phase.name} · Rest pace ×${restMult.toFixed(1)}`;
  } else {
    $('#workout-phase-info').textContent = workout.focus;
  }

  // Check if today's workout has saved progress
  const todayLog = Store.getLog(todayStr());
  if (todayLog && todayLog.day === dayIndex) {
    activeWorkoutData = todayLog;
  } else {
    activeWorkoutData = null;
  }

  // Render exercise cards
  const list = $('#exercise-list');
  list.innerHTML = '';

  workout.exercises.forEach((ex, ei) => {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.dataset.exerciseIdx = ei;

    const overload = getOverloadSuggestion(ex.name);
    const lastW = getLastWeight(ex.name);
    const restSeconds = phase ? Math.round(ex.rest * phase.restMod) : ex.rest;

    let setsHtml = `<div class="sets-container">
      <div class="sets-header">
        <span>Set</span><span>Weight (kg)</span><span>Reps</span><span>Done</span>
      </div>`;

    for (let si = 0; si < ex.sets; si++) {
      const savedSet = activeWorkoutData?.exercises?.[ei]?.sets?.[si];
      const isCompleted = savedSet?.completed || false;
      const savedWeight = savedSet?.weight ? savedSet.weight : '';
      const savedReps = savedSet?.reps ? savedSet.reps : '';

      setsHtml += `
      <div class="set-row${isCompleted ? ' completed' : ''}" data-set="${si}">
        <span class="set-num">${si + 1}</span>
        <input type="number" class="set-input set-weight" inputmode="decimal" 
               placeholder="${lastW ? lastW + ' kg' : '—'}" value="${savedWeight}"
               data-ei="${ei}" data-si="${si}" step="0.5">
        <input type="number" class="set-input set-reps" inputmode="numeric" 
               placeholder="${ex.reps}" value="${savedReps}"
               data-ei="${ei}" data-si="${si}">
        <button class="set-check-btn" data-ei="${ei}" data-si="${si}" aria-label="Mark set complete">✓</button>
      </div>`;
    }
    setsHtml += '</div>';

    let overloadHtml = '';
    if (overload) {
      overloadHtml = `<div class="overload-badge">Progressive overload: try ${overload.suggested} kg</div>`;
    }

    card.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-num">${ei + 1}</span>
        <div class="exercise-info">
          <h3 class="exercise-name">${ex.name}</h3>
          <span class="exercise-meta">${ex.sets} sets · ${ex.reps} reps · ${formatRestTime(restSeconds)} rest</span>
        </div>
      </div>
      <p class="exercise-cue">${ex.cue}</p>
      ${overloadHtml}
      ${setsHtml}
    `;

    list.appendChild(card);
    updateCardDoneState(card);
  });

  updateFinishButton();
}

function updateFinishButton() {
  const hasAnyCompleted = !!$('.set-row.completed');
  const btn = $('#finish-workout-btn');
  if (btn) btn.style.display = hasAnyCompleted ? '' : 'none';
}

function updateCardDoneState(card) {
  if (!card) return;
  const allSets = card.querySelectorAll('.set-row');
  const allDone = allSets.length > 0 && [...allSets].every(r => r.classList.contains('completed'));
  card.classList.toggle('all-done', allDone);
}

function handleSetCheck(ei, si) {
  const workout = WORKOUTS[currentWorkoutDay];
  const exercise = workout.exercises[ei];
  const card = $$('.exercise-card')[ei];
  if (!card) return;
  const setRow = card.querySelectorAll('.set-row')[si];
  if (!setRow) return;

  const isAlreadyCompleted = setRow.classList.contains('completed');

  if (isAlreadyCompleted) {
    setRow.classList.remove('completed');
    updateCardDoneState(card);
    saveWorkoutState();
    updateFinishButton();
    return;
  }

  // Mark complete
  setRow.classList.add('completed');
  updateCardDoneState(card);
  saveWorkoutState();
  updateFinishButton();

  // Trigger rest timer unless it's the very last set of the workout
  const isLastSet = si === exercise.sets - 1;
  const isLastExercise = ei === workout.exercises.length - 1;
  const cycle = Store.getCycle();
  const phase = getCyclePhase(cycle);
  const restSeconds = phase ? Math.round(exercise.rest * phase.restMod) : exercise.rest;

  if (!(isLastSet && isLastExercise)) {
    Timer.start(restSeconds);
  }

  if (navigator.vibrate) navigator.vibrate(40);
}

function saveWorkoutState() {
  const workout = WORKOUTS[currentWorkoutDay];
  const exercises = [];

  workout.exercises.forEach((ex, ei) => {
    const card = $$('.exercise-card')[ei];
    if (!card) return;
    const sets = [];
    card.querySelectorAll('.set-row').forEach((row) => {
      sets.push({
        weight: parseFloat(row.querySelector('.set-weight').value) || 0,
        reps: parseInt(row.querySelector('.set-reps').value) || 0,
        completed: row.classList.contains('completed')
      });
    });
    exercises.push({ name: ex.name, sets });
  });

  const logData = {
    day: currentWorkoutDay,
    dayName: workout.name,
    exercises,
    startedAt: activeWorkoutData?.startedAt || new Date().toISOString()
  };

  activeWorkoutData = logData;
  Store.saveLog(todayStr(), logData);
}

function completeWorkout() {
  saveWorkoutState();

  const log = Store.getLog(todayStr());
  if (log) {
    log.completedAt = new Date().toISOString();
    Store.saveLog(todayStr(), log);
  }

  StreakMgr.update();
  showToast('Workout recorded with care.');
  setTimeout(() => showView('today'), 600);
}

/* ============================================================
   11. PROGRESS RENDERER
   ============================================================ */
let currentPTab = 'exercises';

function renderProgress() {
  renderProgressTab(currentPTab);
}

function renderProgressTab(tab) {
  currentPTab = tab;
  $$('.ptab-btn').forEach(b => b.classList.toggle('active', b.dataset.ptab === tab));
  const container = $('#progress-content');
  if (!container) return;

  switch(tab) {
    case 'exercises': renderExerciseProgress(container); break;
    case 'body':      renderBodyProgress(container); break;
    case 'history':   renderHistory(container); break;
  }
}

function renderExerciseProgress(container) {
  const allExercises = WORKOUTS.flatMap(w => w.exercises.map(e => e.name));
  const uniqueExercises = [...new Set(allExercises)];

  let html = '';
  let hasData = false;

  uniqueExercises.forEach(name => {
    const history = getExerciseHistory(name);
    if (history.length === 0) return;
    hasData = true;
    const latest = history[history.length - 1].maxWeight;
    const first = history[0].maxWeight;
    const change = latest - first;
    const changeStr = change > 0 ? `+${change.toFixed(1)}` : change.toFixed(1);
    const overload = getOverloadSuggestion(name);

    html += `<div class="ep-card">
      <div class="ep-header">
        <h4 class="ep-name">${name}</h4>
        <span class="ep-latest">${latest} kg</span>
      </div>
      <canvas class="ep-sparkline" data-exercise="${name}" width="300" height="44"></canvas>
      ${history.length > 1 ? `<span style="font-size:11px;color:var(--text3);">${changeStr} kg change over ${history.length} sessions</span>` : ''}
      ${overload ? `<div class="overload-badge" style="margin-top:6px">Ready to increase to ${overload.suggested} kg</div>` : ''}
    </div>`;
  });

  if (!hasData) {
    html = `<div class="empty-state">
      <p>No workout records yet.<br>Complete your first session to begin tracking progress.</p>
    </div>`;
  }

  container.innerHTML = html;

  if (hasData) {
    container.querySelectorAll('.ep-sparkline').forEach(canvas => {
      const name = canvas.dataset.exercise;
      const history = getExerciseHistory(name);
      drawSparkline(canvas, history.map(h => h.maxWeight));
    });
  }
}

function drawSparkline(canvas, values) {
  if (!canvas || values.length < 2) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const min = Math.min(...values) * 0.95;
  const max = Math.max(...values) * 1.05;
  const range = max - min || 1;
  const pad = 6;

  ctx.beginPath();
  values.forEach((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  gradient.addColorStop(0, '#a3b18a');
  gradient.addColorStop(1, '#c9a0a0');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  // Fill gradient underneath
  const lastX = pad + ((values.length - 1) / (values.length - 1)) * (w - pad * 2);
  const lastY = h - pad - ((values[values.length - 1] - min) / range) * (h - pad * 2);
  ctx.lineTo(lastX, h);
  ctx.lineTo(pad, h);
  ctx.closePath();
  const fillGrad = ctx.createLinearGradient(0, 0, 0, h);
  fillGrad.addColorStop(0, 'rgba(163,177,138,0.12)');
  fillGrad.addColorStop(1, 'rgba(163,177,138,0)');
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Endpoint dot
  ctx.beginPath();
  ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#c9a0a0';
  ctx.fill();
}

function renderBodyProgress(container) {
  const metrics = Store.getBody();

  let html = `<div class="ep-card">
    <h4 class="ep-name" style="margin-bottom:12px">Log Body Metric</h4>
    <div class="body-input-row">
      <input type="number" id="body-weight-input" placeholder="Weight (kg)" inputmode="decimal" step="0.1">
      <button id="log-body-btn">Save</button>
    </div>`;

  if (metrics.length > 0) {
    html += `<canvas id="body-chart" class="body-chart" width="300" height="150"></canvas>`;
    const latest = metrics[metrics.length - 1];
    const first = metrics[0];
    const change = latest.weight - first.weight;
    html += `<span style="font-size:12px;color:var(--text2)">Latest: ${latest.weight} kg · Total change: ${change > 0 ? '+' : ''}${change.toFixed(1)} kg over ${metrics.length} entries</span>`;
  }
  html += `</div>`;

  container.innerHTML = html;

  if (metrics.length >= 2) {
    const canvas = $('#body-chart');
    if (canvas) drawSparkline(canvas, metrics.map(m => m.weight));
  }

  const logBtn = $('#log-body-btn');
  if (logBtn) {
    logBtn.onclick = () => {
      const input = $('#body-weight-input');
      const w = parseFloat(input.value);
      if (!w || w < 20 || w > 300) { showToast('Please enter a valid weight'); return; }
      Store.saveBodyEntry({ date: todayStr(), weight: w });
      input.value = '';
      showToast(`Logged ${w} kg`);
      renderBodyProgress(container);
    };
  }
}

function renderHistory(container) {
  const logs = Store.getLogs();
  const sorted = Object.entries(logs)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 30);

  if (sorted.length === 0) {
    container.innerHTML = `<div class="empty-state">
      <p>No completed workouts logged yet.<br>Your workout history will appear here.</p>
    </div>`;
    return;
  }

  let html = '';
  sorted.forEach(([date, log]) => {
    const d = new Date(date + 'T00:00:00');
    const dayNum = d.getDate();
    const month = d.toLocaleDateString('en-US', { month: 'short' });
    const totalSets = log.exercises ? log.exercises.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0) : 0;
    const totalVolume = log.exercises ? log.exercises.reduce((sum, ex) =>
      sum + ex.sets.filter(s => s.completed).reduce((v, s) => v + (s.weight * s.reps), 0), 0) : 0;

    html += `<div class="history-card">
      <div class="history-date">
        <span class="history-date-day">${dayNum}</span>
        <span class="history-date-month">${month}</span>
      </div>
      <div class="history-info">
        <h4 class="history-name">${log.dayName || 'Workout'}</h4>
        <span class="history-detail">${totalSets} sets completed · ${Math.round(totalVolume)} kg total volume</span>
      </div>
      <span class="history-check">✓</span>
    </div>`;
  });

  container.innerHTML = html;
}

/* ============================================================
   12. SETTINGS RENDERER
   ============================================================ */
function renderSettings() {
  const cycle = Store.getCycle();
  if (cycle) {
    $('#s-cycle-length').value = cycle.cycleLength || 28;
    
    // Render period history list
    const historyContainer = $('#period-history');
    if (historyContainer && cycle.periods) {
      const sorted = [...cycle.periods].sort((a, b) => new Date(b) - new Date(a));
      let historyHtml = '<div style="margin-top:14px"><span style="font-size:12px;font-weight:600;color:var(--text2)">Period History:</span>';
      
      sorted.slice(0, 5).forEach((pDate, idx) => {
        let gapText = '';
        if (idx < sorted.length - 1) {
          const prev = new Date(sorted[idx + 1]);
          const curr = new Date(pDate);
          const gap = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
          gapText = `${gap} days cycle`;
        }
        historyHtml += `
          <div class="period-entry">
            <span class="period-entry-date">${pDate}</span>
            <span class="period-entry-gap">${gapText}</span>
          </div>`;
      });
      historyHtml += '</div>';
      historyContainer.innerHTML = historyHtml;
    }
  }
}

/* ============================================================
   13. CONFIRM MODAL
   ============================================================ */
function showConfirm(text) {
  return new Promise(resolve => {
    $('#confirm-text').textContent = text;
    $('#confirm-modal').classList.remove('hidden');
    $('#confirm-cancel').onclick = () => {
      $('#confirm-modal').classList.add('hidden');
      resolve(false);
    };
    $('#confirm-ok').onclick = () => {
      $('#confirm-modal').classList.add('hidden');
      resolve(true);
    };
  });
}

/* ============================================================
   14. iOS INSTALL PROMPT
   ============================================================ */
function checkIOSPrompt() {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.navigator.standalone === true ||
                       window.matchMedia('(display-mode: standalone)').matches;
  const dismissed = localStorage.getItem('fitflow_ios_dismissed');

  if (isIOS && !isStandalone && !dismissed) {
    setTimeout(() => {
      const prompt = $('#ios-prompt');
      if (prompt) prompt.classList.remove('hidden');
    }, 2500);
  }
}

/* ============================================================
   15. EVENT BINDINGS
   ============================================================ */
function bindEvents() {
  // Navigation tabs
  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => showView(btn.dataset.tab));
  });

  // Onboarding submit
  $('#start-btn').addEventListener('click', () => {
    const dateVal = $('#cycle-date').value;
    const lenVal = parseInt($('#cycle-length').value) || 28;
    if (!dateVal) {
      showToast('Please select your last period date');
      return;
    }
    if (lenVal < 20 || lenVal > 45) {
      showToast('Cycle length should be between 20 and 45 days');
      return;
    }

    Store.saveCycle({ periods: [dateVal], cycleLength: lenVal });
    Store.saveSettings({ setupDone: true, userName: 'Mili' });

    $('#onboarding').classList.add('hidden');
    $('#tab-bar').classList.remove('hidden');
    showView('today');
    showToast('Welcome, Mili.');
  });

  // Period Logging from Dashboard
  const logPeriodDashboard = $('#log-period-btn');
  if (logPeriodDashboard) {
    logPeriodDashboard.addEventListener('click', async () => {
      const ok = await showConfirm(`Log period start for today (${todayStr()})?`);
      if (ok) {
        Store.logNewPeriod(todayStr());
        showToast('Cycle updated • Entering Menstrual Phase');
        renderDashboard();
      }
    });
  }

  // Period Logging from Settings
  const logPeriodSettings = $('#log-period-settings-btn');
  if (logPeriodSettings) {
    logPeriodSettings.addEventListener('click', async () => {
      const ok = await showConfirm(`Log period start for today (${todayStr()})?`);
      if (ok) {
        Store.logNewPeriod(todayStr());
        showToast('Period logged successfully');
        renderSettings();
      }
    });
  }

  // Start workout from dashboard
  $('#start-workout-btn').addEventListener('click', () => {
    showView('workout');
  });

  // Day selector in workout view
  $$('.day-sel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      renderWorkout(parseInt(btn.dataset.day));
    });
  });

  // Exercise checkmark delegation
  $('#exercise-list').addEventListener('click', e => {
    const btn = e.target.closest('.set-check-btn');
    if (!btn) return;
    const ei = parseInt(btn.dataset.ei);
    const si = parseInt(btn.dataset.si);
    handleSetCheck(ei, si);
  });

  // Debounced input change on exercise inputs
  $('#exercise-list').addEventListener('input', e => {
    if (e.target.classList.contains('set-input')) {
      clearTimeout(e.target._saveTimer);
      e.target._saveTimer = setTimeout(() => saveWorkoutState(), 300);
    }
  });

  // Finish workout button
  $('#finish-workout-btn').addEventListener('click', async () => {
    const ok = await showConfirm('Complete and record this workout?');
    if (ok) completeWorkout();
  });

  // Timer controls
  $('#timer-skip').addEventListener('click', () => Timer.stop());
  $('#timer-add').addEventListener('click', () => Timer.addTime(30));

  // Progress sub-tabs
  $$('.ptab-btn').forEach(btn => {
    btn.addEventListener('click', () => renderProgressTab(btn.dataset.ptab));
  });

  // Save cycle manually from settings
  $('#save-cycle-btn').addEventListener('click', () => {
    const lenVal = parseInt($('#s-cycle-length').value);
    if (!lenVal || lenVal < 20 || lenVal > 45) {
      showToast('Please enter a valid cycle length (20-45 days)');
      return;
    }
    const cycle = Store.getCycle() || { periods: [todayStr()] };
    cycle.cycleLength = lenVal;
    Store.saveCycle(cycle);
    showToast('Cycle length updated');
    if (currentView === 'today') renderDashboard();
  });

  // Export data
  $('#export-btn').addEventListener('click', () => {
    const data = Store.getAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitflow-backup-mili-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data exported');
  });

  // Import data
  $('#import-btn').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        Store.importData(data);
        showToast('Data restored successfully');
        if (currentView === 'today') renderDashboard();
        renderSettings();
      } catch {
        showToast('Invalid backup file format');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Reset data
  $('#reset-btn').addEventListener('click', async () => {
    const ok = await showConfirm('This will clear all workout logs and cycle history. Are you sure?');
    if (ok) {
      Store.clearAll();
      showToast('Data cleared');
      location.reload();
    }
  });

  // Close iOS prompt
  $('#ios-prompt-close').addEventListener('click', () => {
    $('#ios-prompt').classList.add('hidden');
    localStorage.setItem('fitflow_ios_dismissed', 'true');
  });
}

/* ============================================================
   16. APPLICATION INITIALIZATION
   ============================================================ */
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }

  bindEvents();

  const settings = Store.getSettings();
  if (settings.setupDone) {
    $('#onboarding').classList.add('hidden');
    $('#tab-bar').classList.remove('hidden');
    showView('today');
  } else {
    $('#onboarding').classList.remove('hidden');
    $('#tab-bar').classList.add('hidden');
    const cycleInput = $('#cycle-date');
    if (cycleInput) cycleInput.value = todayStr();
  }

  checkIOSPrompt();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
