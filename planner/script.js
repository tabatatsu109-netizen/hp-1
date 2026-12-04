'use strict';

// ===== FORMATIONS =====
const FORMATIONS = {
  '4-3-3': [
    {id:'GK',  label:'GK',  x:50, y:88},
    {id:'RB',  label:'RB',  x:80, y:70},
    {id:'CB2', label:'CB',  x:60, y:70},
    {id:'CB1', label:'CB',  x:40, y:70},
    {id:'LB',  label:'LB',  x:20, y:70},
    {id:'RCM', label:'MF',  x:70, y:48},
    {id:'CM',  label:'MF',  x:50, y:48},
    {id:'LCM', label:'MF',  x:30, y:48},
    {id:'RW',  label:'RW',  x:78, y:22},
    {id:'CF',  label:'CF',  x:50, y:16},
    {id:'LW',  label:'LW',  x:22, y:22},
  ],
  '4-4-2': [
    {id:'GK',  label:'GK',  x:50, y:88},
    {id:'RB',  label:'RB',  x:80, y:70},
    {id:'CB2', label:'CB',  x:60, y:70},
    {id:'CB1', label:'CB',  x:40, y:70},
    {id:'LB',  label:'LB',  x:20, y:70},
    {id:'RM',  label:'MF',  x:80, y:48},
    {id:'RCM', label:'MF',  x:60, y:48},
    {id:'LCM', label:'MF',  x:40, y:48},
    {id:'LM',  label:'MF',  x:20, y:48},
    {id:'RS',  label:'FW',  x:65, y:18},
    {id:'LS',  label:'FW',  x:35, y:18},
  ],
  '4-2-3-1': [
    {id:'GK',  label:'GK',  x:50, y:88},
    {id:'RB',  label:'RB',  x:80, y:70},
    {id:'CB2', label:'CB',  x:60, y:70},
    {id:'CB1', label:'CB',  x:40, y:70},
    {id:'LB',  label:'LB',  x:20, y:70},
    {id:'RDM', label:'DM',  x:62, y:55},
    {id:'LDM', label:'DM',  x:38, y:55},
    {id:'RW',  label:'RW',  x:75, y:35},
    {id:'CAM', label:'AM',  x:50, y:35},
    {id:'LW',  label:'LW',  x:25, y:35},
    {id:'CF',  label:'CF',  x:50, y:16},
  ],
  '3-5-2': [
    {id:'GK',  label:'GK',  x:50, y:88},
    {id:'RCB', label:'CB',  x:68, y:70},
    {id:'CB',  label:'CB',  x:50, y:70},
    {id:'LCB', label:'CB',  x:32, y:70},
    {id:'RWB', label:'WB',  x:88, y:48},
    {id:'RCM', label:'MF',  x:65, y:48},
    {id:'CM',  label:'MF',  x:50, y:48},
    {id:'LCM', label:'MF',  x:35, y:48},
    {id:'LWB', label:'WB',  x:12, y:48},
    {id:'RS',  label:'FW',  x:65, y:18},
    {id:'LS',  label:'FW',  x:35, y:18},
  ],
  '3-4-3': [
    {id:'GK',  label:'GK',  x:50, y:88},
    {id:'RCB', label:'CB',  x:68, y:70},
    {id:'CB',  label:'CB',  x:50, y:70},
    {id:'LCB', label:'CB',  x:32, y:70},
    {id:'RM',  label:'MF',  x:80, y:48},
    {id:'RCM', label:'MF',  x:60, y:48},
    {id:'LCM', label:'MF',  x:40, y:48},
    {id:'LM',  label:'MF',  x:20, y:48},
    {id:'RW',  label:'RW',  x:75, y:18},
    {id:'CF',  label:'CF',  x:50, y:14},
    {id:'LW',  label:'LW',  x:25, y:18},
  ],
};

// ===== 8人制フォーメーション (U8〜U12) =====
const FORMATIONS_8 = {
  '3-3-1': [
    {id:'GK',  label:'GK', x:50, y:88},
    {id:'RCB', label:'CB', x:68, y:70},
    {id:'CB',  label:'CB', x:50, y:70},
    {id:'LCB', label:'CB', x:32, y:70},
    {id:'RM',  label:'MF', x:72, y:48},
    {id:'CM',  label:'MF', x:50, y:48},
    {id:'LM',  label:'MF', x:28, y:48},
    {id:'CF',  label:'FW', x:50, y:20},
  ],
  '2-3-2': [
    {id:'GK',  label:'GK', x:50, y:88},
    {id:'RB',  label:'RB', x:70, y:72},
    {id:'LB',  label:'LB', x:30, y:72},
    {id:'RM',  label:'MF', x:72, y:48},
    {id:'CM',  label:'MF', x:50, y:48},
    {id:'LM',  label:'MF', x:28, y:48},
    {id:'RS',  label:'FW', x:65, y:22},
    {id:'LS',  label:'FW', x:35, y:22},
  ],
  '3-2-2': [
    {id:'GK',  label:'GK', x:50, y:88},
    {id:'RCB', label:'CB', x:68, y:70},
    {id:'CB',  label:'CB', x:50, y:70},
    {id:'LCB', label:'CB', x:32, y:70},
    {id:'RM',  label:'MF', x:65, y:48},
    {id:'LM',  label:'MF', x:35, y:48},
    {id:'RS',  label:'FW', x:65, y:22},
    {id:'LS',  label:'FW', x:35, y:22},
  ],
  '2-4-1': [
    {id:'GK',  label:'GK', x:50, y:88},
    {id:'RB',  label:'RB', x:70, y:72},
    {id:'LB',  label:'LB', x:30, y:72},
    {id:'RM',  label:'MF', x:80, y:48},
    {id:'RCM', label:'MF', x:57, y:48},
    {id:'LCM', label:'MF', x:43, y:48},
    {id:'LM',  label:'MF', x:20, y:48},
    {id:'CF',  label:'FW', x:50, y:20},
  ],
};

const COMPETITION_OPTIONS = ['U-15リーグ','U-14リーグ','U-13リーグ','U-12リーグ','TM','カップ戦','その他'];
const CATEGORY_OPTIONS = ['U15','U14','U13','U12','U11','U10','U9','U8'];

function is8man(category) {
  if (!category) return false;
  const n = parseInt(category.replace('U',''));
  return !isNaN(n) && n <= 12;
}

function getFormationsByCategory(category) {
  return is8man(category) ? FORMATIONS_8 : FORMATIONS;
}

function updateFormationSelect(selectId, category) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const fmts = getFormationsByCategory(category);
  const prev = sel.value;
  sel.innerHTML = Object.keys(fmts).map(f => `<option value="${f}">${f}</option>`).join('');
  if (fmts[prev]) sel.value = prev;
}

// ===== STATE =====
let players = [];
let matches = [];
let schedules = [];
let posts = [];
let currentMatch = null;
let currentPage = 'page-dashboard';
let navHistory = [];
let editingSchedId = null;
let editingPlayerIdx = null;
let selectedPosId = null;
let selectedStripId = null;
let scheduleFilter = 'all';
let matchFilter = 'all';
let playerGradeFilter = 'all';
let playerPosFilter = 'all';
let currentPostType = 'お知らせ';
let currentPostTab = 'compose';
let selectedAnnSchedId = null;
let confirmCb = null;
let importPreviewRows = [];
let opponents = [];
let editingOpponentIdx = null;
let oppImportPreviewRows = [];
let oppPickerTarget = null;
let oppSearchQuery = '';
let competitions = [];
let editingCompetitionIdx = null;
let statsTab = 'competition';
let surveys = [];
let editingSurveyIdx = null;
let surveyQuestions = [];
let surveyParticipants = [];
let participantSearchQuery = '';
let currentSurveyId = null;
let surveyResponses = [];
let surveyResultsLoading = false;
let responseSearchQuery = '';
let expandedResponseKeys = new Set();
let shokudoSessions = [];   // 食堂: 食事セッション {id, date, menu, cups:{playerId:杯数}}
let shokudoBmi = [];        // 食堂: BMI記録 {id, playerId, date, height, weight, bmi}
let editingShokudoId = null;
let shokudoTab = 'input';
let shokudoRankMetric = 'count';

// ===== SETTINGS =====
// clubName/clubId/firebaseUrl は mp-config.js のみ。LocalStorageには firebaseSecret だけ保存。
function getSecretKey() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.clubId ? `mp_secret_${cfg.clubId}` : 'mp_secret';
}
function getGasStoreKey(suffix) {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.clubId ? `mp_gas_${suffix}_${cfg.clubId}` : `mp_gas_${suffix}`;
}
function getSettings() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return {
    clubName:       cfg.clubName    || 'クラブ名未設定',
    clubId:         cfg.clubId      || '',
    firebaseUrl:    cfg.firebaseUrl || '',
    firebaseSecret: localStorage.getItem(getSecretKey()) || '',
    gasUrl:         localStorage.getItem(getGasStoreKey('url')) || '',
    gasKey:         localStorage.getItem(getGasStoreKey('key')) || '',
  };
}
function saveSettings(s) {
  localStorage.setItem(getSecretKey(), s.firebaseSecret || '');
  if ('gasUrl' in s) localStorage.setItem(getGasStoreKey('url'), s.gasUrl || '');
  if ('gasKey' in s) localStorage.setItem(getGasStoreKey('key'), s.gasKey || '');
}
function isGasConfigured(s) {
  return !!(s.gasUrl && s.gasKey);
}
function getFirebaseUrl(s) {
  return `${s.firebaseUrl}/clubs/${s.clubId}`;
}
function isCloudConfigured(s) {
  return !!(s.firebaseUrl && s.clubId && (s.firebaseSecret || getAuthState()));
}

// ===== AUTH（クラブ別アカウントログイン / Firebase Authentication）=====
// メール＋パスワードでログインし、IDトークンをクラウド同期の auth に使う。
// 旧方式（管理者キー直入力）も後方互換として残す（両方ある場合はログインを優先）。
function getAuthStoreKey() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.clubId ? `mp_auth_${cfg.clubId}` : 'mp_auth';
}
function getApiKey() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.firebaseApiKey || '';
}
function getAuthState() {
  try { return JSON.parse(localStorage.getItem(getAuthStoreKey()) || 'null'); } catch(e) { return null; }
}
let _mpIdToken = '';
let _mpTokenExp = 0;
async function mpLogin(email, password) {
  const key = getApiKey();
  if (!key) throw new Error('mp-config.js に firebaseApiKey が未設定です');
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const data = await res.json();
  if (!res.ok) {
    const code = data?.error?.message || '';
    if (/INVALID|EMAIL_NOT_FOUND|PASSWORD|USER_DISABLED/.test(code)) throw new Error('メールアドレスまたはパスワードが違います');
    throw new Error('ログインに失敗しました: ' + code);
  }
  localStorage.setItem(getAuthStoreKey(), JSON.stringify({ email, refreshToken: data.refreshToken }));
  _mpIdToken = data.idToken;
  _mpTokenExp = Date.now() + (parseInt(data.expiresIn, 10) - 300) * 1000;
  return data;
}
function mpLogout() {
  localStorage.removeItem(getAuthStoreKey());
  _mpIdToken = '';
  _mpTokenExp = 0;
}
async function refreshAuthToken() {
  const st = getAuthState();
  if (!st || !st.refreshToken) return '';
  const key = getApiKey();
  if (!key) return '';
  try {
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(st.refreshToken)}`,
    });
    const data = await res.json();
    if (!res.ok) {
      // 認証サーバーに拒否された（無効化・失効）→ ログアウト状態にする。通信エラーは維持
      if (data && data.error) mpLogout();
      return '';
    }
    localStorage.setItem(getAuthStoreKey(), JSON.stringify({ email: st.email, refreshToken: data.refresh_token || st.refreshToken }));
    _mpIdToken = data.id_token;
    _mpTokenExp = Date.now() + (parseInt(data.expires_in, 10) - 300) * 1000;
    return _mpIdToken;
  } catch(e) { return ''; }
}
async function ensureAuthToken() {
  if (!getAuthState()) return '';
  if (_mpIdToken && Date.now() < _mpTokenExp) return _mpIdToken;
  return refreshAuthToken();
}
// クラウド同期の auth パラメータ: ログイン中はIDトークン、未ログインなら旧シークレット
async function getAuthParam(s) {
  const t = await ensureAuthToken();
  return t || s.firebaseSecret;
}

// ===== STORAGE =====
// クラブごとにLocalStorageキーを分ける（同ドメインの複数クラブが混ざらないように）
function getLocalPrefix() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  const clubId = cfg.clubId || '';
  return clubId ? `mp2_${clubId}_` : 'mp2_';
}
function loadLocal() {
  const p = getLocalPrefix();
  players   = JSON.parse(localStorage.getItem(`${p}players`)   || '[]');
  matches   = JSON.parse(localStorage.getItem(`${p}matches`)   || '[]');
  schedules = JSON.parse(localStorage.getItem(`${p}schedules`) || '[]');
  posts     = JSON.parse(localStorage.getItem(`${p}posts`)     || '[]');
  opponents = JSON.parse(localStorage.getItem(`${p}opponents`) || '[]');
  competitions = JSON.parse(localStorage.getItem(`${p}competitions`) || '[]');
  surveys   = JSON.parse(localStorage.getItem(`${p}surveys`)   || '[]');
  shokudoSessions = JSON.parse(localStorage.getItem(`${p}shokudoSessions`) || '[]');
  shokudoBmi      = JSON.parse(localStorage.getItem(`${p}shokudoBmi`)      || '[]');
}
// 運用開始リセットの印。クラウドにも保存して全端末に「削除済み」を伝える。
// これが無いと、古いデータを持った端末が保存した時に削除済みデータが復活してしまう
function getResetStamp() {
  return parseInt(localStorage.getItem(`${getLocalPrefix()}resetStamp`) || '0', 10) || 0;
}
function setResetStamp(v) {
  localStorage.setItem(`${getLocalPrefix()}resetStamp`, String(v));
}
// 引き渡し用の「完全リセット」の印。選手・対戦相手なども含めてクラウドの状態を正とする。
// クラウド側でデータを消して この印を新しくすると、全端末のローカルデータも消える。
function getFullResetStamp() {
  return parseInt(localStorage.getItem(`${getLocalPrefix()}fullResetStamp`) || '0', 10) || 0;
}
function setFullResetStamp(v) {
  localStorage.setItem(`${getLocalPrefix()}fullResetStamp`, String(v));
}
// クラウドへ送るデータ一式（どの保存経路でも同じ形にして、項目の取りこぼしを防ぐ）
function buildCloudPayload() {
  return {
    players, matches, schedules, posts, opponents, competitions, surveys,
    shokudoSessions, shokudoBmi,
    resetStamp: getResetStamp(),
    fullResetStamp: getFullResetStamp(),
  };
}

function saveLocal() {
  const p = getLocalPrefix();
  localStorage.setItem(`${p}players`,   JSON.stringify(players));
  localStorage.setItem(`${p}matches`,   JSON.stringify(matches));
  localStorage.setItem(`${p}schedules`, JSON.stringify(schedules));
  localStorage.setItem(`${p}posts`,     JSON.stringify(posts));
  localStorage.setItem(`${p}opponents`, JSON.stringify(opponents));
  localStorage.setItem(`${p}competitions`, JSON.stringify(competitions));
  localStorage.setItem(`${p}surveys`,   JSON.stringify(surveys));
  localStorage.setItem(`${p}shokudoSessions`, JSON.stringify(shokudoSessions));
  localStorage.setItem(`${p}shokudoBmi`,      JSON.stringify(shokudoBmi));
  scheduleCloudSave();
}

let _cloudSaveTimer = null;
function scheduleCloudSave() {
  if (location.search.indexOf('rescue=1') >= 0) return; // レスキューモード中は保存しない
  const s = getSettings();
  if (!isCloudConfigured(s)) return;
  clearTimeout(_cloudSaveTimer);
  _cloudSaveTimer = setTimeout(async () => {
    try {
      setSyncIcon('💾');
      const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildCloudPayload()),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSyncIcon('☁️');
      setSyncTime();
    } catch(e) {
      setSyncIcon('⚠️');
    }
  }, 3000);
}

function saveCurrentMatch() {
  if (!currentMatch) return;
  const idx = matches.findIndex(m => m.id === currentMatch.id);
  if (idx >= 0) matches[idx] = currentMatch;
  saveLocal();
}

// ===== CLOUD =====
// クラウドから取得したデータをローカルへ適用する。
// resetStamp（運用開始リセットの印）を比較して削除が全端末へ確実に伝わるようにする：
//  - クラウドの印が新しい → この端末はリセット未適用 → クラウドの状態をそのまま採用
//  - ローカルの印が新しい → 古い端末がリセット前のデータを書き戻した状態 → 取り込まず正しい状態を再送
function applyCloudData(r) {
  const cloudStamp = r.resetStamp || 0;
  const localStamp = getResetStamp();

  // 完全リセット（引き渡し時など）: クラウドに無いデータはこの端末からも消す
  const cloudFull = r.fullResetStamp || 0;
  if (cloudFull > getFullResetStamp()) {
    players      = Array.isArray(r.players)      ? r.players      : [];
    opponents    = Array.isArray(r.opponents)    ? r.opponents    : [];
    competitions = Array.isArray(r.competitions) ? r.competitions : [];
    surveys      = Array.isArray(r.surveys)      ? r.surveys      : [];
    matches      = Array.isArray(r.matches)      ? r.matches      : [];
    schedules    = Array.isArray(r.schedules)    ? r.schedules    : [];
    posts        = Array.isArray(r.posts)        ? r.posts        : [];
    shokudoSessions = Array.isArray(r.shokudoSessions) ? r.shokudoSessions : [];
    shokudoBmi      = Array.isArray(r.shokudoBmi)      ? r.shokudoBmi      : [];
    currentMatch = null;
    selectedAnnSchedId = null;
    setFullResetStamp(cloudFull);
    setResetStamp(cloudStamp);
    saveLocal();
    return;
  }

  if (r.players)   players   = r.players;
  if (r.opponents) opponents = r.opponents;
  if (r.competitions) competitions = r.competitions;
  if (r.surveys)   surveys   = r.surveys;
  if (r.shokudoSessions) shokudoSessions = r.shokudoSessions;
  if (r.shokudoBmi)      shokudoBmi      = r.shokudoBmi;

  if (cloudStamp > localStamp) {
    matches   = Array.isArray(r.matches)   ? r.matches   : [];
    schedules = Array.isArray(r.schedules) ? r.schedules : [];
    posts     = Array.isArray(r.posts)     ? r.posts     : [];
    currentMatch = null;
    selectedAnnSchedId = null;
    setResetStamp(cloudStamp);
  } else if (cloudStamp === localStamp) {
    if (r.matches)   matches   = r.matches;
    if (r.schedules) schedules = r.schedules;
    if (r.posts)     posts     = r.posts;
  }
  // cloudStamp < localStamp の場合は試合・投稿・予定を取り込まない
  // （下の saveLocal → クラウド保存で正しい状態と印を書き戻して修復する）
  saveLocal();
}

async function loadFromCloud() {
  const s = getSettings();
  if (!isCloudConfigured(s)) { showToast('設定画面でログイン（またはキー設定）をしてください', 'error'); return; }
  setSyncIcon('🔄');
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = await res.json() || {};
    applyCloudData(r);
    setSyncIcon('☁️');
    setSyncTime();
    showToast('クラウドから読み込みました', 'success');
    renderCurrentPage();
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('読み込み失敗: ' + e.message, 'error');
  }
}
async function saveToCloud() {
  if (location.search.indexOf('rescue=1') >= 0) { showToast('レスキューモード中はクラウド保存できません', 'error'); return; }
  const s = getSettings();
  if (!isCloudConfigured(s)) { showToast('設定画面でログイン（またはキー設定）をしてください', 'error'); return; }
  setSyncIcon('💾');
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildCloudPayload()),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setSyncIcon('☁️');
    showToast('クラウドに保存しました', 'success');
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('保存失敗: ' + e.message, 'error');
  }
}
function setSyncIcon(icon) { document.getElementById('sync-icon').textContent = icon; }
function setSyncTime() {
  const el = document.getElementById('sync-time');
  if (el) el.textContent = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
}

// バックグラウンド自動同期（トーストなし）
async function autoSync() {
  const s = getSettings();
  if (!isCloudConfigured(s)) return;
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`);
    if (!res.ok) return;
    const r = await res.json() || {};
    applyCloudData(r);
    setSyncIcon('☁️');
    setSyncTime();
    renderCurrentPage();
  } catch(e) { /* silent */ }
}

// ===== NAVIGATION =====
const bottomNavPages = ['page-dashboard','page-schedule','page-matches','page-players','page-more'];

function showPage(pageId, opts = {}) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (!target) return;
  target.classList.add('active');
  currentPage = pageId;

  // Update bottom nav
  document.querySelectorAll('.bnav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.bnav === pageId);
  });
  // Update sidebar
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.nav === pageId);
  });

  // Render page
  if (pageId === 'page-dashboard')    renderDashboard();
  if (pageId === 'page-schedule')     renderSchedule();
  if (pageId === 'page-matches')      renderMatches();
  if (pageId === 'page-players')      renderPlayers();
  if (pageId === 'page-opponents')    renderOpponents();
  if (pageId === 'page-competitions') renderCompetitions();
  if (pageId === 'page-stats')        renderStatsPage();
  if (pageId === 'page-survey')       renderSurveyList();
  if (pageId === 'page-survey-results') renderSurveyResults();
  if (pageId === 'page-sns')          renderSnsPage();
  if (pageId === 'page-emergency')    renderEmergencyPage();
  if (pageId === 'page-shokudo')      renderShokudoPage();
  if (pageId === 'page-news')         renderNews();
  if (pageId === 'page-announcement') renderAnnouncement();
  if (pageId === 'page-result-entry') renderResultEntry();
  if (pageId === 'page-settings')     renderSettingsPage();
}

function pushPage(pageId, opts = {}) {
  navHistory.push(currentPage);
  showPage(pageId, opts);
}
function popPage() {
  const prev = navHistory.pop() || 'page-dashboard';
  showPage(prev);
}
function renderCurrentPage() { showPage(currentPage); }

