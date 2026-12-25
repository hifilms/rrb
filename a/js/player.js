class StudyPlayer {
  constructor(audioEl, callbacks) {
    this.audio = audioEl;
    this.cb = callbacks;
    this.currentObjectUrl = null;
    this.downloadController = null;
    this.bgDownloadTimer = null;
    this.lastSaveTime = 0;

    this.state = {
      key: null,
      categoryId: null,
      file: null,
      title: "",
      categoryLabel: "",
      url: "",
      currentTime: 0,
      playbackRate: 1,
      autoNext: true
    };

    this._bindEvents();
  }

  _bindEvents() {
    this.audio.addEventListener("loadedmetadata", () => {
      this.cb.onDuration(this.audio.duration || 0);
      if (this.state.currentTime > 0 && this.state.currentTime < (this.audio.duration || Infinity)) {
        this.audio.currentTime = this.state.currentTime;
      }
      this.audio.playbackRate = this.state.playbackRate;
      this._updateMediaSession();
    });

    this.audio.addEventListener("playing", () => {
      this.cb.onPlayStateChange(true);
      this._scheduleBackgroundDownload();
    });

    this.audio.addEventListener("timeupdate", () => {
      const now = this.audio.currentTime || 0;
      this.cb.onTimeUpdate(now, this.audio.duration || 0);

      const stamp = Date.now();
      if (stamp - this.lastSaveTime > 3000) {
        this.state.currentTime = now;
        this.lastSaveTime = stamp;
        this._persistState();
      }
    });

    this.audio.addEventListener("play", () => this.cb.onPlayStateChange(true));
    this.audio.addEventListener("pause", () => {
      this.state.currentTime = this.audio.currentTime || 0;
      this._persistState();
      this.cb.onPlayStateChange(false);
    });

    this.audio.addEventListener("ended", () => {
      this.state.currentTime = 0;
      this._persistState();
      this.cb.onEnded();
    });

    window.addEventListener("pagehide", () => {
      this.state.currentTime = this.audio.currentTime || 0;
      this._persistState();
    });
  }

  _clearBgTasks() {
    if (this.bgDownloadTimer) {
      clearTimeout(this.bgDownloadTimer);
      this.bgDownloadTimer = null;
    }
    if (this.downloadController) {
      this.downloadController.abort();
      this.downloadController = null;
    }
  }

  async loadTrack(trackInfo, resumeTime = 0, autoPlay = false) {
    this._clearBgTasks();

    this.state.key = trackInfo.key;
    this.state.categoryId = trackInfo.categoryId;
    this.state.file = trackInfo.file;
    this.state.title = trackInfo.title;
    this.state.categoryLabel = trackInfo.categoryLabel;
    this.state.url = trackInfo.url;
    this.state.currentTime = resumeTime;

    this.cb.onTrackChange(this.state);
    this.cb.onCacheStatus("Checking cache...");

    const cachedBlob = await StudyDB.getCurrentAudio(trackInfo.key);

    if (cachedBlob) {
      this._setObjectUrl(cachedBlob);
      this.cb.onCacheStatus("Saved offline");
    } else {
      if (!navigator.onLine) {
        this.audio.removeAttribute("src");
        this.cb.onCacheStatus("Offline — cannot load new track");
        this.cb.onOfflineBlock("Offline — পরের অডিও চালাতে ইন্টারনেট চালু করুন");
        return false;
      }

      this._revokeObjectUrl();
      // স্ট্রিমিংকে সর্বোচ্চ অগ্রাধিকার: আগে src সেট ও প্লে
      this.audio.preload = "auto";
      this.audio.src = trackInfo.url;
      this.cb.onCacheStatus("Streaming...");
    }

    this.audio.playbackRate = this.state.playbackRate;
    this._persistState();

    if (autoPlay) {
      try {
        await this.audio.play();
      } catch (_) {}
      // প্লে শুরু না হলেও কিছুক্ষণ পর ব্যাকগ্রাউন্ড ডাউনলোডের চেষ্টা
      this._scheduleBackgroundDownload();
    }
    return true;
  }

  _scheduleBackgroundDownload() {
    if (this.bgDownloadTimer || this.downloadController) return;
    if (!this.state.key || !this.state.url || !navigator.onLine) return;
    if (this.audio.src && this.audio.src.startsWith("blob:")) return;

    const targetKey = this.state.key;
    const targetUrl = this.state.url;

    // ২ সেকেন্ড দেরিতে ব্যাকগ্রাউন্ড ডাউনলোড শুরু হবে, যাতে প্রথম বাফারিং আটকে না যায়
    this.bgDownloadTimer = setTimeout(() => {
      this.bgDownloadTimer = null;
      if (this.state.key !== targetKey) return;
      this._downloadInBackground(targetKey, targetUrl);
    }, 2000);
  }

  async _downloadInBackground(key, url) {
    const controller = new AbortController();
    this.downloadController = controller;
    this.cb.onCacheStatus("Caching in background...");

    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) return;
      const blob = await res.blob();
      if (this.state.key !== key) return;
      await StudyDB.saveCurrentAudio(key, blob);
      this.cb.onCacheStatus("Saved offline");
    } catch (_) {
      if (this.state.key === key) {
        this.cb.onCacheStatus("Streaming...");
      }
    } finally {
      if (this.downloadController === controller) {
        this.downloadController = null;
      }
    }
  }

  _setObjectUrl(blob) {
    this._revokeObjectUrl();
    this.currentObjectUrl = URL.createObjectURL(blob);
    this.audio.src = this.currentObjectUrl;
  }

  _revokeObjectUrl() {
    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
    }
  }

  togglePlay() {
    if (!this.audio.src) return;
    if (this.audio.paused) {
      this.audio.play().catch(() => {});
    } else {
      this.audio.pause();
    }
  }

  seekTo(seconds) {
    if (!this.audio.duration) return;
    const clamped = Math.max(0, Math.min(seconds, this.audio.duration));
    this.audio.currentTime = clamped;
    this.state.currentTime = clamped;
    this._persistState();
  }

  skip(delta) {
    this.seekTo((this.audio.currentTime || 0) + delta);
  }

  setSpeed(rate) {
    this.state.playbackRate = rate;
    this.audio.playbackRate = rate;
    this._persistState();
  }

  setAutoNext(enabled) {
    this.state.autoNext = enabled;
    this._persistState();
  }

  _persistState() {
    StudyDB.saveState({
      key: this.state.key,
      categoryId: this.state.categoryId,
      file: this.state.file,
      currentTime: this.state.currentTime,
      playbackRate: this.state.playbackRate,
      autoNext: this.state.autoNext
    });
  }

  _updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: this.state.title,
      artist: this.state.categoryLabel,
      album: "Study Audio Player"
    });
    navigator.mediaSession.setActionHandler("play", () => this.audio.play().catch(() => {}));
    navigator.mediaSession.setActionHandler("pause", () => this.audio.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => this.skip(-APP_CONFIG.skipSeconds));
    navigator.mediaSession.setActionHandler("seekforward", () => this.skip(APP_CONFIG.skipSeconds));
    navigator.mediaSession.setActionHandler("previoustrack", () => this.cb.onPrev());
    navigator.mediaSession.setActionHandler("nexttrack", () => this.cb.onNext());
  }
}
