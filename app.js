/* ============================================================
   FitFlow — Complete Application Logic
   Science-backed 4-day split with menstrual cycle sync
   ============================================================ */

'use strict';

/* ============================================================
   1. EXERCISE DATABASE
   ============================================================ */
const WORKOUTS = [
  {
    name: 'Lower A — Glute & Hamstring',
    emoji: '🍑',
    muscles: 'Glutes · Hamstrings · Core',
    exercises: [
      { name: 'Barbell Hip Thrust',        sets: 4, reps: '8-12',    rest: 150, cat: 'compound', cue: 'Chin tucked, ribs down. 1-sec hard squeeze at the top.' },
      { name: 'Romanian Deadlift',          sets: 3, reps: '8-10',    rest: 120, cat: 'compound', cue: 'Soft knees, push hips back. Feel deep hamstring stretch.' },
      { name: 'Bulgarian Split Squat',      sets: 3, reps: '10-12/leg', rest: 90,  cat: 'compound', cue: 'Forward torso lean to shift load into glutes.' },
      { name: 'Lying Hamstring Curl',       sets: 3, reps: '12-15',   rest: 75,  cat: 'isolation', cue: 'Dorsiflex toes, control the eccentric slowly.' },
      { name: 'Cable Glute Kickback',       sets: 3, reps: '15-20/leg', rest: 45,  cat: 'isolation', cue: 'Kick diagonally at 30-45° for upper glute fibers.' },
    ]
  },
  {
    name: 'Upper A — Back & Shoulders',
    emoji: '🦋',
    muscles: 'Lats · Delts · Chest · Core',
    exercises: [
      { name: 'Lat Pulldown (Neutral)',     sets: 4, reps: '8-10',    rest: 120, cat: 'compound', cue: 'Drive elbows into your back pockets. Full stretch at top.' },
      { name: 'Incline DB Bench Press',     sets: 3, reps: '10-12',   rest: 90,  cat: 'compound', cue: 'Retract shoulder blades. Controlled tempo.' },
      { name: 'Single-Arm DB Row',          sets: 3, reps: '10-12/arm', rest: 75,  cat: 'compound', cue: 'Full scapular stretch at bottom, row to hip.' },
      { name: 'DB Lateral Raise',           sets: 4, reps: '12-15',   rest: 60,  cat: 'isolation', cue: 'Lead with elbows. Slight forward lean for medial delt.' },
      { name: 'Face Pulls',                 sets: 3, reps: '15-20',   rest: 60,  cat: 'isolation', cue: 'External rotation at the end. Rear delts + rotator cuff.' },
      { name: 'Plank Hold',                 sets: 3, reps: '45-60s',  rest: 45,  cat: 'isolation', cue: 'Pull belly button to spine. Breathe steadily.' },
    ]
  },
  {
    name: 'Lower B — Glute Med & Quads',
    emoji: '🔥',
    muscles: 'Glute Medius · Quads · Core',
    exercises: [
      { name: 'Kas Glute Bridge',           sets: 4, reps: '10-12',   rest: 120, cat: 'compound', cue: 'Small range of motion. Isolate the hip lockout squeeze.' },
      { name: 'Heel-Elevated Goblet Squat', sets: 3, reps: '10-12',   rest: 120, cat: 'compound', cue: 'Deep knee flexion. Keep torso upright for quad emphasis.' },
      { name: 'Deficit Reverse Lunge',      sets: 3, reps: '10-12/leg', rest: 90,  cat: 'compound', cue: 'Step back from a 2-3" block. Increased ROM at the hip.' },
      { name: 'Seated Hip Abduction',       sets: 3, reps: '15+15',   rest: 60,  cat: 'isolation', cue: '15 reps leaning forward + 15 upright (drop set).' },
      { name: 'Back Extension (Glute Bias)',sets: 3, reps: '12-15',   rest: 60,  cat: 'isolation', cue: 'Feet flared 45°, round upper back to isolate glutes.' },
    ]
  },
  {
    name: 'Upper B — Shoulders & Arms',
    emoji: '💪',
    muscles: 'Shoulders · Back · Arms · Core',
    exercises: [
      { name: 'DB Overhead Press',          sets: 3, reps: '8-10',    rest: 120, cat: 'compound', cue: 'Core braced, full lockout. Don\'t hyperextend lower back.' },
      { name: 'Seated Cable Row (Wide)',     sets: 3, reps: '10-12',   rest: 90,  cat: 'compound', cue: 'Elbows flared 45°. Squeeze shoulder blades together.' },
      { name: 'Cable Lateral Raise',        sets: 4, reps: '12-15',   rest: 60,  cat: 'isolation', cue: 'Continuous tension through full range of motion.' },
      { name: 'Incline Rear Delt Fly',      sets: 3, reps: '15-20',   rest: 60,  cat: 'isolation', cue: 'Chest on bench, keep traps relaxed. Pure rear delt.' },
      { name: 'Bicep Curl / Tricep Superset', sets: 3, reps: '12-15', rest: 60,  cat: 'isolation', cue: 'Controlled tempo. Full stretch, full contraction.' },
      { name: 'Hanging Knee Raise',         sets: 3, reps: '12-15',   rest: 45,  cat: 'isolation', cue: 'Posterior pelvic tilt at top. Exhale hard on the way up.' },
    ]
  }
];

