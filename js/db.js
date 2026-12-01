/* IndexedDB wrapper for AquaViva. All learning progress lives on this device. */
const DB_NAME = 'aquaviva-db';
const DB_VERSION = 1;
const STATE_STORE = 'app-state';
const HISTORY_STORE = 'activity-history';
let databasePromise;

function openDatabase() {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Este navegador no permite utilizar IndexedDB.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STATE_STORE)) db.createObjectStore(STATE_STORE, { keyPath: 'key' });
      if (!db.objectStoreNames.contains(HISTORY_STORE)) {
        const history = db.createObjectStore(HISTORY_STORE, { keyPath: 'id', autoIncrement: true });
        history.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => reject(request.error || new Error('No se pudo abrir IndexedDB.'));
    request.onblocked = () => reject(new Error('La base de datos está bloqueada por otra pestaña.'));
  });
  return databasePromise;
}

export async function readState(key, fallback = null) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STATE_STORE, 'readonly').objectStore(STATE_STORE).get(key);
    request.onsuccess = () => resolve(request.result ? request.result.value : fallback);
    request.onerror = () => reject(request.error);
  });
}

export async function writeState(key, value) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STATE_STORE, 'readwrite');
    tx.objectStore(STATE_STORE).put({ key, value });
    tx.oncomplete = () => resolve(value);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('No se pudo guardar el progreso.'));
  });
}

export async function readAppState(defaultState) {
  return (await readState('progress', defaultState)) || defaultState;
}

export async function writeAppState(state) {
  return writeState('progress', state);
}

export async function addHistory(entry) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(HISTORY_STORE, 'readwrite');
    tx.objectStore(HISTORY_STORE).add({ ...entry, createdAt: new Date().toISOString() });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function readHistory(limit = 30) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(HISTORY_STORE, 'readonly').objectStore(HISTORY_STORE).getAll();
    request.onsuccess = () => resolve((request.result || []).sort((a, b) => b.id - a.id).slice(0, limit));
    request.onerror = () => reject(request.error);
  });
}

export async function clearProgress() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STATE_STORE, HISTORY_STORE], 'readwrite');
    tx.objectStore(STATE_STORE).clear();
    tx.objectStore(HISTORY_STORE).clear();
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getStorageStatus() {
  try {
    const db = await openDatabase();
    return { available: true, name: db.name, version: db.version };
  } catch (error) {
    return { available: false, error: error.message };
  }
}