// ===== UTILS =====
let toastTimer;
function showToast(msg, type = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast show' + (type ? ' ' + type : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); }, 3000);
}
function showConfirm(title, msg, label, onOk) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent = msg;
  document.getElementById('confirm-ok').textContent = label || '削除する';
  confirmCb = onOk;
  document.getElementById('dialog-confirm').classList.add('open');
}
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function todayStr() { return new Date().toISOString().slice(0, 10); }
function nowTimeStr() { return new Date().toTimeString().slice(0,5); }
function fmtDate(s) {
  if (!s) return '';
  const d = new Date(s + 'T00:00:00');
  return `${d.getMonth()+1}/${d.getDate()}(${['日','月','火','水','木','金','土'][d.getDay()]})`;
}
function fmtDateFull(s) {
  if (!s) return '';
  const d = new Date(s + 'T00:00:00');
  return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}(${['日','月','火','水','木','金','土'][d.getDay()]})`;
}
function fmtMonth(s) {
  if (!s) return '';
  const d = new Date(s + 'T00:00:00');
  return `${d.getFullYear()}年${d.getMonth()+1}月`;
}

function getTypeBadgeClass(type) {
  if (type === '公式戦') return 'badge-official';
  if (type === '練習試合') return 'badge-match rt-tm';
  if (type === 'フェスティバル') return 'badge-cup';
  if (type === '合宿') return 'badge-cup';
  if (type === '試合') return 'badge-match';
  if (type === '練習') return 'badge-tr';
  if (type === '大会') return 'badge-cup';
  return 'badge-other';
}
function getCatBadgeClass(cat) {
  if (!cat) return '';
  const n = parseInt(cat.replace('U',''));
  if (n >= 13) return 'cat-u15';
  if (n >= 10) return 'cat-u12';
  return 'cat-u9';
}
// PK戦（result.pk = {my, opp}）があれば同点でもPKの点差で勝敗を判定する
function matchOutcomeCode(result) {
  if (!result) return null;
  const my = result.myScore, op = result.oppScore;
  if (my == null || op == null) return null;
  if (my !== op) return my > op ? 'WIN' : 'LOSS';
  if (result.pk && result.pk.my != null && result.pk.opp != null && result.pk.my !== result.pk.opp) {
    return result.pk.my > result.pk.opp ? 'WIN' : 'LOSS';
  }
  return 'DRAW';
}
function isPkDecided(result) {
  return !!(result && result.myScore === result.oppScore && result.pk &&
    result.pk.my != null && result.pk.opp != null && result.pk.my !== result.pk.opp);
}
function getResultStr(m) {
  if (!m.result) return null;
  return matchOutcomeCode(m.result);
}
function getResultBadgeClass(str) {
  if (str === 'WIN') return 'rb-win result-win';
  if (str === 'DRAW') return 'rb-draw result-draw';
  return 'rb-loss result-loss';
}
function parseMatchMins(format) {
  if (!format) return 80;
  const m = format.match(/(\d+)分×(\d+)/);
  if (m) return parseInt(m[1]) * parseInt(m[2]);
  return 80;
}

// ===== DASHBOARD =====
function renderDashboard() {
  const s = getSettings();
  const today = todayStr();

  // Club name
  document.getElementById('header-club-name').textContent = s.clubName || 'クラブ名未設定';

  // HP card stats
  // 試合告知の画面と同じく「試合」「大会」の両方を次の試合として扱う（2026-11-13）
  const nextSched = schedules.filter(s => (s.type === '試合' || s.type === '大会') && s.date >= today).sort((a,b) => (a.date+a.time) < (b.date+b.time) ? -1 : 1)[0];
  document.getElementById('dash-ann-stat').textContent = nextSched ? `次の試合: ${fmtDate(nextSched.date)}` : '試合予定なし';

  const pendingResults = matches.filter(m => !m.result?.grandePosted && m.date <= today).length;
  document.getElementById('dash-result-stat').textContent = `未公開: ${pendingResults}試合`;

  const draftPosts = posts.filter(p => !p.published).length;
  document.getElementById('dash-news-stat').textContent = `下書き: ${draftPosts}件`;
  document.getElementById('dash-player-stat').textContent = `選手数: ${players.length}名`;

  // 今日の予定
  const todayScheds = schedules.filter(s => s.date === today).sort((a,b) => (a.time||'') < (b.time||'') ? -1 : 1);
  const todayEl = document.getElementById('dash-today-list');
  if (todayScheds.length === 0) {
    todayEl.innerHTML = '<div style="padding:12px 14px;font-size:13px;color:var(--c-muted);text-align:center">今日の予定はありません</div>';
  } else {
    todayEl.innerHTML = todayScheds.slice(0,4).map(sc => `
      <div class="sched-item" onclick="showPage('page-schedule')">
        <span class="sched-badge ${getTypeBadgeClass(sc.type)}">${sc.type === '練習' ? 'TR' : sc.type}</span>
        <span class="sched-time">${sc.time||''}${sc.endTime ? '–'+sc.endTime : ''}</span>
        <span class="sched-name">${sc.category ? sc.category+' ' : ''}${sc.title || sc.opponent || sc.type}</span>
        <span class="sched-venue">${sc.venue||''}</span>
      </div>
    `).join('');
  }

  // 次の試合
  const nextEl = document.getElementById('dash-next-match');
  if (nextSched) {
    nextEl.innerHTML = `
      <div class="next-match-card">
        <div class="next-match-date-row">
          <span style="font-size:14px;font-weight:700">${fmtDate(nextSched.date)} ${nextSched.time||''}</span>
          <span class="chip ${getTypeBadgeClass(nextSched.type)}">${nextSched.competition || nextSched.type}</span>
          ${nextSched.category ? `<span class="chip ${getCatBadgeClass(nextSched.category)}">${nextSched.category}</span>` : ''}
        </div>
        <div class="next-match-vs">
          <div class="nm-team">
            <div class="nm-logo">${(s.clubName||'G')[0]}</div>
            <div class="nm-name">${s.clubName||'自チーム'}</div>
          </div>
          <div class="nm-vs-text">VS</div>
          <div class="nm-team">
            <div class="nm-logo nm-logo-away">相</div>
            <div class="nm-name">${nextSched.opponent || '---'}</div>
          </div>
        </div>
        ${nextSched.venue ? `<div class="nm-venue">📍 ${nextSched.venue}</div>` : ''}
      </div>
    `;
  } else {
    nextEl.innerHTML = '<div class="nm-empty">次の試合が登録されていません<br><span style="font-size:12px">スケジュールから追加できます</span></div>';
  }

  // 最近の試合結果
  const resultMatches = matches.filter(m => m.result?.myScore != null).sort((a,b) => a.date < b.date ? 1 : -1).slice(0,5);
  const recentEl = document.getElementById('dash-recent-results');
  if (resultMatches.length === 0) {
    recentEl.innerHTML = '<div style="padding:16px;font-size:13px;color:var(--c-muted);text-align:center">試合結果はまだありません</div>';
  } else {
    recentEl.innerHTML = resultMatches.map(m => {
      const rstr = getResultStr(m);
      const cls = getResultBadgeClass(rstr);
      const typeCls = m.type === '公式戦' ? 'rt-official' : m.type === '練習試合' ? 'rt-tm' : 'rt-fest';
      return `
        <div class="result-row" onclick="openMatchDetail('${m.id}')">
          <span class="result-row-date">${fmtDate(m.date)}</span>
          <span class="result-row-type ${typeCls}">${m.type}</span>
          <div class="result-row-logos">
            <div class="result-logo logo-home">${(s.clubName||'G')[0]}</div>
            <div class="result-logo logo-away">${(m.opponent||'相')[0]}</div>
          </div>
          <span class="result-row-score">${m.result.myScore} - ${m.result.oppScore}${isPkDecided(m.result) ? ` <small style="color:var(--c-muted)">(PK ${m.result.pk.my}-${m.result.pk.opp})</small>` : ''}</span>
          <span class="result-badge ${cls}">${rstr}</span>
        </div>
      `;
    }).join('');
  }
}

// ===== SCHEDULE =====
function renderSchedule() {
  const today = todayStr();
  let items = [...schedules];
  if (scheduleFilter !== 'all') items = items.filter(s => s.type === scheduleFilter);
  items.sort((a,b) => (a.date+a.time) < (b.date+b.time) ? -1 : 1);

  // Group by month
  const groups = {};
  items.forEach(s => {
    const key = fmtMonth(s.date);
    if (!groups[key]) groups[key] = [];
    groups[key].push(s);
  });

  const el = document.getElementById('schedule-list');
  if (items.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">📅</div><div class="empty-title">スケジュールがありません</div><div class="empty-desc">「+追加」からスケジュールを登録しましょう</div></div>`;
    return;
  }
  el.innerHTML = Object.entries(groups).map(([month, scheds]) => `
    <div class="sched-group">
      <div class="sched-group-title">${month}</div>
      ${scheds.map(sc => renderSchedCard(sc, today)).join('')}
    </div>
  `).join('');
}
function renderSchedCard(sc, today) {
  const d = new Date(sc.date + 'T00:00:00');
  const day = d.getDate();
  const dow = ['日','月','火','水','木','金','土'][d.getDay()];
  const isPast = sc.date < today;
  const timeStr = [sc.time, sc.endTime].filter(Boolean).join('–');
  const name = sc.opponent ? `vs ${sc.opponent}` : (sc.title || sc.type);
  const isMatchLike = sc.type !== '練習';
  const linkedMatch = sc.matchId ? matches.find(m => m.id === sc.matchId) : null;
  const resultPosted = !!(linkedMatch && linkedMatch.result && linkedMatch.result.grandePosted);
  return `
    <div class="sched-card" onclick="openScheduleModal('${sc.id}')">
      <div class="sched-card-inner">
        <div class="sched-card-date-col">
          <div class="sched-card-day" style="${dow==='日'?'color:var(--c-red)':dow==='土'?'color:var(--c-blue)':''}">${day}</div>
          <div class="sched-card-dow" style="${dow==='日'?'color:var(--c-red)':dow==='土'?'color:var(--c-blue)':''}">${dow}</div>
        </div>
        <div class="sched-card-body">
          <div class="sched-card-name">${name}</div>
          <div class="sched-card-meta">
            <span class="sched-badge ${getTypeBadgeClass(sc.type)}">${sc.type === '練習' ? 'TR' : sc.type}</span>
            ${sc.category ? `<span class="chip ${getCatBadgeClass(sc.category)}">${sc.category}</span>` : ''}
            ${timeStr ? `<span>⏰ ${timeStr}</span>` : ''}
            ${sc.venue ? `<span>📍 ${sc.venue}</span>` : ''}
            ${sc.competition ? `<span>🏆 ${sc.competition}</span>` : ''}
          </div>
        </div>
        <div class="sched-card-right">
          ${isPast ? '<span class="past-pill">終了</span>' : ''}
          ${sc.posted ? '<span class="posted-pill">告知済み</span>' : ''}
          ${resultPosted ? '<span class="posted-pill">結果公開済み</span>' : ''}
          ${!isPast && isMatchLike ? `<button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();startAnnouncement('${sc.id}')">📢 告知</button><button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();openSnsFromSchedId('${sc.id}')">📸 SNS画像</button>` : ''}
          ${isMatchLike && !resultPosted ? `<button class="btn ${isPast ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="event.stopPropagation();continueResultFromSchedule('${sc.id}')">🏆 結果を登録</button>` : ''}
          ${isMatchLike && resultPosted ? `<button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();continueResultFromSchedule('${sc.id}')">✏️ 結果を編集</button>` : ''}
          <button class="btn btn-ghost btn-sm" style="color:var(--c-red);font-size:12px" onclick="event.stopPropagation();deleteSchedule('${sc.id}')">削除</button>
        </div>
      </div>
    </div>
  `;
}
function openScheduleModal(id = null) {
  editingSchedId = id;
  const modal = document.getElementById('modal-schedule');
  const title = document.getElementById('modal-schedule-title');
  if (id) {
    const sc = schedules.find(s => s.id === id);
    if (!sc) return;
    title.textContent = 'スケジュールを編集';
    document.getElementById('sf-date').value = sc.date || '';
    document.getElementById('sf-time').value = sc.time || '';
    document.getElementById('sf-end-time').value = sc.endTime || '';
    document.getElementById('sf-type').value = sc.type || '練習';
    document.getElementById('sf-category').value = sc.category || '';
    document.getElementById('sf-opponent').value = sc.opponent || '';
    document.getElementById('sf-title').value = sc.title || '';
    document.getElementById('sf-venue').value = sc.venue || '';
    document.getElementById('sf-competition').value = sc.competition || '';
    document.getElementById('sf-notes').value = sc.notes || '';
  } else {
    title.textContent = 'スケジュールを追加';
    document.getElementById('sf-date').value = todayStr();
    document.getElementById('sf-time').value = '';
    document.getElementById('sf-end-time').value = '';
    document.getElementById('sf-type').value = '練習';
    document.getElementById('sf-category').value = '';
    document.getElementById('sf-opponent').value = '';
    document.getElementById('sf-title').value = '';
    document.getElementById('sf-venue').value = '';
    document.getElementById('sf-competition').value = '';
    document.getElementById('sf-notes').value = '';
  }
  openModal('modal-schedule');
}
function saveScheduleForm() {
  const date = document.getElementById('sf-date').value;
  if (!date) { showToast('日付を入力してください', 'error'); return; }
  const sc = {
    id: editingSchedId || String(Date.now()),
    date,
    time: document.getElementById('sf-time').value,
    endTime: document.getElementById('sf-end-time').value,
    type: document.getElementById('sf-type').value,
    category: document.getElementById('sf-category').value,
    opponent: document.getElementById('sf-opponent').value,
    title: document.getElementById('sf-title').value,
    venue: document.getElementById('sf-venue').value,
    competition: document.getElementById('sf-competition').value,
    notes: document.getElementById('sf-notes').value,
    posted: editingSchedId ? (schedules.find(s => s.id === editingSchedId)?.posted || false) : false,
    matchId: editingSchedId ? (schedules.find(s => s.id === editingSchedId)?.matchId || null) : null,
  };
  if (editingSchedId) {
    const idx = schedules.findIndex(s => s.id === editingSchedId);
    // 試合告知の手直し本文は編集しても引き継ぐ
    if (idx >= 0) {
      ['annMode', 'annCustom', 'annCustomSnap'].forEach(k => { if (schedules[idx][k] != null) sc[k] = schedules[idx][k]; });
    }
    if (idx >= 0) schedules[idx] = sc;
  } else {
    schedules.push(sc);
  }
  findOrCreateCompetition(sc.competition);
  saveLocal();
  closeModal('modal-schedule');
  showToast(editingSchedId ? '更新しました' : '追加しました', 'success');
  renderSchedule();
  // 試合告知の画面から編集した場合は、告知の表示も新しい内容にする
  if (editingSchedId && editingSchedId === selectedAnnSchedId && currentPage === 'page-announcement') {
    renderAnnouncement();
    if (sc.posted) showToast('予定を更新しました。ホームページの告知を直すには「ホームページに告知する」を押してください', 'success');
  }
  editingSchedId = null;
}
function deleteSchedule(id) {
  // 投稿済みの試合告知（ann_予定ID）があれば一緒に消す（2026-11-13）
  const annId = `ann_${id}`;
  const hasAnn = posts.some(p => p.id === annId);
  const msg = hasAnn
    ? 'この予定を削除しますか？\nホームページに出している試合告知も一緒に消えます。\n（試合の結果・記録は消えません）'
    : 'この予定を削除しますか？';
  showConfirm('スケジュールを削除', msg, '削除する', () => {
    schedules = schedules.filter(s => s.id !== id);
    if (hasAnn) posts = posts.filter(p => p.id !== annId);
    if (selectedAnnSchedId === id) selectedAnnSchedId = null;
    // 消した告知が他の端末から復活しないよう、リセット印も更新する
    if (hasAnn) setResetStamp(Date.now());
    saveLocal();
    renderSchedule();
    showToast(hasAnn ? '予定と試合告知を削除しました' : '削除しました');
  });
}

// ===== MATCH LIST =====
function renderMatches() {
  let items = [...matches];
  if (matchFilter !== 'all') items = items.filter(m => m.type === matchFilter);
  items.sort((a,b) => a.date < b.date ? 1 : -1);
  const s = getSettings();
  const el = document.getElementById('match-list');
  if (items.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">⚽</div><div class="empty-title">試合が登録されていません</div><div class="empty-desc">右上の「+ 新規試合」から試合を登録しましょう</div></div>`;
    return;
  }
  el.innerHTML = items.map(m => {
    const rstr = getResultStr(m);
    const rcls = rstr ? getResultBadgeClass(rstr) : '';
    const typeCls = m.type === '公式戦' ? 'type-official' : m.type === '練習試合' ? 'type-tm' : 'type-fest';
    return `
      <div class="match-card" onclick="openMatchDetail('${m.id}')">
        <div class="match-card-top">
          <span style="font-size:12px;color:var(--c-muted)">${fmtDate(m.date)}</span>
          <span class="chip ${typeCls}" style="margin-left:6px">${m.type}</span>
          ${m.category ? `<span class="chip ${getCatBadgeClass(m.category)}" style="margin-left:4px">${m.category}</span>` : ''}
          <span class="match-card-cat">${m.competition||''}</span>
        </div>
        <div class="match-card-body">
          <span class="match-card-opp">${m.opponent||'---'}</span>
          ${rstr
            ? `<span class="match-card-score">${m.result.myScore} - ${m.result.oppScore}${isPkDecided(m.result) ? ` <small>(PK ${m.result.pk.my}-${m.result.pk.opp})</small>` : ''}</span><span class="match-card-result ${rcls}">${rstr}</span>`
            : '<span class="no-result-text">結果未登録</span>'}
        </div>
      </div>
    `;
  }).join('');
  // Populate copy-from select in modal
  const copySelect = document.getElementById('nm-copy');
  copySelect.innerHTML = '<option value="">引き継がない</option>' + items.slice(0,10).map(m => `<option value="${m.id}">${fmtDate(m.date)} ${m.opponent}</option>`).join('');
}
let resultFromSchedId = null; // スケジュール起点の結果登録（作成後にスケジュールと紐付ける）
function openMatchCreateModal(prefill = {}) {
  resultFromSchedId = null;
  document.getElementById('nm-opponent').value = prefill.opponent || '';
  document.getElementById('nm-date').value = prefill.date || todayStr();
  document.getElementById('nm-type').value = prefill.type || '公式戦';
  document.getElementById('nm-category').value = prefill.category || '';
  document.getElementById('nm-competition').value = prefill.competition || '';
  document.getElementById('nm-venue').value = prefill.venue || '';
  const cat = prefill.category || '';
  document.getElementById('nm-category').value = cat;
  updateFormationSelect('nm-formation', cat);
  openModal('modal-match-create');
}
function createMatch() {
  const opponent = document.getElementById('nm-opponent').value.trim();
  const date = document.getElementById('nm-date').value;
  if (!opponent) { showToast('相手チーム名を入力してください', 'error'); return; }
  if (!date) { showToast('日付を入力してください', 'error'); return; }

  const formation = document.getElementById('nm-formation').value;
  const copyId = document.getElementById('nm-copy').value;
  let lineup = {}, bench = [], subs = [];
  if (copyId) {
    const src = matches.find(m => m.id === copyId);
    if (src) { lineup = { ...src.lineup }; bench = [...(src.bench||[])]; }
  }

  const m = {
    id: String(Date.now()),
    opponent,
    date,
    type: document.getElementById('nm-type').value,
    category: document.getElementById('nm-category').value,
    competition: document.getElementById('nm-competition').value,
    venue: document.getElementById('nm-venue').value,
    formation,
    lineup,
    bench,
    subs,
    result: null,
  };
  matches.unshift(m);
  findOrCreateCompetition(m.competition);
  // スケジュールから来た場合は紐付けておく（二重表示を防ぐ）
  if (resultFromSchedId) {
    const sc = schedules.find(s => s.id === resultFromSchedId);
    if (sc) sc.matchId = m.id;
    resultFromSchedId = null;
  }
  saveLocal();
  closeModal('modal-match-create');
  openMatchDetail(m.id);
}
// スケジュールカードのボタン用ヘルパー
function openSnsFromSchedId(id) {
  const sc = schedules.find(s => s.id === id);
  if (sc) openSnsFromSchedule(sc);
}
function continueResultFromSchedule(id) {
  const sc = schedules.find(s => s.id === id);
  if (!sc) return;
  const m = sc.matchId ? matches.find(x => x.id === sc.matchId) : null;
  if (m) { openMatchDetail(m.id); } else { startResultFromSchedule(id); }
}
// スケジュールの予定から結果登録を始める（試合情報は自動入力）
function startResultFromSchedule(schedId) {
  const sc = schedules.find(s => s.id === schedId);
  if (!sc) return;
  openMatchCreateModal({
    opponent: sc.opponent || '',
    date: sc.date || '',
    type: '公式戦',
    category: sc.category || '',
    competition: sc.competition || '',
    venue: sc.venue || '',
  });
  resultFromSchedId = schedId;
}

// ===== MATCH DETAIL =====
function openMatchDetail(matchId) {
  const m = matches.find(m => m.id === matchId);
  if (!m) return;
  currentMatch = m;
  navHistory.push(currentPage);
  showPageRaw('page-match-detail');
  renderMatchDetail();
  switchMatchTab('board');
}
function showPageRaw(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const t = document.getElementById(pageId);
  if (t) { t.classList.add('active'); currentPage = pageId; }
}
function renderMatchDetail() {
  if (!currentMatch) return;
  const m = currentMatch;
  const s = getSettings();
  document.getElementById('md-opponent').textContent = `vs ${m.opponent}`;
  const meta = [
    fmtDateFull(m.date),
    m.type,
    m.category,
    m.competition,
    m.venue,
  ].filter(Boolean);
  document.getElementById('md-meta').innerHTML = meta.map(t => `<span class="match-meta-item">${t}</span>`).join('');
  // Set formation select
  document.getElementById('formation-select').value = m.formation || '4-3-3';
}
function switchMatchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === 'tab-'+tabId));
  if (tabId === 'board')   renderBoard();
  if (tabId === 'subs')    renderSubs();
  if (tabId === 'bench')   renderBench();
  if (tabId === 'time')    renderTime();
  if (tabId === 'stat')    renderMatchStats();
  if (tabId === 'result')  renderResult();
  if (tabId === 'publish') renderPublish();
}

// ===== BOARD =====
function renderBoard() {
  if (!currentMatch) return;
  const allFmts = getFormationsByCategory(currentMatch.category);
  const f = allFmts[currentMatch.formation] ? currentMatch.formation : Object.keys(allFmts)[0];
  if (f !== currentMatch.formation) { currentMatch.formation = f; saveCurrentMatch(); }
  const positions = allFmts[f];

  // バッジ & フォーメーション選択更新
  const badge = document.getElementById('pitch-mode-badge');
  if (badge) badge.textContent = is8man(currentMatch.category) ? '8人制' : '11人制';
  updateFormationSelect('formation-select', currentMatch.category);
  document.getElementById('formation-select').value = f;
  document.getElementById('formation-label').textContent = f;

  const posEl = document.getElementById('pitch-positions');
  if (!currentMatch.lineup) currentMatch.lineup = {};
  posEl.innerHTML = positions.map(pos => {
    const player = currentMatch.lineup[pos.id];
    const isFilled = !!player;
    const isSelected = selectedPosId === pos.id;
    return `
      <div class="pos-dot ${isFilled ? 'filled' : ''} ${isSelected ? 'selected' : ''}"
           style="left:${pos.x}%;top:${pos.y}%"
           data-pos="${pos.id}"
           onclick="handlePosTap('${pos.id}')">
        ${isFilled
          ? `<span class="pos-num">${player.number||''}</span><span class="pos-pname">${player.name.slice(0,4)}</span>`
          : `<span class="pos-tag">${pos.label}</span>`}
      </div>
    `;
  }).join('');

  renderPlayerStrip();
}
function renderPlayerStrip() {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};
  const assignedIds = new Set(Object.values(lineup).filter(Boolean).map(p => p.id));
  const benchIds = new Set((currentMatch.bench||[]).map(p => p.id));

  const stripEl = document.getElementById('player-strip');
  if (players.length === 0) {
    stripEl.innerHTML = '<div style="padding:12px;font-size:12px;color:var(--c-muted)">選手を登録してください</div>';
    return;
  }
  stripEl.innerHTML = players.sort((a,b) => Number(a.number||99) - Number(b.number||99)).map(p => {
    const placed = assignedIds.has(p.id);
    const benched = benchIds.has(p.id);
    const sel = selectedStripId === p.id;
    return `
      <div class="strip-card ${placed||benched ? 'placed' : ''} ${sel ? 'selected' : ''}"
           data-player="${p.id}"
           onclick="handleStripTap('${p.id}')">
        <span class="strip-num">${p.number||'?'}</span>
        <span class="strip-name">${p.name}</span>
        <span class="strip-pos">${p.mainGroup||''}</span>
      </div>
    `;
  }).join('');

  const hintEl = document.getElementById('strip-hint');
  if (selectedPosId) hintEl.textContent = '選手をタップして配置';
  else if (selectedStripId) hintEl.textContent = 'ポジションをタップして配置';
  else hintEl.textContent = 'ポジション→選手の順にタップ';
}
function handlePosTap(posId) {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};

  if (selectedStripId) {
    // Player is selected → assign to this position
    const player = players.find(p => p.id === selectedStripId);
    if (player) {
      if (lineup[posId]) {
        // Swap: move existing player back to strip
      }
      currentMatch.lineup = { ...lineup, [posId]: player };
      saveCurrentMatch();
      selectedStripId = null;
      selectedPosId = null;
    }
    renderBoard();
    return;
  }

  if (selectedPosId === posId) {
    // Tap filled position again → remove
    if (lineup[posId]) {
      showConfirm('選手を外す', `${lineup[posId].name}をこのポジションから外しますか？`, '外す', () => {
        delete currentMatch.lineup[posId];
        saveCurrentMatch();
        selectedPosId = null;
        renderBoard();
      });
    } else {
      selectedPosId = null;
      renderBoard();
    }
    return;
  }

  if (selectedPosId && lineup[posId]) {
    // Swap two positions
    const tmp = { ...lineup };
    const a = tmp[selectedPosId];
    const b = tmp[posId];
    tmp[selectedPosId] = b || null;
    tmp[posId] = a;
    if (!tmp[selectedPosId]) delete tmp[selectedPosId];
    currentMatch.lineup = tmp;
    saveCurrentMatch();
    selectedPosId = null;
    renderBoard();
    return;
  }

  selectedPosId = posId;
  renderBoard();
}
function handleStripTap(playerId) {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};

  if (selectedPosId) {
    // Position is selected → assign player
    const player = players.find(p => p.id === playerId);
    if (player) {
      // Remove player from other position if already placed
      const existingPos = Object.keys(lineup).find(pid => lineup[pid]?.id === playerId);
      if (existingPos) delete currentMatch.lineup[existingPos];
      currentMatch.lineup = { ...currentMatch.lineup, [selectedPosId]: player };
      saveCurrentMatch();
      selectedPosId = null;
      selectedStripId = null;
    }
    renderBoard();
    return;
  }

  selectedStripId = selectedStripId === playerId ? null : playerId;
  renderBoard();
}

// ===== SUBS =====
function renderSubs() {
  if (!currentMatch) return;
  const subs = currentMatch.subs || [];
  const el = document.getElementById('subs-body');
  if (subs.length === 0) {
    el.innerHTML = '<div class="empty-state" style="padding:24px"><div style="font-size:13px;color:var(--c-muted)">交代はまだ記録されていません</div></div>';
    return;
  }
  el.innerHTML = subs.map((s, i) => `
    <div class="sub-card">
      <span class="sub-min-badge">${s.minute}分</span>
      <div class="sub-info">
        <span class="sub-out">↑ ${s.out}</span>
        <span class="sub-arrow">→</span>
        <span class="sub-in">↓ ${s.in}</span>
      </div>
      <button class="btn btn-ghost btn-sm" style="color:var(--c-red)" onclick="deleteSub(${i})">✕</button>
    </div>
  `).join('');
}
function openSubModal() {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};
  const starters = Object.values(lineup).filter(Boolean);
  // OUT: starters + previous subs who came IN
  const subIns = (currentMatch.subs||[]).map(s => s.in);
  const outOptions = [...starters.map(p => p.name), ...subIns].filter((v,i,a) => a.indexOf(v) === i);
  // IN: anyone not in lineup and not already subbed in
  const lineupIds = starters.map(p => p.id);
  const benchPlayers = currentMatch.bench || [];
  const inOptions = [...benchPlayers.filter(p => !lineupIds.includes(p.id)), ...players.filter(p => !lineupIds.includes(p.id) && !benchPlayers.find(b => b.id === p.id))];
  const allPlayers = players.filter(p => !lineupIds.includes(p.id));

  document.getElementById('sub-minute').value = '';
  document.getElementById('sub-out').innerHTML = outOptions.map(n => `<option value="${n}">${n}</option>`).join('');
  document.getElementById('sub-in').innerHTML = allPlayers.map(p => `<option value="${p.name}">${p.name} (#${p.number||'-'})</option>`).join('');
  openModal('modal-sub');
}
function saveSub() {
  const minute = document.getElementById('sub-minute').value;
  const out = document.getElementById('sub-out').value;
  const inp = document.getElementById('sub-in').value;
  if (!minute || !out || !inp) { showToast('すべての項目を入力してください', 'error'); return; }
  if (!currentMatch.subs) currentMatch.subs = [];
  currentMatch.subs.push({ id: String(Date.now()), minute, out, in: inp });
  saveCurrentMatch();
  closeModal('modal-sub');
  renderSubs();
  showToast('交代を記録しました', 'success');
}
function deleteSub(idx) {
  showConfirm('交代を削除', 'この交代記録を削除しますか？', '削除する', () => {
    currentMatch.subs.splice(idx, 1);
    saveCurrentMatch();
    renderSubs();
  });
}

// ===== BENCH =====
function renderBench() {
  if (!currentMatch) return;
  const bench = currentMatch.bench || [];
  const el = document.getElementById('bench-body');
  if (bench.length === 0) {
    el.innerHTML = '<div class="empty-state" style="padding:24px"><div style="font-size:13px;color:var(--c-muted)">ベンチ入り選手はいません</div></div>';
    return;
  }
  el.innerHTML = '<div class="list-section">' + bench.map((p, i) => `
    <div class="list-item">
      <span class="list-num">${p.number||'?'}</span>
      <span class="list-name">${p.name}</span>
      <span class="list-pos">${p.mainGroup||''}</span>
      <span class="list-grade">${p.grade||''}</span>
      <button class="btn btn-ghost btn-sm list-action" style="color:var(--c-red)" onclick="removeFromBench(${i})">✕</button>
    </div>
  `).join('') + '</div>';
}
function openBenchPicker() {
  if (!currentMatch) return;
  const lineupIds = new Set(Object.values(currentMatch.lineup||{}).filter(Boolean).map(p => p.id));
  const benchIds = new Set((currentMatch.bench||[]).map(p => p.id));
  const available = players.filter(p => !lineupIds.has(p.id) && !benchIds.has(p.id));
  const el = document.getElementById('bench-picker-list');
  if (available.length === 0) {
    el.innerHTML = '<div style="padding:16px;font-size:13px;color:var(--c-muted);text-align:center">追加できる選手がいません</div>';
  } else {
    el.innerHTML = '<div class="list-section">' + available.map(p => `
      <div class="list-item" onclick="addToBench('${p.id}')">
        <span class="list-num">${p.number||'?'}</span>
        <span class="list-name">${p.name}</span>
        <span class="list-pos">${p.mainGroup||''}</span>
        <span class="list-grade">${p.grade||''}</span>
      </div>
    `).join('') + '</div>';
  }
  openModal('modal-bench-picker');
}
function addToBench(playerId) {
  const player = players.find(p => p.id === playerId);
  if (!player) return;
  if (!currentMatch.bench) currentMatch.bench = [];
  currentMatch.bench.push(player);
  saveCurrentMatch();
  closeModal('modal-bench-picker');
  renderBench();
}
function removeFromBench(idx) {
  currentMatch.bench.splice(idx, 1);
  saveCurrentMatch();
  renderBench();
}

// ===== TIME =====
function renderTime() {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};
  const subs = currentMatch.subs || [];
  const format = currentMatch.result?.format || '40分×2';
  const totalMins = parseMatchMins(format);

  const allInvolved = [];
  Object.values(lineup).filter(Boolean).forEach(p => {
    if (!allInvolved.find(x => x.id === p.id)) allInvolved.push(p);
  });
  (currentMatch.bench||[]).forEach(p => {
    if (!allInvolved.find(x => x.id === p.id)) allInvolved.push(p);
  });

  const timeMap = {};
  allInvolved.forEach(p => { timeMap[p.id] = { name: p.name, num: p.number, mins: 0 }; });

  // Starters play until subbed off or end
  Object.values(lineup).filter(Boolean).forEach(p => {
    const subOff = subs.find(s => s.out === p.name);
    timeMap[p.id].mins = subOff ? parseInt(subOff.minute) : totalMins;
  });
  // Subs play from when they come on to end
  subs.forEach(s => {
    const player = players.find(p => p.name === s.in);
    if (player) {
      if (!timeMap[player.id]) timeMap[player.id] = { name: player.name, num: player.number, mins: 0 };
      timeMap[player.id].mins = totalMins - parseInt(s.minute);
    }
  });

  const sorted = Object.values(timeMap).sort((a,b) => b.mins - a.mins);
  const el = document.getElementById('time-body');
  if (sorted.length === 0) {
    el.innerHTML = '<div style="padding:16px;font-size:13px;color:var(--c-muted);text-align:center">スターティングメンバーを設定してください</div>';
    return;
  }
  el.innerHTML = sorted.map(t => `
    <div class="time-row">
      <div class="time-row-name">${t.name}</div>
      <div class="time-bar-bg"><div class="time-bar-fill" style="width:${Math.min(100, totalMins > 0 ? (t.mins/totalMins)*100 : 0)}%"></div></div>
      <div class="time-row-mins">${t.mins}分</div>
    </div>
  `).join('');
}

// ===== MATCH STATS =====
function renderMatchStats() {
  if (!currentMatch) return;
  const lineup = currentMatch.lineup || {};
  const subs = currentMatch.subs || [];
  const bench = currentMatch.bench || [];
  const lineupIds = new Set(Object.values(lineup).filter(Boolean).map(p => p.id));
  const subInNames = new Set(subs.map(s => s.in));
  const subOutNames = new Set(subs.map(s => s.out));

  const starters = Object.values(lineup).filter(Boolean);
  const startedAndLeft = starters.filter(p => subOutNames.has(p.name));
  const startedAndStayed = starters.filter(p => !subOutNames.has(p.name));
  const subPlayers = players.filter(p => subInNames.has(p.name));
  const benchOnly = bench.filter(p => !lineupIds.has(p.id) && !subInNames.has(p.name));
  const unused = players.filter(p => !lineupIds.has(p.id) && !subInNames.has(p.name) && !bench.find(b => b.id === p.id));

  function playerItem(p) {
    return `<div class="list-item"><span class="list-num">${p.number||'?'}</span><span class="list-name">${p.name}</span><span class="list-pos">${p.mainGroup||''}</span><span class="list-grade">${p.grade||''}</span></div>`;
  }

  document.getElementById('stat-starters').innerHTML = starters.map(playerItem).join('') || '<div style="padding:12px 14px;font-size:13px;color:var(--c-muted)">スターターなし</div>';
  document.getElementById('stat-subs').innerHTML = subPlayers.map(playerItem).join('') || '<div style="padding:12px 14px;font-size:13px;color:var(--c-muted)">交代出場なし</div>';
  document.getElementById('stat-unused').innerHTML = [...benchOnly, ...unused].map(playerItem).join('') || '<div style="padding:12px 14px;font-size:13px;color:var(--c-muted)">全員出場</div>';
}

// ===== RESULT =====
let goalRows = [];
let concedeRows = [];
function renderResult() {
  if (!currentMatch) return;
  const r = currentMatch.result;
  document.getElementById('result-type').value = currentMatch.type || '公式戦';
  document.getElementById('result-category').value = currentMatch.category || '';
  document.getElementById('result-my-score').value = r?.myScore ?? 0;
  document.getElementById('result-opp-score').value = r?.oppScore ?? 0;
  document.getElementById('result-format').value = r?.format || '40分×2';
  document.getElementById('result-image').value = r?.imageUrl || '';
  updatePhotoPreview('result');

  document.getElementById('result-pk-enabled').checked = !!r?.pk;
  document.getElementById('result-pk-my').value = r?.pk?.my ?? 0;
  document.getElementById('result-pk-opp').value = r?.pk?.opp ?? 0;
  togglePkFields();

  goalRows = r?.goals ? [...r.goals] : [];
  concedeRows = r?.concedes ? [...r.concedes] : [];
  renderGoalRows();
  renderConcedeRows();
}
function togglePkFields() {
  const enabled = document.getElementById('result-pk-enabled').checked;
  document.getElementById('result-pk-scores').style.display = enabled ? '' : 'none';
}
function renderGoalRows() {
  const el = document.getElementById('goals-body');
  const lineup = currentMatch?.lineup || {};
  const subIns = (currentMatch?.subs||[]).map(s => s.in);
  // Starters and subs first, then rest — all with jersey number
  const lineupPlayers = Object.values(lineup).filter(Boolean);
  const subPlayers = players.filter(p => subIns.includes(p.name));
  const otherPlayers = players.filter(p => !lineupPlayers.find(lp => lp.id === p.id) && !subPlayers.find(sp => sp.id === p.id));
  const orderedPlayers = [...lineupPlayers, ...subPlayers, ...otherPlayers]
    .filter((p, i, a) => a.findIndex(x => x.name === p.name) === i);
  const playerOpts = (selectedName) => orderedPlayers.map(p => {
    const label = p.number ? `#${p.number} ${p.name}` : p.name;
    return `<option value="${p.name}" ${selectedName===p.name?'selected':''}>${label}</option>`;
  }).join('');

  el.innerHTML = goalRows.map((g, i) => `
    <div class="goal-entry-row">
      <input class="goal-min form-input" type="text" placeholder="分" value="${g.minute||''}" onchange="goalRows[${i}].minute=this.value">
      <select class="form-select" onchange="goalRows[${i}].scorer=this.value">
        <option value="">得点者</option>
        ${playerOpts(g.scorer)}
      </select>
      <select class="form-select" onchange="goalRows[${i}].assist=this.value">
        <option value="">アシスト</option>
        ${playerOpts(g.assist)}
      </select>
      <button class="btn-del-row" onclick="goalRows.splice(${i},1);renderGoalRows()">✕</button>
    </div>
  `).join('');
}
function addGoalRow() { goalRows.push({minute:'',scorer:'',assist:''}); renderGoalRows(); }
function renderConcedeRows() {
  const el = document.getElementById('concedes-body');
  el.innerHTML = concedeRows.map((c, i) => `
    <div class="goal-entry-row" style="grid-template-columns:55px 1fr 30px;gap:8px">
      <input class="goal-min form-input" type="text" placeholder="分" value="${c.minute||''}" onchange="concedeRows[${i}].minute=this.value">
      <span style="font-size:13px;color:var(--c-muted);display:flex;align-items:center">失点時間</span>
      <button class="btn-del-row" onclick="concedeRows.splice(${i},1);renderConcedeRows()">✕</button>
    </div>
  `).join('');
}
function addConcedeRow() { concedeRows.push({minute:''}); renderConcedeRows(); }
function saveResult() {
  if (!currentMatch) return;
  const my = parseInt(document.getElementById('result-my-score').value) || 0;
  const opp = parseInt(document.getElementById('result-opp-score').value) || 0;
  const format = document.getElementById('result-format').value;
  const imageUrl = document.getElementById('result-image').value;
  const pkEnabled = document.getElementById('result-pk-enabled').checked;
  const pkMy = parseInt(document.getElementById('result-pk-my').value) || 0;
  const pkOpp = parseInt(document.getElementById('result-pk-opp').value) || 0;
  // PKは同点のときだけ意味を持つ（同点でなければ無視する）
  const pk = (pkEnabled && my === opp) ? { my: pkMy, opp: pkOpp } : null;
  const outcome = matchOutcomeCode({ myScore: my, oppScore: opp, pk });
  const resultStr = outcome === 'WIN' ? '勝利' : outcome === 'LOSS' ? '敗戦' : '引き分け';

  currentMatch.type = document.getElementById('result-type').value;
  currentMatch.category = document.getElementById('result-category').value;

  currentMatch.result = {
    myScore: my,
    oppScore: opp,
    format,
    imageUrl,
    resultStr,
    pk,
    goals: [...goalRows.filter(g => g.scorer)],
    concedes: [...concedeRows.filter(c => c.minute)],
    publish: currentMatch.result?.publish ?? true,
    makeNews: currentMatch.result?.makeNews ?? true,
    grandePosted: currentMatch.result?.grandePosted || false,
    grandeNewsId: currentMatch.result?.grandeNewsId || null,
    // 記事プレビューで手直しした文面（結果を保存し直しても消さない）
    articleMode: currentMatch.result?.articleMode || null,
    customArticle: currentMatch.result?.customArticle || null,
    customArticleBase: currentMatch.result?.customArticleBase || null,
  };
  saveCurrentMatch();
  showToast('結果を保存しました', 'success');
  renderPublish();
  switchMatchTab('publish');
}