/* ============================================================
   2. MENSTRUAL CYCLE ENGINE
   ============================================================ */
const PHASES = {
  menstrual: {
    name: 'Menstrual Phase',
    emoji: '🔴',
    color: '#e74c3c',
    intensityMod: 0.75,
    volumeMod: 0.80,
    restMod: 1.25,
    tip: 'Energy may be lower. Focus on form over intensity. Listen to your body — lighter weights are completely fine.',
    short: 'Ease In'
  },
  follicular: {
    name: 'Follicular Phase',
    emoji: '🌱',
    color: '#2ecc71',
    intensityMod: 1.0,
    volumeMod: 1.0,
    restMod: 1.0,
    tip: 'Your prime training window! Estrogen is rising — push progressive overload, chase PRs, and handle more volume.',
    short: 'Peak Power'
  },
  ovulatory: {
    name: 'Ovulatory Phase',
    emoji: '☀️',
    color: '#f39c12',
    intensityMod: 1.05,
    volumeMod: 0.85,
    restMod: 1.0,
    tip: 'Peak strength potential! Testosterone is highest. Great for heavy singles or testing PRs. Warm up thoroughly.',
    short: 'Max Strength'
  },
  luteal: {
    name: 'Luteal Phase',
    emoji: '🌙',
    color: '#9b59b6',
    intensityMod: 0.80,
    volumeMod: 0.75,
    restMod: 1.30,
    tip: 'Progesterone is high. You may feel warmer and more fatigued. Focus on steady moderate volume. Extra rest is okay.',
    short: 'Steady & Recover'
  }
};

