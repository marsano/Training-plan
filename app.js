import { PLAN, EVENTS, RACE_INFO } from './plan.js';

// ── STATE ──────────────────────────────────────────────────
const STATE_KEY = 'trail_plan_v2';
let state = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');

function save() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }
function getS(date) { return state[date] || {}; }

// ── HELPERS ───────────────────────────────────────────────
const today = new Date();
today.setHours(0, 0, 0, 0);

function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(str) {
  const d = parseDate(str);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
}

function isToday(str) {
  return parseDate(str).getTime() === today.getTime();
}

function isPast(str) {
  return parseDate(str) < today;
}

function daysUntil(str) {
  return Math.ceil((parseDate(str) - today) / 86400000);
}

function isWeekend(day) {
  return day === 'Sam' || day === 'Dim';
}

function groupPlan() {
  const phases = {};
  for (const s of PLAN) {
    if (!phases[s.phase]) phases[s.phase] = { label: '', weeks: {} };
    if (s.phaseLabel) phases[s.phase].label = s.phaseLabel;
    if (!phases[s.phase].weeks[s.week]) phases[s.phase].weeks[s.week] = { label: '', sessions: [] };
    if (s.weekLabel) phases[s.phase].weeks[s.week].label = s.weekLabel;
    phases[s.phase].weeks[s.week].sessions.push(s);
  }
  return phases;
}

// ── TYPE CONFIG ───────────────────────────────────────────
const TYPE_CLASS = {
  EF: 't-EF', VMA: 't-VMA', TEMPO: 't-TEMPO', RENFO: 't-RENFO',
  TRAIL: 't-TRAIL', RANDO: 't-RANDO', WC: 't-WC', RACE: 't-RACE', REPOS: 't-REPOS'
};