// ===== PUBLISH =====
function renderPublish() {
  if (!currentMatch) return;
  const r = currentMatch.result;
  const statusIcon = document.getElementById('publish-status-icon');
  const statusText = document.getElementById('publish-status-text');
  const statusSub = document.getElementById('publish-status-sub');
  const unpublishBtn = document.getElementById('btn-unpublish');
  const articlePreview = document.getElementById('hp-article-preview');
  const articleText = document.getElementById('hp-article-text');

  if (!r || r.myScore == null) {
    statusIcon && (statusIcon.textContent = '📋');
    statusText && (statusText.textContent = '結果未入力');
    statusSub && (statusSub.textContent = '先に「結果」タブで試合結果を保存してください');
    if (articlePreview) articlePreview.classList.add('hidden');
    return;
  }

  document.getElementById('toggle-publish').checked = r.publish !== false;
  document.getElementById('toggle-make-news').checked = r.makeNews !== false;

  if (r.grandePosted) {
    statusIcon && (statusIcon.textContent = '✅');
    statusText && (statusText.textContent = 'ホームページに公開済み');
    statusSub && (statusSub.textContent = '更新するには再度「公開する」を押してください');
    unpublishBtn && (unpublishBtn.style.display = '');
  } else {
    statusIcon && (statusIcon.textContent = '📋');
    statusText && (statusText.textContent = `${r.resultStr} ${r.myScore}-${r.oppScore}`);
    statusSub && (statusSub.textContent = '公開ボタンを押すとホームページに反映されます');
    unpublishBtn && (unpublishBtn.style.display = 'none');
  }

  renderArticlePreview();
  if (articlePreview) articlePreview.classList.remove('hidden');
}

// ===== 記事プレビューの編集 =====
// result.articleMode: 'custom'＝手直しした文面を使う / 'auto'＝自動生成に戻した / null＝従来どおり
// （null のときは、投稿履歴で編集済みの記事があればその文面を表示する）
function linkedMatchPost(m) {
  return m?.result?.grandeNewsId ? posts.find(p => p.id === m.result.grandeNewsId) : null;
}
function currentArticleText(m) {
  const r = m.result;
  if (r.articleMode === 'custom' && r.customArticle != null) return r.customArticle;
  if (r.articleMode !== 'auto') {
    const p = linkedMatchPost(m);
    if (p?.edited && p.body) return p.body;
  }
  return buildNewsArticle(m);
}
function isArticleEdited(m) {
  const r = m.result;
  if (r.articleMode === 'custom') return true;
  return r.articleMode !== 'auto' && !!linkedMatchPost(m)?.edited;
}
function renderArticlePreview() {
  if (!currentMatch?.result) return;
  const r = currentMatch.result;
  const edited = isArticleEdited(currentMatch);
  const textEl = document.getElementById('hp-article-text');
  if (textEl) textEl.textContent = currentArticleText(currentMatch);
  const label = document.getElementById('hp-article-label');
  if (label) label.textContent = edited ? '記事プレビュー' : '自動生成記事プレビュー';
  document.getElementById('hp-article-badge')?.classList.toggle('hidden', !edited);
  // 手直し後にスコア・得点者などを変えた場合は、自動生成に戻すか案内する
  const stale = r.articleMode === 'custom' && r.customArticleBase != null
    && r.customArticleBase !== buildNewsArticle(currentMatch);
  document.getElementById('hp-article-stale')?.classList.toggle('hidden', !stale);
  closeArticleEditor();
}
function openArticleEditor() {
  if (!currentMatch?.result) return;
  const input = document.getElementById('hp-article-input');
  input.value = currentArticleText(currentMatch);
  document.getElementById('hp-article-text').classList.add('hidden');
  document.getElementById('hp-article-editor').classList.remove('hidden');
  document.getElementById('btn-article-edit').classList.add('hidden');
  input.focus();
}
function closeArticleEditor() {
  document.getElementById('hp-article-text')?.classList.remove('hidden');
  document.getElementById('hp-article-editor')?.classList.add('hidden');
  document.getElementById('btn-article-edit')?.classList.remove('hidden');
}
function saveArticleEdit() {
  if (!currentMatch?.result) return;
  const text = document.getElementById('hp-article-input').value.replace(/\s+$/, '');
  if (!text.trim()) { showToast('本文が空です。元に戻す場合は「自動生成に戻す」を押してください', 'error'); return; }
  const r = currentMatch.result;
  const auto = buildNewsArticle(currentMatch);
  if (text === auto.replace(/\s+$/, '')) {
    r.articleMode = 'auto'; r.customArticle = null; r.customArticleBase = null;
  } else {
    r.articleMode = 'custom'; r.customArticle = text; r.customArticleBase = auto;
  }
  saveCurrentMatch();
  renderArticlePreview();
  showToast(r.grandePosted ? '記事を保存しました。「ホームページに公開する」で反映されます' : '記事を保存しました', 'success');
}
function resetArticleToAuto() {
  if (!currentMatch?.result) return;
  showConfirm('自動生成に戻す', '手直しした文章を消して、試合データから作った文章に戻しますか？', '戻す', () => {
    const r = currentMatch.result;
    r.articleMode = 'auto'; r.customArticle = null; r.customArticleBase = null;
    saveCurrentMatch();
    renderArticlePreview();
    showToast(r.grandePosted ? '自動生成に戻しました。「ホームページに公開する」で反映されます' : '自動生成に戻しました', 'success');
  });
}
function fmtDateJP(s) {
  if (!s) return '';
  const d = new Date(s + 'T00:00:00');
  return `${d.getMonth()+1}月${d.getDate()}日`;
}

// 得点者の行を作る。同じ選手の複数得点は1行にまとめる
// 例) 菊原瑛斗（3得点）／菊原瑛斗（2得点：5分・30分／アシスト：清水頼希）
function formatScorerLines(goals) {
  const groups = [];
  (goals || []).forEach(g => {
    if (!g.scorer) return;
    const ex = groups.find(x => x.name === g.scorer);
    if (ex) ex.goals.push(g); else groups.push({ name: g.scorer, goals: [g] });
  });
  return groups.map(({ name, goals: gs }) => {
    if (gs.length === 1) {
      const g = gs[0];
      let line = name;
      if (g.minute) line = `${g.minute}分　${line}`;
      if (g.assist) line += `（アシスト：${g.assist}）`;
      return line;
    }
    const minutes = gs.map(g => g.minute).filter(Boolean).map(x => `${x}分`);
    const assists = gs.map(g => g.assist).filter(Boolean);
    let detail = `${gs.length}得点`;
    if (minutes.length) detail += `：${minutes.join('・')}`;
    if (assists.length) detail += `／アシスト：${assists.join('・')}`;
    return `${name}（${detail}）`;
  });
}
function buildNewsArticle(m) {
  if (!m.result) return '';
  const r = m.result;
  const s = getSettings();

  // 1行目: 日付　「カテゴリー」
  let article = fmtDateJP(m.date);
  if (m.category) article += `　「${m.category}」`;
  article += '\n';

  // 本文
  const compName = m.competition || m.type || '試合';
  article += `本日は「${compName}」が行われ、${m.opponent}さんと対戦しました。\n`;
  article += `対戦していただいた${m.opponent}さん、応援いただいた保護者の皆さま、ありがとうございました。\n`;
  article += '\n';

  // スコア
  article += `試合結果：${s.clubName||'自チーム'} ${r.myScore} - ${r.oppScore} ${m.opponent}`;
  if (isPkDecided(r)) article += `（PK戦 ${r.pk.my} - ${r.pk.opp}）`;
  article += '\n';

  // 得点者
  if (r.goals && r.goals.length > 0) {
    article += '\n【得点者】\n';
    article += formatScorerLines(r.goals).join('\n') + '\n';
  }

  // 会場
  if (m.venue) {
    article += '\n【会場】\n' + m.venue + '\n';
  }

  return article;
}
function buildNewsPost(m) {
  const s = getSettings();
  const r = m.result;
  const outcome = matchOutcomeCode(r);
  const resultStr = outcome === 'WIN' ? '勝利' : outcome === 'LOSS' ? '敗戦' : '引き分け';
  const scorers = (r.goals||[]).reduce((acc, g) => {
    if (!g.scorer) return acc;
    const ex = acc.find(x => x.name === g.scorer);
    if (ex) ex.goals++;
    else acc.push({ name: g.scorer, goals: 1 });
    return acc;
  }, []);
  return {
    // 試合自身のidを使う（同じ日・同じ大会名の試合が複数あってもIDが衝突しないように）
    id: `match_${m.id}`,
    title: `${fmtDateFull(m.date)} vs ${m.opponent} ${r.myScore}-${r.oppScore}${isPkDecided(r) ? `(PK${r.pk.my}-${r.pk.opp})` : ''} ${resultStr}`,
    category: m.category || 'クラブニュース',
    type: '試合結果',
    date: m.date,
    body: buildNewsArticle(m),
    score: `${r.myScore}-${r.oppScore}`,
    image: r.imageUrl || null,
    source: 'matchPlanner',
    scorers,
    published: r.publish !== false,
  };
}
// 投稿履歴から手で編集した記事（edited）は、再公開しても文面・写真を上書きしない。
// スコアや公開状態などのデータ部分だけ新しい内容に差し替える
function keepManualEdit(old, fresh) {
  if (!old || !old.edited) return fresh;
  return { ...fresh, title: old.title, body: old.body, category: old.category, image: old.image, edited: true };
}
async function publishToHP() {
  if (!currentMatch?.result) { showToast('結果を先に保存してください', 'error'); return; }
  currentMatch.result.publish = document.getElementById('toggle-publish').checked;
  currentMatch.result.makeNews = document.getElementById('toggle-make-news').checked;

  const s = getSettings();
  if (!isCloudConfigured(s)) {
    showToast('設定画面でログイン（またはキー設定）をしてください', 'error');
    return;
  }

  // Build and upsert post locally
  if (currentMatch.result.makeNews) {
    const post = buildNewsPost(currentMatch);
    const localIdx = posts.findIndex(p => p.id === post.id);
    let next = localIdx >= 0 ? keepManualEdit(posts[localIdx], post) : post;
    // 記事プレビューで手直しした文面／自動生成に戻した文面を優先する
    const mode = currentMatch.result.articleMode;
    if (mode === 'custom' && currentMatch.result.customArticle) next = { ...next, body: currentMatch.result.customArticle, edited: true };
    else if (mode === 'auto') next = { ...next, body: post.body };
    if (localIdx >= 0) posts[localIdx] = next; else posts.unshift(next);
  }
  currentMatch.result.grandePosted = true;
  currentMatch.result.grandeNewsId = buildNewsPost(currentMatch).id;
  saveCurrentMatch();
  saveLocal();

  setSyncIcon('💾');
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildCloudPayload()),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setSyncIcon('☁️');
    showToast('ホームページに公開しました！', 'success');
    renderPublish();
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('公開失敗: ' + e.message, 'error');
  }
}
async function unpublish() {
  if (!currentMatch?.result) return;
  const postId = currentMatch.result.grandeNewsId;
  if (!postId) { showToast('投稿IDが見つかりません', 'error'); return; }

  const s = getSettings();
  if (!isCloudConfigured(s)) { showToast('設定画面でログイン（またはキー設定）をしてください', 'error'); return; }

  posts = posts.filter(p => p.id !== postId);
  currentMatch.result.grandePosted = false;
  currentMatch.result.grandeNewsId = null;
  saveCurrentMatch();
  saveLocal();

  setSyncIcon('💾');
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildCloudPayload()),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setSyncIcon('☁️');
    showToast('公開を取り消しました');
    renderPublish();
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('取り消し失敗: ' + e.message, 'error');
  }
}

// 個別の試合を削除（2026-11-13 グランデから移植）
// 公開済みならニュース記事も一緒に消し、紐づくスケジュールは残して連携だけ外す（予定に「結果を登録」が戻る）
async function deleteCurrentMatch() {
  if (!currentMatch) return;
  const m = currentMatch;
  const label = m.opponent ? `vs ${m.opponent}（${fmtDateFull(m.date)}）` : fmtDateFull(m.date);
  showConfirm('試合を削除', `${label} の試合記録を削除します。\n布陣・結果・ホームページの試合結果とニュース記事もすべて消えます。\nスケジュールの予定自体は残ります。\nこの操作は取り消せません。よろしいですか？`, '削除する', async () => {
    const postIds = new Set([m.result?.grandeNewsId, `match_${m.id}`].filter(Boolean));
    posts = posts.filter(p => !postIds.has(p.id));
    schedules.forEach(sc => { if (sc.matchId === m.id) { sc.matchId = null; sc.posted = false; } });
    matches = matches.filter(x => x.id !== m.id);
    currentMatch = null;
    // リセット印を更新 → 他の端末に古いデータが残っていても、消した試合が復活しないようにする
    setResetStamp(Date.now());
    saveLocal();

    // ホームページにすぐ反映（未ログインなら端末内の削除のみ）
    const s = getSettings();
    if (isCloudConfigured(s)) {
      clearTimeout(_cloudSaveTimer);
      setSyncIcon('💾');
      try {
        const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildCloudPayload()),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSyncIcon('☁️');
      } catch(e) {
        setSyncIcon('⚠️');
        showToast('クラウドへの反映に失敗しました: ' + e.message, 'error');
      }
    }
    showToast('試合を削除しました', 'success');
    popPage();
  });
}

// ===== PLAYERS =====
function renderPlayers() {
  // Build filter chips
  const filterEl = document.getElementById('player-filter-bar');
  const grades = [...new Set(players.map(p => p.grade).filter(Boolean))];
  filterEl.innerHTML = `
    <button class="player-filter-chip ${playerGradeFilter==='all'?'active':''}" onclick="setPlayerFilter('all')">すべて</button>
    ${grades.map(g => `<button class="player-filter-chip ${playerGradeFilter===g?'active':''}" onclick="setPlayerFilter('${g}')">${g}</button>`).join('')}
    <button class="player-filter-chip ${playerPosFilter==='GK'?'active':''}" onclick="setPlayerPosFilter('GK')">GK</button>
    <button class="player-filter-chip ${playerPosFilter==='DF'?'active':''}" onclick="setPlayerPosFilter('DF')">DF</button>
    <button class="player-filter-chip ${playerPosFilter==='MF'?'active':''}" onclick="setPlayerPosFilter('MF')">MF</button>
    <button class="player-filter-chip ${playerPosFilter==='FW'?'active':''}" onclick="setPlayerPosFilter('FW')">FW</button>
  `;

  let filtered = [...players];
  if (playerGradeFilter !== 'all') filtered = filtered.filter(p => p.grade === playerGradeFilter);
  if (playerPosFilter !== 'all') filtered = filtered.filter(p => (p.mainGroup||'').toUpperCase() === playerPosFilter);
  filtered.sort((a,b) => Number(a.number||99) - Number(b.number||99));

  const el = document.getElementById('player-list-body');
  if (filtered.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">👤</div><div class="empty-title">${players.length===0?'選手が登録されていません':'該当する選手がいません'}</div></div>`;
    return;
  }
  el.innerHTML = filtered.map((p, i) => {
    const realIdx = players.indexOf(p);
    const initials = p.name ? p.name[0] : '?';
    return `
      <div class="player-list-item" onclick="openPlayerModal(${realIdx})">
        <div class="player-avatar">${p.number || initials}</div>
        <div class="player-item-info">
          <div class="player-item-name">${p.name}</div>
          <div class="player-item-meta">
            ${p.nameRoman ? `<span style="font-size:11px;color:var(--c-muted);font-family:'Oswald',sans-serif;letter-spacing:0.03em">${p.nameRoman}</span>` : ''}
            ${[p.grade, p.mainGroup, p.detailPos].filter(Boolean).join(' · ')}
          </div>
        </div>
        <div class="player-item-stats">
          <button class="btn btn-ghost btn-sm" style="color:var(--c-red);font-size:12px" onclick="event.stopPropagation();deletePlayer(${realIdx})">削除</button>
        </div>
      </div>
    `;
  }).join('');
}
function setPlayerFilter(grade) {
  playerGradeFilter = grade;
  playerPosFilter = 'all';
  renderPlayers();
}
function setPlayerPosFilter(pos) {
  playerPosFilter = playerPosFilter === pos ? 'all' : pos;
  renderPlayers();
}
function openPlayerModal(idx = null) {
  editingPlayerIdx = idx;
  const title = document.getElementById('modal-player-title');
  if (idx !== null && players[idx]) {
    const p = players[idx];
    title.textContent = '選手を編集';
    document.getElementById('pf-name').value = p.name || '';
    document.getElementById('pf-name-roman').value = p.nameRoman || '';
    document.getElementById('pf-number').value = p.number || '';
    document.getElementById('pf-grade').value = p.grade || '';
    document.getElementById('pf-category').value = p.category || '';
    document.getElementById('pf-main-group').value = p.mainGroup || '';
    document.getElementById('pf-detail-pos').value = p.detailPos || '';
    document.getElementById('pf-sub').value = p.sub || '';
    document.getElementById('pf-guardian-email').value = p.guardianEmail || '';
    document.getElementById('pf-photo').value = p.photo || '';
    updatePhotoPreview('player');
    document.getElementById('pf-profile').value = p.profile || '';
  } else {
    title.textContent = '選手を追加';
    document.getElementById('pf-name').value = '';
    document.getElementById('pf-name-roman').value = '';
    document.getElementById('pf-number').value = '';
    document.getElementById('pf-grade').value = '';
    document.getElementById('pf-category').value = '';
    document.getElementById('pf-main-group').value = '';
    document.getElementById('pf-detail-pos').value = '';
    document.getElementById('pf-sub').value = '';
    document.getElementById('pf-guardian-email').value = '';
    document.getElementById('pf-photo').value = '';
    document.getElementById('pf-profile').value = '';
    updatePhotoPreview('player');
  }
  openModal('modal-player');
}
function savePlayerForm() {
  const name = document.getElementById('pf-name').value.trim();
  if (!name) { showToast('氏名を入力してください', 'error'); return; }
  const mainGroup = document.getElementById('pf-main-group').value.trim().toUpperCase();
  const p = {
    id: (editingPlayerIdx !== null && players[editingPlayerIdx]) ? players[editingPlayerIdx].id : String(Date.now()),
    name,
    nameRoman: document.getElementById('pf-name-roman').value.trim().toUpperCase(),
    number: document.getElementById('pf-number').value,
    grade: document.getElementById('pf-grade').value,
    category: document.getElementById('pf-category').value,
    mainGroup,
    detailPos: document.getElementById('pf-detail-pos').value,
    sub: document.getElementById('pf-sub').value,
    guardianEmail: document.getElementById('pf-guardian-email').value.trim(),
    photo: document.getElementById('pf-photo').value,
    profile: document.getElementById('pf-profile').value,
    main: mainGroup,
  };
  if (editingPlayerIdx !== null && players[editingPlayerIdx]) {
    players[editingPlayerIdx] = p;
  } else {
    players.push(p);
  }
  saveLocal();
  closeModal('modal-player');
  showToast(editingPlayerIdx !== null ? '更新しました' : '追加しました', 'success');
  renderPlayers();
  editingPlayerIdx = null;
}
function deletePlayer(idx) {
  showConfirm('選手を削除', `${players[idx].name}を削除しますか？`, '削除する', () => {
    players.splice(idx, 1);
    saveLocal();
    renderPlayers();
    showToast('削除しました');
  });
}

// ===== OPPONENTS =====
const OPP_CAT_ALL = ['U15','U14','U13','U12','U11','U10','U9','U8'];
const OPP_IMPORT_COL_MAP = {
  'チーム名':'name','名前':'name',
  '略称':'shortName','short':'shortName',
  'カテゴリー':'categories','category':'categories',
  'エンブレム':'emblem','エンブレムurl':'emblem','エンブレムURL':'emblem','画像':'emblem','画像url':'emblem','画像URL':'emblem',
  'ホームページ':'url','ホームページurl':'url','ホームページURL':'url','hp':'url','url':'url','URL':'url',
  'instagram':'instagram','Instagram':'instagram','インスタ':'instagram',
  '備考':'notes','メモ':'notes',
};

function findOpponentByName(name) {
  if (!name || !opponents.length) return null;
  return opponents.find(o => o.name === name || o.shortName === name) || null;
}

function oppEmblemHtml(opp, size = 36) {
  if (!opp) return '';
  const s2 = Math.round(size * 0.4);
  if (opp.emblem) {
    return `<img src="${opp.emblem}" style="width:${size}px;height:${size}px;object-fit:contain;border-radius:6px" onerror="this.outerHTML='<div style=\\'width:${size}px;height:${size}px;border-radius:50%;background:var(--c-border);display:flex;align-items:center;justify-content:center;font-size:${s2}px;font-weight:700;\\'>${(opp.name||'?')[0]}</div>'">`;
  }
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:var(--c-border);display:flex;align-items:center;justify-content:center;font-size:${s2}px;font-weight:700;color:var(--c-muted)">${(opp.name||'?')[0]}</div>`;
}

// ----- CRUD -----
function renderOpponents() {
  const q = oppSearchQuery.toLowerCase();
  let filtered = q
    ? opponents.filter(o => (o.name||'').toLowerCase().includes(q) || (o.shortName||'').toLowerCase().includes(q))
    : [...opponents];
  filtered.sort((a,b) => (a.name||'') < (b.name||'') ? -1 : 1);

  const el = document.getElementById('opponent-list-body');
  if (!el) return;
  if (opponents.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">🆚</div><div class="empty-title">対戦相手が登録されていません</div><div class="empty-desc">「+追加」またはExcelインポートで登録しましょう</div></div>`;
    return;
  }
  if (filtered.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-title">「${oppSearchQuery}」に一致するチームがありません</div></div>`;
    return;
  }
  el.innerHTML = filtered.map(o => {
    const realIdx = opponents.indexOf(o);
    const cats = Array.isArray(o.categories) ? o.categories.join(' · ') : (o.categories||'');
    return `
      <div class="opp-card">
        <div class="opp-card-emblem">${oppEmblemHtml(o, 44)}</div>
        <div class="opp-card-info">
          <div class="opp-card-name">${o.name}</div>
          <div class="opp-card-meta">
            ${o.shortName ? `<span class="opp-short">${o.shortName}</span>` : ''}
            ${cats ? `<span>${cats}</span>` : ''}
          </div>
          ${(o.url || o.instagram) ? `<div class="opp-card-links">
            ${o.url ? `<a href="${o.url}" target="_blank" style="font-size:11px;color:var(--c-blue)">🌐 HP</a>` : ''}
            ${o.instagram ? `<span style="font-size:11px;color:var(--c-purple)">📷 ${o.instagram}</span>` : ''}
          </div>` : ''}
        </div>
        <div class="opp-card-actions">
          <button class="btn btn-secondary btn-sm" onclick="openOpponentModal(${realIdx})">編集</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--c-red);font-size:12px" onclick="deleteOpponent(${realIdx})">削除</button>
        </div>
      </div>
    `;
  }).join('');
}

function openOpponentModal(idx = null) {
  editingOpponentIdx = idx;
  const sel = (idx !== null && opponents[idx]) ? (opponents[idx].categories || []) : [];
  document.getElementById('of-categories').innerHTML = OPP_CAT_ALL.map(cat => `
    <label class="cat-check-label">
      <input type="checkbox" class="of-cat-check" value="${cat}" ${sel.includes(cat)?'checked':''}> ${cat}
    </label>
  `).join('');
  const title = document.getElementById('modal-opponent-title');
  if (idx !== null && opponents[idx]) {
    const o = opponents[idx];
    title.textContent = '対戦相手を編集';
    document.getElementById('of-name').value = o.name || '';
    document.getElementById('of-short').value = o.shortName || '';
    document.getElementById('of-emblem').value = o.emblem || '';
    document.getElementById('of-url').value = o.url || '';
    document.getElementById('of-instagram').value = o.instagram || '';
    document.getElementById('of-notes').value = o.notes || '';
  } else {
    title.textContent = '対戦相手を追加';
    ['of-name','of-short','of-emblem','of-url','of-instagram','of-notes'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  }
  openModal('modal-opponent');
}

function saveOpponentForm() {
  const name = document.getElementById('of-name').value.trim();
  if (!name) { showToast('チーム名を入力してください', 'error'); return; }
  const categories = [...document.querySelectorAll('.of-cat-check:checked')].map(cb => cb.value);
  const o = {
    id: (editingOpponentIdx !== null && opponents[editingOpponentIdx]) ? opponents[editingOpponentIdx].id : String(Date.now()),
    name,
    shortName: document.getElementById('of-short').value.trim(),
    categories,
    emblem: document.getElementById('of-emblem').value.trim(),
    url: document.getElementById('of-url').value.trim(),
    instagram: document.getElementById('of-instagram').value.trim(),
    notes: document.getElementById('of-notes').value.trim(),
  };
  if (editingOpponentIdx !== null && opponents[editingOpponentIdx]) {
    opponents[editingOpponentIdx] = o;
  } else {
    opponents.push(o);
  }
  saveLocal();
  closeModal('modal-opponent');
  showToast(editingOpponentIdx !== null ? '更新しました' : '追加しました', 'success');
  renderOpponents();
  editingOpponentIdx = null;
}

function deleteOpponent(idx) {
  showConfirm('対戦相手を削除', `${opponents[idx].name}を削除しますか？`, '削除する', () => {
    opponents.splice(idx, 1);
    saveLocal();
    renderOpponents();
    showToast('削除しました');
  });
}

// ----- 大会マスター -----
// 試合/予定の「大会・リーグ名」は自由入力のまま（datalist候補として提示するだけ）。
// マスター側で名前を変更（リネーム）すると、紐づく matches/schedules の表記も一括で
// 書き換える。これにより「表記ゆれを後から統合する」操作がリネームだけで完結する。
function renderCompetitionDatalist() {
  const el = document.getElementById('competition-datalist');
  if (!el) return;
  const sorted = [...competitions].sort((a, b) => (a.name || '') < (b.name || '') ? -1 : 1);
  el.innerHTML = sorted.map(c => `<option value="${String(c.name || '').replace(/"/g, '&quot;')}">`).join('');
}

// 試合/告知の保存時に呼ぶ。未登録の大会名なら自動でマスターへ追加する
function findOrCreateCompetition(name) {
  const n = (name || '').trim();
  if (!n) return;
  if (!competitions.some(c => c.name === n)) {
    competitions.push({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), name: n });
    renderCompetitionDatalist();
  }
}

function renderCompetitions() {
  const el = document.getElementById('competition-list-body');
  if (!el) return;
  if (competitions.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">🏆</div><div class="empty-title">大会が登録されていません</div><div class="empty-desc">「+追加」で登録するか、試合作成時に大会名を入力すると自動的に登録されます</div></div>`;
    return;
  }
  const sorted = [...competitions].sort((a, b) => (a.name || '') < (b.name || '') ? -1 : 1);
  el.innerHTML = sorted.map(c => {
    const realIdx = competitions.indexOf(c);
    const count = matches.filter(m => m.competition === c.name).length;
    return `
      <div class="opp-card">
        <div class="opp-card-info">
          <div class="opp-card-name">${c.name}</div>
          <div class="opp-card-meta"><span>${count}試合</span></div>
        </div>
        <div class="opp-card-actions">
          <button class="btn btn-secondary btn-sm" onclick="openCompetitionModal(${realIdx})">編集</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--c-red);font-size:12px" onclick="deleteCompetition(${realIdx})">削除</button>
        </div>
      </div>
    `;
  }).join('');
}

function openCompetitionModal(idx = null) {
  editingCompetitionIdx = idx;
  const title = document.getElementById('modal-competition-title');
  const renameNote = document.getElementById('cf-rename-note');
  if (idx !== null && competitions[idx]) {
    title.textContent = '大会名を編集';
    document.getElementById('cf-name').value = competitions[idx].name || '';
    renameNote.style.display = '';
  } else {
    title.textContent = '大会を追加';
    document.getElementById('cf-name').value = '';
    renameNote.style.display = 'none';
  }
  openModal('modal-competition');
}