function getCyclePhase(cycleData) {
  if (!cycleData || !cycleData.lastPeriod) return null;
  const today = new Date();
  today.setHours(0,0,0,0);
  const lastPeriod = new Date(cycleData.lastPeriod);
  lastPeriod.setHours(0,0,0,0);
  const len = cycleData.cycleLength || 28;
  const daysSince = Math.floor((today - lastPeriod) / 86400000);
  const dayInCycle = ((daysSince % len) + len) % len + 1;
  const scale = len / 28;
  const menstrualEnd  = Math.round(5  * scale);
  const follicularEnd = Math.round(13 * scale);
  const ovulatoryEnd  = Math.round(16 * scale);

  let phaseKey, dayInPhase;
  if (dayInCycle <= menstrualEnd) {
    phaseKey = 'menstrual';
    dayInPhase = dayInCycle;
  } else if (dayInCycle <= follicularEnd) {
    phaseKey = 'follicular';
    dayInPhase = dayInCycle - menstrualEnd;
  } else if (dayInCycle <= ovulatoryEnd) {
    phaseKey = 'ovulatory';
    dayInPhase = dayInCycle - follicularEnd;
  } else {
    phaseKey = 'luteal';
    dayInPhase = dayInCycle - ovulatoryEnd;
  }

  const phase = PHASES[phaseKey];
  const phaseDays = phaseKey === 'menstrual' ? menstrualEnd :
                    phaseKey === 'follicular' ? follicularEnd - menstrualEnd :
                    phaseKey === 'ovulatory'  ? ovulatoryEnd - follicularEnd :
                    len - ovulatoryEnd;

  return {
    key: phaseKey,
    ...phase,
    dayInPhase,
    dayInCycle,
    totalCycleDays: len,
    phaseTotalDays: phaseDays,
    progressPct: (dayInCycle / len) * 100
  };
}

/* ============================================================
   3. STORAGE
   ============================================================ */
const KEYS = {
  cycle:    'ff_cycle',
  logs:     'ff_logs',
  body:     'ff_body',
  streak:   'ff_streak',
  settings: 'ff_settings'
};

const Store = {
  _get(k)    { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  _set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },

  getCycle()         { return this._get(KEYS.cycle); },
  saveCycle(d)       { this._set(KEYS.cycle, d); },

  getLogs()          { return this._get(KEYS.logs) || {}; },
  getLog(date)       { return this.getLogs()[date] || null; },
  saveLog(date, log) { const all = this.getLogs(); all[date] = log; this._set(KEYS.logs, all); },

  getBody()          { return this._get(KEYS.body) || []; },
  saveBodyEntry(e)   { const all = this.getBody(); all.push(e); this._set(KEYS.body, all); },

  getStreak()        { return this._get(KEYS.streak) || { current: 0, best: 0, lastDate: null }; },
  saveStreak(s)      { this._set(KEYS.streak, s); },

  getSettings()      { return this._get(KEYS.settings) || { setupDone: false }; },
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
  const dow = now.getDay(); // 0=Sun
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
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 2800);
}

function formatRestTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2,'0')}` : `${s}s`;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning ☀️';
  if (h < 17) return 'Good Afternoon 💪';
  if (h < 21) return 'Good Evening 🌅';
  return 'Night Owl Mode 🌙';
}

function formatDate(d) {
  return new Date(d || Date.now()).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });
}

/* ============================================================
   5. REST TIMER
   ============================================================ */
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
    progress.style.strokeDasharray = circumference;
    progress.style.strokeDashoffset = '0';

    this._interval = setInterval(() => {
      this._remaining--;
      this._updateDisplay();
      // Update ring
      const pct = this._remaining / this._total;
      progress.style.strokeDashoffset = circumference * (1 - pct);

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
    $('#timer-overlay').classList.add('hidden');
    this._releaseWakeLock();
  },

  _updateDisplay() {
    const m = Math.floor(this._remaining / 60);
    const s = this._remaining % 60;
    $('#timer-time').textContent = `${m}:${String(s).padStart(2,'0')}`;
  },

  _onComplete() {
    // Vibrate
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
    showToast('⏱️ Rest complete — let\'s go!');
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
   6. STREAK MANAGER
   ============================================================ */
const StreakMgr = {
  update() {
    const streak = Store.getStreak();
    const today = todayStr();
    if (streak.lastDate === today) return streak; // already counted today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = dateStr(yesterday);

    if (streak.lastDate === yesterdayStr || streak.lastDate === today) {
      streak.current += 1;
    } else if (!streak.lastDate) {
      streak.current = 1;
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
      return 0; // streak broken
    }
    return streak.current;
  }
};

/* ============================================================
   7. PROGRESSIVE OVERLOAD ENGINE
   ============================================================ */
function getExerciseHistory(exerciseName) {
  const logs = Store.getLogs();
  const history = [];
  for (const [date, log] of Object.entries(logs)) {
    if (!log.exercises) continue;
    const ex = log.exercises.find(e => e.name === exerciseName);
    if (ex && ex.sets) {
      const maxWeight = Math.max(...ex.sets.filter(s => s.completed && s.weight > 0).map(s => s.weight), 0);
      const allRepsHit = ex.sets.every(s => s.completed);
      if (maxWeight > 0) {
        history.push({ date, maxWeight, allRepsHit });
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
  if (last2.every(h => h.allRepsHit) && last2[0].maxWeight === last2[1].maxWeight) {
    return { current: last2[1].maxWeight, suggested: last2[1].maxWeight + 2.5 };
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

  // Render view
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
  // Greeting
  $('#greeting-text').textContent = getGreeting();
  $('#date-text').textContent = formatDate();

  // Phase
  const cycle = Store.getCycle();
  const phase = getCyclePhase(cycle);
  if (phase) {
    $('#phase-emoji').textContent = phase.emoji;
    $('#phase-name').textContent = phase.name;
    $('#phase-day').textContent = `Day ${phase.dayInCycle} of ${phase.totalCycleDays}`;
    $('#phase-tip').textContent = phase.tip;
    $('#phase-intensity').textContent = phase.short;
    $('#phase-intensity').style.background = `${phase.color}22`;
    $('#phase-intensity').style.color = phase.color;
    // Progress bar
    $('#phase-progress').style.width = `${phase.progressPct}%`;
    $('#phase-marker').style.left = `${phase.progressPct}%`;
    $('#phase-card').style.display = '';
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

  // Determine next workout day
  const lastLog = Object.entries(logs).sort((a,b) => b[0].localeCompare(a[0]))[0];
  let nextDay = 0;
  if (lastLog && lastLog[1].day !== undefined) {
    nextDay = (lastLog[1].day + 1) % 4;
  }
  currentWorkoutDay = nextDay;

  const workout = WORKOUTS[nextDay];
  $('#nw-name').textContent = workout.name;
  $('#nw-muscles').textContent = workout.muscles;
  $('#nw-day-badge').textContent = `Day ${nextDay + 1}`;

  // Week dots
  const dows = [1,2,3,4,5,6,0]; // Mon-Sun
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

  // Title & phase
  $('#workout-title').textContent = `${workout.emoji} ${workout.name}`;
  if (phase) {
    const restMult = phase.restMod;
    $('#workout-phase-info').textContent = `${phase.emoji} ${phase.name} · Rest ×${restMult.toFixed(1)}`;
  } else {
    $('#workout-phase-info').textContent = '';
  }

  // Check if today's workout already started
  const todayLog = Store.getLog(todayStr());
  if (todayLog && todayLog.day === dayIndex) {
    activeWorkoutData = todayLog;
  } else {
    activeWorkoutData = null;
  }

  // Render exercises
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
        <span>SET</span><span>KG</span><span>REPS</span><span></span>
      </div>`;

    for (let si = 0; si < ex.sets; si++) {
      // Restore logged data if exists
      const savedSet = activeWorkoutData?.exercises?.[ei]?.sets?.[si];
      const isCompleted = savedSet?.completed || false;
      const savedWeight = savedSet?.weight ? savedSet.weight : '';
      const savedReps = savedSet?.reps ? savedSet.reps : '';

      setsHtml += `
      <div class="set-row${isCompleted ? ' completed' : ''}" data-set="${si}">
        <span class="set-num">${si + 1}</span>
        <input type="number" class="set-input set-weight" inputmode="decimal" 
               placeholder="${lastW || '—'}" value="${savedWeight}"
               data-ei="${ei}" data-si="${si}" step="0.5">
        <input type="number" class="set-input set-reps" inputmode="numeric" 
               placeholder="${ex.reps}" value="${savedReps}"
               data-ei="${ei}" data-si="${si}">
        <button class="set-check-btn" data-ei="${ei}" data-si="${si}">✓</button>
      </div>`;
    }
    setsHtml += '</div>';

    let overloadHtml = '';
    if (overload) {
      overloadHtml = `<div class="overload-badge">🎯 Try ${overload.suggested} kg (+2.5)</div>`;
    }

    card.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-num">${ei + 1}</span>
        <div class="exercise-info">
          <h3 class="exercise-name">${ex.name}</h3>
          <span class="exercise-meta">${ex.sets} × ${ex.reps} · ${formatRestTime(restSeconds)} rest</span>
        </div>
      </div>
      <p class="exercise-cue">💡 ${ex.cue}</p>
      ${overloadHtml}
      ${setsHtml}
    `;

    list.appendChild(card);
  });

  // Update finish button visibility
  updateFinishButton();
}

function updateFinishButton() {
  const hasAnyCompleted = !!$('.set-row.completed');
  $('#finish-workout-btn').style.display = hasAnyCompleted ? '' : 'none';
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
  const row = $(`.set-row[data-set="${si}"][data-set="${si}"]`);

  // Find the correct row
  const card = $$('.exercise-card')[ei];
  if (!card) return;
  const setRow = card.querySelectorAll('.set-row')[si];
  if (!setRow) return;

  const weightInput = setRow.querySelector('.set-weight');
  const repsInput = setRow.querySelector('.set-reps');
  const weight = parseFloat(weightInput.value) || 0;
  const reps = parseInt(repsInput.value) || 0;

  const isAlreadyCompleted = setRow.classList.contains('completed');

  if (isAlreadyCompleted) {
    // Toggle off
    setRow.classList.remove('completed');
    updateCardDoneState(card);
    saveWorkoutState();
    updateFinishButton();
    return;
  }

  // Mark completed
  setRow.classList.add('completed');
  updateCardDoneState(card);

  // Save state
  saveWorkoutState();
  updateFinishButton();

  // Start rest timer (unless it's the last set of last exercise)
  const isLastSet = si === exercise.sets - 1;
  const isLastExercise = ei === workout.exercises.length - 1;
  const cycle = Store.getCycle();
  const phase = getCyclePhase(cycle);
  const restSeconds = phase ? Math.round(exercise.rest * phase.restMod) : exercise.rest;

  if (!(isLastSet && isLastExercise)) {
    Timer.start(restSeconds);
  }

  // Vibrate feedback
  if (navigator.vibrate) navigator.vibrate(50);
}

function saveWorkoutState() {
  const workout = WORKOUTS[currentWorkoutDay];
  const exercises = [];

  workout.exercises.forEach((ex, ei) => {
    const card = $$('.exercise-card')[ei];
    if (!card) return;
    const sets = [];
    card.querySelectorAll('.set-row').forEach((row, si) => {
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

  // Mark completion time
  const log = Store.getLog(todayStr());
  if (log) {
    log.completedAt = new Date().toISOString();
    Store.saveLog(todayStr(), log);
  }

  // Update streak
  StreakMgr.update();

  // Show celebration
  const burst = document.createElement('div');
  burst.className = 'completion-burst';
  burst.textContent = '🎉';
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 1000);

  showToast('🏆 Workout complete! Great work!');

  // Navigate to dashboard
  setTimeout(() => showView('today'), 800);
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
      <canvas class="ep-sparkline" data-exercise="${name}" width="300" height="50"></canvas>
      ${history.length > 1 ? `<span style="font-size:11px;color:var(--text3);">${changeStr} kg over ${history.length} sessions</span>` : ''}
      ${overload ? `<div class="overload-badge">🎯 Ready to increase to ${overload.suggested} kg</div>` : ''}
    </div>`;
  });

  if (!hasData) {
    html = `<div class="empty-state">
      <div class="empty-state-emoji">📊</div>
      <p>No exercise data yet.<br>Complete a workout to start tracking!</p>
    </div>`;
  }

  container.innerHTML = html;

  // Draw sparklines
  if (hasData) {
    container.querySelectorAll('.ep-sparkline').forEach(canvas => {
      const name = canvas.dataset.exercise;
      const history = getExerciseHistory(name);
      drawSparkline(canvas, history.map(h => h.maxWeight));
    });
  }
}

