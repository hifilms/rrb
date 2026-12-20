const ICONS = {
  back: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  bookmarkFilled: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  prev: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  next: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  testCard: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  subCard: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  score: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`
};

const OPTION_LETTERS = ["A", "B", "C", "D"];
const STORAGE_KEY = "mcq_pwa_bookmarks_v1";
const SESSION_STATE_KEY = "mcq_pwa_active_session_v1";
const SESSION_TITLES_KEY = "mcq_pwa_session_titles_v1";
const WINDOW_NAME_PREFIX = "MCQ_PWA_SESSION::";

const memoryTitleCache = {};
let navDepth = 0;

const state = {
  page: "home", // "home" | "list" | "mcq"
  currentCategoryId: null,
  currentSubcategoryId: null,
  listMode: "sets", // "subcategories" | "sets"
  currentSet: null,
  isBookmarkMode: false,
  questions: [],
  currentIndex: 0,
  selectedAnswers: {},
  revealedAnswers: {},
  optionOrders: []
};

function getCategoryById(id) {
  return APP_CONFIG.categories.find((c) => c.id === id) || null;
}

function getSubcategoryById(category, subId) {
  if (!category || !Array.isArray(category.subcategories)) return null;
  return category.subcategories.find((s) => s.id === subId) || null;
}

function hasSubcategories(category) {
  return Array.isArray(category?.subcategories) && category.subcategories.length > 0;
}

function getTargetFolder(categoryId, subcategoryId) {
  const cat = getCategoryById(categoryId);
  if (!cat) return categoryId;
  if (subcategoryId) {
    const sub = getSubcategoryById(cat, subcategoryId);
    if (sub) {
      return sub.folder || sub.path || `${cat.id}/${sub.id}`;
    }
  }
  return cat.folder || cat.path || cat.id;
}

function getTargetTotalSets(categoryId, subcategoryId) {
  const cat = getCategoryById(categoryId);
  if (!cat) return 0;
  if (subcategoryId) {
    const sub = getSubcategoryById(cat, subcategoryId);
    return sub ? Number(sub.totalSets) || 0 : 0;
  }
  return Number(cat.totalSets) || 0;
}

function writeSessionBackup(rawString) {
  try {
    if (rawString) {
      sessionStorage.setItem(SESSION_STATE_KEY, rawString);
      window.name = WINDOW_NAME_PREFIX + rawString;
    } else {
      sessionStorage.removeItem(SESSION_STATE_KEY);
      if (typeof window.name === "string" && window.name.startsWith(WINDOW_NAME_PREFIX)) {
        window.name = "";
      }
    }
  } catch {
    // Ignore storage restrictions
  }
}

function readSessionBackup() {
  try {
    const fromSession = sessionStorage.getItem(SESSION_STATE_KEY);
    if (fromSession) return fromSession;
  } catch {
    // Ignore storage restrictions
  }

  try {
    if (typeof window.name === "string" && window.name.startsWith(WINDOW_NAME_PREFIX)) {
      return window.name.slice(WINDOW_NAME_PREFIX.length);
    }
  } catch {
    // Ignore window.name restrictions
  }

  return null;
}

function getSessionTitlesMap() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_TITLES_KEY)) || {};
  } catch {
    return {};
  }
}

function getTitleCacheKey(folder, setNumber) {
  return `${folder}::${setNumber}`;
}

function setSessionTitle(folder, setNumber, title) {
  const key = getTitleCacheKey(folder, setNumber);
  memoryTitleCache[key] = title;
  try {
    const map = getSessionTitlesMap();
    map[key] = title;
    sessionStorage.setItem(SESSION_TITLES_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues
  }
}

function getCachedSetTitle(folder, setNumber) {
  const key = getTitleCacheKey(folder, setNumber);
  if (memoryTitleCache[key]) return memoryTitleCache[key];
  const map = getSessionTitlesMap();
  if (map[key]) {
    memoryTitleCache[key] = map[key];
    return map[key];
  }
  return null;
}

function saveSessionState() {
  if (state.page !== "mcq") {
    writeSessionBackup(null);
    return;
  }
  const payload = {
    page: state.page,
    currentCategoryId: state.currentCategoryId,
    currentSubcategoryId: state.currentSubcategoryId,
    currentSet: state.currentSet,
    isBookmarkMode: state.isBookmarkMode,
    currentIndex: state.currentIndex,
    selectedAnswers: state.selectedAnswers,
    revealedAnswers: state.revealedAnswers,
    optionOrders: state.optionOrders
  };
  writeSessionBackup(JSON.stringify(payload));
}

function clearSessionState() {
  writeSessionBackup(null);
}

function pushRoute(view, extra = {}) {
  navDepth++;
  const routeObj = {
    mcqApp: true,
    depth: navDepth,
    view,
    categoryId: extra.categoryId ?? state.currentCategoryId,
    subcategoryId: extra.subcategoryId ?? state.currentSubcategoryId,
    listMode: extra.listMode ?? state.listMode,
    setNumber: extra.setNumber ?? state.currentSet,
    isBookmarkMode: extra.isBookmarkMode ?? state.isBookmarkMode
  };
  history.pushState(routeObj, "", "");
}

function replaceRoute(view, extra = {}) {
  const routeObj = {
    mcqApp: true,
    depth: navDepth,
    view,
    categoryId: extra.categoryId ?? state.currentCategoryId,
    subcategoryId: extra.subcategoryId ?? state.currentSubcategoryId,
    listMode: extra.listMode ?? state.listMode,
    setNumber: extra.setNumber ?? state.currentSet,
    isBookmarkMode: extra.isBookmarkMode ?? state.isBookmarkMode
  };
  history.replaceState(routeObj, "", "");
}

function getBookmarksMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveBookmarksMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues
  }
}

// Bookmarks always stay under the parent/main category
function isBookmarked(mainCategoryId, uid) {
  const list = getBookmarksMap()[mainCategoryId] || [];
  return list.some((item) => item.uid === uid);
}

function toggleBookmark(mainCategoryId, questionObj) {
  const map = getBookmarksMap();
  const list = map[mainCategoryId] || [];
  const exists = list.some((item) => item.uid === questionObj.uid);

  if (exists) {
    map[mainCategoryId] = list.filter((item) => item.uid !== questionObj.uid);
  } else {
    list.push({
      ...questionObj,
      categoryId: mainCategoryId
    });
    map[mainCategoryId] = list;
  }

  saveBookmarksMap(map);
  renderHomeBookmarks();

  if (state.isBookmarkMode && exists) {
    state.questions = map[mainCategoryId] || [];
    if (state.questions.length === 0) {
      triggerUnifiedBack();
      return;
    }
    if (state.currentIndex >= state.questions.length) {
      state.currentIndex = state.questions.length - 1;
    }
    saveSessionState();
    renderMcqPage();
  }
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  closePaletteDrawer();
  window.scrollTo(0, 0);
}

function renderMath(el) {
  if (!el || typeof renderMathInElement !== "function") return;
  renderMathInElement(el, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false
  });
}

function formatStepContent(rawText) {
  if (!rawText) return "";
  const parts = String(rawText)
    .split(/<br\s*\/?>/i)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return `<div class="step-line">${rawText}</div>`;
  }

  return parts.map((line) => `<div class="step-line">${line}</div>`).join("");
}

function initStaticIcons() {
  document.title = APP_CONFIG.appName;
  document.getElementById("home-logo").innerHTML = APP_CONFIG.brandSvg;
  document.getElementById("home-title").textContent = APP_CONFIG.appName;
  document.getElementById("list-back-btn").innerHTML = ICONS.back;
  document.getElementById("mcq-back-btn").innerHTML = ICONS.back;
  document.getElementById("palette-toggle-btn").innerHTML = ICONS.palette;
  document.getElementById("palette-close-btn").innerHTML = ICONS.close;
}

function prefetchFolderTitles(folder, totalSets) {
  const count = Number(totalSets) || 0;
  for (let i = count; i >= 1; i--) {
    if (!getCachedSetTitle(folder, i)) {
      readSetTitle(folder, i);
    }
  }
}

function prefetchCategoryTitles(category) {
  if (hasSubcategories(category)) {
    category.subcategories.forEach((sub) => {
      const folder = sub.folder || sub.path || `${category.id}/${sub.id}`;
      prefetchFolderTitles(folder, sub.totalSets);
    });
  } else {
    const folder = category.folder || category.path || category.id;
    prefetchFolderTitles(folder, category.totalSets);
  }
}

function renderHomeView() {
  state.page = "home";
  state.currentCategoryId = null;
  state.currentSubcategoryId = null;
  state.currentSet = null;
  state.isBookmarkMode = false;
  clearSessionState();

  const grid = document.getElementById("category-grid");
  grid.innerHTML = "";

  APP_CONFIG.categories.forEach((cat) => {
    const metaText = hasSubcategories(cat)
      ? `${cat.subcategories.length} Topics`
      : `${cat.totalSets} Sets`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-card";
    btn.innerHTML = `
      <span class="nav-card-icon">${cat.icon}</span>
      <div>
        <div class="nav-card-title">${cat.title}</div>
        <div class="nav-card-meta">${metaText}</div>
      </div>
    `;

    btn.addEventListener("click", () => {
      if (hasSubcategories(cat)) {
        pushRoute("list", {
          categoryId: cat.id,
          subcategoryId: null,
          listMode: "subcategories",
          setNumber: null,
          isBookmarkMode: false
        });
        renderSubcategoryListView(cat);
      } else {
        pushRoute("list", {
          categoryId: cat.id,
          subcategoryId: null,
          listMode: "sets",
          setNumber: null,
          isBookmarkMode: false
        });
        renderSetsListView(cat, null);
      }
    });

    grid.appendChild(btn);
  });

  renderHomeBookmarks();
  showPage("home-page");

  APP_CONFIG.categories.forEach((cat) => prefetchCategoryTitles(cat));
}

function renderHomeBookmarks() {
  const section = document.getElementById("bookmark-section");
  const grid = document.getElementById("bookmark-grid");
  const map = getBookmarksMap();

  grid.innerHTML = "";
  let visibleCount = 0;

  APP_CONFIG.categories.forEach((cat) => {
    const items = map[cat.id] || [];
    if (items.length > 0) {
      visibleCount++;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-card";
      btn.innerHTML = `
        <span class="nav-card-icon">${ICONS.bookmarkFilled}</span>
        <div>
          <div class="nav-card-title">${cat.title} Bookmarks</div>
          <div class="nav-card-meta">${items.length} Saved</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        pushRoute("mcq", {
          categoryId: cat.id,
          subcategoryId: null,
          setNumber: null,
          isBookmarkMode: true
        });
        renderBookmarkMcqView(cat);
      });
      grid.appendChild(btn);
    }
  });

  section.classList.toggle("hidden", visibleCount === 0);
}

