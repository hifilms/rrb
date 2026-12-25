const PLAY_ICON_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg>`;
const PLAYING_ICON_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="18" x2="6" y2="10"></line><line x1="12" y1="18" x2="12" y2="6"></line><line x1="18" y1="18" x2="18" y2="12"></line></svg>`;

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getCategoryLabel(cat) {
  if (cat.label) return cat.label;
  return cat.id.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

async function handlePinLock() {
  const configuredPin = String(APP_CONFIG.lockPin || "").trim();
  const lockScreen = document.getElementById("lockScreen");
  const appShell = document.getElementById("appShell");
  const pinInput = document.getElementById("pinInput");
  const pinError = document.getElementById("pinError");
  const unlockBtn = document.getElementById("unlockBtn");

  if (!configuredPin) {
    lockScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    return;
  }

  const savedPin = await StudyDB.getUnlockedPin();
  if (savedPin === configuredPin) {
    lockScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    return;
  }

  appShell.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  pinInput.value = "";
  pinError.classList.add("hidden");
  setTimeout(() => pinInput.focus(), 50);

  await new Promise((resolve) => {
    const verify = async () => {
      const entered = pinInput.value.replace(/\D/g, "").trim();
      if (entered === configuredPin) {
        await StudyDB.saveUnlockedPin(configuredPin);
        lockScreen.classList.add("hidden");
        appShell.classList.remove("hidden");
        resolve();
      } else {
        pinError.classList.remove("hidden");
        pinInput.value = "";
        pinInput.focus();
      }
    };

    unlockBtn.addEventListener("click", verify);
    pinInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") verify();
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await handlePinLock();

  const els = {
    audio: document.getElementById("audioEl"),
    currentCategory: document.getElementById("currentCategory"),
    currentTitle: document.getElementById("currentTitle"),
    cacheStatus: document.getElementById("cacheStatus"),
    currentTime: document.getElementById("currentTime"),
    totalDuration: document.getElementById("totalDuration"),
    seekBar: document.getElementById("seekBar"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    playIcon: document.getElementById("playIcon"),
    pauseIcon: document.getElementById("pauseIcon"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    rewindBtn: document.getElementById("rewindBtn"),
    forwardBtn: document.getElementById("forwardBtn"),
    rewindLabel: document.getElementById("rewindLabel"),
    forwardLabel: document.getElementById("forwardLabel"),
    speedBtn: document.getElementById("speedBtn"),
    speedText: document.getElementById("speedText"),
    autoNextBtn: document.getElementById("autoNextBtn"),
    autoNextText: document.getElementById("autoNextText"),
    statusToast: document.getElementById("statusToast"),
    mobileTabs: document.getElementById("mobileTabs"),
    desktopTabs: document.getElementById("desktopTabs"),
    listCategoryTitle: document.getElementById("listCategoryTitle"),
    listCount: document.getElementById("listCount"),
    trackList: document.getElementById("trackList"),
    networkBadge: document.getElementById("networkBadge"),
    networkText: document.getElementById("networkText"),
    netIconOnline: document.getElementById("netIconOnline"),
    netIconOffline: document.getElementById("netIconOffline")
  };

  const skip = APP_CONFIG.skipSeconds || 10;
  els.rewindLabel.textContent = `-${skip}s`;
  els.forwardLabel.textContent = `+${skip}s`;

  const categories = APP_CONFIG.categories;
  let activeCategoryId = categories[0]?.id || null;
  let activeTrackKey = null;
  let isSeeking = false;
  let toastTimer = null;

  function showToast(msg) {
    els.statusToast.textContent = msg;
    els.statusToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.statusToast.classList.add("hidden"), 4500);
  }

  function updateNetworkUI() {
    const online = navigator.onLine;
    els.networkBadge.classList.toggle("online", online);
    els.networkBadge.classList.toggle("offline", !online);
    els.netIconOnline.classList.toggle("hidden", !online);
    els.netIconOffline.classList.toggle("hidden", online);
    els.networkText.textContent = online ? "Online" : "Offline";
  }

  window.addEventListener("online", updateNetworkUI);
  window.addEventListener("offline", updateNetworkUI);
  updateNetworkUI();

  function buildTrackInfo(cat, track) {
    return {
      key: `${cat.id}:${track.file}`,
      categoryId: cat.id,
      categoryLabel: getCategoryLabel(cat),
      file: track.file,
      title: track.title || track.file,
      url: `${cat.folder.replace(/\/$/, "")}/${track.file}`
    };
  }

  function findAdjacentTrack(step) {
    const cat = categories.find((c) => c.id === player.state.categoryId);
    if (!cat) return null;
    const idx = cat.tracks.findIndex((t) => `${cat.id}:${t.file}` === player.state.key);
    const nextIdx = idx + step;
    if (nextIdx >= 0 && nextIdx < cat.tracks.length) {
      return buildTrackInfo(cat, cat.tracks[nextIdx]);
    }
    return null;
  }

  const player = new StudyPlayer(els.audio, {
    onTrackChange: (state) => {
      activeTrackKey = state.key;
      els.currentCategory.textContent = state.categoryLabel;
      els.currentTitle.textContent = state.title;
      renderTrackList();
    },
    onCacheStatus: (text) => {
      els.cacheStatus.textContent = text;
    },
    onOfflineBlock: (msg) => showToast(msg),
    onDuration: (dur) => {
      els.totalDuration.textContent = formatTime(dur);
      els.seekBar.max = dur || 100;
    },
    onTimeUpdate: (now, dur) => {
      if (!isSeeking) {
        els.currentTime.textContent = formatTime(now);
        els.seekBar.max = dur || 100;
        els.seekBar.value = now;
      }
    },
    onPlayStateChange: (playing) => {
      els.playIcon.classList.toggle("hidden", playing);
      els.pauseIcon.classList.toggle("hidden", !playing);
    },
    onEnded: () => {
      if (!player.state.autoNext) return;
      const next = findAdjacentTrack(1);
      if (!next) return;
      if (!navigator.onLine) {
        showToast("Offline — পরের অডিও চালাতে ইন্টারনেট চালু করুন");
        return;
      }
      player.loadTrack(next, 0, true);
    },
    onPrev: () => {
      const prev = findAdjacentTrack(-1);
      if (prev) player.loadTrack(prev, 0, true);
    },
    onNext: () => {
      const next = findAdjacentTrack(1);
      if (next) player.loadTrack(next, 0, true);
    }
  });

  function renderTabs() {
    [els.mobileTabs, els.desktopTabs].forEach((container) => {
      container.innerHTML = "";
      categories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tab-btn ${cat.id === activeCategoryId ? "active" : ""}`;
        btn.textContent = getCategoryLabel(cat);
        btn.addEventListener("click", () => {
          activeCategoryId = cat.id;
          renderTabs();
          renderTrackList();
        });
        container.appendChild(btn);
      });
    });
  }

  function renderTrackList() {
    const cat = categories.find((c) => c.id === activeCategoryId);
    if (!cat) return;

    els.listCategoryTitle.textContent = getCategoryLabel(cat);
    els.listCount.textContent = `${cat.tracks.length} tracks`;
    els.trackList.innerHTML = "";

    cat.tracks.forEach((track, idx) => {
      const info = buildTrackInfo(cat, track);
      const isActive = info.key === activeTrackKey;
      const li = document.createElement("li");
      li.className = `track-item ${isActive ? "active" : ""}`;
      li.innerHTML = `
        <span class="track-index">${idx + 1}</span>
        <div class="track-info">
          <div class="track-title">${info.title}</div>
          <div class="track-file">${track.file}</div>
        </div>
        <span class="track-action" aria-hidden="true">${isActive ? PLAYING_ICON_SVG : PLAY_ICON_SVG}</span>
      `;
      li.addEventListener("click", () => {
        if (isActive) {
          player.togglePlay();
        } else {
          player.loadTrack(info, 0, true);
        }
      });
      els.trackList.appendChild(li);
    });
  }

  els.playPauseBtn.addEventListener("click", () => player.togglePlay());
  els.rewindBtn.addEventListener("click", () => player.skip(-skip));
  els.forwardBtn.addEventListener("click", () => player.skip(skip));
  els.prevBtn.addEventListener("click", () => {
    const prev = findAdjacentTrack(-1);
    if (prev) player.loadTrack(prev, 0, true);
  });
  els.nextBtn.addEventListener("click", () => {
    const next = findAdjacentTrack(1);
    if (next) player.loadTrack(next, 0, true);
  });

  els.seekBar.addEventListener("input", () => {
    isSeeking = true;
    els.currentTime.textContent = formatTime(Number(els.seekBar.value));
  });
  els.seekBar.addEventListener("change", () => {
    isSeeking = false;
    player.seekTo(Number(els.seekBar.value));
  });

  els.speedBtn.addEventListener("click", () => {
    const opts = APP_CONFIG.speedOptions;
    const idx = opts.indexOf(player.state.playbackRate);
    const nextRate = opts[(idx + 1) % opts.length];
    player.setSpeed(nextRate);
    els.speedText.textContent = `${nextRate}x`;
  });

  els.autoNextBtn.addEventListener("click", () => {
    const nextVal = !player.state.autoNext;
    player.setAutoNext(nextVal);
    els.autoNextBtn.classList.toggle("active", nextVal);
    els.autoNextBtn.setAttribute("aria-pressed", String(nextVal));
    els.autoNextText.textContent = `Auto-Next: ${nextVal ? "ON" : "OFF"}`;
  });

  const saved = await StudyDB.loadState();
  if (saved) {
    if (saved.playbackRate) {
      player.state.playbackRate = saved.playbackRate;
      els.speedText.textContent = `${saved.playbackRate}x`;
    }
    if (typeof saved.autoNext === "boolean") {
      player.state.autoNext = saved.autoNext;
      els.autoNextBtn.classList.toggle("active", saved.autoNext);
      els.autoNextBtn.setAttribute("aria-pressed", String(saved.autoNext));
      els.autoNextText.textContent = `Auto-Next: ${saved.autoNext ? "ON" : "OFF"}`;
    }

    const cat = categories.find((c) => c.id === saved.categoryId);
    const track = cat?.tracks.find((t) => t.file === saved.file);
    if (cat && track) {
      activeCategoryId = cat.id;
      const info = buildTrackInfo(cat, track);
      await player.loadTrack(info, saved.currentTime || 0, false);
    }
  }

  renderTabs();
  renderTrackList();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