function drawSparkline(canvas, values) {
  if (values.length < 2) return;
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
  const pad = 4;

  ctx.beginPath();
  values.forEach((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  gradient.addColorStop(0, '#ff6b6b');
  gradient.addColorStop(1, '#ee5a24');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  // Fill under the line
  const lastX = pad + ((values.length - 1) / (values.length - 1)) * (w - pad * 2);
  const lastY = h - pad - ((values[values.length - 1] - min) / range) * (h - pad * 2);
  ctx.lineTo(lastX, h);
  ctx.lineTo(pad, h);
  ctx.closePath();
  const fillGrad = ctx.createLinearGradient(0, 0, 0, h);
  fillGrad.addColorStop(0, 'rgba(255,107,107,0.15)');
  fillGrad.addColorStop(1, 'rgba(255,107,107,0)');
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Draw last point dot
  ctx.beginPath();
  ctx.arc(lastX, lastY, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#ff6b6b';
  ctx.fill();
}

function renderBodyProgress(container) {
  const metrics = Store.getBody();

  let html = `<div class="ep-card">
    <h4 class="ep-name" style="margin-bottom:12px">Log Body Weight</h4>
    <div class="body-input-row">
      <input type="number" id="body-weight-input" placeholder="Weight (kg)" inputmode="decimal" step="0.1">
      <button id="log-body-btn">Log</button>
    </div>`;

  if (metrics.length > 0) {
    html += `<canvas id="body-chart" class="body-chart" width="300" height="160"></canvas>`;
    const latest = metrics[metrics.length - 1];
    const first = metrics[0];
    const change = latest.weight - first.weight;
    html += `<span style="font-size:12px;color:var(--text2)">Latest: ${latest.weight} kg · Change: ${change > 0 ? '+' : ''}${change.toFixed(1)} kg over ${metrics.length} entries</span>`;
  }
  html += `</div>`;

  container.innerHTML = html;

  // Draw body chart
  if (metrics.length >= 2) {
    const canvas = $('#body-chart');
    if (canvas) drawSparkline(canvas, metrics.map(m => m.weight));
  }

  // Bind log button
  const logBtn = $('#log-body-btn');
  if (logBtn) {
    logBtn.onclick = () => {
      const w = parseFloat($('#body-weight-input').value);
      if (!w || w < 20 || w > 300) { showToast('Enter a valid weight'); return; }
      Store.saveBodyEntry({ date: todayStr(), weight: w });
      $('#body-weight-input').value = '';
      showToast(`📏 Logged ${w} kg`);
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
      <div class="empty-state-emoji">📝</div>
      <p>No workouts logged yet.<br>Start your first workout!</p>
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
        <span class="history-detail">${totalSets} sets · ${Math.round(totalVolume)} kg volume</span>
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
    $('#s-cycle-date').value = cycle.lastPeriod || '';
    $('#s-cycle-length').value = cycle.cycleLength || 28;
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
  const dismissed = localStorage.getItem('ff_ios_dismissed');

  if (isIOS && !isStandalone && !dismissed) {
    setTimeout(() => {
      $('#ios-prompt').classList.remove('hidden');
    }, 2000);
  }
}

/* ============================================================
   15. EVENT BINDINGS
   ============================================================ */
function bindEvents() {
  // Tab navigation
  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => showView(btn.dataset.tab));
  });

  // Onboarding
  $('#start-btn').addEventListener('click', () => {
    const dateVal = $('#cycle-date').value;
    const lenVal = parseInt($('#cycle-length').value);
    if (!dateVal) { showToast('Please enter your last period date'); return; }
    if (!lenVal || lenVal < 20 || lenVal > 45) { showToast('Cycle length should be 20-45 days'); return; }

    Store.saveCycle({ lastPeriod: dateVal, cycleLength: lenVal });
    Store.saveSettings({ setupDone: true });

    $('#onboarding').classList.add('hidden');
    $('#tab-bar').classList.remove('hidden');
    showView('today');
    showToast('🎉 Welcome to FitFlow!');
  });

  // Start workout from dashboard
  $('#start-workout-btn').addEventListener('click', () => {
    showView('workout');
  });

  // Day selector
  $$('.day-sel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      renderWorkout(parseInt(btn.dataset.day));
    });
  });

  // Set check buttons (delegated)
  $('#exercise-list').addEventListener('click', e => {
    const btn = e.target.closest('.set-check-btn');
    if (!btn) return;
    const ei = parseInt(btn.dataset.ei);
    const si = parseInt(btn.dataset.si);
    handleSetCheck(ei, si);
  });

  // Auto-save on input change (delegated)
  $('#exercise-list').addEventListener('input', e => {
    if (e.target.classList.contains('set-input')) {
      // Debounced save
      clearTimeout(e.target._saveTimer);
      e.target._saveTimer = setTimeout(() => saveWorkoutState(), 300);
    }
  });

  // Finish workout
  $('#finish-workout-btn').addEventListener('click', async () => {
    const ok = await showConfirm('Complete this workout?');
    if (ok) completeWorkout();
  });

  // Timer controls
  $('#timer-skip').addEventListener('click', () => Timer.stop());
  $('#timer-add').addEventListener('click', () => Timer.addTime(30));

  // Progress tabs
  $$('.ptab-btn').forEach(btn => {
    btn.addEventListener('click', () => renderProgressTab(btn.dataset.ptab));
  });

  // Settings — save cycle
  $('#save-cycle-btn').addEventListener('click', () => {
    const dateVal = $('#s-cycle-date').value;
    const lenVal = parseInt($('#s-cycle-length').value);
    if (!dateVal) { showToast('Please enter a date'); return; }
    if (!lenVal || lenVal < 20 || lenVal > 45) { showToast('Invalid cycle length'); return; }
    Store.saveCycle({ lastPeriod: dateVal, cycleLength: lenVal });
    showToast('✅ Cycle data updated');
    if (currentView === 'today') renderDashboard();
  });

  // Settings — export
  $('#export-btn').addEventListener('click', () => {
    const data = Store.getAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitflow-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 Data exported');
  });

  // Settings — import
  $('#import-btn').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        Store.importData(data);
        showToast('✅ Data imported successfully');
        if (currentView === 'today') renderDashboard();
        renderSettings();
      } catch(err) {
        showToast('❌ Invalid file format');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Settings — reset
  $('#reset-btn').addEventListener('click', async () => {
    const ok = await showConfirm('This will erase ALL your data. Are you sure?');
    if (ok) {
      Store.clearAll();
      showToast('🗑️ All data cleared');
      location.reload();
    }
  });

  // iOS prompt close
  $('#ios-prompt-close').addEventListener('click', () => {
    $('#ios-prompt').classList.add('hidden');
    localStorage.setItem('ff_ios_dismissed', 'true');
  });
}

/* ============================================================
   16. APP INITIALIZATION
   ============================================================ */
function init() {
  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Request persistent storage
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }

  // Bind events
  bindEvents();

  // Check setup state
  const settings = Store.getSettings();
  if (settings.setupDone) {
    $('#onboarding').classList.add('hidden');
    $('#tab-bar').classList.remove('hidden');
    showView('today');
  } else {
    // Show onboarding, hide tab bar
    $('#onboarding').classList.remove('hidden');
    $('#tab-bar').classList.add('hidden');
    // Set default date to today
    $('#cycle-date').value = todayStr();
  }

  // iOS install prompt
  checkIOSPrompt();
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