function saveCompetitionForm() {
  const name = document.getElementById('cf-name').value.trim();
  if (!name) { showToast('大会名を入力してください', 'error'); return; }

  if (editingCompetitionIdx !== null && competitions[editingCompetitionIdx]) {
    const target = competitions[editingCompetitionIdx];
    const oldName = target.name;
    const dup = competitions.some((c, i) => i !== editingCompetitionIdx && c.name === name);
    if (dup) { showToast('同じ名前の大会が既に登録されています', 'error'); return; }
    if (oldName !== name) {
      // リネーム：紐づく全試合・全予定の表記を一括で新しい名前に更新（表記ゆれの統合）
      let updated = 0;
      matches.forEach(m => { if (m.competition === oldName) { m.competition = name; updated++; } });
      schedules.forEach(s => { if (s.competition === oldName) { s.competition = name; updated++; } });
      target.name = name;
      saveLocal();
      closeModal('modal-competition');
      showToast(updated > 0 ? `更新しました（${updated}件の試合・予定に反映）` : '更新しました', 'success');
      renderCompetitions();
      renderCompetitionDatalist();
      editingCompetitionIdx = null;
      return;
    }
  } else {
    if (competitions.some(c => c.name === name)) { showToast('同じ名前の大会が既に登録されています', 'error'); return; }
    competitions.push({ id: String(Date.now()), name });
  }
  saveLocal();
  closeModal('modal-competition');
  showToast(editingCompetitionIdx !== null ? '更新しました' : '追加しました', 'success');
  renderCompetitions();
  renderCompetitionDatalist();
  editingCompetitionIdx = null;
}

function deleteCompetition(idx) {
  const c = competitions[idx];
  const count = matches.filter(m => m.competition === c.name).length;
  const msg = count > 0
    ? `「${c.name}」を削除しますか？既存の${count}件の試合に付いている大会名の表記はそのまま残ります。`
    : `「${c.name}」を削除しますか？`;
  showConfirm('大会を削除', msg, '削除する', () => {
    competitions.splice(idx, 1);
    saveLocal();
    renderCompetitions();
    renderCompetitionDatalist();
    showToast('削除しました');
  });
}

// ----- PICKER -----
function openOpponentPicker(target) {
  oppPickerTarget = target;
  document.getElementById('opp-picker-search').value = '';
  renderOpponentPickerList('');
  openModal('modal-opponent-picker');
  setTimeout(() => document.getElementById('opp-picker-search')?.focus(), 150);
}

function renderOpponentPickerList(query) {
  const q = query.toLowerCase();
  const filtered = opponents
    .filter(o => !q || (o.name||'').toLowerCase().includes(q) || (o.shortName||'').toLowerCase().includes(q))
    .sort((a,b) => (a.name||'') < (b.name||'') ? -1 : 1);
  const el = document.getElementById('opp-picker-list');
  if (!el) return;
  if (opponents.length === 0) {
    el.innerHTML = '<div style="padding:20px;text-align:center;font-size:13px;color:var(--c-muted)">対戦相手マスターが空です<br>先に登録してください</div>';
    return;
  }
  if (filtered.length === 0) {
    el.innerHTML = `<div style="padding:20px;text-align:center;font-size:13px;color:var(--c-muted)">「${query}」に一致するチームがありません</div>`;
    return;
  }
  el.innerHTML = filtered.map(o => `
    <div class="opp-picker-item" onclick="selectOpponentFromPicker('${o.id}')">
      <div class="opp-pick-emblem">${oppEmblemHtml(o, 36)}</div>
      <div class="opp-pick-info">
        <div class="opp-pick-name">${o.name}</div>
        ${o.shortName ? `<div class="opp-pick-short">${o.shortName}</div>` : ''}
      </div>
      ${(o.categories||[]).length ? `<div class="opp-pick-cats">${o.categories.join(' ')}</div>` : ''}
    </div>
  `).join('');
}

function selectOpponentFromPicker(oppId) {
  const opp = opponents.find(o => o.id === oppId);
  if (!opp) return;
  const nameEl = document.getElementById(oppPickerTarget === 'schedule' ? 'sf-opponent' : 'nm-opponent');
  const idEl   = document.getElementById(oppPickerTarget === 'schedule' ? 'sf-opponent-id' : 'nm-opponent-id');
  if (nameEl) nameEl.value = opp.name;
  if (idEl)   idEl.value   = opp.id;
  closeModal('modal-opponent-picker');
  showToast(`${opp.name}を選択しました`, 'success');
}

// ----- IMPORT -----
function downloadOpponentTemplate() {
  const wsData = [
    ['チーム名','略称','カテゴリー','エンブレムURL','ホームページURL','Instagram','備考'],
    ['○○FC','○○','U15','https://...','https://...','@xxx',''],
    ['△△SC','△△','U15,U12','','','','強豪'],
  ];
  if (typeof XLSX === 'undefined') {
    const csv = '﻿' + wsData.map(r => r.map(c => `"${c}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '対戦相手テンプレート.csv'; a.click();
    return;
  }
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  ws['!cols'] = [{wch:16},{wch:8},{wch:14},{wch:30},{wch:30},{wch:16},{wch:20}];
  XLSX.utils.book_append_sheet(wb, ws, '対戦相手データ');
  XLSX.writeFile(wb, '対戦相手テンプレート.xlsx');
  showToast('テンプレートをダウンロードしました', 'success');
}

function triggerOpponentImport() { document.getElementById('opponent-import-input').click(); }

function handleOpponentImportFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rawRows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
      const parsed = parseOpponentImportRows(rawRows);
      if (!parsed.length) { showToast('インポートできるデータが見つかりませんでした', 'error'); return; }
      oppImportPreviewRows = parsed;
      showOpponentImportPreview(parsed);
    } catch(err) { showToast('ファイル読み込みエラー: ' + err.message, 'error'); }
    event.target.value = '';
  };
  reader.readAsArrayBuffer(file);
}

function parseOpponentImportRows(rawRows) {
  if (!rawRows || rawRows.length < 2) return [];
  const headers = rawRows[0].map(h => String(h||'').trim());
  const fieldMap = {};
  headers.forEach((h, i) => {
    const key = OPP_IMPORT_COL_MAP[h] || OPP_IMPORT_COL_MAP[h.toLowerCase()];
    if (key) fieldMap[i] = key;
  });
  return rawRows.slice(1)
    .filter(row => row.some(c => c !== '' && c != null))
    .map(row => {
      const o = {};
      Object.entries(fieldMap).forEach(([ci, field]) => {
        const val = String(row[ci]||'').trim();
        if (val) o[field] = val;
      });
      o.categories = o.categories
        ? o.categories.split(/[,、・\s]+/).map(c => c.trim()).filter(Boolean)
        : [];
      return o;
    })
    .filter(o => o.name);
}

function showOpponentImportPreview(parsed) {
  document.getElementById('opp-import-preview-info').innerHTML = `
    <div class="import-info-box">
      <strong>${parsed.length}件</strong>のチームデータを読み込みました。<br>
      <span style="color:var(--c-text2)">同名チームは上書き、新規チームは追加されます。</span>
    </div>
  `;
  const rows = parsed.slice(0,30).map(o => `
    <tr>
      <td>${o.name}</td>
      <td>${o.shortName||'-'}</td>
      <td>${(o.categories||[]).join(', ')||'-'}</td>
    </tr>
  `).join('');
  const more = parsed.length > 30 ? `<tr><td colspan="3" style="text-align:center;color:var(--c-muted);padding:8px">他 ${parsed.length-30} 件...</td></tr>` : '';
  document.getElementById('opp-import-preview-table').innerHTML = `
    <div class="import-preview-table">
      <table><thead><tr><th>チーム名</th><th>略称</th><th>カテゴリー</th></tr></thead>
      <tbody>${rows}${more}</tbody></table>
    </div>
  `;
  openModal('modal-opponent-import');
}

function confirmOpponentImport() {
  if (!oppImportPreviewRows.length) return;
  let added = 0, updated = 0;
  oppImportPreviewRows.forEach(imp => {
    const existIdx = opponents.findIndex(o => o.name === imp.name);
    const o = {
      id: existIdx >= 0 ? opponents[existIdx].id : String(Date.now() + Math.random()),
      name: imp.name, shortName: imp.shortName||'',
      categories: imp.categories||[], emblem: imp.emblem||'',
      url: imp.url||'', instagram: imp.instagram||'', notes: imp.notes||'',
    };
    if (existIdx >= 0) { opponents[existIdx] = o; updated++; }
    else { opponents.push(o); added++; }
  });
  saveLocal();
  closeModal('modal-opponent-import');
  oppImportPreviewRows = [];
  showToast(`インポート完了: 追加${added}件・更新${updated}件`, 'success');
  renderOpponents();
}

// ===== PLAYER IMPORT =====
const IMPORT_COL_MAP = {
  '氏名':'name','名前':'name',
  'ローマ字':'nameRoman','ローマ字名':'nameRoman','roman':'nameRoman','英字':'nameRoman',
  '背番号':'number','番号':'number',
  'ポジション':'mainGroup','役職':'mainGroup','pos':'mainGroup',
  '詳細ポジション':'detailPos','詳細':'detailPos',
  'サブポジション':'sub','サブ':'sub',
  '学年':'grade',
  '写真url':'photo','写真URL':'photo','写真':'photo',
  'プロフィール':'profile','紹介':'profile','コメント':'profile',
};

function downloadPlayerTemplate() {
  const wsData = [
    ['氏名', 'ローマ字', '背番号', 'ポジション', '学年'],
    ['田中辰郎', 'TATSURO TANAKA', 10, 'DF', '中2'],
    ['山田太郎', 'TARO YAMADA', 9, 'FW', '小6'],
    ['鈴木一郎', 'ICHIRO SUZUKI', 1, 'GK', '中3'],
    ['田中雅浩', 'MASAHIRO TANAKA', '', '代表', ''],
  ];
  if (typeof XLSX === 'undefined') {
    const csv = '﻿' + wsData.map(r => r.map(c => `"${c}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '選手管理テンプレート.csv';
    a.click();
    return;
  }
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  ws['!cols'] = [{wch:12},{wch:20},{wch:6},{wch:10},{wch:6}];
  XLSX.utils.book_append_sheet(wb, ws, '選手データ');
  XLSX.writeFile(wb, '選手管理テンプレート.xlsx');
  showToast('テンプレートをダウンロードしました', 'success');
}

function triggerPlayerImport() {
  document.getElementById('player-import-input').click();
}

function handlePlayerImportFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const wb = XLSX.read(data, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rawRows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
      const parsed = parseImportRows(rawRows);
      if (parsed.length === 0) {
        showToast('インポートできるデータが見つかりませんでした', 'error');
        return;
      }
      importPreviewRows = parsed;
      showImportPreview(parsed);
    } catch(err) {
      showToast('ファイル読み込みエラー: ' + err.message, 'error');
    }
    event.target.value = '';
  };
  reader.readAsArrayBuffer(file);
}

function parseImportRows(rawRows) {
  if (!rawRows || rawRows.length < 2) return [];
  const headers = rawRows[0].map(h => String(h || '').trim());
  const fieldMap = {};
  headers.forEach((h, i) => {
    const key = IMPORT_COL_MAP[h] || IMPORT_COL_MAP[h.toLowerCase()];
    if (key) fieldMap[i] = key;
  });
  return rawRows.slice(1)
    .filter(row => row.some(c => c !== '' && c != null))
    .map(row => {
      const p = {};
      Object.entries(fieldMap).forEach(([ci, field]) => {
        const val = row[ci];
        if (val !== '' && val != null) p[field] = String(val).trim();
      });
      return p;
    })
    .filter(p => p.name);
}

function showImportPreview(parsed) {
  document.getElementById('import-preview-info').innerHTML = `
    <div class="import-info-box">
      <strong>${parsed.length}件</strong>の選手データを読み込みました。<br>
      <span style="color:var(--c-text2)">同じ氏名の選手は上書き、新規選手は追加されます。</span>
    </div>
  `;
  const rows = parsed.slice(0, 30).map(p => `
    <tr>
      <td>
        <div>${p.name}</div>
        ${p.nameRoman ? `<div style="font-size:10px;color:var(--c-muted);font-family:'Oswald',sans-serif">${p.nameRoman}</div>` : ''}
      </td>
      <td style="text-align:center">${p.number || '-'}</td>
      <td style="text-align:center">${p.mainGroup || '-'}</td>
      <td style="text-align:center">${p.grade || '-'}</td>
    </tr>
  `).join('');
  const more = parsed.length > 30 ? `<tr><td colspan="4" style="text-align:center;color:var(--c-muted);padding:8px">他 ${parsed.length - 30} 件...</td></tr>` : '';
  document.getElementById('import-preview-table').innerHTML = `
    <div class="import-preview-table">
      <table>
        <thead><tr><th>氏名</th><th>#</th><th>POS</th><th>学年</th></tr></thead>
        <tbody>${rows}${more}</tbody>
      </table>
    </div>
  `;
  openModal('modal-player-import');
}

function confirmPlayerImport() {
  if (importPreviewRows.length === 0) return;
  let added = 0, updated = 0;
  importPreviewRows.forEach(imp => {
    const existIdx = players.findIndex(p => p.name === imp.name);
    const player = {
      id: existIdx >= 0 ? players[existIdx].id : String(Date.now() + Math.random()),
      name: imp.name,
      nameRoman: imp.nameRoman || '',
      number: imp.number || '',
      grade: imp.grade || '',
      mainGroup: imp.mainGroup || '',
      detailPos: imp.detailPos || '',
      sub: imp.sub || '',
      photo: imp.photo || '',
      profile: imp.profile || '',
      main: imp.mainGroup || '',
    };
    if (existIdx >= 0) { players[existIdx] = player; updated++; }
    else { players.push(player); added++; }
  });
  saveLocal();
  closeModal('modal-player-import');
  importPreviewRows = [];
  showToast(`インポート完了: 追加${added}件・更新${updated}件`, 'success');
  renderPlayers();
}