// ── RENDER SESSION ─────────────────────────────────────────
function renderSession(s) {
  const st = getS(s.date);
  const done = !!st.done;
  const todayFlag = isToday(s.date);
  const hasFeedback = !!(st.rating || st.note);

  const card = document.createElement('div');
  card.className = [
    'session-card',
    'type-' + s.type,
    done ? 'done' : '',
    todayFlag ? 'is-today' : '',
    s.isEvent ? 'is-event' : ''
  ].filter(Boolean).join(' ');
  card.id = 'sess-' + s.date;

  // Main row
  const main = document.createElement('div');
  main.className = 'session-main';

  // Check
  const checkDiv = document.createElement('div');
  checkDiv.className = 'session-check';
  checkDiv.onclick = () => toggleDone(s.date);
  checkDiv.innerHTML = `<div class="check-circle"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="var(--green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;

  // Day
  const dayDiv = document.createElement('div');
  dayDiv.className = 'session-day' + (isWeekend(s.day) ? ' weekend' : '');
  dayDiv.textContent = s.day;

  // Date
  const dateDiv = document.createElement('div');
  dateDiv.className = 'session-date';
  dateDiv.textContent = formatDate(s.date);
  if (todayFlag) {
    const tag = document.createElement('span');
    tag.className = 'today-tag';
    tag.textContent = "auj.";
    dateDiv.appendChild(tag);
  }

  // Type badge
  const typeDiv = document.createElement('div');
  typeDiv.className = 'session-type-badge ' + (TYPE_CLASS[s.type] || '');
  typeDiv.textContent = s.type;

  // Body
  const bodyDiv = document.createElement('div');
  bodyDiv.className = 'session-body';
  const contentEl = document.createElement('div');
  contentEl.className = 'session-content';
  contentEl.textContent = s.content || '';
  if (!s.content) {
    contentEl.style.color = 'var(--muted)';
    contentEl.textContent = 'Repos';
  }
  bodyDiv.appendChild(contentEl);
  if (s.note) {
    const noteEl = document.createElement('div');
    noteEl.className = 'session-note';
    noteEl.textContent = s.note;
    bodyDiv.appendChild(noteEl);
  }

  // KM
  const kmDiv = document.createElement('div');
  kmDiv.className = 'session-km';
  if (s.km) {
    const strong = document.createElement('strong');
    strong.textContent = s.km;
    kmDiv.appendChild(strong);
    kmDiv.appendChild(document.createTextNode('km'));
  } else {
    kmDiv.innerHTML = '<span style="color:var(--muted)">—</span>';
  }
  if (s.dp) {
    const dp = document.createElement('span');
    dp.style.cssText = 'color:var(--blue);font-size:10px';
    dp.textContent = ' ' + s.dp + 'm\u2191';
    kmDiv.appendChild(dp);
  }

  // Feedback btn
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'session-actions';
  const fbBtn = document.createElement('button');
  fbBtn.className = 'btn-feedback' + (hasFeedback ? ' has-feedback' : '');
  fbBtn.textContent = hasFeedback ? (st.rating ? '\u2B50'.repeat(st.rating) : '\u270F\uFE0F') : '+ avis';
  fbBtn.onclick = () => toggleFeedback(s.date);
  actionsDiv.appendChild(fbBtn);

  main.appendChild(checkDiv);
  main.appendChild(dayDiv);
  main.appendChild(dateDiv);
  main.appendChild(typeDiv);
  main.appendChild(bodyDiv);
  main.appendChild(kmDiv);
  main.appendChild(actionsDiv);
  card.appendChild(main);

  // Feedback panel
  const panel = document.createElement('div');
  panel.className = 'feedback-panel';
  panel.id = 'fb-' + s.date;
  panel.style.display = 'none';

  const fbTitle = document.createElement('div');
  fbTitle.className = 'feedback-title';
  fbTitle.textContent = 'Ressenti après la séance';

  const ratingRow = document.createElement('div');
  ratingRow.className = 'rating-row';
  const emojis = ['\uD83D\uDE35', '\uD83D\uDE13', '\uD83D\uDE10', '\uD83D\uDCAA', '\uD83D\uDD25'];
  for (let i = 1; i <= 5; i++) {
    const rb = document.createElement('button');
    rb.className = 'rating-btn' + (st.rating === i ? ' selected' : '');
    rb.textContent = emojis[i - 1];
    rb.dataset.date = s.date;
    rb.dataset.rating = i;
    rb.onclick = (e) => setRating(s.date, parseInt(e.currentTarget.dataset.rating));
    ratingRow.appendChild(rb);
  }

  const textarea = document.createElement('textarea');
  textarea.className = 'feedback-input';
  textarea.id = 'note-' + s.date;
  textarea.placeholder = 'Notes : sensations, météo, chrono...';
  textarea.value = st.note || '';

  const fbActions = document.createElement('div');
  fbActions.className = 'feedback-actions';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn-cancel';
  cancelBtn.textContent = 'Annuler';
  cancelBtn.onclick = () => toggleFeedback(s.date);

  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn-save';
  saveBtn.textContent = 'Sauvegarder';
  saveBtn.onclick = () => saveFeedback(s.date);

  fbActions.appendChild(cancelBtn);
  fbActions.appendChild(saveBtn);

  panel.appendChild(fbTitle);
  panel.appendChild(ratingRow);
  panel.appendChild(textarea);
  panel.appendChild(fbActions);
  card.appendChild(panel);

  return card;
}

// ── RENDER WEEK ────────────────────────────────────────────
function renderWeek(weekNum, weekData, phaseNum) {
  const sessions = weekData.sessions;
  const doneCount = sessions.filter(s => getS(s.date).done).length;
  const totalKm = sessions.reduce((a, s) => a + (s.km || 0), 0);
  const totalDp = sessions.reduce((a, s) => a + (s.dp || 0), 0);
  const pct = sessions.length ? Math.round(doneCount / sessions.length * 100) : 0;
  const isCurrentWeek = sessions.some(s => isToday(s.date));
  const hasFuture = sessions.some(s => !isPast(s.date));
  const isOpen = isCurrentWeek || hasFuture;
  const weekId = 'w' + phaseNum + '-' + weekNum;

  const block = document.createElement('div');
  block.className = 'week-block';

  // Header
  const header = document.createElement('div');
  header.className = 'week-header';
  header.onclick = () => toggleWeek(weekId);

  const wLabel = document.createElement('span');
  wLabel.className = 'week-label';
  wLabel.textContent = 'Semaine ' + weekNum;

  const wPeriod = document.createElement('span');
  wPeriod.className = 'week-period';
  wPeriod.textContent = weekData.label;

  const wStats = document.createElement('div');
  wStats.className = 'week-stats';
  wStats.innerHTML = `<span class="week-stat"><strong>${doneCount}/${sessions.length}</strong></span>` +
    (totalKm ? `<span class="week-stat"><strong>${totalKm}</strong>km</span>` : '') +
    (totalDp ? `<span class="week-stat" style="color:var(--blue)"><strong>${totalDp}</strong>D+</span>` : '');

  const chev = document.createElement('span');
  chev.className = 'week-chevron' + (isOpen ? ' open' : '');
  chev.id = 'chev-' + weekId;
  chev.textContent = '\u25B6';

  header.appendChild(wLabel);
  header.appendChild(wPeriod);
  header.appendChild(wStats);
  header.appendChild(chev);

  // Mini progress
  const miniWrap = document.createElement('div');
  miniWrap.className = 'week-progress-mini';
  const miniFill = document.createElement('div');
  miniFill.className = 'week-progress-mini-fill';
  miniFill.style.width = pct + '%';
  miniWrap.appendChild(miniFill);

  // Sessions container
  const sessionsEl = document.createElement('div');
  sessionsEl.className = 'sessions';
  sessionsEl.id = weekId;
  sessionsEl.style.display = isOpen ? 'flex' : 'none';
  sessions.forEach(s => sessionsEl.appendChild(renderSession(s)));

  block.appendChild(header);
  block.appendChild(miniWrap);
  block.appendChild(sessionsEl);
  return block;
}

// ── RENDER PLAN ────────────────────────────────────────────
function renderPlan() {
  const root = document.getElementById('plan-root');
  root.innerHTML = '';
  const phases = groupPlan();

  for (const [pNum, phase] of Object.entries(phases)) {
    const phaseBlock = document.createElement('div');
    phaseBlock.className = 'phase-block';

    const phaseTitle = document.createElement('div');
    phaseTitle.className = 'phase-title';
    phaseTitle.innerHTML = `<span class="phase-num">Phase ${pNum}</span> ${phase.label}`;
    phaseBlock.appendChild(phaseTitle);

    for (const [wNum, wData] of Object.entries(phase.weeks)) {
      phaseBlock.appendChild(renderWeek(wNum, wData, pNum));
    }
    root.appendChild(phaseBlock);
  }
}

// ── RENDER DASHBOARD ───────────────────────────────────────
function renderDashboard() {
  const nonRest = PLAN.filter(s => s.type !== 'REPOS');
  const doneSessions = nonRest.filter(s => getS(s.date).done).length;
  const totalSessions = nonRest.length;
  const kmDone = PLAN.filter(s => getS(s.date).done).reduce((a, s) => a + (s.km || 0), 0);
  const dpDone = PLAN.filter(s => getS(s.date).done).reduce((a, s) => a + (s.dp || 0), 0);
  const totalKm = PLAN.reduce((a, s) => a + (s.km || 0), 0);
  const daysLeft = daysUntil(RACE_INFO.date);
  const pct = totalSessions ? Math.round(doneSessions / totalSessions * 100) : 0;

  const root = document.getElementById('dashboard-root');
  root.innerHTML = '';

  // Cards
  const dashboard = document.createElement('div');
  dashboard.className = 'dashboard';
  const cards = [
    { label: 'Jours avant la course', value: daysLeft > 0 ? daysLeft : '🏆', unit: daysLeft > 0 ? 'j' : '', sub: 'Trail Alpes · 20 juin 2026' },
    { label: 'Séances réalisées', value: doneSessions, unit: '/' + totalSessions, sub: pct + '% du plan' },
    { label: 'Km parcourus', value: kmDone, unit: '/' + totalKm + 'km', sub: dpDone + 'm D+ cumulé' },
    { label: 'Progression', value: pct, unit: '%', sub: (totalSessions - doneSessions) + ' séances restantes' },
  ];
  cards.forEach(c => {
    const card = document.createElement('div');
    card.className = 'dash-card';
    card.innerHTML = `<div class="dash-card-label">${c.label}</div><div class="dash-card-value">${c.value}<span>${c.unit}</span></div><div class="dash-card-sub">${c.sub}</div>`;
    dashboard.appendChild(card);
  });
  root.appendChild(dashboard);

  // Events
  const evList = document.createElement('div');
  evList.className = 'events-list';
  EVENTS.forEach(ev => {
    const d = daysUntil(ev.date);
    let cls = 'past', label = 'Terminé';
    if (d > 0) { cls = d <= 14 ? 'soon' : ''; label = 'J-' + d; }
    if (d === 0) { cls = 'today'; label = 'Aujourd\u2019hui !'; }

    const item = document.createElement('div');
    item.className = 'event-item';
    item.innerHTML = `<div class="event-emoji">${ev.emoji}</div><div class="event-info"><div class="event-name">${ev.label}</div><div class="event-detail">${ev.target} \u00B7 ${formatDate(ev.date)}</div></div><div class="event-days ${cls}">${label}</div>`;
    evList.appendChild(item);
  });
  root.appendChild(evList);

  // Weekly chart
  const chartWrap = document.createElement('div');
  chartWrap.className = 'weekly-chart';
  const chartTitle = document.createElement('div');
  chartTitle.className = 'chart-title';
  chartTitle.textContent = 'Volume km par semaine';
  chartWrap.appendChild(chartTitle);

  const weekKm = {}, weekDoneKm = {};
  PLAN.forEach(s => {
    if (!weekKm[s.week]) { weekKm[s.week] = 0; weekDoneKm[s.week] = 0; }
    weekKm[s.week] += s.km || 0;
    if (getS(s.date).done) weekDoneKm[s.week] += s.km || 0;
  });
  const maxKm = Math.max(...Object.values(weekKm), 1);
  const currentWeek = PLAN.find(s => isToday(s.date))?.week;

  const barsEl = document.createElement('div');
  barsEl.className = 'chart-bars';
  Object.entries(weekKm).forEach(([w, km]) => {
    const h = Math.round((km / maxKm) * 70);
    const doneH = Math.round(((weekDoneKm[w] || 0) / maxKm) * 70);
    const isCur = parseInt(w) === currentWeek;
    const wrap = document.createElement('div');
    wrap.className = 'chart-bar-wrap';
    wrap.innerHTML = `<div class="chart-bar-km">${km}</div><div style="position:relative;height:${h}px;width:100%"><div class="chart-bar has-data" style="height:100%;position:absolute;bottom:0;width:100%"></div><div class="chart-bar${isCur ? ' current' : ''}" style="height:${doneH}px;position:absolute;bottom:0;width:100%;background:${isCur ? 'var(--green)' : 'var(--green-d)'}"></div></div><div class="chart-bar-label">S${w}</div>`;
    barsEl.appendChild(wrap);
  });
  chartWrap.appendChild(barsEl);
  root.appendChild(chartWrap);
}

// ── UPDATE GLOBAL PROGRESS ─────────────────────────────────
function updateProgress() {
  const nonRest = PLAN.filter(s => s.type !== 'REPOS');
  const done = nonRest.filter(s => getS(s.date).done).length;
  const pct = nonRest.length ? Math.round(done / nonRest.length * 100) : 0;
  const kmDone = PLAN.filter(s => getS(s.date).done).reduce((a, s) => a + (s.km || 0), 0);
  const dpDone = PLAN.filter(s => getS(s.date).done).reduce((a, s) => a + (s.dp || 0), 0);

  const fill = document.getElementById('global-fill');
  const label = document.getElementById('global-label');
  const strip = document.getElementById('stats-strip');
  const daysEl = document.getElementById('days-left');

  if (fill) fill.style.width = pct + '%';
  if (label) label.innerHTML = '<strong style="color:var(--green)">' + done + '</strong> / ' + nonRest.length + ' séances';
  if (strip) strip.innerHTML = `<span class="stat-pill"><strong>${kmDone}</strong> km</span><span class="stat-pill" style="color:var(--blue)"><strong>${dpDone}</strong> D+</span><span class="stat-pill"><strong>${pct}%</strong></span>`;

  const dLeft = daysUntil(RACE_INFO.date);
  if (daysEl) daysEl.textContent = dLeft > 0 ? dLeft : '\uD83C\uDFC6';
}

// ── ACTIONS ────────────────────────────────────────────────
function toggleDone(date) {
  if (!state[date]) state[date] = {};
  state[date].done = !state[date].done;
  save();

  const s = PLAN.find(s => s.date === date);
  const oldEl = document.getElementById('sess-' + date);
  if (oldEl && s) {
    const newEl = renderSession(s);
    oldEl.replaceWith(newEl);
  }
  updateProgress();
  updateWeekProgress();
}

function toggleFeedback(date) {
  const panel = document.getElementById('fb-' + date);
  if (panel) panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function setRating(date, rating) {
  if (!state[date]) state[date] = {};
  state[date].rating = state[date].rating === rating ? null : rating;
  save();
  const panel = document.getElementById('fb-' + date);
  if (panel) {
    panel.querySelectorAll('.rating-btn').forEach((btn, i) => {
      btn.classList.toggle('selected', state[date].rating === i + 1);
    });
  }
}

function saveFeedback(date) {
  if (!state[date]) state[date] = {};
  const noteEl = document.getElementById('note-' + date);
  if (noteEl) state[date].note = noteEl.value;
  save();
  toggleFeedback(date);
  // Update feedback button
  const card = document.getElementById('sess-' + date);
  if (card) {
    const btn = card.querySelector('.btn-feedback');
    const st = getS(date);
    if (btn) {
      btn.classList.toggle('has-feedback', !!(st.rating || st.note));
      const emojis = ['\u2B50', '\u2B50\u2B50', '\u2B50\u2B50\u2B50', '\u2B50\u2B50\u2B50\u2B50', '\u2B50\u2B50\u2B50\u2B50\u2B50'];
      btn.textContent = st.rating ? emojis[st.rating - 1] : (st.note ? '\u270F\uFE0F' : '+ avis');
    }
  }
}

function toggleWeek(id) {
  const el = document.getElementById(id);
  const chev = document.getElementById('chev-' + id);
  if (!el) return;
  const open = el.style.display !== 'none';
  el.style.display = open ? 'none' : 'flex';
  if (chev) chev.classList.toggle('open', !open);
}

function updateWeekProgress() {
  const phases = groupPlan();
  for (const [pNum, phase] of Object.entries(phases)) {
    for (const [wNum, wData] of Object.entries(phase.weeks)) {
      const sessions = wData.sessions;
      const doneCount = sessions.filter(s => getS(s.date).done).length;
      const pct = sessions.length ? Math.round(doneCount / sessions.length * 100) : 0;
      const weekId = 'w' + pNum + '-' + wNum;
      const sessEl = document.getElementById(weekId);
      if (sessEl) {
        const miniBar = sessEl.previousElementSibling?.querySelector('.week-progress-mini-fill');
        if (miniBar) miniBar.style.width = pct + '%';
      }
    }
  }
}

// ── TABS ──────────────────────────────────────────────────
function showTab(tab) {
  document.getElementById('content-plan').style.display = tab === 'plan' ? 'block' : 'none';
  document.getElementById('content-dashboard').style.display = tab === 'dashboard' ? 'block' : 'none';
  document.getElementById('tab-plan').classList.toggle('active', tab === 'plan');
  document.getElementById('tab-dashboard').classList.toggle('active', tab === 'dashboard');
  if (tab === 'dashboard') renderDashboard();
}

// Expose to HTML onclick
window.showTab = showTab;
window.toggleDone = toggleDone;
window.toggleFeedback = toggleFeedback;
window.setRating = setRating;
window.saveFeedback = saveFeedback;
window.toggleWeek = toggleWeek;

// ── INIT ──────────────────────────────────────────────────
renderPlan();
updateProgress();

// Scroll to today
setTimeout(() => {
  const el = document.querySelector('.is-today');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}, 150);