function readSetTitle(folder, setNumber) {
  const cached = getCachedSetTitle(folder, setNumber);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve) => {
    const fallback = `Mock Test ${setNumber}`;
    const prevTitle = window.MCQ_SET_TITLE;
    const prevData = window.MCQ_DATA;

    const probeScript = document.createElement("script");
    probeScript.src = `data/${folder}/${setNumber}.js`;

    probeScript.onload = () => {
      const title =
        typeof window.MCQ_SET_TITLE === "string" && window.MCQ_SET_TITLE.trim()
          ? window.MCQ_SET_TITLE.trim()
          : fallback;
      window.MCQ_SET_TITLE = prevTitle;
      window.MCQ_DATA = prevData;
      probeScript.remove();
      setSessionTitle(folder, setNumber, title);
      resolve(title);
    };

    probeScript.onerror = () => {
      window.MCQ_SET_TITLE = prevTitle;
      window.MCQ_DATA = prevData;
      probeScript.remove();
      setSessionTitle(folder, setNumber, fallback);
      resolve(fallback);
    };

    document.body.appendChild(probeScript);
  });
}

function renderSubcategoryListView(category) {
  if (!category) {
    renderHomeView();
    return;
  }

  state.page = "list";
  state.currentCategoryId = category.id;
  state.currentSubcategoryId = null;
  state.listMode = "subcategories";
  state.currentSet = null;
  state.isBookmarkMode = false;
  clearSessionState();

  document.getElementById("list-title").textContent = category.title;

  const listGrid = document.getElementById("test-list-grid");
  listGrid.innerHTML = "";

  (category.subcategories || []).forEach((sub) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-card";
    btn.innerHTML = `
      <span class="nav-card-icon">${sub.icon || ICONS.subCard}</span>
      <div>
        <div class="nav-card-title">${sub.title}</div>
        <div class="nav-card-meta">${sub.totalSets || 0} Sets</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      pushRoute("list", {
        categoryId: category.id,
        subcategoryId: sub.id,
        listMode: "sets",
        setNumber: null,
        isBookmarkMode: false
      });
      renderSetsListView(category, sub.id);
    });
    listGrid.appendChild(btn);
  });

  showPage("list-page");
}

async function renderSetsListView(category, subcategoryId = null) {
  if (!category) {
    renderHomeView();
    return;
  }

  const sub = subcategoryId ? getSubcategoryById(category, subcategoryId) : null;
  const folder = getTargetFolder(category.id, subcategoryId);
  const totalSets = getTargetTotalSets(category.id, subcategoryId);

  state.page = "list";
  state.currentCategoryId = category.id;
  state.currentSubcategoryId = sub ? sub.id : null;
  state.listMode = "sets";
  state.currentSet = null;
  state.isBookmarkMode = false;
  clearSessionState();

  document.getElementById("list-title").textContent = sub ? sub.title : category.title;

  const listGrid = document.getElementById("test-list-grid");
  listGrid.innerHTML = "";

  const cards = [];
  for (let i = totalSets; i >= 1; i--) {
    const initialTitle = getCachedSetTitle(folder, i) || `Mock Test ${i}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-card";
    btn.innerHTML = `
      <span class="nav-card-icon">${ICONS.testCard}</span>
      <div>
        <div class="nav-card-title">${initialTitle}</div>
        <div class="nav-card-meta">${sub ? `${category.title} • ${sub.title}` : category.title}</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      pushRoute("mcq", {
        categoryId: category.id,
        subcategoryId: sub ? sub.id : null,
        setNumber: i,
        isBookmarkMode: false
      });
      renderSetMcqView(category, sub ? sub.id : null, i, {}, 0, null);
    });
    listGrid.appendChild(btn);
    cards.push({ index: i, el: btn.querySelector(".nav-card-title") });
  }

  showPage("list-page");

  for (const item of cards) {
    if (!getCachedSetTitle(folder, item.index)) {
      const resolvedTitle = await readSetTitle(folder, item.index);
      if (item.el) item.el.textContent = resolvedTitle;
    }
  }
}

function createShuffledIndices(length) {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function isValidOptionOrder(order, optionCount) {
  if (!Array.isArray(order) || order.length !== optionCount) return false;
  const seen = new Set(order);
  if (seen.size !== optionCount) return false;
  return order.every((i) => Number.isInteger(i) && i >= 0 && i < optionCount);
}

function applyShuffledOptions(questions, restoredOptionOrders = null) {
  const orders = [];
  const mappedQuestions = questions.map((q, idx) => {
    const opts = Array.isArray(q.options) ? q.options : [];
    if (opts.length <= 1) {
      orders.push(opts.map((_, i) => i));
      return q;
    }

    const savedOrder = Array.isArray(restoredOptionOrders) ? restoredOptionOrders[idx] : null;
    const order = isValidOptionOrder(savedOrder, opts.length)
      ? savedOrder
      : createShuffledIndices(opts.length);

    orders.push(order);

    const newOptions = order.map((origIdx) => opts[origIdx]);
    const newAnswer = order.indexOf(q.answer);

    return {
      ...q,
      options: newOptions,
      answer: newAnswer !== -1 ? newAnswer : q.answer
    };
  });

  return { questions: mappedQuestions, optionOrders: orders };
}

function renderSetMcqView(
  category,
  subcategoryId,
  setNumber,
  restoredAnswers = {},
  restoredIndex = 0,
  restoredRevealed = {},
  restoredOptionOrders = null
) {
  if (!category) {
    renderHomeView();
    return;
  }

  const sub = subcategoryId ? getSubcategoryById(category, subcategoryId) : null;
  const folder = getTargetFolder(category.id, sub ? sub.id : null);

  window.MCQ_SET_TITLE = undefined;
  window.MCQ_DATA = undefined;

  const oldScript = document.getElementById("dynamic-mcq-script");
  if (oldScript) oldScript.remove();

  const script = document.createElement("script");
  script.id = "dynamic-mcq-script";
  script.src = `data/${folder}/${setNumber}.js`;

  script.onload = () => {
    const rawList = Array.isArray(window.MCQ_DATA) ? window.MCQ_DATA : [];
    const uidPrefix = sub ? `${category.id}_${sub.id}_${setNumber}` : `${category.id}_${setNumber}`;

    const baseQuestions = rawList.map((q, idx) => ({
      ...q,
      uid: `${uidPrefix}_q${idx + 1}`,
      categoryId: category.id // Always bookmark under parent category
    }));
    const shuffled = applyShuffledOptions(baseQuestions, restoredOptionOrders);

    state.page = "mcq";
    state.currentCategoryId = category.id;
    state.currentSubcategoryId = sub ? sub.id : null;
    state.currentSet = setNumber;
    state.isBookmarkMode = false;
    state.selectedAnswers = restoredAnswers || {};
    state.revealedAnswers = restoredRevealed || {};
    state.questions = shuffled.questions;
    state.optionOrders = shuffled.optionOrders;
    state.currentIndex = Math.min(
      Math.max(0, restoredIndex || 0),
      Math.max(0, state.questions.length - 1)
    );

    const titleText =
      typeof window.MCQ_SET_TITLE === "string" && window.MCQ_SET_TITLE.trim()
        ? window.MCQ_SET_TITLE.trim()
        : getCachedSetTitle(folder, setNumber) || `Mock Test ${setNumber}`;

    setSessionTitle(folder, setNumber, titleText);
    script.remove();

    document.getElementById("mcq-header-title").textContent = titleText;
    saveSessionState();
    renderMcqPage();
    showPage("mcq-page");
  };

  script.onerror = () => {
    script.remove();
    clearSessionState();
    renderHomeView();
  };

  document.body.appendChild(script);
}

function renderBookmarkMcqView(
  category,
  restoredAnswers = {},
  restoredIndex = 0,
  restoredRevealed = {},
  restoredOptionOrders = null
) {
  if (!category) {
    renderHomeView();
    return;
  }

  const items = (getBookmarksMap()[category.id] || []).map((q) => ({
    ...q,
    categoryId: category.id
  }));

  if (!items.length) {
    clearSessionState();
    renderHomeView();
    return;
  }

  const shuffled = applyShuffledOptions(items, restoredOptionOrders);

  state.page = "mcq";
  state.currentCategoryId = category.id;
  state.currentSubcategoryId = null;
  state.currentSet = null;
  state.isBookmarkMode = true;
  state.selectedAnswers = restoredAnswers || {};
  state.revealedAnswers = restoredRevealed || {};
  state.questions = shuffled.questions;
  state.optionOrders = shuffled.optionOrders;
  state.currentIndex = Math.min(
    Math.max(0, restoredIndex || 0),
    Math.max(0, state.questions.length - 1)
  );

  document.getElementById("mcq-header-title").textContent = `${category.title} Bookmarks`;
  saveSessionState();
  renderMcqPage();
  showPage("mcq-page");
}

function calculateLiveScore() {
  let correctCount = 0;
  let wrongCount = 0;

  state.questions.forEach((q, idx) => {
    const chosen = state.selectedAnswers[idx];
    if (chosen !== undefined) {
      if (chosen === q.answer) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }
  });

  const rawScore = correctCount - wrongCount / 3;
  const formattedScore = Number(rawScore.toFixed(2));
  return { correctCount, wrongCount, formattedScore };
}

function renderScoreSummary() {
  const panel = document.getElementById("palette-drawer");
  let summaryEl = document.getElementById("live-score-summary");

  if (!summaryEl) {
    summaryEl = document.createElement("div");
    summaryEl.id = "live-score-summary";
    summaryEl.className = "score-summary-bar";
    const paletteGrid = document.getElementById("palette-grid");
    panel.insertBefore(summaryEl, paletteGrid);
  }

  const { correctCount, wrongCount, formattedScore } = calculateLiveScore();

  summaryEl.innerHTML = `
    <span class="score-pill correct-pill">${ICONS.check}<span>${correctCount}</span></span>
    <span class="score-pill wrong-pill">${ICONS.cross}<span>${wrongCount}</span></span>
    <span class="score-pill net-pill">${ICONS.score}<span>${formattedScore}</span></span>
  `;
}

function renderMcqPage() {
  renderScoreSummary();
  renderPalette();
  renderCurrentQuestion();
}

function renderPalette() {
  const grid = document.getElementById("palette-grid");
  grid.innerHTML = "";

  state.questions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    let cls = "q-num-btn";

    const chosen = state.selectedAnswers[idx];
    if (chosen !== undefined) {
      cls += chosen === q.answer ? " solved-correct" : " solved-wrong";
    }
    if (idx === state.currentIndex) {
      cls += " current";
    }

    btn.className = cls;
    btn.textContent = idx + 1;
    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      saveSessionState();
      renderCurrentQuestion();
      renderPalette();
      closePaletteDrawer();
    });
    grid.appendChild(btn);
  });
}

function renderCurrentQuestion() {
  const card = document.getElementById("mcq-card");
  const q = state.questions[state.currentIndex];

  if (!q) {
    card.innerHTML = `<p>No questions available in this set.</p>`;
    return;
  }

  const bookmarkCategoryId = q.categoryId || state.currentCategoryId;
  const totalQ = state.questions.length;
  const savedChoice = state.selectedAnswers[state.currentIndex];
  const answered = savedChoice !== undefined;
  const isRevealed = Boolean(state.revealedAnswers[state.currentIndex]);
  const isLocked = answered || isRevealed;
  const bookmarked = isBookmarked(bookmarkCategoryId, q.uid);

  const optionsHtml = (q.options || [])
    .map((opt, idx) => {
      let cls = "option-btn";
      if (answered) {
        if (idx === q.answer) cls += " correct";
        else if (idx === savedChoice) cls += " wrong";
      } else if (isRevealed && idx === q.answer) {
        cls += " correct";
      }
      const letter = OPTION_LETTERS[idx] || String(idx + 1);
      return `
        <button type="button" class="${cls}" data-idx="${idx}" ${isLocked ? "disabled" : ""}>
          <span class="option-label">${letter}</span>
          <span>${opt}</span>
        </button>
      `;
    })
    .join("");

  card.innerHTML = `
    <div class="mcq-top-bar">
      <span class="q-number">Q.${state.currentIndex + 1}/${totalQ}</span>
      <button type="button" id="card-bookmark-btn" class="bookmark-btn ${bookmarked ? "active" : ""}" aria-label="Bookmark">
        ${bookmarked ? ICONS.bookmarkFilled : ICONS.bookmark}
      </button>
    </div>

    <div class="q-text">${q.question || ""}</div>

    <div class="options-list">${optionsHtml}</div>

    <div class="tab-section">
      <button
        type="button"
        id="show-answer-btn"
        class="tab-btn answer-btn ${isRevealed ? "active" : ""}"
        ${isLocked ? "disabled" : ""}
      >
        Answer
      </button>
    </div>

    <div class="mcq-nav-footer">
      <button type="button" id="prev-q-btn" class="nav-step-btn" ${state.currentIndex === 0 ? "disabled" : ""}>
        ${ICONS.prev}
        <span>Previous</span>
      </button>
      <button type="button" id="next-q-btn" class="nav-step-btn" ${state.currentIndex >= totalQ - 1 ? "disabled" : ""}>
        <span>Next</span>
        ${ICONS.next}
      </button>
    </div>
  `;

  document.getElementById("card-bookmark-btn").addEventListener("click", () => {
    toggleBookmark(bookmarkCategoryId, q);
    renderCurrentQuestion();
  });

  card.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.selectedAnswers[state.currentIndex] !== undefined || state.revealedAnswers[state.currentIndex]) {
        return;
      }
      const chosenIdx = Number(btn.dataset.idx);
      state.selectedAnswers[state.currentIndex] = chosenIdx;
      saveSessionState();
      renderScoreSummary();
      renderPalette();
      renderCurrentQuestion();
    });
  });

  const showAnswerBtn = document.getElementById("show-answer-btn");
  if (showAnswerBtn) {
    showAnswerBtn.addEventListener("click", () => {
      if (state.selectedAnswers[state.currentIndex] !== undefined || state.revealedAnswers[state.currentIndex]) {
        return;
      }
      state.revealedAnswers[state.currentIndex] = true;
      saveSessionState();
      renderCurrentQuestion();
    });
  }

  const prevBtn = document.getElementById("prev-q-btn");
  const nextBtn = document.getElementById("next-q-btn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        saveSessionState();
        renderMcqPage();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (state.currentIndex < totalQ - 1) {
        state.currentIndex++;
        saveSessionState();
        renderMcqPage();
      }
    });
  }

  renderMath(card);
}

function closePaletteDrawer() {
  document.getElementById("palette-drawer").classList.remove("open");
}

function triggerUnifiedBack() {
  if (navDepth > 0) {
    history.back();
    return;
  }

  clearSessionState();
  const cat = getCategoryById(state.currentCategoryId);
  if (state.page === "mcq" && !state.isBookmarkMode && cat) {
    navDepth = 0;
    if (state.currentSubcategoryId && getSubcategoryById(cat, state.currentSubcategoryId)) {
      replaceRoute("list", {
        categoryId: cat.id,
        subcategoryId: state.currentSubcategoryId,
        listMode: "sets",
        setNumber: null,
        isBookmarkMode: false
      });
      renderSetsListView(cat, state.currentSubcategoryId);
    } else {
      replaceRoute("list", {
        categoryId: cat.id,
        subcategoryId: null,
        listMode: "sets",
        setNumber: null,
        isBookmarkMode: false
      });
      renderSetsListView(cat, null);
    }
  } else {
    navDepth = 0;
    replaceRoute("home", {
      categoryId: null,
      subcategoryId: null,
      listMode: "sets",
      setNumber: null,
      isBookmarkMode: false
    });
    renderHomeView();
  }
}

document.getElementById("list-back-btn").addEventListener("click", triggerUnifiedBack);
document.getElementById("mcq-back-btn").addEventListener("click", triggerUnifiedBack);

document.getElementById("palette-toggle-btn").addEventListener("click", () => {
  document.getElementById("palette-drawer").classList.toggle("open");
});

document.getElementById("palette-close-btn").addEventListener("click", closePaletteDrawer);

window.addEventListener("popstate", (event) => {
  const h = event.state;

  if (!h || !h.mcqApp) {
    navDepth = 0;
    clearSessionState();
    replaceRoute("home", {
      categoryId: null,
      subcategoryId: null,
      listMode: "sets",
      setNumber: null,
      isBookmarkMode: false
    });
    renderHomeView();
    return;
  }

  navDepth = typeof h.depth === "number" ? h.depth : 0;

  if (h.view === "home") {
    renderHomeView();
  } else if (h.view === "list") {
    const cat = getCategoryById(h.categoryId);
    if (!cat) {
      renderHomeView();
    } else if (h.listMode === "subcategories" && hasSubcategories(cat)) {
      renderSubcategoryListView(cat);
    } else {
      renderSetsListView(cat, h.subcategoryId || null);
    }
  } else if (h.view === "mcq") {
    const cat = getCategoryById(h.categoryId);
    if (cat && h.isBookmarkMode) {
      renderBookmarkMcqView(cat, {}, 0, null);
    } else if (cat && h.setNumber) {
      renderSetMcqView(cat, h.subcategoryId || null, h.setNumber, {}, 0, null);
    } else {
      renderHomeView();
    }
  }
});

function initAppNavigation() {
  try {
    const raw = readSessionBackup();
    if (raw) {
      const saved = JSON.parse(raw);
      const cat = getCategoryById(saved.currentCategoryId);

      if (saved.page === "mcq" && cat) {
        if (saved.isBookmarkMode) {
          navDepth = 1;
          replaceRoute("mcq", {
            categoryId: cat.id,
            subcategoryId: null,
            setNumber: null,
            isBookmarkMode: true
          });
          renderBookmarkMcqView(
            cat,
            saved.selectedAnswers || {},
            saved.currentIndex || 0,
            saved.revealedAnswers || {},
            saved.optionOrders || null
          );
          return;
        }

        if (saved.currentSet) {
          const validSub = saved.currentSubcategoryId
            ? getSubcategoryById(cat, saved.currentSubcategoryId)
            : null;
          navDepth = 1;
          replaceRoute("mcq", {
            categoryId: cat.id,
            subcategoryId: validSub ? validSub.id : null,
            setNumber: saved.currentSet,
            isBookmarkMode: false
          });
          renderSetMcqView(
            cat,
            validSub ? validSub.id : null,
            saved.currentSet,
            saved.selectedAnswers || {},
            saved.currentIndex || 0,
            saved.revealedAnswers || {},
            saved.optionOrders || null
          );
          return;
        }
      }
    }
  } catch {
    clearSessionState();
  }

  navDepth = 0;
  replaceRoute("home", {
    categoryId: null,
    subcategoryId: null,
    listMode: "sets",
    setNumber: null,
    isBookmarkMode: false
  });
  renderHomeView();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}




const LOCK_STORAGE_KEY = "mcq_pwa_unlocked_pin_v1";

function getConfiguredPin() {
  const raw = typeof APP_CONFIG?.lockPin === "string" ? APP_CONFIG.lockPin.trim() : "";
  return /^\d{6}$/.test(raw) ? raw : "";
}

function isAppUnlocked() {
  const pin = getConfiguredPin();
  if (!pin) return true;
  try {
    return localStorage.getItem(LOCK_STORAGE_KEY) === pin;
  } catch {
    return false;
  }
}

function markAppUnlocked(pin) {
  try {
    localStorage.setItem(LOCK_STORAGE_KEY, pin);
  } catch {
    // Ignore storage quota issues
  }
}

function hideLockScreen() {
  const screen = document.getElementById("lock-screen");
  document.body.classList.remove("app-locked");
  if (screen) screen.classList.add("hidden");
}

function showLockScreen() {
  const expectedPin = getConfiguredPin();
  const screen = document.getElementById("lock-screen");
  const input = document.getElementById("lock-pin-input");
  const errEl = document.getElementById("lock-error-msg");

  if (!expectedPin || !screen || !input) {
    hideLockScreen();
    return;
  }

  document.body.classList.add("app-locked");
  screen.classList.remove("hidden");
  input.value = "";
  input.classList.remove("error");
  if (errEl) errEl.textContent = "";

  setTimeout(() => input.focus(), 50);

  input.oninput = () => {
    // Keep digits only, maximum 6
    const cleaned = input.value.replace(/\D/g, "").slice(0, 6);
    input.value = cleaned;
    input.classList.remove("error");
    if (errEl) errEl.textContent = "";

    if (cleaned.length === 6) {
      if (cleaned === expectedPin) {
        markAppUnlocked(expectedPin);
        hideLockScreen();
      } else {
        input.classList.add("error");
        if (errEl) errEl.textContent = "Wrong PIN";
        setTimeout(() => {
          input.value = "";
          input.focus();
        }, 250);
      }
    }
  };
}

function enforceLockScreen() {
  if (isAppUnlocked()) {
    hideLockScreen();
  } else {
    showLockScreen();
  }
}


enforceLockScreen();
initStaticIcons();
initAppNavigation();