// ===== NEWS =====
let editingPostId = null;
function renderNews() {
  const today = todayStr();
  if (!editingPostId) document.getElementById('post-date').value = today;
  renderPostHistory();
}
function switchPostTab(tabId) {
  currentPostTab = tabId;
  document.querySelectorAll('#page-news .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.ptab === tabId));
  document.querySelectorAll('.post-pane').forEach(p => p.classList.toggle('active', p.id === 'post-pane-'+tabId));
  if (tabId === 'history') renderPostHistory();
}
function renderPostHistory() {
  const el = document.getElementById('post-history-list');
  const sorted = [...posts].sort((a,b) => a.date < b.date ? 1 : -1);
  if (sorted.length === 0) {
    el.innerHTML = '<div class="empty-state" style="padding:32px"><div class="empty-icon">📋</div><div class="empty-title">投稿履歴がありません</div></div>';
    return;
  }
  el.innerHTML = sorted.map(p => `
    <div class="post-history-row">
      <div class="post-hist-dot ${p.published ? 'dot-pub' : 'dot-draft'}"></div>
      <div class="post-hist-body">
        <div class="post-hist-title">${p.title}</div>
        <div class="post-hist-meta">${fmtDate(p.date)} · ${p.type} · ${p.published ? '公開中' : '下書き'}</div>
      </div>
      <button class="post-hist-edit" onclick="editPost('${p.id}')">編集</button>
      <button class="post-hist-del" onclick="deletePost('${p.id}')">削除</button>
    </div>
  `).join('');
}
// 投稿履歴の「編集」：内容を作成フォームに読み込む（試合結果・試合告知の記事も直せる）
function editPost(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  editingPostId = id;
  document.getElementById('post-title').value = p.title || '';
  document.getElementById('post-body').value = p.body || '';
  document.getElementById('post-date').value = p.date || todayStr();
  document.getElementById('post-image').value = p.image || '';
  document.getElementById('post-publish').checked = p.published !== false;
  updatePhotoPreview('post');

  // カテゴリー：選択肢に無い値（U12 など）は一時的に追加して保つ
  const catSel = document.getElementById('post-category');
  catSel.querySelectorAll('option[data-temp]').forEach(o => o.remove());
  if (p.category && ![...catSel.options].some(o => o.value === p.category)) {
    const o = document.createElement('option');
    o.value = o.textContent = p.category;
    o.dataset.temp = '1';
    catSel.appendChild(o);
  }
  catSel.value = p.category || catSel.options[0].value;

  // 投稿タイプ：ボタンに無い種別（試合結果・試合告知）は変更させず元のまま保つ
  const typeBtns = [...document.querySelectorAll('.post-type-btn')];
  const selectable = typeBtns.some(b => b.dataset.ptype === p.type);
  if (selectable) currentPostType = p.type;
  typeBtns.forEach(b => b.classList.toggle('active', selectable && b.dataset.ptype === p.type));
  document.getElementById('post-type-row').style.display = selectable ? '' : 'none';

  const banner = document.getElementById('post-edit-banner');
  if (banner) {
    banner.classList.remove('hidden');
    document.getElementById('post-edit-banner-text').textContent =
      `✏️ 編集中：${p.title || ''}` + (selectable ? '' : `（${p.type}）`);
  }
  document.getElementById('btn-post-send').textContent = '💾 更新する';
  document.getElementById('post-preview-area')?.classList.add('hidden');
  switchPostTab('compose');
  banner?.scrollIntoView({ block: 'center' });
}
function cancelPostEdit(silent) {
  editingPostId = null;
  document.getElementById('post-edit-banner')?.classList.add('hidden');
  document.getElementById('post-type-row').style.display = '';
  document.getElementById('post-category').querySelectorAll('option[data-temp]').forEach(o => o.remove());
  currentPostType = 'お知らせ';
  document.querySelectorAll('.post-type-btn').forEach(b => b.classList.toggle('active', b.dataset.ptype === currentPostType));
  document.getElementById('post-title').value = '';
  document.getElementById('post-body').value = '';
  document.getElementById('post-image').value = '';
  document.getElementById('post-date').value = todayStr();
  document.getElementById('post-publish').checked = true;
  updatePhotoPreview('post');
  document.getElementById('btn-post-send').textContent = '🌐 投稿する';
  if (!silent) showToast('編集をやめました');
}
async function sendPost() {
  const title = document.getElementById('post-title').value.trim();
  const body = document.getElementById('post-body').value.trim();
  const date = document.getElementById('post-date').value;
  if (!title) { showToast('タイトルを入力してください', 'error'); return; }
  const editing = editingPostId ? posts.find(p => p.id === editingPostId) : null;
  const form = {
    title,
    category: document.getElementById('post-category').value,
    date,
    body,
    image: document.getElementById('post-image').value || null,
    published: document.getElementById('post-publish').checked,
  };
  let post;
  if (editing) {
    // 元の記事のデータ（id・スコア・得点者・種別など）は残し、フォームの項目だけ上書き
    const typeEditable = [...document.querySelectorAll('.post-type-btn')].some(b => b.dataset.ptype === editing.type);
    post = { ...editing, ...form, type: typeEditable ? currentPostType : editing.type, edited: true };
    // 試合結果の記事なら、試合の記事プレビュー側にも同じ文面を控える
    if (editing.source === 'matchPlanner') {
      [matches.find(x => `match_${x.id}` === editing.id), currentMatch?.id && `match_${currentMatch.id}` === editing.id ? currentMatch : null]
        .forEach(m => {
          if (!m?.result) return;
          m.result.articleMode = 'custom';
          m.result.customArticle = body;
          m.result.customArticleBase = buildNewsArticle(m);
        });
    }
    // 試合告知の記事なら、予定側にも同じ本文を控える（告知画面から投稿し直しても消えない）
    if (editing.source === 'announcement') {
      const sc = schedules.find(x => `ann_${x.id}` === editing.id);
      if (sc) setAnnCustom(sc, body);
    }
  } else {
    post = {
      id: `${date.replace(/-/g,'')}_${encodeURIComponent(title).slice(0,20)}_${Date.now()}`,
      ...form,
      type: currentPostType,
      source: 'manualPost',
    };
  }

  const s = getSettings();
  const idx = posts.findIndex(p => p.id === post.id);
  if (idx >= 0) posts[idx] = post; else posts.unshift(post);
  saveLocal();

  if (!isCloudConfigured(s)) {
    showToast('下書きとして保存しました（クラウド未設定）');
    if (editing) cancelPostEdit(true);
    renderPostHistory();
    return;
  }

  setSyncIcon('💾');
  try {
    const res = await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildCloudPayload()),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setSyncIcon('☁️');
    showToast(editing ? '記事を更新しました！' : '投稿しました！', 'success');
    document.getElementById('post-title').value = '';
    document.getElementById('post-body').value = '';
    document.getElementById('post-image').value = '';
    updatePhotoPreview('post');
    if (editing) { cancelPostEdit(true); switchPostTab('history'); }
    renderPostHistory();
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('クラウド失敗。ローカル保存しました', 'error');
    if (editing) cancelPostEdit(true);
    renderPostHistory();
  }
}
function previewPost() {
  const title = document.getElementById('post-title').value;
  const body = document.getElementById('post-body').value;
  const prev = document.getElementById('post-preview-area');
  const cont = document.getElementById('post-preview-content');
  if (!title && !body) { showToast('タイトルか本文を入力してください', 'error'); return; }
  cont.innerHTML = `<div style="font-weight:700;margin-bottom:8px">${title}</div><div style="white-space:pre-wrap;font-size:13px;color:var(--c-text2)">${body}</div>`;
  prev.classList.toggle('hidden');
}
async function deletePost(id) {
  showConfirm('投稿を削除', 'この投稿を削除しますか？', '削除する', async () => {
    posts = posts.filter(p => p.id !== id);
    if (editingPostId === id) cancelPostEdit(true);
    saveLocal();

    const s = getSettings();
    if (isCloudConfigured(s)) {
      try {
        await fetch(`${getFirebaseUrl(s)}.json?auth=${await getAuthParam(s)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildCloudPayload()),
        });
      } catch(e) { /* silent */ }
    }
    renderPostHistory();
    showToast('削除しました');
  });
}

// ===== ANNOUNCEMENT =====
function renderAnnouncement() {
  const today = todayStr();
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
  const upcoming = schedules
    .filter(s => (s.type === '試合' || s.type === '大会') && s.date >= weekAgo)
    .sort((a,b) => (a.date+(a.time||'')) < (b.date+(b.time||'')) ? -1 : 1);
  const el = document.getElementById('ann-sched-list');
  if (upcoming.length === 0) {
    el.innerHTML = '<div style="padding:12px;font-size:13px;color:var(--c-muted)">試合スケジュールがありません。先にスケジュールを登録してください。</div>';
  } else {
    el.innerHTML = upcoming.slice(0,5).map(sc => `
      <div class="ann-sched-item ${selectedAnnSchedId===sc.id?'selected':''}" onclick="selectAnnSched('${sc.id}')">
        <span class="ann-sched-date">${fmtDate(sc.date)}</span>
        <span class="ann-sched-name">vs ${sc.opponent||'---'}${sc.time?' '+sc.time:''}</span>
        ${sc.category ? `<span class="chip ${getCatBadgeClass(sc.category)}">${sc.category}</span>` : ''}
      </div>
    `).join('');
  }
  if (selectedAnnSchedId && upcoming.find(s => s.id === selectedAnnSchedId)) {
    selectAnnSched(selectedAnnSchedId);
  } else {
    document.getElementById('ann-content-area')?.classList.add('hidden');
    document.getElementById('ann-hint')?.classList.remove('hidden');
  }
}
function selectAnnSched(id) {
  if (selectedAnnSchedId !== id) announcementSnsImage = '';
  selectedAnnSchedId = id;
  document.querySelectorAll('.ann-sched-item').forEach(el => {
    el.classList.toggle('selected', el.onclick?.toString().includes(id));
  });
  const sc = schedules.find(s => s.id === id);
  if (!sc) return;

  document.getElementById('ann-content-area')?.classList.remove('hidden');
  document.getElementById('ann-hint')?.classList.add('hidden');

  renderAnnVsCard(sc);
  renderAnnInfoCard(sc);
  renderAnnBody(sc);

  const catMap = { 'U15':'ジュニアユース','U14':'ジュニアユース','U13':'ジュニアユース',
                   'U12':'ジュニア','U11':'ジュニア','U10':'ジュニア','U9':'ジュニア','U8':'ジュニア' };
  if (sc.category && catMap[sc.category]) {
    const catSel = document.getElementById('ann-category');
    if (catSel) catSel.value = catMap[sc.category];
  }
}
function renderAnnVsCard(sc) {
  const vsEl = document.getElementById('ann-vs-card');
  if (!vsEl) return;
  const s = getSettings();
  const opp = findOpponentByName(sc.opponent);
  const homeInitial = (s.clubName||'G')[0];
  const awayHtml = opp
    ? oppEmblemHtml(opp, 52)
    : `<div class="ann-vs-emblem-default">${(sc.opponent||'?')[0]}</div>`;
  vsEl.innerHTML = `
    <div class="ann-vs-card">
      <div class="ann-vs-team">
        <div class="ann-vs-emblem-default">${homeInitial}</div>
        <div class="ann-vs-name">${s.clubName||'自チーム'}</div>
      </div>
      <div class="ann-vs-sep">VS</div>
      <div class="ann-vs-team">
        <div style="display:flex;align-items:center;justify-content:center;width:52px;height:52px">${awayHtml}</div>
        <div class="ann-vs-name">${sc.opponent||'---'}</div>
      </div>
    </div>
  `;
}
function renderAnnInfoCard(sc) {
  const el = document.getElementById('ann-info-card');
  if (!el) return;
  const rows = [];
  if (sc.date) {
    const timeStr = sc.time ? ` ${sc.time} KO` : '';
    rows.push(`<div class="ann-info-row">📅 ${fmtDateFull(sc.date)}${timeStr}</div>`);
  }
  if (sc.venue) rows.push(`<div class="ann-info-row">📍 ${sc.venue}</div>`);
  if (sc.competition) rows.push(`<div class="ann-info-row">🏆 ${sc.competition}</div>`);
  if (sc.category) rows.push(`<div class="ann-info-row"><span class="chip ${getCatBadgeClass(sc.category)}">${sc.category}</span></div>`);
  el.innerHTML = rows.length > 0 ? `<div class="ann-info-card">${rows.join('')}</div>` : '';
}
function renderAnnSnsStatus(sc) {
  const slot = document.getElementById('ann-sns-slot');
  if (!slot) return;
  let statusEl = document.getElementById('ann-sns-status');
  if (!statusEl) {
    statusEl = document.createElement('div');
    statusEl.id = 'ann-sns-status';
    statusEl.className = 'ann-sns-status';
    slot.appendChild(statusEl);
  }
  statusEl.innerHTML = announcementSnsImage
    ? `<img src="${announcementSnsImage}" class="ann-sns-status-thumb" alt="">
       <span class="ann-sns-status-text ann-sns-status-set">画像：設定済み</span>`
    : `<span class="ann-sns-status-text ann-sns-status-none">画像：未設定</span>`;
}
function generateAnnBase(sc, extraMsg) {
  const s = getSettings();
  let text = `【試合告知】\n`;
  if (sc.competition) text += `大会名：${sc.competition}\n`;
  text += `日時：${fmtDateFull(sc.date)}`;
  if (sc.time) text += ` ${sc.time} キックオフ`;
  text += '\n';
  if (sc.opponent) text += `対戦相手：${sc.opponent}\n`;
  if (sc.venue) text += `会場：${sc.venue}\n`;
  if (sc.category) text += `カテゴリー：${sc.category}\n`;
  text += '\n';
  text += (extraMsg && extraMsg.trim()) ? extraMsg.trim() + '\n' : '応援よろしくお願いします！\n';
  text += `— ${s.clubName||'クラブ'}`;
  return text;
}

// ===== 試合告知の本文の手直し =====
// 予定（schedule）に保存する：annMode 'custom'＝手直しした本文を使う / 'auto'＝自動作成に戻した / null＝従来どおり
// （null のときは、投稿履歴で編集済みの告知があればその本文を表示・維持する）
function annSnap(sc) {
  return JSON.stringify([sc.date||'', sc.time||'', sc.opponent||'', sc.venue||'', sc.competition||'', sc.category||'']);
}
function linkedAnnPost(sc) { return posts.find(p => p.id === `ann_${sc.id}`) || null; }
function annExtraMsg() { return (document.getElementById('ann-extra-msg')?.value || '').trim(); }
function currentAnnText(sc) {
  if (sc.annMode === 'custom' && sc.annCustom != null) return sc.annCustom;
  if (sc.annMode !== 'auto') {
    const p = linkedAnnPost(sc);
    if (p?.edited && p.body) return p.body;
  }
  return generateAnnBase(sc, annExtraMsg());
}
function isAnnEdited(sc) {
  if (sc.annMode === 'custom') return true;
  return sc.annMode !== 'auto' && !!linkedAnnPost(sc)?.edited;
}
function renderAnnBody(sc) {
  sc = sc || schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) return;
  const edited = isAnnEdited(sc);
  const textEl = document.getElementById('ann-body-text');
  if (textEl) textEl.textContent = currentAnnText(sc);
  document.getElementById('ann-body-badge')?.classList.toggle('hidden', !edited);
  const stale = sc.annMode === 'custom' && sc.annCustomSnap && sc.annCustomSnap !== annSnap(sc);
  document.getElementById('ann-body-stale')?.classList.toggle('hidden', !stale);
  const note = document.getElementById('ann-extra-note');
  if (note) note.textContent = edited
    ? '本文を手直ししているため、追加メッセージは使われません（「自動作成に戻す」で使われます）'
    : '空欄でも投稿できます。入力すると下の本文に反映されます';
  closeAnnBodyEditor();
}
function openAnnBodyEditor() {
  const sc = schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) return;
  const input = document.getElementById('ann-body-input');
  input.value = currentAnnText(sc);
  document.getElementById('ann-body-box').classList.add('hidden');
  document.getElementById('ann-body-editor').classList.remove('hidden');
  document.getElementById('btn-ann-body-edit').classList.add('hidden');
  input.focus();
}
function closeAnnBodyEditor() {
  document.getElementById('ann-body-box')?.classList.remove('hidden');
  document.getElementById('ann-body-editor')?.classList.add('hidden');
  document.getElementById('btn-ann-body-edit')?.classList.remove('hidden');
}
function setAnnCustom(sc, text) {
  sc.annMode = 'custom';
  sc.annCustom = text;
  sc.annCustomSnap = annSnap(sc);
}
function saveAnnBodyEdit() {
  const sc = schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) return;
  const text = document.getElementById('ann-body-input').value.replace(/\s+$/, '');
  if (!text.trim()) { showToast('本文が空です。元に戻す場合は「自動作成に戻す」を押してください', 'error'); return; }
  if (text === generateAnnBase(sc, annExtraMsg()).replace(/\s+$/, '')) {
    sc.annMode = 'auto'; sc.annCustom = null; sc.annCustomSnap = null;
  } else {
    setAnnCustom(sc, text);
  }
  saveLocal();
  renderAnnBody(sc);
  showToast(sc.posted ? '本文を保存しました。「ホームページに告知する」で反映されます' : '本文を保存しました', 'success');
}
function resetAnnBody() {
  const sc = schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) return;
  showConfirm('自動作成に戻す', '手直しした本文を消して、予定の内容から作った本文に戻しますか？', '戻す', () => {
    sc.annMode = 'auto'; sc.annCustom = null; sc.annCustomSnap = null;
    saveLocal();
    renderAnnBody(sc);
    showToast(sc.posted ? '自動作成に戻しました。「ホームページに告知する」で反映されます' : '自動作成に戻しました', 'success');
  });
}
function escAnnHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}
function showAnnPreview() {
  const sc = schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) { showToast('試合を選択してください', 'error'); return; }
  const s = getSettings();
  const extraMsg = (document.getElementById('ann-extra-msg')?.value || '').trim();
  const opp = findOpponentByName(sc.opponent);
  const homeInitial = (s.clubName||'G')[0];
  const awayHtml = opp
    ? oppEmblemHtml(opp, 56)
    : `<div class="ann-preview-emblem-default">${(sc.opponent||'?')[0]}</div>`;
  const metaRows = [];
  if (sc.date) metaRows.push(`<div class="ann-preview-meta-row">📅 ${fmtDateFull(sc.date)}${sc.time?' '+sc.time+' キックオフ':''}</div>`);
  if (sc.venue) metaRows.push(`<div class="ann-preview-meta-row">📍 ${sc.venue}</div>`);
  if (sc.competition) metaRows.push(`<div class="ann-preview-meta-row">🏆 ${sc.competition}</div>`);
  if (sc.category) metaRows.push(`<div class="ann-preview-meta-row"><span class="chip ${getCatBadgeClass(sc.category)}">${sc.category}</span></div>`);
  const bodyText = extraMsg || '応援よろしくお願いします！';
  const previewEl = document.getElementById('ann-preview-content');
  if (!previewEl) return;
  previewEl.innerHTML = `
    <div class="ann-preview-vs">
      <div class="ann-preview-team">
        <div class="ann-preview-emblem-default">${homeInitial}</div>
        <div class="ann-preview-team-name">${s.clubName||'自チーム'}</div>
      </div>
      <div class="ann-preview-vs-text">VS</div>
      <div class="ann-preview-team">
        <div style="width:56px;height:56px;display:flex;align-items:center;justify-content:center">${awayHtml}</div>
        <div class="ann-preview-team-name">${sc.opponent||'---'}</div>
      </div>
    </div>
    <div class="ann-preview-divider"></div>
    ${isAnnEdited(sc) ? `
    <div class="ann-preview-body">
      <p>${escAnnHtml(currentAnnText(sc)).replace(/\n/g,'<br>')}</p>
    </div>` : `
    <div class="ann-preview-meta">${metaRows.join('')}</div>
    <div class="ann-preview-divider"></div>
    <div class="ann-preview-body">
      <p>${bodyText.replace(/\n/g,'<br>')}</p>
      <p class="ann-preview-sign">— ${s.clubName||'クラブ'}</p>
    </div>`}
  `;
  openModal('modal-ann-preview');
}
function confirmAnnPost() {
  closeModal('modal-ann-preview');
  postAnnouncement();
}
async function postAnnouncement() {
  const sc = schedules.find(s => s.id === selectedAnnSchedId);
  if (!sc) { showToast('試合を選択してください', 'error'); return; }
  const extraMsg = (document.getElementById('ann-extra-msg')?.value || '').trim();
  // 手直しした本文（この画面 or 投稿履歴で編集済み）を優先し、投稿し直しても上書きしない
  const edited = isAnnEdited(sc);
  const body = edited ? currentAnnText(sc) : generateAnnBase(sc, extraMsg);
  const category = document.getElementById('ann-category').value;

  const sconf = getSettings();
  const post = {
    id: `ann_${selectedAnnSchedId || Date.now()}`,
    title: sc ? `【試合告知】${fmtDate(sc.date)} vs ${sc.opponent}` : '試合告知',
    category,
    type: '試合告知',
    date: sc?.date || todayStr(),
    body,
    image: announcementSnsImage || null,
    source: 'announcement',
    published: true,
  };
  if (edited) post.edited = true;

  const pidx = posts.findIndex(p => p.id === post.id);
  if (pidx >= 0) posts[pidx] = post; else posts.unshift(post);
  if (sc) {
    sc.posted = true;
    const si = schedules.findIndex(x => x.id === sc.id);
    if (si >= 0) schedules[si] = sc;
  }
  saveLocal();

  if (!isCloudConfigured(sconf)) {
    showToast('告知を保存しました（クラウド未設定）', 'success');
    return;
  }

  setSyncIcon('💾');
  try {
    const res = await fetch(`${getFirebaseUrl(sconf)}.json?auth=${await getAuthParam(sconf)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildCloudPayload()),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setSyncIcon('☁️');
    showToast('告知をホームページに投稿しました！', 'success');
  } catch(e) {
    setSyncIcon('⚠️');
    showToast('失敗: ' + e.message, 'error');
  }
}
function startAnnouncement(schedId) {
  selectedAnnSchedId = schedId;
  pushPage('page-announcement');
}

// ===== RESULT ENTRY (from dashboard) =====
function renderResultEntry() {
  const today = todayStr();
  const pending = matches.filter(m => !m.result?.grandePosted && m.date <= today).sort((a,b) => a.date < b.date ? 1 : -1);
  const el = document.getElementById('result-entry-match-list');

  // スケジュール起点：試合日を過ぎた予定で、まだ結果登録が始まっていないもの
  const schedPending = schedules.filter(s =>
    s.date && s.date <= today && s.type !== '練習' && (s.opponent || '').trim() &&
    (!s.matchId || !matches.some(m => m.id === s.matchId))
  ).sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 10);

  const schedHtml = schedPending.length === 0 ? '' : `
    <div style="font-size:12px;font-weight:700;color:var(--c-text2);margin:2px 0 6px">📅 スケジュールの試合から登録（タップ → スコア入力へ）</div>
    ${schedPending.map(s => `
      <div class="match-card" onclick="startResultFromSchedule('${s.id}')">
        <div class="match-card-top">
          <span style="font-size:12px;color:var(--c-muted)">${fmtDate(s.date)}</span>
          <span class="chip type-official" style="margin-left:6px">${escEmg(s.type || '試合')}</span>
          ${s.category ? `<span style="font-size:11px;color:var(--c-muted);margin-left:6px">${escEmg(s.category)}</span>` : ''}
        </div>
        <div class="match-card-body">
          <span class="match-card-opp">${escEmg(s.opponent)}</span>
          <span class="no-result-text">結果を登録する →</span>
        </div>
      </div>
    `).join('')}
    ${pending.length ? '<div style="font-size:12px;font-weight:700;color:var(--c-text2);margin:14px 0 6px">✏️ 登録途中・未公開の試合</div>' : ''}
  `;

  if (pending.length === 0 && schedPending.length === 0) {
    el.innerHTML = '<div style="padding:12px;font-size:13px;color:var(--c-muted);text-align:center">未公開の試合はありません<br><span style="font-size:12px">スケジュールに試合を登録すると、試合日のあとにここへ表示されます</span></div>';
    return;
  }
  el.innerHTML = schedHtml + pending.map(m => {
    const rstr = getResultStr(m);
    const typeCls = m.type === '公式戦' ? 'type-official' : 'type-tm';
    return `
      <div class="match-card" onclick="openMatchDetail('${m.id}')">
        <div class="match-card-top">
          <span style="font-size:12px;color:var(--c-muted)">${fmtDate(m.date)}</span>
          <span class="chip ${typeCls}" style="margin-left:6px">${m.type}</span>
        </div>
        <div class="match-card-body">
          <span class="match-card-opp">${m.opponent}</span>
          ${rstr
            ? `<span class="match-card-score">${m.result.myScore}-${m.result.oppScore}</span>`
            : '<span class="no-result-text">結果未登録</span>'}
        </div>
      </div>
    `;
  }).join('');
}

// ===== SURVEY =====
function attrEsc(s) { return String(s == null ? '' : s).replace(/"/g, '&quot;'); }

function surveyQuestionTypeLabel(type) {
  return { single: '単一選択', multi: '複数選択', text: '自由記述', number: '数値', schedule: '日程調整（○△×）' }[type] || type;
}

function renderSurveyList() {
  const el = document.getElementById('survey-list-body');
  if (!el) return;
  if (surveys.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">🗳️</div><div class="empty-title">アンケートがありません</div><div class="empty-desc">「+作成」から出欠確認や日程調整のアンケートを作成しましょう</div></div>`;
    return;
  }
  const sorted = [...surveys].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  const today = todayStr();
  el.innerHTML = sorted.map(s => {
    const idx = surveys.indexOf(s);
    let statusLabel = '下書き', statusClass = 'badge-other';
    if (s.published) {
      if (s.deadline && s.deadline < today) { statusLabel = '締切'; statusClass = 'badge-match'; }
      else { statusLabel = '公開中'; statusClass = 'badge-official'; }
    }
    const shareUrl = s.published ? buildSurveyShareUrl(s.id) : '';
    return `
      <div class="opp-card" style="flex-wrap:wrap">
        <div class="opp-card-info">
          <div class="opp-card-name">${s.title} <span class="sched-badge ${statusClass}" style="margin-left:6px">${statusLabel}</span></div>
          <div class="opp-card-meta">
            <span>${s.questions.length}問</span>
            ${s.deadline ? `<span>期限: ${fmtDate(s.deadline)}</span>` : ''}
            ${s.identifyRespondent ? '<span>👤 選手名で識別</span>' : ''}
          </div>
          ${shareUrl ? `<div class="survey-url-row"><span class="survey-url-text">${shareUrl}</span></div>` : ''}
        </div>
        <div class="opp-card-actions">
          <button class="btn btn-primary btn-sm" onclick="openSurveyResults('${s.id}')">結果を見る</button>
          <button class="btn btn-secondary btn-sm" onclick="openSurveyModal(${idx})">編集</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--c-red);font-size:12px" onclick="deleteSurvey(${idx})">削除</button>
        </div>
        ${shareUrl ? `
        <div class="opp-card-actions" style="flex-direction:row;width:100%">
          <button class="btn btn-secondary btn-sm" onclick="copySurveyLink('${s.id}')">🔗 URLをコピー</button>
          <button class="btn btn-secondary btn-sm" onclick="shareSurveyLink('${s.id}')">📤 送る</button>
        </div>` : `
        <div class="opp-card-actions" style="flex-direction:row;width:100%">
          <span style="font-size:12px;color:var(--c-muted)">公開すると回答用のURLを共有できます</span>
        </div>`}
      </div>
    `;
  }).join('');
}

// ----- 作成・編集モーダル -----
function openSurveyModal(idx = null) {
  editingSurveyIdx = idx;
  const title = document.getElementById('modal-survey-title');
  if (idx !== null && surveys[idx]) {
    const s = surveys[idx];
    title.textContent = 'アンケートを編集';
    document.getElementById('svf-title').value = s.title || '';
    document.getElementById('svf-description').value = s.description || '';
    document.getElementById('svf-deadline').value = s.deadline || '';
    document.getElementById('svf-identify').checked = s.identifyRespondent !== false;
    document.getElementById('svf-published').checked = !!s.published;
    surveyQuestions = (s.questions || []).map(q => ({
      id: q.id, type: q.type, label: q.label, required: q.required,
      options: q.options ? [...q.options] : ['', ''],
      dates: q.dates ? [...q.dates] : [''],
    }));
    surveyParticipants = [...(s.participants || [])];
  } else {
    title.textContent = 'アンケートを作成';
    document.getElementById('svf-title').value = '';
    document.getElementById('svf-description').value = '';
    document.getElementById('svf-deadline').value = '';
    document.getElementById('svf-identify').checked = true;
    document.getElementById('svf-published').checked = true;
    surveyQuestions = [];
    surveyParticipants = [];
  }
  participantSearchQuery = '';
  document.getElementById('sf-participant-search').value = '';
  document.getElementById('sf-participants-wrap').hidden = !document.getElementById('svf-identify').checked;
  renderSurveyQuestionEditor();
  renderSurveyParticipantPicker();
  openModal('modal-survey');
}

function renderSurveyParticipantPicker() {
  const el = document.getElementById('sf-participants');
  const countEl = document.getElementById('sf-participant-count');
  if (!el) return;
  const q = participantSearchQuery.toLowerCase();
  const filtered = q ? players.filter(p => (p.name || '').toLowerCase().includes(q)) : players;
  if (players.length === 0) {
    el.innerHTML = `<div style="font-size:12.5px;color:var(--c-muted)">選手が登録されていません</div>`;
  } else if (filtered.length === 0) {
    el.innerHTML = `<div style="font-size:12.5px;color:var(--c-muted)">「${participantSearchQuery}」に一致する選手がいません</div>`;
  } else {
    el.innerHTML = filtered.map(p => {
      const checked = surveyParticipants.includes(p.id);
      const catLabel = p.category ? ` <span style="opacity:.55">(${p.category})</span>` : '';
      return `<label class="cat-check-label"><input type="checkbox" class="sf-participant-check" value="${p.id}" ${checked ? 'checked' : ''} onchange="toggleSurveyParticipant('${p.id}', this.checked)"> ${p.name}${catLabel}</label>`;
    }).join('');
  }
  countEl.textContent = surveyParticipants.length === 0 ? '全選手が対象' : `${surveyParticipants.length}人を選択中`;
  renderSurveyParticipantCatChips();
}
function renderSurveyParticipantCatChips() {
  const el = document.getElementById('sf-participant-cats');
  if (!el) return;
  const cats = [...new Set(players.map(p => p.category).filter(Boolean))];
  if (cats.length === 0) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = cats.map(cat => {
    const catPlayers = players.filter(p => p.category === cat).map(p => p.id);
    const allSelected = catPlayers.length > 0 && catPlayers.every(id => surveyParticipants.includes(id));
    return `<button type="button" class="chip chip-btn ${getCatBadgeClass(cat)} ${allSelected ? 'is-active' : ''}" onclick="toggleSurveyParticipantCategory('${cat}')">${cat}（${catPlayers.length}名）${allSelected ? ' ✓' : ''}</button>`;
  }).join('');
}
function toggleSurveyParticipantCategory(cat) {
  const catPlayers = players.filter(p => p.category === cat).map(p => p.id);
  const allSelected = catPlayers.length > 0 && catPlayers.every(id => surveyParticipants.includes(id));
  if (allSelected) {
    surveyParticipants = surveyParticipants.filter(id => !catPlayers.includes(id));
  } else {
    catPlayers.forEach(id => { if (!surveyParticipants.includes(id)) surveyParticipants.push(id); });
  }
  renderSurveyParticipantPicker();
}
function toggleSurveyParticipant(playerId, checked) {
  if (checked) { if (!surveyParticipants.includes(playerId)) surveyParticipants.push(playerId); }
  else { surveyParticipants = surveyParticipants.filter(id => id !== playerId); }
  document.getElementById('sf-participant-count').textContent = surveyParticipants.length === 0 ? '全選手が対象' : `${surveyParticipants.length}人を選択中`;
  renderSurveyParticipantCatChips();
}
function selectAllSurveyParticipants() {
  surveyParticipants = players.map(p => p.id);
  renderSurveyParticipantPicker();
}
function clearSurveyParticipants() {
  surveyParticipants = [];
  renderSurveyParticipantPicker();
}

function renderSurveyQuestionEditor() {
  const el = document.getElementById('sq-question-list');
  if (!el) return;
  if (surveyQuestions.length === 0) {
    el.innerHTML = `<div style="font-size:12.5px;color:var(--c-muted);padding:10px 0">質問がありません。「+質問を追加」から始めましょう。</div>`;
    return;
  }
  const typeList = ['single', 'multi', 'text', 'number', 'schedule'];
  el.innerHTML = surveyQuestions.map((q, idx) => {
    const typeOptions = typeList.map(t => `<option value="${t}" ${q.type === t ? 'selected' : ''}>${surveyQuestionTypeLabel(t)}</option>`).join('');

    let extraHtml = '';
    if (q.type === 'single' || q.type === 'multi') {
      extraHtml = `
        <div class="form-group">
          <label class="form-label">選択肢</label>
          ${q.options.map((opt, oi) => `
            <div style="display:flex;gap:6px;margin-bottom:6px">
              <input class="form-input" type="text" value="${attrEsc(opt)}" oninput="updateSurveyOption(${idx},${oi},this.value)" placeholder="選択肢 ${oi + 1}">
              <button class="btn-icon btn-icon-sm" style="color:var(--c-red)" onclick="removeSurveyOption(${idx},${oi})">✕</button>
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" onclick="addSurveyOption(${idx})">+ 選択肢を追加</button>
        </div>`;
    } else if (q.type === 'schedule') {
      extraHtml = `
        <div class="form-group">
          <label class="form-label">候補日</label>
          ${q.dates.map((d, di) => `
            <div style="display:flex;gap:6px;margin-bottom:6px">
              <input class="form-input" type="date" value="${d || ''}" oninput="updateSurveyDate(${idx},${di},this.value)">
              <button class="btn-icon btn-icon-sm" style="color:var(--c-red)" onclick="removeSurveyDate(${idx},${di})">✕</button>
            </div>
          `).join('')}
          <button class="btn btn-ghost btn-sm" onclick="addSurveyDate(${idx})">+ 候補日を追加</button>
        </div>`;
    }

    return `
      <div style="border:1px solid var(--c-border);border-radius:10px;padding:12px;margin-bottom:10px">
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">質問文</label>
            <input class="form-input" type="text" value="${attrEsc(q.label)}" oninput="updateSurveyQuestionField(${idx},'label',this.value)" placeholder="例）参加できますか？">
          </div>
          <div class="form-group">
            <label class="form-label">タイプ</label>
            <select class="form-select" onchange="updateSurveyQuestionType(${idx},this.value)">${typeOptions}</select>
          </div>
        </div>
        ${extraHtml}
        <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--c-text2);margin-top:4px">
          <input type="checkbox" ${q.required ? 'checked' : ''} onchange="updateSurveyQuestionField(${idx},'required',this.checked)"> 必須回答
        </label>
        <button class="btn btn-ghost btn-sm" style="color:var(--c-red);margin-top:8px" onclick="removeSurveyQuestion(${idx})">🗑 この質問を削除</button>
      </div>
    `;
  }).join('');
}

function addSurveyQuestion() {
  surveyQuestions.push({ id: 'q' + Date.now() + Math.random().toString(36).slice(2, 6), type: 'single', label: '', required: true, options: ['', ''], dates: [''] });
  renderSurveyQuestionEditor();
}
function removeSurveyQuestion(idx) { surveyQuestions.splice(idx, 1); renderSurveyQuestionEditor(); }
function updateSurveyQuestionField(idx, field, value) { if (surveyQuestions[idx]) surveyQuestions[idx][field] = value; }
function updateSurveyQuestionType(idx, value) {
  const q = surveyQuestions[idx];
  if (!q) return;
  q.type = value;
  if ((value === 'single' || value === 'multi') && (!q.options || q.options.length === 0)) q.options = ['', ''];
  if (value === 'schedule' && (!q.dates || q.dates.length === 0)) q.dates = [''];
  renderSurveyQuestionEditor();
}
function updateSurveyOption(qIdx, oIdx, value) { if (surveyQuestions[qIdx]) surveyQuestions[qIdx].options[oIdx] = value; }
function addSurveyOption(qIdx) { surveyQuestions[qIdx].options.push(''); renderSurveyQuestionEditor(); }
function removeSurveyOption(qIdx, oIdx) { surveyQuestions[qIdx].options.splice(oIdx, 1); renderSurveyQuestionEditor(); }
function updateSurveyDate(qIdx, dIdx, value) { if (surveyQuestions[qIdx]) surveyQuestions[qIdx].dates[dIdx] = value; }
function addSurveyDate(qIdx) { surveyQuestions[qIdx].dates.push(''); renderSurveyQuestionEditor(); }
function removeSurveyDate(qIdx, dIdx) { surveyQuestions[qIdx].dates.splice(dIdx, 1); renderSurveyQuestionEditor(); }

function saveSurveyForm() {
  const title = document.getElementById('svf-title').value.trim();
  if (!title) { showToast('タイトルを入力してください', 'error'); return; }

  const validQuestions = surveyQuestions
    .map(q => ({
      id: q.id,
      type: q.type,
      label: (q.label || '').trim(),
      required: !!q.required,
      options: (q.type === 'single' || q.type === 'multi') ? q.options.map(o => (o || '').trim()).filter(Boolean) : undefined,
      dates: (q.type === 'schedule') ? q.dates.map(d => (d || '').trim()).filter(Boolean) : undefined,
    }))
    .filter(q => q.label);

  if (validQuestions.length === 0) { showToast('質問を1つ以上入力してください', 'error'); return; }
  for (const q of validQuestions) {
    if ((q.type === 'single' || q.type === 'multi') && q.options.length < 2) { showToast(`「${q.label}」の選択肢を2つ以上入力してください`, 'error'); return; }
    if (q.type === 'schedule' && q.dates.length < 1) { showToast(`「${q.label}」の候補日を1つ以上入力してください`, 'error'); return; }
  }

  const existing = (editingSurveyIdx !== null && surveys[editingSurveyIdx]) ? surveys[editingSurveyIdx] : null;
  const s = {
    id: existing ? existing.id : String(Date.now()),
    title,
    description: document.getElementById('svf-description').value.trim(),
    deadline: document.getElementById('svf-deadline').value || '',
    identifyRespondent: document.getElementById('svf-identify').checked,
    published: document.getElementById('svf-published').checked,
    participants: [...surveyParticipants],
    questions: validQuestions,
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
  };
  if (existing) {
    surveys[editingSurveyIdx] = s;
  } else {
    surveys.push(s);
  }
  saveLocal();
  closeModal('modal-survey');
  showToast(existing ? '更新しました' : '作成しました', 'success');
  renderSurveyList();
  editingSurveyIdx = null;
}

function deleteSurvey(idx) {
  showConfirm('アンケートを削除', `「${surveys[idx].title}」を削除しますか？回答データも失われます。`, '削除する', () => {
    surveys.splice(idx, 1);
    saveLocal();
    renderSurveyList();
    showToast('削除しました');
  });
}

// ----- 共有リンク -----
function buildSurveyShareUrl(id) {
  const s = getSettings();
  // Planner は clubs/{clubId}/ホームページ/planner/ に、回答ページは同階層の survey/ にデプロイされる想定
  const base = location.href.replace(/planner\/(index\.html)?(\?.*)?(#.*)?$/, 'survey/');
  return `${base}?id=${encodeURIComponent(id)}`;
}
function copySurveyLink(id) {
  const url = buildSurveyShareUrl(id);
  navigator.clipboard.writeText(url).then(() => {
    showToast('回答用リンクをコピーしました', 'success');
  }).catch(() => {
    showToast(url, 'info');
  });
}
function shareSurveyLink(id) {
  const survey = surveys.find(s => s.id === id);
  const title = (survey && survey.title) || 'アンケート';
  const url = buildSurveyShareUrl(id);
  if (navigator.share) {
    navigator.share({ title, text: `「${title}」にご回答ください`, url })
      .catch(() => {}); // ユーザーがキャンセルした場合は何もしない
  } else {
    copySurveyLink(id);
  }
}

// ----- 結果ページ -----
function openSurveyResults(id) {
  currentSurveyId = id;
  pushPage('page-survey-results');
}

async function renderSurveyResults() {
  const survey = surveys.find(s => s.id === currentSurveyId);
  const body = document.getElementById('survey-results-body');
  const titleEl = document.getElementById('survey-results-title');
  if (!survey || !body) return;
  titleEl.textContent = survey.title;

  const shareUrl = buildSurveyShareUrl(survey.id);
  const qrImg = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`;

  const s = getSettings();
  if (!isCloudConfigured(s)) {
    body.innerHTML = `<div class="empty-state"><div class="empty-title">Firebase未設定です</div><div class="empty-desc">設定画面でクラウド連携を行うと回答を集計できます</div></div>`;
    return;
  }

  body.innerHTML = `<div class="empty-state"><div class="empty-title">回答を読み込み中...</div></div>`;
  surveyResultsLoading = true;
  try {
    const url = `${s.firebaseUrl}/surveys/${s.clubId}/${survey.id}/responses.json?auth=${await getAuthParam(s)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json() || {};
    surveyResponses = Object.keys(data).map(k => Object.assign({ fbKey: k }, data[k]));
  } catch (e) {
    body.innerHTML = `<div class="empty-state"><div class="empty-title">回答の取得に失敗しました</div><div class="empty-desc">${e.message}</div></div>`;
    surveyResultsLoading = false;
    return;
  }
  surveyResultsLoading = false;
  responseSearchQuery = '';
  expandedResponseKeys = new Set();
  renderSurveyResultsBody();
}

function surveyTargetPlayers(survey) {
  return (survey.participants && survey.participants.length) ? players.filter(p => survey.participants.includes(p.id)) : players;
}

function renderSurveyResultsBody() {
  const survey = surveys.find(s => s.id === currentSurveyId);
  const body = document.getElementById('survey-results-body');
  if (!survey || !body) return;

  const shareUrl = buildSurveyShareUrl(survey.id);
  const qrImg = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`;

  const total = surveyResponses.length;
  const targetPlayers = surveyTargetPlayers(survey);
  const respondentPlayerIds = new Set(surveyResponses.filter(r => r.playerId).map(r => r.playerId));
  const unanswered = survey.identifyRespondent ? targetPlayers.filter(p => !respondentPlayerIds.has(p.id)) : [];
  const rate = (survey.identifyRespondent && targetPlayers.length) ? Math.round((respondentPlayerIds.size / targetPlayers.length) * 100) : null;

  const questionBlocks = survey.questions.map(q => {
    if (q.type === 'text') {
      const answers = surveyResponses.map(r => (r.answers || {})[q.id]).filter(Boolean);
      return `
        <div class="form-group">
          <div class="form-label">${q.label}</div>
          ${answers.length ? answers.map(a => `<div style="padding:8px 10px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:8px;margin-bottom:6px;font-size:13px">${a}</div>`).join('') : '<div style="font-size:12.5px;color:var(--c-muted)">回答はまだありません</div>'}
        </div>`;
    }
    if (q.type === 'number') {
      const nums = surveyResponses.map(r => Number((r.answers || {})[q.id])).filter(n => !isNaN(n));
      const avg = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : '-';
      return `
        <div class="form-group">
          <div class="form-label">${q.label}</div>
          <div style="font-size:13px">回答数: ${nums.length}件　平均: ${avg}</div>
        </div>`;
    }
    if (q.type === 'schedule') {
      const rows = q.dates.map(d => {
        let ok = 0, maybe = 0, ng = 0;
        surveyResponses.forEach(r => {
          const v = ((r.answers || {})[q.id] || {})[d];
          if (v === '○') ok++; else if (v === '△') maybe++; else if (v === '×') ng++;
        });
        return { d, ok, maybe, ng };
      });
      const maxOk = Math.max(0, ...rows.map(r => r.ok));
      return `
        <div class="form-group">
          <div class="form-label">${q.label}（日程調整）</div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${rows.map(r => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;background:${r.ok === maxOk && maxOk > 0 ? 'var(--c-green-bg)' : 'var(--c-surface)'};border:1px solid var(--c-border)">
                <span style="font-size:13px;font-weight:600;min-width:110px">${fmtDate(r.d)}${r.ok === maxOk && maxOk > 0 ? ' 🏆' : ''}</span>
                <span style="font-size:12.5px">○ ${r.ok}　△ ${r.maybe}　× ${r.ng}</span>
              </div>
            `).join('')}
          </div>
        </div>`;
    }
    // single / multi
    const counts = {};
    (q.options || []).forEach(o => counts[o] = 0);
    surveyResponses.forEach(r => {
      const v = (r.answers || {})[q.id];
      const arr = Array.isArray(v) ? v : (v ? [v] : []);
      arr.forEach(a => { if (counts[a] !== undefined) counts[a]++; });
    });
    const max = Math.max(1, ...Object.values(counts));
    return `
      <div class="form-group">
        <div class="form-label">${q.label}</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${Object.keys(counts).map(o => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:2px"><span>${o}</span><span>${counts[o]}件</span></div>
              <div style="height:8px;background:var(--c-border);border-radius:4px;overflow:hidden"><div style="height:100%;width:${(counts[o] / max) * 100}%;background:var(--c-green)"></div></div>
            </div>
          `).join('')}
        </div>
      </div>`;
  }).join('');

  const gradeGroups = {};
  if (survey.identifyRespondent) {
    targetPlayers.forEach(p => {
      const g = p.grade || '未設定';
      if (!gradeGroups[g]) gradeGroups[g] = { total: 0, answered: 0 };
      gradeGroups[g].total++;
      if (respondentPlayerIds.has(p.id)) gradeGroups[g].answered++;
    });
  }
  const gradeKeys = Object.keys(gradeGroups);
  const gradeBreakdownHtml = (survey.identifyRespondent && gradeKeys.length > 1) ? `
    <div class="form-group">
      <div class="form-label">学年別回答率</div>
      <div style="display:flex;flex-direction:column;gap:2px">
        ${gradeKeys.map(g => {
          const gr = gradeGroups[g];
          const pct = gr.total ? Math.round((gr.answered / gr.total) * 100) : 0;
          return `<div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;padding:6px 0;border-bottom:1px solid var(--c-border)"><span>${g}</span><span>${gr.answered}/${gr.total}人（${pct}%）</span></div>`;
        }).join('')}
      </div>
    </div>` : '';

  body.innerHTML = `
    <div class="opp-card" style="flex-wrap:wrap">
      <div class="opp-card-info">
        <div class="opp-card-name">回答数 ${total}件${rate !== null ? `（回答率 ${rate}%）` : ''}</div>
        <div class="opp-card-meta"><span>共有リンクから誰でも回答できます</span></div>
      </div>
      <div class="opp-card-actions" style="flex-direction:row">
        <button class="btn btn-secondary btn-sm" onclick="copySurveyLink('${survey.id}')">🔗 リンクをコピー</button>
        <button class="btn btn-secondary btn-sm" onclick="exportSurveyResultsCsv()">📥 CSV出力</button>
      </div>
    </div>
    <div style="text-align:center;padding:14px 0">
      <img src="${qrImg}" alt="回答用QRコード" style="border-radius:8px">
      <div style="font-size:11px;color:var(--c-muted);margin-top:6px">スマホで読み取ってすぐ回答できます</div>
    </div>
    ${survey.identifyRespondent ? `
      <div class="form-group">
        <div class="form-label">未回答（${unanswered.length}名）</div>
        ${unanswered.length ? `
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
            ${unanswered.map(p => `<span class="sched-badge badge-other">${p.name}</span>`).join('')}
          </div>
          <button class="btn btn-secondary btn-sm" onclick="copyUnansweredReminder()">📋 リマインド文をコピー</button>
        ` : '<div style="font-size:12.5px;color:var(--c-green)">全員回答済みです 🎉</div>'}
      </div>
    ` : ''}
    ${gradeBreakdownHtml}
    <div class="spacer"></div>
    ${questionBlocks}
    <div class="spacer"></div>
    <div class="form-group">
      <div class="form-label">個別回答一覧（${total}件）</div>
      <input class="form-input" type="search" id="survey-response-search" placeholder="名前で検索..." style="margin-bottom:8px" oninput="filterSurveyResponses(this.value)">
      <div id="survey-response-list">${buildResponseCardsHtml(survey)}</div>
    </div>
  `;
}

function buildResponseCardsHtml(survey) {
  const respQuery = responseSearchQuery.toLowerCase();
  const respFiltered = respQuery ? surveyResponses.filter(r => (r.playerName || r.respondentName || '').toLowerCase().includes(respQuery)) : surveyResponses;
  const respSorted = [...respFiltered].sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));
  if (respSorted.length === 0) return `<div style="font-size:12.5px;color:var(--c-muted)">該当する回答がありません</div>`;
  return respSorted.map(r => {
    const name = r.playerName || r.respondentName || '匿名';
    const isOpen = expandedResponseKeys.has(r.fbKey);
    const dt = r.submittedAt ? new Date(r.submittedAt).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    return `
      <div style="border:1px solid var(--c-border);border-radius:8px;margin-bottom:8px;overflow:hidden">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;cursor:pointer" onclick="toggleResponseDetail('${r.fbKey}')">
          <div><span style="font-weight:600;font-size:13.5px">${name}</span> <span style="font-size:11px;color:var(--c-muted)">${dt}</span></div>
          <span style="font-size:12px;color:var(--c-muted)">${isOpen ? '閉じる ▲' : '詳細 ▼'}</span>
        </div>
        ${isOpen ? `
          <div style="padding:0 12px 12px;border-top:1px solid var(--c-border)">
            ${survey.questions.map(q => `<div style="padding-top:8px;font-size:12.5px"><span style="color:var(--c-muted)">${q.label}：</span>${fmtSurveyAnswerForDisplay(q, (r.answers || {})[q.id])}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}
function fmtSurveyAnswerForDisplay(q, v) {
  if (v == null || v === '' || (Array.isArray(v) && v.length === 0)) return '（未回答）';
  if (q.type === 'schedule') return q.dates.map(d => `${fmtDate(d)}:${v[d] || '-'}`).join('　');
  if (Array.isArray(v)) return v.join('、');
  return String(v);
}
function renderResponseListOnly() {
  const survey = surveys.find(s => s.id === currentSurveyId);
  const el = document.getElementById('survey-response-list');
  if (!survey || !el) return;
  el.innerHTML = buildResponseCardsHtml(survey);
}
function toggleResponseDetail(fbKey) {
  if (expandedResponseKeys.has(fbKey)) expandedResponseKeys.delete(fbKey);
  else expandedResponseKeys.add(fbKey);
  renderResponseListOnly();
}
function filterSurveyResponses(value) {
  responseSearchQuery = value;
  renderResponseListOnly();
}

function exportSurveyResultsCsv() {
  const survey = surveys.find(s => s.id === currentSurveyId);
  if (!survey) return;
  const headers = ['回答者', ...survey.questions.map(q => q.label), '送信日時'];
  const rows = surveyResponses.map(r => {
    const name = r.playerName || r.respondentName || '匿名';
    const cells = survey.questions.map(q => {
      const v = (r.answers || {})[q.id];
      if (q.type === 'schedule') return Object.entries(v || {}).map(([d, val]) => `${d}:${val}`).join(' / ');
      if (Array.isArray(v)) return v.join(' / ');
      return v == null ? '' : String(v);
    });
    return [name, ...cells, r.submittedAt || ''];
  });
  const csv = [headers, ...rows].map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${survey.title}_回答.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function copyUnansweredReminder() {
  const survey = surveys.find(s => s.id === currentSurveyId);
  if (!survey) return;
  const respondentPlayerIds = new Set(surveyResponses.filter(r => r.playerId).map(r => r.playerId));
  const unanswered = surveyTargetPlayers(survey).filter(p => !respondentPlayerIds.has(p.id));
  const url = buildSurveyShareUrl(survey.id);
  const text = `【アンケートのお願い】\n「${survey.title}」にまだご回答いただいていません。\n対象: ${unanswered.map(p => p.name).join('、')}\nこちらからご回答をお願いします → ${url}`;
  navigator.clipboard.writeText(text).then(() => {
    showToast('リマインド文をコピーしました', 'success');
  }).catch(() => {
    showToast('コピーに失敗しました', 'error');
  });
}

// ===== 写真アップロード（imgbb）=====
// スマホのカメラロールから選んだ写真を縮小してimgbbへアップロードし、公開URLを得る。
// キーはクラブごとに端末のLocalStorageへ保存する（1回設定すればOK）。
function getImgbbStoreKey() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.clubId ? `mp_imgbb_${cfg.clubId}` : 'mp_imgbb';
}
function getImgbbKey() {
  return localStorage.getItem(getImgbbStoreKey()) || '';
}
// プレビュー・解除ボタンの表示を更新する（target: 'result' | 'post'）
// 写真URLを入れる欄（選手は既存の pf-photo を使う。それ以外は {target}-image）
function photoUrlInput(target) {
  return document.getElementById(target === 'player' ? 'pf-photo' : `${target}-image`);
}
function updatePhotoPreview(target) {
  const url = (photoUrlInput(target)?.value || '').trim();
  const img = document.getElementById(`${target}-image-preview`);
  const clr = document.getElementById(`${target}-image-clear`);
  if (!img) return;
  if (url) { img.src = url; img.style.display = 'block'; if (clr) clr.style.display = ''; }
  else { img.removeAttribute('src'); img.style.display = 'none'; if (clr) clr.style.display = 'none'; }
}
function clearPickedPhoto(target) {
  const input = photoUrlInput(target);
  if (input) input.value = '';
  updatePhotoPreview(target);
}

// 写真をImgBBへアップロードして使う（自動で縮小してから送る）
// 入口は3つ：各写真欄の「写真を選ぶ」ボタン／写真欄へのドラッグ＆ドロップ／画像の貼り付け（Ctrl+V）。
// どれも uploadPhotoFile に集約する（2026-11-08 グランデから移植）

// 画像を最大1600pxに縮小・JPEG圧縮（通信量と表示速度のため）して base64 を返す
function shrinkImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode'));
      img.onload = () => {
        const MAX = 1600;
        let w = img.width, h = img.height;
        if (Math.max(w, h) > MAX) {
          const ratio = MAX / Math.max(w, h);
          w = Math.round(w * ratio); h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff'; // 透過PNGをJPEGにしたとき黒くならないように
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82).split(',')[1]);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

let _photoUploading = false;
async function uploadPhotoFile(file, target) {
  if (!file || !target) return false;
  if (!/^image\//.test(file.type || '')) { showToast('画像ファイルを選んでください', 'error'); return false; }
  const key = getImgbbKey();
  const nokey = document.getElementById(`${target}-image-nokey`);
  if (!key) {
    if (nokey) nokey.style.display = 'block';
    showToast('写真のアップロードには、設定ページで ImgBB APIキーの保存が必要です', 'error');
    return false;
  }
  if (nokey) nokey.style.display = 'none';
  if (_photoUploading) { showToast('アップロード中です。少しお待ちください', 'error'); return false; }
  _photoUploading = true;

  const btn = document.getElementById(`${target}-image-btn`);
  const status = document.getElementById(`${target}-image-status`);
  const zone = document.querySelector(`.photo-drop[data-photo-target="${target}"]`);
  if (btn) btn.style.display = 'none';
  if (status) status.style.display = 'block';
  zone?.classList.add('is-uploading');
  try {
    const base64 = await shrinkImageFile(file);
    const fd = new FormData();
    fd.append('image', base64);
    const res = await fetch('https://api.imgbb.com/1/upload?key=' + encodeURIComponent(key), { method: 'POST', body: fd });
    const data = await res.json();
    const url = data && data.data && (data.data.display_url || data.data.url);
    if (!url) throw new Error('ImgBB error');
    const urlInput = photoUrlInput(target);
    if (urlInput) urlInput.value = url;
    updatePhotoPreview(target);
    showToast('写真をアップロードしました ✓', 'success');
    return true;
  } catch (err) {
    console.error(err);
    showToast(err.message === 'decode' || err.message === 'read'
      ? '画像を読み込めませんでした'
      : 'アップロードに失敗しました。電波とAPIキーを確認してください', 'error');
    return false;
  } finally {
    _photoUploading = false;
    if (btn) btn.style.display = '';
    if (status) status.style.display = 'none';
    zone?.classList.remove('is-uploading');
  }
}

// 各写真欄の「写真を選ぶ」ボタン
function uploadPhoto(input, target) {
  const file = input.files && input.files[0];
  input.value = '';
  if (file) uploadPhotoFile(file, target);
}

// ドラッグ＆ドロップ／貼り付け（主にパソコン向け）
function bindPhotoDrop() {
  const zoneOf = (e) => e.target && e.target.closest ? e.target.closest('.photo-drop') : null;
  const hasFiles = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');

  document.addEventListener('dragover', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault(); // 欄の外に落としてもブラウザが画像を開いてページを離れないように
    const zone = zoneOf(e);
    document.querySelectorAll('.photo-drop.is-dragover').forEach(z => { if (z !== zone) z.classList.remove('is-dragover'); });
    if (zone) { zone.classList.add('is-dragover'); e.dataTransfer.dropEffect = 'copy'; }
    else e.dataTransfer.dropEffect = 'none';
  });
  document.addEventListener('dragleave', (e) => {
    if (!e.relatedTarget) document.querySelectorAll('.photo-drop.is-dragover').forEach(z => z.classList.remove('is-dragover'));
  });
  document.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    document.querySelectorAll('.photo-drop.is-dragover').forEach(z => z.classList.remove('is-dragover'));
    const zone = zoneOf(e);
    if (!zone) return;
    const file = [...e.dataTransfer.files].find(f => /^image\//.test(f.type));
    if (!file) { showToast('画像ファイルをドロップしてください', 'error'); return; }
    uploadPhotoFile(file, zone.dataset.photoTarget);
  });

  // 画像の貼り付け：いま表示中のページにある写真欄へ入れる（文字の貼り付けには影響しない）
  document.addEventListener('paste', (e) => {
    const item = [...((e.clipboardData && e.clipboardData.items) || [])].find(i => i.kind === 'file' && /^image\//.test(i.type));
    if (!item) return;
    const openModalEl = document.querySelector('.modal-overlay.open');
    const zone = openModalEl
      ? openModalEl.querySelector('.photo-drop')
      : [...document.querySelectorAll('.page.active .photo-drop')].find(z => z.offsetParent !== null);
    if (!zone) return;
    e.preventDefault();
    uploadPhotoFile(item.getAsFile(), zone.dataset.photoTarget);
  });
}

// ===== SETTINGS =====
function renderSettingsPage() {
  const s = getSettings();
  document.getElementById('settings-club-name').value       = s.clubName    || '';
  document.getElementById('settings-club-id').value         = s.clubId      || '';
  document.getElementById('settings-firebase-url').value    = s.firebaseUrl || '';
  document.getElementById('settings-firebase-secret').value = s.firebaseSecret || '';
  // ログイン状態の表示
  const authSt = getAuthState();
  const stEl = document.getElementById('settings-auth-status');
  if (stEl) {
    stEl.textContent = authSt ? `✅ ログイン中: ${authSt.email}` : '未ログイン';
    stEl.style.color = authSt ? 'var(--c-green, #4caf50)' : 'var(--c-muted)';
  }
  const emailEl = document.getElementById('settings-auth-email');
  if (emailEl && authSt) emailEl.value = authSt.email || '';
  const outBtn = document.getElementById('btn-auth-logout');
  if (outBtn) outBtn.style.display = authSt ? '' : 'none';
  const gasUrlEl = document.getElementById('settings-gas-url');
  const gasKeyEl = document.getElementById('settings-gas-key');
  if (gasUrlEl) gasUrlEl.value = s.gasUrl || '';
  if (gasKeyEl) gasKeyEl.value = s.gasKey || '';
  const imgbbEl = document.getElementById('settings-imgbb-key');
  if (imgbbEl) imgbbEl.value = getImgbbKey();
}
function saveSettingsForm() {
  const secret = document.getElementById('settings-firebase-secret').value.trim();
  const gasUrl = (document.getElementById('settings-gas-url')?.value || '').trim();
  const gasKey = (document.getElementById('settings-gas-key')?.value || '').trim();
  const imgbb = (document.getElementById('settings-imgbb-key')?.value || '').trim();
  localStorage.setItem(getImgbbStoreKey(), imgbb);
  saveSettings({ firebaseSecret: secret, gasUrl, gasKey });
  emergencyGroupsLoaded = false; // GAS設定が変わったらグループを取り直す
  showToast('設定を保存しました', 'success');
  // 保存後すぐにクラウドから読み込む
  if (secret) loadFromCloud();
}

// クラブアカウントでログイン / ログアウト
async function loginSettingsForm() {
  const email = (document.getElementById('settings-auth-email')?.value || '').trim();
  const pw = document.getElementById('settings-auth-pw')?.value || '';
  if (!email || !pw) { showToast('メールアドレスとパスワードを入力してください', 'error'); return; }
  const btn = document.getElementById('btn-auth-login');
  if (btn) btn.disabled = true;
  try {
    await mpLogin(email, pw);
    const pwEl = document.getElementById('settings-auth-pw');
    if (pwEl) pwEl.value = '';
    renderSettingsPage();
    showToast('ログインしました', 'success');
    loadFromCloud();
  } catch(e) {
    showToast(e.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}
function logoutSettingsForm() {
  mpLogout();
  renderSettingsPage();
  showToast('ログアウトしました', 'info');
}

// 運用開始リセット：試合・投稿・スケジュールを全削除（選手・対戦相手・アンケートは残す）
function resetOperationalData() {
  const summary = `試合 ${matches.length}件・ホームページ投稿 ${posts.length}件・スケジュール ${schedules.length}件`;
  if (matches.length + posts.length + schedules.length === 0) {
    showToast('削除できるデータがありません', 'info');
    return;
  }
  if (!confirm(`${summary} を削除します。\nホームページの表示（お知らせ・試合結果・ネクストマッチ）からも消えます。\nよろしいですか？`)) return;
  if (!confirm('この操作は取り消せません。本当に削除しますか？')) return;

  matches = [];
  posts = [];
  schedules = [];
  currentMatch = null;
  selectedAnnSchedId = null;
  // リセット印を更新 → クラウド経由で全端末に削除が伝わる（古い端末からの復活を防ぐ）
  setResetStamp(Date.now());
  saveLocal();
  renderCurrentPage();
  showToast(`${summary} を削除しました。数秒後にホームページへ反映されます`, 'success');
}

// ===== EVENT BINDINGS =====
function bindEvents() {
  // Bottom nav
  document.querySelectorAll('.bnav-item').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.bnav));
  });
  // Sidebar nav
  document.querySelectorAll('.nav-item[data-nav]').forEach(item => {
    item.addEventListener('click', () => showPage(item.dataset.nav));
  });
  // Page nav buttons (in more page, etc.)
  document.querySelectorAll('[data-nav]:not(.nav-item)').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.nav));
  });

  // Dashboard
  document.getElementById('dash-card-ann')?.addEventListener('click', () => pushPage('page-announcement'));
  document.getElementById('dash-card-result')?.addEventListener('click', () => pushPage('page-result-entry'));
  document.getElementById('dash-card-news')?.addEventListener('click', () => pushPage('page-news'));
  document.getElementById('dash-card-player')?.addEventListener('click', () => pushPage('page-players'));
  document.getElementById('dash-today-link')?.addEventListener('click', () => showPage('page-schedule'));
  document.getElementById('dash-next-link')?.addEventListener('click', () => showPage('page-schedule'));
  document.getElementById('dash-results-link')?.addEventListener('click', () => showPage('page-matches'));

  // Schedule
  document.getElementById('btn-add-schedule')?.addEventListener('click', () => openScheduleModal());
  document.querySelectorAll('[data-sfilter]').forEach(btn => {
    btn.addEventListener('click', () => {
      scheduleFilter = btn.dataset.sfilter;
      document.querySelectorAll('[data-sfilter]').forEach(b => b.classList.toggle('active', b.dataset.sfilter === scheduleFilter));
      renderSchedule();
    });
  });
  document.getElementById('btn-schedule-save')?.addEventListener('click', saveScheduleForm);
  document.getElementById('btn-schedule-cancel')?.addEventListener('click', () => closeModal('modal-schedule'));
  document.getElementById('btn-close-schedule-modal')?.addEventListener('click', () => closeModal('modal-schedule'));

  // Match list
  document.getElementById('btn-new-match')?.addEventListener('click', () => openMatchCreateModal());
  document.querySelectorAll('[data-mfilter]').forEach(btn => {
    btn.addEventListener('click', () => {
      matchFilter = btn.dataset.mfilter;
      document.querySelectorAll('[data-mfilter]').forEach(b => b.classList.toggle('active', b.dataset.mfilter === matchFilter));
      renderMatches();
    });
  });
  document.getElementById('btn-match-create-ok')?.addEventListener('click', createMatch);
  document.getElementById('btn-match-create-cancel')?.addEventListener('click', () => closeModal('modal-match-create'));
  document.getElementById('btn-close-match-modal')?.addEventListener('click', () => closeModal('modal-match-create'));
  // カテゴリー変更 → フォーメーション選択肢を自動切り替え
  document.getElementById('nm-category')?.addEventListener('change', () => {
    updateFormationSelect('nm-formation', document.getElementById('nm-category').value);
  });

  // Result entry page
  document.getElementById('btn-create-match-for-result')?.addEventListener('click', () => {
    closeModal('modal-match-create');
    openMatchCreateModal();
  });

  // Match detail
  document.getElementById('btn-back-match')?.addEventListener('click', popPage);
  document.querySelectorAll('#match-tab-bar .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMatchTab(btn.dataset.tab));
  });
  document.getElementById('btn-change-formation')?.addEventListener('click', () => {
    if (!currentMatch) return;
    const newF = document.getElementById('formation-select').value;
    currentMatch.formation = newF;
    currentMatch.lineup = {};
    saveCurrentMatch();
    renderBoard();
    showToast(`フォーメーションを${newF}に変更しました`);
  });
  document.getElementById('btn-add-sub')?.addEventListener('click', openSubModal);
  document.getElementById('btn-sub-save')?.addEventListener('click', saveSub);
  document.getElementById('btn-sub-cancel')?.addEventListener('click', () => closeModal('modal-sub'));
  document.getElementById('btn-close-sub-modal')?.addEventListener('click', () => closeModal('modal-sub'));
  document.getElementById('btn-add-bench-player')?.addEventListener('click', openBenchPicker);
  document.getElementById('btn-close-bench-modal')?.addEventListener('click', () => closeModal('modal-bench-picker'));
  document.getElementById('btn-add-goal')?.addEventListener('click', addGoalRow);
  document.getElementById('btn-add-concede')?.addEventListener('click', addConcedeRow);
  document.getElementById('btn-save-result')?.addEventListener('click', saveResult);
  document.getElementById('btn-publish-to-hp')?.addEventListener('click', publishToHP);
  document.getElementById('btn-unpublish')?.addEventListener('click', unpublish);
  document.getElementById('btn-article-edit')?.addEventListener('click', openArticleEditor);
  document.getElementById('btn-article-save')?.addEventListener('click', saveArticleEdit);
  document.getElementById('btn-article-cancel')?.addEventListener('click', closeArticleEditor);
  document.getElementById('btn-article-reset')?.addEventListener('click', resetArticleToAuto);
  document.getElementById('btn-article-reset-stale')?.addEventListener('click', resetArticleToAuto);

  // Players
  document.getElementById('btn-add-player')?.addEventListener('click', () => openPlayerModal());
  document.getElementById('btn-player-save')?.addEventListener('click', savePlayerForm);
  document.getElementById('btn-player-cancel')?.addEventListener('click', () => closeModal('modal-player'));
  document.getElementById('btn-close-player-modal')?.addEventListener('click', () => closeModal('modal-player'));
  // Opponents page
  document.getElementById('btn-add-opponent')?.addEventListener('click', () => openOpponentModal());
  document.getElementById('btn-opponent-save')?.addEventListener('click', saveOpponentForm);
  document.getElementById('btn-opponent-cancel')?.addEventListener('click', () => closeModal('modal-opponent'));
  document.getElementById('btn-close-opponent-modal')?.addEventListener('click', () => closeModal('modal-opponent'));
  document.getElementById('btn-download-opp-template')?.addEventListener('click', downloadOpponentTemplate);
  document.getElementById('btn-import-opp-excel')?.addEventListener('click', triggerOpponentImport);
  document.getElementById('opponent-import-input')?.addEventListener('change', handleOpponentImportFile);
  document.getElementById('btn-opp-import-confirm')?.addEventListener('click', confirmOpponentImport);
  document.getElementById('btn-opp-import-cancel')?.addEventListener('click', () => closeModal('modal-opponent-import'));
  document.getElementById('btn-close-opp-import-modal')?.addEventListener('click', () => closeModal('modal-opponent-import'));
  // Opponent picker
  document.getElementById('btn-close-opp-picker')?.addEventListener('click', () => closeModal('modal-opponent-picker'));
  document.getElementById('opp-picker-search')?.addEventListener('input', e => renderOpponentPickerList(e.target.value));
  // Opponent search on opponent page
  document.getElementById('opp-search')?.addEventListener('input', e => {
    oppSearchQuery = e.target.value;
    renderOpponents();
  });

  // Competitions (大会マスター)
  document.getElementById('btn-add-competition')?.addEventListener('click', () => openCompetitionModal());
  document.getElementById('btn-competition-save')?.addEventListener('click', saveCompetitionForm);
  document.getElementById('btn-competition-cancel')?.addEventListener('click', () => closeModal('modal-competition'));
  document.getElementById('btn-close-competition-modal')?.addEventListener('click', () => closeModal('modal-competition'));

  // Club Stats
  document.querySelectorAll('#stats-tab-bar .tab-btn').forEach(b => {
    b.addEventListener('click', () => setStatsTab(b.dataset.sttab));
  });
  document.getElementById('btn-stats-csv')?.addEventListener('click', exportStatsCsv);

  // Survey
  document.getElementById('btn-add-survey')?.addEventListener('click', () => openSurveyModal());
  document.getElementById('btn-survey-save')?.addEventListener('click', saveSurveyForm);
  document.getElementById('btn-survey-cancel')?.addEventListener('click', () => closeModal('modal-survey'));
  document.getElementById('btn-close-survey-modal')?.addEventListener('click', () => closeModal('modal-survey'));
  document.getElementById('btn-survey-add-question')?.addEventListener('click', addSurveyQuestion);
  document.getElementById('btn-back-survey-results')?.addEventListener('click', popPage);
  document.getElementById('svf-identify')?.addEventListener('change', e => {
    document.getElementById('sf-participants-wrap').hidden = !e.target.checked;
  });
  document.getElementById('sf-participant-search')?.addEventListener('input', e => {
    participantSearchQuery = e.target.value;
    renderSurveyParticipantPicker();
  });
  document.getElementById('btn-survey-select-all-participants')?.addEventListener('click', selectAllSurveyParticipants);
  document.getElementById('btn-survey-clear-participants')?.addEventListener('click', clearSurveyParticipants);

  // SNS画像作成
  document.getElementById('btn-back-sns')?.addEventListener('click', popPage);
  document.querySelectorAll('.sns-kind-btn').forEach(b => {
    b.addEventListener('click', () => snsApplyKind(b.dataset.kind));
  });
  document.getElementById('btn-sns-photo')?.addEventListener('click', () => document.getElementById('sns-photo-input')?.click());
  document.getElementById('sns-photo-input')?.addEventListener('change', e => snsLoadPhotoFile(e.target.files && e.target.files[0]));
  document.getElementById('btn-sns-photo-clear')?.addEventListener('click', snsClearPhoto);
  document.getElementById('sns-zoom')?.addEventListener('input', e => {
    snsPhotoState.scale = Math.max(1, Math.min(3, Number(e.target.value) / 100));
    snsDrawPhoto();
  });
  document.getElementById('btn-sns-save')?.addEventListener('click', snsExport);
  document.getElementById('btn-close-sns-export')?.addEventListener('click', () => closeModal('modal-sns-export'));
  document.getElementById('btn-sns-set-thumb')?.addEventListener('click', snsSetThumb);
  snsBindFieldsOnce();
  snsBindDrag();
  window.addEventListener('resize', snsFitPreview);

  // 食堂管理
  document.querySelectorAll('#shokudo-tab-bar .tab-btn').forEach(b => {
    b.addEventListener('click', () => switchShokudoTab(b.dataset.sktab));
  });

  // 緊急連絡
  document.getElementById('btn-emergency-send')?.addEventListener('click', sendEmergencyViaGas);
  document.getElementById('btn-emergency-groups-reload')?.addEventListener('click', () => loadEmergencyGroups(true));
  document.getElementById('btn-emergency-mailto')?.addEventListener('click', openEmergencyMail);
  document.getElementById('btn-copy-emergency-emails')?.addEventListener('click', copyEmergencyEmails);
  document.getElementById('btn-copy-emergency-message')?.addEventListener('click', copyEmergencyMessage);

  // Player import
  document.getElementById('btn-download-template')?.addEventListener('click', downloadPlayerTemplate);
  document.getElementById('btn-import-excel')?.addEventListener('click', triggerPlayerImport);
  document.getElementById('player-import-input')?.addEventListener('change', handlePlayerImportFile);
  document.getElementById('btn-import-confirm')?.addEventListener('click', confirmPlayerImport);
  document.getElementById('btn-import-cancel')?.addEventListener('click', () => closeModal('modal-player-import'));
  document.getElementById('btn-close-import-modal')?.addEventListener('click', () => closeModal('modal-player-import'));

  // News
  document.querySelectorAll('#page-news .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPostTab(btn.dataset.ptab));
  });
  document.querySelectorAll('.post-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPostType = btn.dataset.ptype;
      document.querySelectorAll('.post-type-btn').forEach(b => b.classList.toggle('active', b.dataset.ptype === currentPostType));
    });
  });
  document.getElementById('btn-post-send')?.addEventListener('click', sendPost);
  document.getElementById('btn-post-preview')?.addEventListener('click', previewPost);

  // Announcement
  document.getElementById('btn-back-announcement')?.addEventListener('click', popPage);
  document.getElementById('btn-ann-preview')?.addEventListener('click', showAnnPreview);
  document.getElementById('btn-ann-post')?.addEventListener('click', postAnnouncement);
  document.getElementById('btn-ann-edit-sched')?.addEventListener('click', () => { if (selectedAnnSchedId) openScheduleModal(selectedAnnSchedId); });
  document.getElementById('btn-ann-body-edit')?.addEventListener('click', openAnnBodyEditor);
  document.getElementById('btn-ann-body-save')?.addEventListener('click', saveAnnBodyEdit);
  document.getElementById('btn-ann-body-cancel')?.addEventListener('click', closeAnnBodyEditor);
  document.getElementById('btn-ann-body-reset')?.addEventListener('click', resetAnnBody);
  document.getElementById('btn-ann-body-reset-stale')?.addEventListener('click', resetAnnBody);
  document.getElementById('ann-extra-msg')?.addEventListener('input', () => {
    const sc = schedules.find(s => s.id === selectedAnnSchedId);
    if (sc && !isAnnEdited(sc)) document.getElementById('ann-body-text').textContent = currentAnnText(sc);
  });
  document.getElementById('btn-close-ann-preview')?.addEventListener('click', () => closeModal('modal-ann-preview'));
  document.getElementById('btn-ann-modify')?.addEventListener('click', () => closeModal('modal-ann-preview'));
  document.getElementById('btn-ann-preview-post')?.addEventListener('click', confirmAnnPost);

  // Result entry page back
  document.getElementById('btn-back-result-entry')?.addEventListener('click', popPage);

  // Settings
  document.getElementById('btn-save-settings')?.addEventListener('click', saveSettingsForm);
  document.getElementById('btn-auth-login')?.addEventListener('click', loginSettingsForm);
  document.getElementById('btn-auth-logout')?.addEventListener('click', logoutSettingsForm);
  document.getElementById('btn-load-cloud')?.addEventListener('click', loadFromCloud);
  document.getElementById('btn-save-cloud')?.addEventListener('click', saveToCloud);
  document.getElementById('btn-reset-operational')?.addEventListener('click', resetOperationalData);
  document.getElementById('btn-sync')?.addEventListener('click', loadFromCloud);

  // Confirm dialog
  document.getElementById('confirm-ok')?.addEventListener('click', () => {
    document.getElementById('dialog-confirm').classList.remove('open');
    if (confirmCb) { confirmCb(); confirmCb = null; }
  });
  document.getElementById('confirm-cancel')?.addEventListener('click', () => {
    document.getElementById('dialog-confirm').classList.remove('open');
    confirmCb = null;
  });

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay, .dialog-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
}

