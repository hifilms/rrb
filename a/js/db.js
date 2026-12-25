const DB_NAME = "study_audio_pwa_db";
const DB_VERSION = 1;
const STORE_STATE = "player_state";
const STORE_AUDIO = "current_audio";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_STATE)) {
        db.createObjectStore(STORE_STATE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIO)) {
        db.createObjectStore(STORE_AUDIO, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const StudyDB = {
  async saveState(state) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_STATE, "readwrite");
        tx.objectStore(STORE_STATE).put({ id: "last", ...state });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  },

  async loadState() {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_STATE, "readonly");
        const req = tx.objectStore(STORE_STATE).get("last");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  },

  async saveUnlockedPin(pin) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_STATE, "readwrite");
        tx.objectStore(STORE_STATE).put({ id: "pin_lock", pin: String(pin) });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  },

  async getUnlockedPin() {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_STATE, "readonly");
        const req = tx.objectStore(STORE_STATE).get("pin_lock");
        req.onsuccess = () => resolve(req.result?.pin || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  },

  async saveCurrentAudio(key, blob) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_AUDIO, "readwrite");
        const store = tx.objectStore(STORE_AUDIO);
        store.clear();
        store.put({ id: "active", key, blob, savedAt: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  },

  async getCurrentAudio(expectedKey) {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_AUDIO, "readonly");
        const req = tx.objectStore(STORE_AUDIO).get("active");
        req.onsuccess = () => {
          const item = req.result;
          if (item && item.key === expectedKey && item.blob) {
            resolve(item.blob);
          } else {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  }
};