// ===== SNS画像メーカー（試合告知・試合結果） =====
const SNS_TEMPLATES = [
  { id: 'resultA', kind: 'result', name: '試合結果A', desc: 'フォト×ネイビー' },
  { id: 'resultB', kind: 'result', name: '試合結果B', desc: '対戦カード型' },
  { id: 'resultC', kind: 'result', name: '試合結果C', desc: 'Jクラブ風' },
  { id: 'noticeA', kind: 'notice', name: '試合告知A', desc: 'NEXT MATCH' },
  { id: 'noticeB', kind: 'notice', name: '試合告知B', desc: '黒×ネイビー' },
  { id: 'noticeC', kind: 'notice', name: '試合告知C', desc: '写真重視' },
];
const snsData = {
  templateId: 'resultA', kind: 'result',
  club: localStorage.getItem('mp_sns_club') || '',
  competition: '', opponent: '',
  myScore: '', oppScore: '', scorers: '',
  date: '', time: '', venue: '',
};
const snsPhotoState = { img: null, scale: 1, x: 0, y: 0 };
let snsOrigin = 'home'; // 'home' | 'match' | 'schedule'
let announcementSnsImage = '';
let lastSnsThumb = (function () {
  try { return localStorage.getItem('mp_sns_last_thumb') || ''; } catch (e) { return ''; }
})();

function snsEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function snsFmtDate(d) {
  if (!d) return { ymd: '', dow: '' };
  const dt = new Date(d + 'T00:00:00');
  if (isNaN(dt)) return { ymd: d, dow: '' };
  const dows = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  return { ymd: `${dt.getFullYear()}.${dt.getMonth() + 1}.${dt.getDate()}`, dow: dows[dt.getDay()] };
}
function snsScorerLines() {
  return String(snsData.scorers || '').split(/\n|、|,/).map(s => s.trim()).filter(Boolean);
}
function snsResultWord() {
  const a = parseInt(snsData.myScore, 10), b = parseInt(snsData.oppScore, 10);
  if (isNaN(a) || isNaN(b)) return '';
  return a > b ? 'WIN' : a < b ? 'LOSE' : 'DRAW';
}
function snsBadgeHtml(cls) {
  const w = snsResultWord();
  if (!w) return '';
  return `<div class="sns-badge sns-badge-${w.toLowerCase()} ${cls || ''}">${w}</div>`;
}
function snsScoreTxt(v) {
  const n = parseInt(v, 10);
  return isNaN(n) ? '0' : String(n);
}
function snsClubInitial(name) {
  const c = String(name || 'C').trim().charAt(0);
  return snsEsc(c.toUpperCase ? c.toUpperCase() : c);
}
function snsClubBadge() {
  return `<div class="sns-club-badge">
    <span class="sns-club-mark">${snsClubInitial(snsData.club)}</span>
    <span class="sns-club-name">${snsEsc(snsData.club)}</span>
  </div>`;
}
function snsPhotoBlock() {
  if (snsPhotoState.img) {
    return `<div class="snsP"><canvas class="sns-photo-cv" width="1080" height="1080"></canvas></div>`;
  }
  return `<div class="snsP snsP-ph"></div>`;
}

const SNS_TPL = {
  resultA(d) {
    const f = snsFmtDate(d.date);
    const lines = snsScorerLines();
    return `
      ${snsPhotoBlock()}
      <div class="ovl ovl-navy"></div>
      <div class="tplA-frame"></div>
      <div class="tplA-top">
        ${snsClubBadge()}
        <div class="tplA-comp">${snsEsc(d.competition)}</div>
      </div>
      <div class="tplA-center">
        <div class="tplA-ft">FULL TIME</div>
        <div class="tplA-score sns-num">${snsScoreTxt(d.myScore)}<span class="tplA-dash">-</span>${snsScoreTxt(d.oppScore)}</div>
        <div class="tplA-teams">${snsEsc(d.club)}<span class="tplA-vs">vs</span>${snsEsc(d.opponent)}</div>
        ${snsBadgeHtml('tplA-badge')}
      </div>
      <div class="tplA-bottom">
        <div class="tplA-scorers">${lines.map(s => `<span>⚽ ${snsEsc(s)}</span>`).join('')}</div>
        <div class="tplA-date sns-num">${snsEsc(f.ymd)}${f.dow ? ` <em>${f.dow}</em>` : ''}</div>
      </div>`;
  },
  resultB(d) {
    const f = snsFmtDate(d.date);
    const lines = snsScorerLines();
    return `
      ${snsPhotoBlock()}
      <div class="ovl"></div>
      <div class="tplB-stripe"></div>
      <div class="tplB-comp">${snsEsc(d.competition)}</div>
      <div class="tplB-row">
        <div class="tplB-team"><small>HOME</small>${snsEsc(d.club)}</div>
        <div class="tplB-scorebox">
          <div class="tplB-ft">FULL TIME</div>
          <div class="tplB-score sns-num">${snsScoreTxt(d.myScore)}<span>-</span>${snsScoreTxt(d.oppScore)}</div>
          ${snsBadgeHtml('tplB-badge')}
        </div>
        <div class="tplB-team"><small>AWAY</small>${snsEsc(d.opponent)}</div>
      </div>
      <div class="tplB-bottom">
        ${lines.length ? `<div class="tplB-scorers">${lines.map(s => `<span>⚽ ${snsEsc(s)}</span>`).join('')}</div>` : ''}
        <div class="tplB-date sns-num">${snsEsc(f.ymd)}${f.dow ? ` ${f.dow}` : ''}</div>
      </div>`;
  },
  resultC(d) {
    const f = snsFmtDate(d.date);
    const lines = snsScorerLines();
    return `
      ${snsPhotoBlock()}
      <div class="tplC-photo-ovl"></div>
      <div class="tplC-chip">${snsEsc(d.competition)}</div>
      ${snsBadgeHtml('tplC-badge')}
      <div class="tplC-panel">
        <div class="tplC-panel-row">
          <div class="tplC-score sns-num">${snsScoreTxt(d.myScore)}<span>-</span>${snsScoreTxt(d.oppScore)}</div>
          <div class="tplC-info">
            <div class="tplC-teams">${snsEsc(d.club)}<em>vs</em>${snsEsc(d.opponent)}</div>
            ${lines.length ? `<div class="tplC-scorers">⚽ ${lines.map(snsEsc).join('　')}</div>` : ''}
          </div>
        </div>
        <div class="tplC-foot">
          <span><b>MATCH RESULT</b></span>
          <span class="sns-num">${snsEsc(f.ymd)}${f.dow ? ` ${f.dow}` : ''}</span>
        </div>
      </div>`;
  },
  noticeA(d) {
    const f = snsFmtDate(d.date);
    return `
      ${snsPhotoBlock()}
      <div class="ovl"></div>
      <div class="tplNA-head">
        <div class="tplNA-next">NEXT <b>MATCH</b></div>
        <div class="tplNA-comp">${snsEsc(d.competition)}</div>
      </div>
      <div class="tplNA-card">
        <div class="tplNA-team">${snsEsc(d.club)}</div>
        <div class="tplNA-vs">VS</div>
        <div class="tplNA-team">${snsEsc(d.opponent)}</div>
      </div>
      <div class="tplNA-info">
        <div class="tplNA-date sns-num">${snsEsc(f.ymd)}${f.dow ? `<em>${f.dow}</em>` : ''}</div>
        ${d.time ? `<div class="tplNA-ko sns-num">KICK OFF ${snsEsc(d.time)}</div>` : ''}
        ${d.venue ? `<div class="tplNA-venue">📍 ${snsEsc(d.venue)}</div>` : ''}
      </div>`;
  },
  noticeB(d) {
    const f = snsFmtDate(d.date);
    const photo = snsPhotoState.img
      ? `<div class="tplNB-photo"><div class="snsP"><canvas class="sns-photo-cv" width="1080" height="1080"></canvas></div><div class="tplNB-photo-ovl"></div></div>`
      : '';
    return `
      <div class="tplNB-deco"></div>
      <div class="tplNB-line"></div>
      <div class="tplNB-body">
        <div class="tplNB-next">NEXT<br><b>MATCH</b></div>
        <div class="tplNB-comp">${snsEsc(d.competition)}</div>
        ${photo}
        <div class="tplNB-vs">${snsEsc(d.club)}<em>VS</em>${snsEsc(d.opponent)}</div>
        <div class="tplNB-grid">
          <div class="tplNB-cell"><div class="lab">DATE</div><div class="val sns-num">${snsEsc(f.ymd)}${f.dow ? `<em>${f.dow}</em>` : ''}</div></div>
          ${d.time ? `<div class="tplNB-cell"><div class="lab">KICK OFF</div><div class="val sns-num">${snsEsc(d.time)}</div></div>` : ''}
          ${d.venue ? `<div class="tplNB-cell"><div class="lab">VENUE</div><div class="val">${snsEsc(d.venue)}</div></div>` : ''}
        </div>
      </div>`;
  },
  noticeC(d) {
    const f = snsFmtDate(d.date);
    return `
      ${snsPhotoBlock()}
      <div class="ovl"></div>
      <div class="tplNC-club">${snsClubBadge()}</div>
      <div class="tplNC-comp">${snsEsc(d.competition)}</div>
      <div class="tplNC-bottom">
        <div class="tplNC-next">NEXT<br><b>MATCH</b></div>
        <div class="tplNC-opp"><em>vs</em>${snsEsc(d.opponent)}</div>
        <div class="tplNC-meta">
          <span class="sns-num">${snsEsc(f.ymd)}${f.dow ? ` ${f.dow}` : ''}</span>
          ${d.time ? `<span><b>KO</b> <span class="sns-num">${snsEsc(d.time)}</span></span>` : ''}
          ${d.venue ? `<span>📍 ${snsEsc(d.venue)}</span>` : ''}
        </div>
      </div>`;
  },
};

// ----- 写真処理（読み込み→自動リサイズ圧縮→正方形クロップ描画） -----
function snsLoadPhotoFile(file) {
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    const max = 2200;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    if (Math.max(iw, ih) > max) {
      const r = max / Math.max(iw, ih);
      const c = document.createElement('canvas');
      c.width = Math.round(iw * r); c.height = Math.round(ih * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const im2 = new Image();
      im2.onload = () => snsSetPhoto(im2);
      im2.src = c.toDataURL('image/jpeg', 0.9);
    } else {
      snsSetPhoto(img);
    }
  };
  img.onerror = () => { URL.revokeObjectURL(url); showToast('写真を読み込めませんでした', 'error'); };
  img.src = url;
}
function snsSetPhoto(img) {
  snsPhotoState.img = img;
  snsPhotoState.scale = 1; snsPhotoState.x = 0; snsPhotoState.y = 0;
  document.getElementById('sns-photo-tools')?.classList.remove('hidden');
  document.getElementById('btn-sns-photo-clear')?.classList.remove('hidden');
  const z = document.getElementById('sns-zoom'); if (z) z.value = 100;
  snsUpdateDragMode();
  renderSnsCanvas();
}
function snsClearPhoto() {
  snsPhotoState.img = null;
  document.getElementById('sns-photo-tools')?.classList.add('hidden');
  document.getElementById('btn-sns-photo-clear')?.classList.add('hidden');
  const inp = document.getElementById('sns-photo-input'); if (inp) inp.value = '';
  snsUpdateDragMode();
  renderSnsCanvas();
}
function snsPaintPhoto(ctx) {
  const img = snsPhotoState.img; if (!img) return;
  const iw = img.naturalWidth, ih = img.naturalHeight;
  const base = Math.max(1080 / iw, 1080 / ih);
  const s = base * snsPhotoState.scale;
  const dw = iw * s, dh = ih * s;
  const maxX = (dw - 1080) / 2, maxY = (dh - 1080) / 2;
  snsPhotoState.x = Math.max(-maxX, Math.min(maxX, snsPhotoState.x));
  snsPhotoState.y = Math.max(-maxY, Math.min(maxY, snsPhotoState.y));
  const dx = (1080 - dw) / 2 + snsPhotoState.x;
  const dy = (1080 - dh) / 2 + snsPhotoState.y;
  ctx.clearRect(0, 0, 1080, 1080);
  ctx.drawImage(img, dx, dy, dw, dh);
}
function snsDrawPhoto(root) {
  const scope = root || document.getElementById('sns-canvas');
  if (!scope || !snsPhotoState.img) return;
  scope.querySelectorAll('.sns-photo-cv').forEach(cv => snsPaintPhoto(cv.getContext('2d')));
}

// ----- プレビュー描画 -----
function snsBuildHtml() {
  const fn = SNS_TPL[snsData.templateId] || SNS_TPL.resultA;
  return fn(snsData);
}
function renderSnsCanvas() {
  const cv = document.getElementById('sns-canvas'); if (!cv) return;
  cv.className = 'sns-canvas tpl-' + snsData.templateId;
  cv.innerHTML = snsBuildHtml();
  snsDrawPhoto(cv);
}
function snsFitPreview() {
  const frame = document.getElementById('sns-preview-frame'), stage = document.getElementById('sns-stage');
  if (!frame || !stage) return;
  const w = frame.clientWidth || 1;
  stage.style.transform = `scale(${w / 1080})`;
}
function snsUpdateDragMode() {
  const frame = document.getElementById('sns-preview-frame'); if (!frame) return;
  frame.style.touchAction = snsPhotoState.img ? 'none' : 'auto';
}

// ----- ドラッグ＆ピンチで写真位置・ズーム調整 -----
function snsBindDrag() {
  const frame = document.getElementById('sns-preview-frame'); if (!frame) return;
  const pointers = new Map();
  let pinchStart = null;

  frame.addEventListener('pointerdown', e => {
    if (!snsPhotoState.img) return;
    frame.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: snsPhotoState.scale };
    }
    e.preventDefault();
  });
  frame.addEventListener('pointermove', e => {
    if (!snsPhotoState.img || !pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pvScale = (frame.clientWidth || 1080) / 1080;

    if (pointers.size === 1) {
      snsPhotoState.x += (e.clientX - prev.x) / pvScale;
      snsPhotoState.y += (e.clientY - prev.y) / pvScale;
      snsDrawPhoto();
    } else if (pointers.size === 2 && pinchStart) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      snsPhotoState.scale = Math.max(1, Math.min(3, pinchStart.scale * dist / pinchStart.dist));
      const z = document.getElementById('sns-zoom'); if (z) z.value = Math.round(snsPhotoState.scale * 100);
      snsDrawPhoto();
    }
  });
  const release = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
  };
  frame.addEventListener('pointerup', release);
  frame.addEventListener('pointercancel', release);
}

// ----- テンプレート選択UI -----
function snsRenderTemplateRow() {
  const row = document.getElementById('sns-template-row'); if (!row) return;
  row.innerHTML = SNS_TEMPLATES.filter(t => t.kind === snsData.kind).map(t => `
    <button type="button" class="sns-tpl-card${t.id === snsData.templateId ? ' active' : ''}" onclick="snsSelectTemplate('${t.id}')">
      <div class="sns-tpl-thumb thumb-${t.id}"></div>
      <div class="sns-tpl-name">${snsEsc(t.name)}</div>
      <div class="sns-tpl-desc">${snsEsc(t.desc)}</div>
    </button>
  `).join('');
}
function snsSelectTemplate(id) {
  snsData.templateId = id;
  snsRenderTemplateRow();
  renderSnsCanvas();
}
function snsApplyKind(kind) {
  snsData.kind = kind;
  const cur = SNS_TEMPLATES.find(t => t.id === snsData.templateId);
  if (!cur || cur.kind !== kind) {
    snsData.templateId = (SNS_TEMPLATES.find(t => t.kind === kind) || {}).id || 'resultA';
  }
  document.querySelectorAll('.sns-kind-btn').forEach(b => b.classList.toggle('active', b.dataset.kind === kind));
  document.querySelectorAll('.sns-f-result').forEach(n => n.classList.toggle('hidden', kind !== 'result'));
  document.querySelectorAll('.sns-f-notice').forEach(n => n.classList.toggle('hidden', kind !== 'notice'));
  snsRenderTemplateRow();
  renderSnsCanvas();
}

// ----- フォーム⇔データ同期 -----
const SNS_FIELDS = [
  ['sns-competition', 'competition'], ['sns-opponent', 'opponent'],
  ['sns-myscore', 'myScore'], ['sns-oppscore', 'oppScore'],
  ['sns-scorers', 'scorers'], ['sns-date', 'date'],
  ['sns-time', 'time'], ['sns-venue', 'venue'], ['sns-club', 'club'],
];
function snsSyncFields() {
  if (!snsData.club) snsData.club = getSettings().clubName || '';
  SNS_FIELDS.forEach(([id, key]) => {
    const n = document.getElementById(id);
    if (n) n.value = snsData[key] ?? '';
  });
}
function snsBindFieldsOnce() {
  SNS_FIELDS.forEach(([id, key]) => {
    const n = document.getElementById(id); if (!n) return;
    n.addEventListener('input', () => {
      snsData[key] = n.value;
      if (key === 'club') localStorage.setItem('mp_sns_club', n.value);
      renderSnsCanvas();
    });
  });
}

// ----- 画面表示 -----
function renderSnsPage() {
  snsApplyKind(snsData.kind);
  snsSyncFields();
  renderSnsCanvas();
  requestAnimationFrame(snsFitPreview);
}

function openSnsFromMatch(m) {
  if (!m) { snsOrigin = 'home'; pushPage('page-sns'); return; }
  const r = m.result || {};
  const hasResult = r.myScore !== undefined && r.myScore !== null;
  snsData.kind = hasResult ? 'result' : 'notice';
  snsData.templateId = hasResult ? 'resultA' : 'noticeA';
  snsData.competition = m.competition || m.type || '';
  snsData.opponent = m.opponent || '';
  snsData.date = m.date || '';
  snsData.venue = m.venue || '';
  if (hasResult) {
    snsData.myScore = r.myScore;
    snsData.oppScore = r.oppScore ?? '';
    const count = {};
    (r.goals || []).forEach(g => { if (g.scorer) count[g.scorer] = (count[g.scorer] || 0) + 1; });
    snsData.scorers = Object.entries(count)
      .sort((a, b) => b[1] - a[1])
      .map(([name, c]) => c > 1 ? `${name} ${c}点` : name)
      .join('\n');
  }
  snsOrigin = 'match';
  pushPage('page-sns');
}
function openSnsFromSchedule(sc) {
  if (!sc) { snsOrigin = 'home'; pushPage('page-sns'); return; }
  snsData.kind = 'notice';
  snsData.templateId = 'noticeA';
  snsData.competition = sc.competition || sc.type || '';
  snsData.opponent = sc.opponent || '';
  snsData.date = sc.date || '';
  snsData.time = sc.time || '';
  snsData.venue = sc.venue || '';
  snsOrigin = 'schedule';
  pushPage('page-sns');
}

// ----- PNG書き出し（html2canvas / 1080×1080） -----
async function snsExport() {
  if (typeof html2canvas === 'undefined') {
    showToast('画像ライブラリの読み込みに失敗しました。通信環境をご確認ください', 'error');
    return;
  }
  const btn = document.getElementById('btn-sns-save');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ 画像を生成中...'; }
  try {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;left:-2000px;top:0;width:1080px;height:1080px;z-index:-1;';
    const node = document.createElement('div');
    node.className = 'sns-canvas tpl-' + snsData.templateId;
    node.innerHTML = snsBuildHtml();
    wrap.appendChild(node);
    document.body.appendChild(wrap);
    snsDrawPhoto(node);

    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }

    const canvas = await html2canvas(node, {
      width: 1080, height: 1080, scale: 1,
      backgroundColor: '#0c1430', useCORS: true, logging: false,
    });
    wrap.remove();

    const dataUrl = canvas.toDataURL('image/png');
    const thumb = snsMakeThumb(canvas);
    lastSnsThumb = thumb;
    try { localStorage.setItem('mp_sns_last_thumb', thumb); } catch (e) {}

    const f = snsFmtDate(snsData.date);
    const kindLabel = snsData.kind === 'result' ? '結果' : '告知';
    const clubTag = (getSettings().clubName || 'club').replace(/\s/g, '');
    const fname = `${clubTag}_${kindLabel}_vs${(snsData.opponent || '').replace(/\s/g, '')}_${(f.ymd || 'image').replace(/\./g, '-')}.png`;

    const imgEl = document.getElementById('sns-export-img');
    const dlEl = document.getElementById('sns-export-dl');
    if (imgEl) imgEl.src = dataUrl;
    if (dlEl) { dlEl.href = dataUrl; dlEl.download = fname; }
    openModal('modal-sns-export');
    showToast('画像を生成しました', 'success');
  } catch (e) {
    console.error('SNS export error:', e);
    showToast('画像の生成に失敗しました', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '💾 画像を保存（1080×1080 PNG）'; }
  }
}
function snsMakeThumb(srcCanvas) {
  const SIZE = 900;
  const c = document.createElement('canvas');
  c.width = SIZE; c.height = SIZE;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0c1430';
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.drawImage(srcCanvas, 0, 0, SIZE, SIZE);
  return c.toDataURL('image/jpeg', 0.82);
}
function snsSetThumb() {
  if (!lastSnsThumb) { showToast('先に画像を生成してください', 'error'); return; }
  if (snsOrigin === 'match') {
    const imgInput = document.getElementById('result-image');
    if (imgInput) imgInput.value = lastSnsThumb;
    updatePhotoPreview('result');
    showToast('結果フォームの画像欄に設定しました。「結果を保存」を押すと記事に反映されます', 'success');
  } else if (snsOrigin === 'schedule') {
    announcementSnsImage = lastSnsThumb;
    showToast('告知記事の画像に設定しました', 'success');
    const sc = schedules.find(s => s.id === selectedAnnSchedId);
    if (sc) {
      renderAnnSnsStatus(sc);
      snsEnsureCtaButton(document.getElementById('ann-sns-slot'), 'btn-ann-sns', '📸 画像を変更する', '', () => openSnsFromSchedule(sc));
    }
  } else {
    showToast('画像を保存しました', 'info');
  }
}

// ----- 既存画面へのCTA追加（ラップして追記・既存処理は変更しない） -----
function snsEnsureCtaButton(container, id, label, note, onClick) {
  if (!container) return;
  let btn = document.getElementById(id);
  if (!btn) {
    const div = document.createElement('div');
    div.className = 'sns-cta-wrap';
    div.innerHTML = `<button type="button" id="${id}" class="btn-sns-make">${label}</button>` +
      (note ? `<div class="sns-result-cta-note">${note}</div>` : '');
    container.appendChild(div);
    btn = document.getElementById(id);
  } else {
    btn.textContent = label;
  }
  btn.onclick = onClick;
}
const _snsOrigRenderResult = renderResult;
renderResult = function () {
  _snsOrigRenderResult.apply(this, arguments);
  try {
    if (!currentMatch) return;
    snsEnsureCtaButton(
      document.querySelector('#tab-result .result-section'),
      'btn-result-sns', '📸 この試合のSNS画像を作成',
      '結果を保存してから押すと、スコア・得点者・日付が自動入力されます',
      () => openSnsFromMatch(currentMatch)
    );
  } catch (e) { console.error('SNS CTA(result) error:', e); }
};
const _snsOrigRenderPublish = renderPublish;
renderPublish = function () {
  _snsOrigRenderPublish.apply(this, arguments);
  try {
    if (!currentMatch || !currentMatch.result || currentMatch.result.myScore == null) return;
    snsEnsureCtaButton(
      document.getElementById('tab-publish'),
      'btn-hp-sns', '📸 SNS画像を作成', '',
      () => openSnsFromMatch(currentMatch)
    );
  } catch (e) { console.error('SNS CTA(publish) error:', e); }
};
const _snsOrigSelectAnnSched = selectAnnSched;
selectAnnSched = function (id) {
  _snsOrigSelectAnnSched.apply(this, arguments);
  try {
    const sc = schedules.find(s => s.id === id);
    if (!sc) return;
    snsEnsureCtaButton(
      document.getElementById('ann-sns-slot'),
      'btn-ann-sns', announcementSnsImage ? '📸 画像を変更する' : '📸 この試合のSNS画像を作成', '',
      () => openSnsFromSchedule(sc)
    );
    renderAnnSnsStatus(sc);
  } catch (e) { console.error('SNS CTA(ann) error:', e); }
};

// ===== 緊急連絡 =====
let emergencyCats = new Set();
let emergencyGroups = [];            // Gmail連絡先グループ {id, name, count}
let emergencySelGroups = new Set();  // 選択中グループid
let emergencyGroupsLoaded = false;

function escEmg(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// GAS（Google Apps Script）呼び出し共通処理
async function gasCall(action, payload = {}) {
  const s = getSettings();
  const res = await fetch(s.gasUrl, {
    method: 'POST',
    body: JSON.stringify({ key: s.gasKey, action, ...payload }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || '不明なエラー');
  return data;
}

async function loadEmergencyGroups(force = false) {
  const el = document.getElementById('emergency-group-picker');
  if (!el) return;
  if (emergencyGroupsLoaded && !force) { renderEmergencyGroupPicker(); return; }
  el.innerHTML = '<div style="font-size:12px;color:var(--c-muted)">⏳ Gmailからグループを読み込み中…</div>';
  try {
    const data = await gasCall('groups');
    emergencyGroups = data.groups || [];
    emergencyGroupsLoaded = true;
    emergencySelGroups = new Set([...emergencySelGroups].filter(id => emergencyGroups.some(g => g.id === id)));
    renderEmergencyGroupPicker();
  } catch (e) {
    el.innerHTML = `<div style="font-size:12px;color:#dc2626">グループの読み込みに失敗しました：${escEmg(e.message)}<br>設定画面のGAS URL・送信キーをご確認ください。</div>`;
  }
}
function renderEmergencyGroupPicker() {
  const el = document.getElementById('emergency-group-picker');
  if (!el) return;
  if (emergencyGroups.length === 0) {
    el.innerHTML = '<div style="font-size:12px;color:var(--c-muted)">Google連絡先にグループ（ラベル）がありません</div>';
    return;
  }
  el.innerHTML = emergencyGroups.map(g => `
    <label class="cat-check-label"><input type="checkbox" class="emergency-group-check" value="${escEmg(g.id)}" ${emergencySelGroups.has(g.id) ? 'checked' : ''} onchange="toggleEmergencyGroup(this.value, this.checked)"> ${escEmg(g.name)}（${g.count}名）</label>
  `).join('');
}
function toggleEmergencyGroup(id, checked) {
  if (checked) emergencySelGroups.add(id); else emergencySelGroups.delete(id);
}
async function sendEmergencyViaGas() {
  const s = getSettings();
  if (!isGasConfigured(s)) { showToast('設定画面でGmail連携（GAS）を設定してください', 'error'); return; }
  if (emergencySelGroups.size === 0) { showToast('送信先グループを選択してください', 'error'); return; }
  const subject = (document.getElementById('emergency-subject')?.value || '').trim() || '緊急連絡';
  const body = (document.getElementById('emergency-message')?.value || '').trim();
  if (!body) { showToast('メッセージを入力してください', 'error'); return; }

  const sel = emergencyGroups.filter(g => emergencySelGroups.has(g.id));
  const names = sel.map(g => `「${g.name}」`).join('・');
  const total = sel.reduce((n, g) => n + (g.count || 0), 0);
  if (!confirm(`${names}（計${total}名）へ緊急連絡メールを一斉送信します。よろしいですか？\n\n件名：${subject}`)) return;

  const btn = document.getElementById('btn-emergency-send');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ 送信中…しばらくお待ちください'; }
  try {
    const r = await gasCall('send', { groupIds: [...emergencySelGroups], subject, body, senderName: `${s.clubName} 緊急連絡` });
    showToast(`✅ ${r.sent}件のアドレスへ送信しました（控えが自分宛にも届きます）`, 'success');
  } catch (e) {
    showToast(`送信に失敗しました：${e.message}`, 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '🚀 Gmailから自動送信（BCC）'; }
  }
}
const EMERGENCY_TEMPLATES = [
  { label: '天候による中止', text: '本日の練習/試合は悪天候のため中止といたします。今後の予定は改めてご連絡いたします。' },
  { label: '解散時間の変更', text: '天候急変のため、本日の解散時間を予定より早め、◯時◯分に変更いたします。お迎えの調整をお願いいたします。' },
  { label: 'バス遅延・到着遅れ', text: '遠征バスが渋滞に巻き込まれており、到着が◯時◯分頃になる見込みです。ご心配をおかけしますが今しばらくお待ちください。' },
  { label: '集合場所・時間の変更', text: '集合場所／時間を変更いたします。変更後の集合：◯◯　◯時◯分。ご確認をお願いいたします。' },
];

function renderEmergencyPage() {
  emergencyCats = new Set();
  emergencySelGroups = new Set();
  const msgEl = document.getElementById('emergency-message');
  if (msgEl) msgEl.value = '';
  const s = getSettings();
  const subjEl = document.getElementById('emergency-subject');
  if (subjEl) subjEl.value = '本日の活動につきまして';

  // Gmailグループ（GAS連携）ブロックの表示切り替え
  const gasOn = isGasConfigured(s);
  const groupBlock = document.getElementById('emergency-group-block');
  const gasHint = document.getElementById('emergency-gas-hint');
  const sendBtn = document.getElementById('btn-emergency-send');
  if (groupBlock) groupBlock.style.display = gasOn ? '' : 'none';
  if (gasHint) gasHint.style.display = gasOn ? 'none' : '';
  if (sendBtn) sendBtn.style.display = gasOn ? '' : 'none';
  if (gasOn) loadEmergencyGroups();

  renderEmergencyCatPicker();
  renderEmergencyRecipients();
  renderEmergencyTemplateButtons();
}
function renderEmergencyCatPicker() {
  const el = document.getElementById('emergency-cat-picker');
  if (!el) return;
  el.innerHTML = CATEGORY_OPTIONS.map(cat => `
    <label class="cat-check-label"><input type="checkbox" class="emergency-cat-check" value="${cat}" ${emergencyCats.has(cat) ? 'checked' : ''} onchange="toggleEmergencyCat('${cat}', this.checked)"> ${cat}</label>
  `).join('');
}
function toggleEmergencyCat(cat, checked) {
  if (checked) emergencyCats.add(cat); else emergencyCats.delete(cat);
  renderEmergencyRecipients();
}
function emergencyTargetPlayers() {
  if (emergencyCats.size === 0) return [];
  return players.filter(p => emergencyCats.has(p.category));
}
function renderEmergencyRecipients() {
  const el = document.getElementById('emergency-recipients-summary');
  if (!el) return;
  if (emergencyCats.size === 0) {
    el.innerHTML = `<div style="font-size:12.5px;color:var(--c-muted)">カテゴリーを選択してください</div>`;
    return;
  }
  const targets = emergencyTargetPlayers();
  const withEmail = targets.filter(p => (p.guardianEmail || '').trim());
  const withoutEmail = targets.filter(p => !(p.guardianEmail || '').trim());
  el.innerHTML = `
    <div style="font-size:13px;margin-bottom:8px"><b>${targets.length}名</b>が対象（うちメール登録 <b style="color:var(--c-green)">${withEmail.length}名</b>）</div>
    ${withoutEmail.length ? `
      <div style="font-size:12px;color:var(--c-muted);margin-bottom:4px">メール未登録（${withoutEmail.length}名）：</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${withoutEmail.map(p => `<span class="sched-badge badge-other">${p.name}</span>`).join('')}
      </div>
    ` : ''}
  `;
}
function renderEmergencyTemplateButtons() {
  const el = document.getElementById('emergency-templates');
  if (!el) return;
  el.innerHTML = EMERGENCY_TEMPLATES.map((t, i) => `<button type="button" class="btn btn-secondary btn-sm" onclick="applyEmergencyTemplate(${i})">${t.label}</button>`).join('');
}
// どのテンプレートにも共通で入れる書き出しと結び
const EMERGENCY_HEADER = '保護者の皆様\nいつもサポートをありがとうございます。\n\n';
const EMERGENCY_FOOTER = '\n\n以上、よろしくお願いいたします。';
function applyEmergencyTemplate(i) {
  const el = document.getElementById('emergency-message');
  if (el) el.value = EMERGENCY_HEADER + EMERGENCY_TEMPLATES[i].text + EMERGENCY_FOOTER;
}
function openEmergencyMail() {
  if (emergencyCats.size === 0) { showToast('対象カテゴリーを選択してください', 'error'); return; }
  const emails = emergencyTargetPlayers().map(p => (p.guardianEmail || '').trim()).filter(Boolean);
  if (emails.length === 0) { showToast('対象者にメールアドレスが登録されていません', 'error'); return; }
  const subject = (document.getElementById('emergency-subject')?.value || '').trim() || '緊急連絡';
  const body = (document.getElementById('emergency-message')?.value || '').trim();
  if (!body) { showToast('メッセージを入力してください', 'error'); return; }

  // 重複アドレスを除去（兄弟で同じ保護者メールのケース）
  const uniqueEmails = [...new Set(emails.map(e => e.toLowerCase()))];
  const url = `mailto:?bcc=${encodeURIComponent(uniqueEmails.join(','))}`
    + `&subject=${encodeURIComponent(subject)}`
    + `&body=${encodeURIComponent(body)}`;

  // 宛先が多すぎるとメールアプリ側でURLが切れる場合がある
  if (url.length > 1800) {
    showToast('宛先が多いため開けない場合があります。その際は下のコピーをご利用ください', 'info');
  }
  const a = document.createElement('a');
  a.href = url;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast(`メールアプリを起動しました（BCC ${uniqueEmails.length}件）`, 'success');
}
function copyEmergencyEmails() {
  if (emergencyCats.size === 0) { showToast('対象カテゴリーを選択してください', 'error'); return; }
  const emails = emergencyTargetPlayers().map(p => (p.guardianEmail || '').trim()).filter(Boolean);
  if (emails.length === 0) { showToast('対象者にメールアドレスが登録されていません', 'error'); return; }
  navigator.clipboard.writeText(emails.join(', ')).then(() => {
    showToast(`${emails.length}件のメールアドレスをコピーしました（BCCに貼り付けてください）`, 'success');
  }).catch(() => {
    showToast('コピーに失敗しました', 'error');
  });
}
function copyEmergencyMessage() {
  const text = (document.getElementById('emergency-message')?.value || '').trim();
  if (!text) { showToast('メッセージを入力してください', 'error'); return; }
  navigator.clipboard.writeText(text).then(() => {
    showToast('メッセージをコピーしました', 'success');
  }).catch(() => {
    showToast('コピーに失敗しました', 'error');
  });
}

// ===== 食堂管理 =====
// mp-config.js に shokudo: { name, price, categories } を設定したクラブだけ有効になる
function shokudoCfg() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.shokudo || null;
}
function isShokudoEnabled() { return !!shokudoCfg(); }

// ===== クラブスタッツ・大会マスター（プレミアムプラン限定） =====
// mp-config.js に stats: { enabled: true } を設定したクラブだけ有効になる
function statsCfg() {
  const cfg = (typeof MP_CONFIG !== 'undefined') ? MP_CONFIG : {};
  return cfg.stats || null;
}
function isStatsEnabled() { return !!(statsCfg() && statsCfg().enabled); }
function shokudoName()  { return (shokudoCfg() || {}).name  || '食堂管理'; }
function shokudoPrice() { return (shokudoCfg() || {}).price || 900; }
function shokudoCats()  { return (shokudoCfg() || {}).categories || ['U15', 'U14', 'U13']; }
// カテゴリーが未入力でも学年（中1〜中3）からジュニアユースを自動判定する
function skCategoryOf(p) {
  if (p.category && shokudoCats().includes(p.category)) return p.category;
  const g = String(p.grade || '');
  if (g.indexOf('中1') === 0) return 'U13';
  if (g.indexOf('中2') === 0) return 'U14';
  if (g.indexOf('中3') === 0) return 'U15';
  return null;
}
function skIsGK(p) {
  return p.main === 'GK' || p.mainGroup === 'GK' || p.position === 'GK';
}
function shokudoPlayers() {
  return players.filter(p => !!skCategoryOf(p))
    .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ja'));
}
function skFindPlayer(id) { return players.find(p => p.id === id); }
function skPlayerName(id) { const p = skFindPlayer(id); return p ? p.name : '(退団選手)'; }

function renderShokudoPage() {
  document.querySelectorAll('#shokudo-tab-bar .tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.sktab === shokudoTab);
  });
  ['input', 'billing', 'rank', 'bmi'].forEach(t => {
    const el = document.getElementById(`shokudo-pane-${t}`);
    if (el) el.style.display = (t === shokudoTab) ? '' : 'none';
  });
  if (shokudoTab === 'input')   renderShokudoInput();
  if (shokudoTab === 'billing') renderShokudoBilling();
  if (shokudoTab === 'rank')    renderShokudoRank();
  if (shokudoTab === 'bmi')     renderShokudoBmiPane();
}
function switchShokudoTab(t) { shokudoTab = t; renderShokudoPage(); }

// --- 入力タブ ---
function renderShokudoInput() {
  const el = document.getElementById('shokudo-pane-input');
  if (!el) return;
  const target = shokudoSessions.find(s => s.id === editingShokudoId);
  const dateVal = target ? target.date : new Date().toISOString().split('T')[0];
  const menuVal = target ? (target.menu || '') : '';
  const cups = target ? (target.cups || {}) : {};
  const list = shokudoPlayers();

  el.innerHTML = `
    <div class="form-group">
      <div class="form-label">${target ? '✏️ 記録を編集' : '📝 食事を記録'}</div>
      <div class="form-row-2">
        <div class="form-group"><label class="form-label">日付</label><input class="form-input" type="date" id="sk-date" value="${escEmg(dateVal)}"></div>
        <div class="form-group"><label class="form-label">メニュー</label><input class="form-input" type="text" id="sk-menu" value="${escEmg(menuVal)}" placeholder="例: ご飯・チキンステーキ・味噌汁"></div>
      </div>
      <div class="form-label" style="margin-top:4px">参加選手と杯数（食べたごはんの杯数を入力）</div>
      ${list.length === 0 ? '<div style="font-size:12.5px;color:var(--c-muted)">対象カテゴリーの選手が登録されていません（選手・スタッフ画面で登録してください）</div>' : `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px">
        ${list.map(p => `
          <label style="display:flex;align-items:center;gap:6px;background:var(--c-surface2,rgba(0,0,0,.04));border-radius:8px;padding:7px 10px;font-size:13px">
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escEmg(p.name)}</span>
            <input type="number" min="0" step="0.5" class="form-input" style="width:58px;padding:4px 6px;font-size:13px" id="sk-cup-${escEmg(p.id)}" value="${cups[p.id] != null ? cups[p.id] : ''}" placeholder="杯">
          </label>
        `).join('')}
      </div>`}
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn btn-primary" style="flex:1" onclick="saveShokudoSession()">${target ? '💾 更新する' : '＋ 記録する'}</button>
        ${target ? '<button class="btn btn-secondary" onclick="cancelShokudoEdit()">キャンセル</button>' : ''}
      </div>
    </div>
    <div class="form-group" style="margin-top:18px">
      <div class="form-label">📋 記録一覧（新しい順）</div>
      ${shokudoSessions.length === 0 ? '<div style="font-size:12.5px;color:var(--c-muted)">まだ記録がありません</div>' : `
      <div>
        ${[...shokudoSessions].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 30).map(s => {
          const n = Object.keys(s.cups || {}).length;
          const total = Object.values(s.cups || {}).reduce((a, b) => a + (+b || 0), 0);
          return `<div style="display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid var(--c-border,rgba(0,0,0,.08));font-size:13px">
            <b style="min-width:86px">${escEmg(s.date || '')}</b>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--c-text2)">${escEmg(s.menu || '（メニュー未記入）')}</span>
            <span style="white-space:nowrap">${n}名 / ${total}杯</span>
            <button class="btn btn-secondary btn-sm" onclick="editShokudoSession('${escEmg(s.id)}')">編集</button>
            <button class="btn btn-secondary btn-sm" onclick="deleteShokudoSession('${escEmg(s.id)}')">🗑</button>
          </div>`;
        }).join('')}
      </div>`}
    </div>`;
}
function saveShokudoSession() {
  const date = (document.getElementById('sk-date')?.value || '').trim();
  const menu = (document.getElementById('sk-menu')?.value || '').trim();
  if (!date) { showToast('日付を入力してください', 'error'); return; }
  const cups = {};
  shokudoPlayers().forEach(p => {
    const v = parseFloat(document.getElementById(`sk-cup-${p.id}`)?.value);
    if (!isNaN(v) && v > 0) cups[p.id] = v;
  });
  if (Object.keys(cups).length === 0) { showToast('参加選手の杯数を1人以上入力してください', 'error'); return; }
  if (editingShokudoId) {
    const s = shokudoSessions.find(x => x.id === editingShokudoId);
    if (s) { s.date = date; s.menu = menu; s.cups = cups; }
    editingShokudoId = null;
    showToast('記録を更新しました', 'success');
  } else {
    shokudoSessions.push({ id: Date.now().toString(), date, menu, cups });
    showToast('記録しました', 'success');
  }
  saveLocal();
  renderShokudoInput();
}
function editShokudoSession(id) { editingShokudoId = id; renderShokudoInput(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function cancelShokudoEdit() { editingShokudoId = null; renderShokudoInput(); }
function deleteShokudoSession(id) {
  const s = shokudoSessions.find(x => x.id === id);
  if (!s) return;
  if (!confirm(`${s.date} の記録を削除しますか？`)) return;
  shokudoSessions = shokudoSessions.filter(x => x.id !== id);
  if (editingShokudoId === id) editingShokudoId = null;
  saveLocal();
  renderShokudoInput();
  showToast('削除しました', 'success');
}

// --- 出席・請求タブ ---
function shokudoMonths() {
  const set = new Set(shokudoSessions.map(s => (s.date || '').slice(0, 7)).filter(Boolean));
  return [...set].sort().reverse();
}
function renderShokudoBilling() {
  const el = document.getElementById('shokudo-pane-billing');
  if (!el) return;
  const months = shokudoMonths();
  if (months.length === 0) { el.innerHTML = '<div style="font-size:12.5px;color:var(--c-muted)">まだ記録がありません</div>'; return; }
  const sel = el.querySelector('#sk-month')?.value;
  const month = months.includes(sel) ? sel : months[0];
  const sessions = shokudoSessions.filter(s => (s.date || '').startsWith(month)).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const price = shokudoPrice();
  const rows = shokudoPlayers().map(p => {
    let attended = 0, cups = 0;
    sessions.forEach(s => { const c = (s.cups || {})[p.id]; if (c != null && c > 0) { attended++; cups += +c; } });
    return { p, attended, cups, amount: attended * price };
  }).filter(r => r.attended > 0 || true);
  const totalAmount = rows.reduce((a, r) => a + r.amount, 0);
  el.innerHTML = `
    <div class="form-group">
      <label class="form-label">対象月</label>
      <select class="form-select" id="sk-month" onchange="renderShokudoBilling()">
        ${months.map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>${m.replace('-', '年')}月</option>`).join('')}
      </select>
    </div>
    <div style="font-size:12.5px;color:var(--c-muted);margin-bottom:8px">開催 ${sessions.length}回 ／ 1食 ${price.toLocaleString()}円</div>
    <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead><tr style="border-bottom:2px solid var(--c-border,rgba(0,0,0,.15));text-align:left">
          <th style="padding:7px 6px">選手</th><th style="padding:7px 6px;text-align:center">参加</th><th style="padding:7px 6px;text-align:center">杯数</th><th style="padding:7px 6px;text-align:right">請求額</th>
        </tr></thead>
        <tbody>
          ${rows.map(r => `<tr style="border-bottom:1px solid var(--c-border,rgba(0,0,0,.07))">
            <td style="padding:7px 6px">${escEmg(r.p.name)}</td>
            <td style="padding:7px 6px;text-align:center">${r.attended}回</td>
            <td style="padding:7px 6px;text-align:center">${r.cups}杯</td>
            <td style="padding:7px 6px;text-align:right;font-weight:700">${r.amount.toLocaleString()}円</td>
          </tr>`).join('')}
        </tbody>
        <tfoot><tr style="border-top:2px solid var(--c-border,rgba(0,0,0,.15))">
          <td style="padding:8px 6px;font-weight:700">合計</td><td></td><td></td>
          <td style="padding:8px 6px;text-align:right;font-weight:700">${totalAmount.toLocaleString()}円</td>
        </tr></tfoot>
      </table>
    </div>`;
}

// --- ランキングタブ ---
function renderShokudoRank() {
  const el = document.getElementById('shokudo-pane-rank');
  if (!el) return;
  const stats = {};
  shokudoSessions.forEach(s => {
    Object.entries(s.cups || {}).forEach(([pid, c]) => {
      if (!stats[pid]) stats[pid] = { count: 0, cups: 0 };
      if (+c > 0) { stats[pid].count++; stats[pid].cups += +c; }
    });
  });
  const metric = shokudoRankMetric;
  const rows = Object.entries(stats)
    .map(([pid, st]) => ({ name: skPlayerName(pid), ...st }))
    .sort((a, b) => metric === 'cups' ? (b.cups - a.cups) : (b.count - a.count));
  el.innerHTML = `
    <div class="form-group">
      <label class="form-label">集計項目（全期間）</label>
      <select class="form-select" onchange="shokudoRankMetric=this.value;renderShokudoRank()">
        <option value="count" ${metric === 'count' ? 'selected' : ''}>参加回数</option>
        <option value="cups" ${metric === 'cups' ? 'selected' : ''}>ごはん杯数</option>
      </select>
    </div>
    ${rows.length === 0 ? '<div style="font-size:12.5px;color:var(--c-muted)">まだ記録がありません</div>' : rows.map((r, i) => `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 6px;border-bottom:1px solid var(--c-border,rgba(0,0,0,.07));font-size:14px">
        <b style="width:34px;font-size:16px">${i < 3 ? ['🥇', '🥈', '🥉'][i] : (i + 1) + '位'}</b>
        <span style="flex:1">${escEmg(r.name)}</span>
        <b>${metric === 'cups' ? r.cups + '杯' : r.count + '回'}</b>
        <span style="color:var(--c-muted);font-size:12px">${metric === 'cups' ? r.count + '回' : r.cups + '杯'}</span>
      </div>`).join('')}`;
}

// --- BMIタブ ---
const SHOKUDO_BMI_TARGET    = { U13: 19.5, U14: 20.5, U15: 21.0 };
const SHOKUDO_BMI_TARGET_GK = { U13: 20.5, U14: 21.5, U15: 21.5 };
function skBmiTarget(p) {
  if (!p) return null;
  const cat = skCategoryOf(p);
  const t = skIsGK(p) ? SHOKUDO_BMI_TARGET_GK[cat] : SHOKUDO_BMI_TARGET[cat];
  return t || null;
}
function renderShokudoBmiPane() {
  const el = document.getElementById('shokudo-pane-bmi');
  if (!el) return;
  const list = shokudoPlayers();
  const detailSel = el.querySelector('#sk-bmi-detail')?.value || '';
  const latest = {};
  [...shokudoBmi].sort((a, b) => (a.date || '').localeCompare(b.date || '')).forEach(r => { latest[r.playerId] = r; });
  el.innerHTML = `
    <div class="form-group">
      <div class="form-label">📏 BMI計測を記録</div>
      <div class="form-row-2">
        <div class="form-group"><label class="form-label">選手</label>
          <select class="form-select" id="sk-bmi-player">${list.map(p => `<option value="${escEmg(p.id)}">${escEmg(p.name)}（${escEmg(skCategoryOf(p) || '')}）</option>`).join('')}</select></div>
        <div class="form-group"><label class="form-label">計測日</label><input class="form-input" type="date" id="sk-bmi-date" value="${new Date().toISOString().split('T')[0]}"></div>
      </div>
      <div class="form-row-2">
        <div class="form-group"><label class="form-label">身長（cm）</label><input class="form-input" type="number" step="0.1" id="sk-bmi-h" placeholder="160.5"></div>
        <div class="form-group"><label class="form-label">体重（kg）</label><input class="form-input" type="number" step="0.1" id="sk-bmi-w" placeholder="48.2"></div>
      </div>
      <button class="btn btn-primary btn-full" onclick="addShokudoBmi()">＋ 記録する</button>
    </div>
    <div class="form-group" style="margin-top:18px">
      <div class="form-label">📋 最新BMI一覧（目標＝カテゴリー別基準値）</div>
      <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead><tr style="border-bottom:2px solid var(--c-border,rgba(0,0,0,.15));text-align:left">
          <th style="padding:7px 6px">選手</th><th style="padding:7px 6px;text-align:center">最新BMI</th><th style="padding:7px 6px;text-align:center">目標</th><th style="padding:7px 6px;text-align:center">判定</th><th style="padding:7px 6px">計測日</th>
        </tr></thead>
        <tbody>
        ${list.map(p => {
          const r = latest[p.id];
          const t = skBmiTarget(p);
          const ok = r && t && r.bmi >= t;
          return `<tr style="border-bottom:1px solid var(--c-border,rgba(0,0,0,.07))">
            <td style="padding:7px 6px">${escEmg(p.name)}</td>
            <td style="padding:7px 6px;text-align:center;font-weight:700">${r ? r.bmi.toFixed(1) : '−'}</td>
            <td style="padding:7px 6px;text-align:center">${t != null ? t.toFixed(1) : '−'}</td>
            <td style="padding:7px 6px;text-align:center">${r && t ? (ok ? '<span style="color:var(--c-green,#16a34a);font-weight:700">達成</span>' : `<span style="color:#d97706;font-weight:700">あと${(t - r.bmi).toFixed(1)}</span>`) : '−'}</td>
            <td style="padding:7px 6px;color:var(--c-muted)">${r ? escEmg(r.date || '') : '−'}</td>
          </tr>`;
        }).join('')}
        </tbody>
      </table>
      </div>
    </div>
    <div class="form-group" style="margin-top:18px">
      <div class="form-label">📊 選手別の推移</div>
      <select class="form-select" id="sk-bmi-detail" onchange="renderShokudoBmiPane()">
        <option value="">-- 選手を選択 --</option>
        ${list.map(p => `<option value="${escEmg(p.id)}" ${detailSel === p.id ? 'selected' : ''}>${escEmg(p.name)}</option>`).join('')}
      </select>
      <div style="margin-top:10px">
      ${detailSel ? ([...shokudoBmi].filter(r => r.playerId === detailSel).sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(r => `
        <div style="display:flex;gap:12px;align-items:center;padding:8px 4px;border-bottom:1px solid var(--c-border,rgba(0,0,0,.07));font-size:13px">
          <b style="min-width:86px">${escEmg(r.date || '')}</b>
          <span>身長 ${r.height}cm ／ 体重 ${r.weight}kg</span>
          <b style="margin-left:auto">BMI ${r.bmi.toFixed(1)}</b>
          <button class="btn btn-secondary btn-sm" onclick="deleteShokudoBmi('${escEmg(r.id)}')">🗑</button>
        </div>`).join('') || '<div style="font-size:12.5px;color:var(--c-muted)">記録がありません</div>') : ''}
      </div>
    </div>`;
}
function addShokudoBmi() {
  const pid = document.getElementById('sk-bmi-player')?.value;
  const date = document.getElementById('sk-bmi-date')?.value;
  const h = parseFloat(document.getElementById('sk-bmi-h')?.value);
  const w = parseFloat(document.getElementById('sk-bmi-w')?.value);
  if (!pid || !date) { showToast('選手と計測日を入力してください', 'error'); return; }
  if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) { showToast('身長・体重を正しく入力してください', 'error'); return; }
  const bmi = w / Math.pow(h / 100, 2);
  shokudoBmi.push({ id: Date.now().toString(), playerId: pid, date, height: h, weight: w, bmi: Math.round(bmi * 10) / 10 });
  saveLocal();
  renderShokudoBmiPane();
  showToast(`記録しました（BMI ${bmi.toFixed(1)}）`, 'success');
}
function deleteShokudoBmi(id) {
  if (!confirm('このBMI記録を削除しますか？')) return;
  shokudoBmi = shokudoBmi.filter(r => r.id !== id);
  saveLocal();
  renderShokudoBmiPane();
}

// ===== INIT =====
// ----- CSV共通ヘルパー -----
// BOM付きUTF-8のCSVをダウンロードする（選手/対戦相手テンプレDL・アンケート結果CSVと同じ生成方式を共通化）
function downloadCsv(filename, rows) {
  const csv = rows.map(row => row.map(c => `"${String(c == null ? '' : c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ----- クラブスタッツ：集計 -----
// 非公開試合（result.publish===false）は除外する。HP側の得点ランキング（matches.html）と同じ扱い
function statsTargetMatches() {
  return matches.filter(m => m.result && m.result.publish !== false && m.result.myScore != null && m.result.oppScore != null);
}

function summarizeGroup(list) {
  let win = 0, draw = 0, lose = 0, gf = 0, ga = 0;
  list.forEach(m => {
    const my = m.result.myScore, op = m.result.oppScore;
    gf += my; ga += op;
    // PK戦で決着した試合は勝敗としてカウントする（引き分け扱いにしない）
    const outcome = matchOutcomeCode(m.result);
    if (outcome === 'WIN') win++; else if (outcome === 'LOSS') lose++; else draw++;
  });
  const played = list.length;
  const rate = played ? Math.round((win / played) * 100) : 0;
  return { played, win, draw, lose, gf, ga, diff: gf - ga, rate };
}

// 大会別サマリー：大会マスターに登録が無い試合は「未登録」としてまとめる
function computeCompetitionStats() {
  const list = statsTargetMatches();
  const groups = {};
  list.forEach(m => {
    const key = (m.competition || '').trim() || '（大会名未登録）';
    if (!groups[key]) groups[key] = [];
    groups[key].push(m);
  });
  return Object.keys(groups)
    .map(name => ({ name, ...summarizeGroup(groups[name]) }))
    .sort((a, b) => b.played - a.played);
}

function computeCategoryStats() {
  const list = statsTargetMatches();
  const groups = {};
  list.forEach(m => {
    const key = m.category || '（カテゴリー未設定）';
    if (!groups[key]) groups[key] = [];
    groups[key].push(m);
  });
  const order = ['U15','U14','U13','U12','U11','U10','U9','U8'];
  return Object.keys(groups)
    .map(name => ({ name, ...summarizeGroup(groups[name]) }))
    .sort((a, b) => {
      const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
}

// 得点・アシストランキング：全選手を集計（HP側は各カテゴリー1名のみだが、Planner側はコーチ専用なので全員出す）
function computeScorerStats() {
  const list = statsTargetMatches();
  const goals = {}, assists = {};
  list.forEach(m => {
    const arr = m.result.goals;
    if (!Array.isArray(arr)) return;
    arr.forEach(g => {
      const scorer = (g.scorer || '').trim();
      if (scorer) goals[scorer] = (goals[scorer] || 0) + 1;
      const assist = (g.assist || '').trim();
      if (assist) assists[assist] = (assists[assist] || 0) + 1;
    });
  });
  const names = new Set([...Object.keys(goals), ...Object.keys(assists)]);
  return [...names]
    .map(name => ({ name, goals: goals[name] || 0, assists: assists[name] || 0 }))
    .sort((a, b) => (b.goals - a.goals) || (b.assists - a.assists));
}

// ----- クラブスタッツ：描画 -----
function renderStatsPage() {
  document.querySelectorAll('#stats-tab-bar .tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sttab === statsTab);
  });
  ['competition', 'category', 'scorer'].forEach(t => {
    const pane = document.getElementById(`stats-pane-${t}`);
    if (pane) pane.style.display = (t === statsTab) ? '' : 'none';
  });
  if (statsTab === 'competition') renderStatsCompetitionPane();
  if (statsTab === 'category')    renderStatsCategoryPane();
  if (statsTab === 'scorer')      renderStatsScorerPane();
}
function setStatsTab(tab) {
  statsTab = tab;
  renderStatsPage();
}

function statSummaryCardsHtml(rows) {
  if (rows.length === 0) {
    return `<div class="empty-state"><div class="empty-icon">📊</div><div class="empty-title">まだ結果が登録されている試合がありません</div></div>`;
  }
  return `<div class="stat-summary-grid">` + rows.map(r => `
    <div class="stat-summary-card">
      <div class="stat-summary-name">${r.name}</div>
      <div class="stat-summary-rate">${r.rate}<span class="stat-summary-rate-unit">%</span></div>
      <div class="stat-summary-wdl">
        <span class="stat-w">${r.win}勝</span><span class="stat-d">${r.draw}分</span><span class="stat-l">${r.lose}敗</span>
      </div>
      <div class="stat-summary-sub">${r.played}試合 / 得失点 ${r.gf}-${r.ga}（${r.diff >= 0 ? '+' : ''}${r.diff}）</div>
    </div>
  `).join('') + `</div>`;
}

function renderStatsCompetitionPane() {
  const el = document.getElementById('stats-pane-competition');
  if (!el) return;
  el.innerHTML = statSummaryCardsHtml(computeCompetitionStats());
}
function renderStatsCategoryPane() {
  const el = document.getElementById('stats-pane-category');
  if (!el) return;
  el.innerHTML = statSummaryCardsHtml(computeCategoryStats());
}
function renderStatsScorerPane() {
  const el = document.getElementById('stats-pane-scorer');
  if (!el) return;
  const rows = computeScorerStats();
  if (rows.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">⚽</div><div class="empty-title">まだ得点記録がありません</div></div>`;
    return;
  }
  const medal = i => i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`;
  el.innerHTML = `
    <table class="rank-table">
      <thead><tr><th></th><th>選手名</th><th>得点</th><th>アシスト</th></tr></thead>
      <tbody>
        ${rows.map((r, i) => `
          <tr class="${i < 3 ? 'rank-row-top' : ''}">
            <td class="rank-medal">${medal(i)}</td>
            <td>${r.name}</td>
            <td class="rank-num">${r.goals}</td>
            <td class="rank-num">${r.assists}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function exportStatsCsv() {
  if (statsTab === 'competition') {
    const rows = computeCompetitionStats();
    downloadCsv('大会別サマリー.csv', [
      ['大会名', '試合数', '勝', '分', '敗', '勝率(%)', '得点', '失点', '得失点差'],
      ...rows.map(r => [r.name, r.played, r.win, r.draw, r.lose, r.rate, r.gf, r.ga, r.diff]),
    ]);
  } else if (statsTab === 'category') {
    const rows = computeCategoryStats();
    downloadCsv('カテゴリー別サマリー.csv', [
      ['カテゴリー', '試合数', '勝', '分', '敗', '勝率(%)', '得点', '失点', '得失点差'],
      ...rows.map(r => [r.name, r.played, r.win, r.draw, r.lose, r.rate, r.gf, r.ga, r.diff]),
    ]);
  } else {
    const rows = computeScorerStats();
    downloadCsv('得点・アシストランキング.csv', [
      ['順位', '選手名', '得点', 'アシスト'],
      ...rows.map((r, i) => [i + 1, r.name, r.goals, r.assists]),
    ]);
  }
}

function initApp() {
  // サポート用: URLに ?resetLocal=1 を付けて開くと、この端末のこのクラブの
  // ローカルデータ(選手・試合・投稿等)を全消去してから起動する。
  // ログイン情報・シークレットは消さない。クラウドのデータには触らない。
  if (location.search.indexOf('resetLocal=1') >= 0) {
    const p = getLocalPrefix();
    Object.keys(localStorage).filter(k => k.indexOf(p) === 0).forEach(k => localStorage.removeItem(k));
    location.replace(location.pathname);
    return;
  }

  loadLocal();
  bindEvents();
  bindPhotoDrop();

  // Apply settings to UI (always from mp-config.js)
  const s = getSettings();
  document.getElementById('header-club-name').textContent = s.clubName || 'クラブ名未設定';
  document.getElementById('sidebar-club-name').textContent = s.clubName || '---';
  document.getElementById('hdr-avatar').textContent = (s.clubName||'?')[0];
  document.getElementById('sidebar-avatar').textContent = (s.clubName||'?')[0];
  const subEl = document.getElementById('sidebar-club-sub');
  if (subEl) subEl.textContent = s.clubId || '';

  // 食堂管理：mp-config に shokudo 設定があるクラブだけ表示
  if (isShokudoEnabled()) {
    document.querySelectorAll('.shokudo-nav-label').forEach(el => { el.textContent = shokudoName(); });
  } else {
    document.querySelectorAll('[data-nav="page-shokudo"]').forEach(el => { el.style.display = 'none'; });
  }

  // クラブスタッツ・大会マスター：mp-config に stats: { enabled: true } があるクラブ（プレミアム）だけ表示
  if (!isStatsEnabled()) {
    document.querySelectorAll('[data-nav="page-stats"], [data-nav="page-competitions"]').forEach(el => { el.style.display = 'none'; });
  }
  renderCompetitionDatalist();

  // 使わない機能をメニューから隠す（mp-config: hideFeatures: ['emergency','survey'] など）
  // 機能・データは残したまま非表示にするだけ
  {
    const hideMap = { emergency: 'page-emergency', survey: 'page-survey' };
    const hf = (typeof MP_CONFIG !== 'undefined' && Array.isArray(MP_CONFIG.hideFeatures)) ? MP_CONFIG.hideFeatures : [];
    hf.forEach(k => {
      const pg = hideMap[k];
      if (pg) document.querySelectorAll(`[data-nav="${pg}"]`).forEach(el => { el.style.display = 'none'; });
    });
    // 緊急連絡を隠すクラブは、設定画面のGmail自動送信(GAS)欄も不要なので隠す
    if (hf.includes('emergency')) {
      const gasGroup = document.getElementById('settings-gas-group');
      if (gasGroup) gasGroup.style.display = 'none';
    }
  }

  // 試合管理を使わないクラブ向け（mp-config: hideMatchManagement: true）
  // メニューから隠すだけで機能・データは残す。結果登録はスケジュール起点でできる
  if (typeof MP_CONFIG !== 'undefined' && MP_CONFIG.hideMatchManagement) {
    document.querySelectorAll('[data-nav="page-matches"]').forEach(el => { el.style.display = 'none'; });
    const bnav = document.querySelector('.bnav-item[data-bnav="page-matches"]');
    if (bnav) {
      bnav.dataset.bnav = 'page-result-entry';
      bnav.innerHTML = '<span class="bnav-icon">🏆</span><span class="bnav-label">試合結果</span>';
      bottomNavPages.push('page-result-entry');
    }
  }

  // レスキューモード: ?rescue=1 で開くと、クラウドと一切同期しない（読み込みも保存もしない）。
  // 端末に残っているローカルデータをそのまま閲覧できる（データ復旧用）
  if (location.search.indexOf('rescue=1') >= 0) {
    setSyncIcon('🔒');
    showToast('レスキューモード: クラウド同期を停止中（この端末のデータを表示しています）', 'info');
    showPage('page-dashboard');
    return;
  }

  // Auto-load from cloud if configured
  if (isCloudConfigured(s)) {
    loadFromCloud().catch(() => {});
    setInterval(autoSync, 60000); // 60秒ごとにバックグラウンド同期
  } else {
    setTimeout(() => showToast('⚙️ 設定画面で Firebase URL とシークレットを入力してください', 'info'), 800);
  }

  showPage('page-dashboard');
}

initApp();
