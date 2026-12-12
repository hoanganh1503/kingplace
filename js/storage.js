/**
 * StudyHub — Persistence Layer (localStorage + IndexedDB for user books)
 */
(function (global) {
  "use strict";

  var PREFS_KEY = "studyhub_prefs_v1";
  var PROGRESS_KEY = "studyhub_progress_v1";
  var DB_NAME = "StudyHubLibraryDB";
  var DB_VERSION = 2;
  var STORE_NAME = "userBooks";
  var DOC_FILES_STORE = "docFiles";

  var memoryFallback = {};
  var sessionUserBooks = [];
  var sessionDocFiles = {};
  var objectUrlCache = new Map();

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return memoryFallback[key] || null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      memoryFallback[key] = value;
    }
  }

  var DEFAULT_PREFS = {
    prefsVersion: 2,
    theme: "light",
    viewMode: "double",
    fitMode: "height",
    crispText: false,
    smartInvert: false,
    coverOffset: true,
    flipSound: true,
    flipVolume: 70,
    flipAnim: true,
    brightness: 100
  };

  function getPrefs() {
    var raw = safeGetItem(PREFS_KEY);
    if (!raw) return Object.assign({}, DEFAULT_PREFS);
    try {
      var parsed = JSON.parse(raw);
      // One-time upgrade so existing users get the new default 2-page book mode + flip sound
      if (!parsed.prefsVersion || parsed.prefsVersion < 2) {
        parsed.viewMode = "double";
        parsed.flipSound = true;
        parsed.flipAnim = true;
        parsed.prefsVersion = 2;
        safeSetItem(PREFS_KEY, JSON.stringify(parsed));
      }
      return Object.assign({}, DEFAULT_PREFS, parsed);
    } catch (e) {
      return Object.assign({}, DEFAULT_PREFS);
    }
  }

  function savePrefs(partial) {
    var next = Object.assign({}, getPrefs(), partial);
    safeSetItem(PREFS_KEY, JSON.stringify(next));
    return next;
  }

  function getAllBookStates() {
    var raw = safeGetItem(PROGRESS_KEY);
    if (!raw) return {};
    try {
      return JSON.parse(raw) || {};
    } catch (e) {
      return {};
    }
  }

  function saveAllBookStates(map) {
    safeSetItem(PROGRESS_KEY, JSON.stringify(map));
  }

  function getBookState(bookId) {
    var all = getAllBookStates();
    var st = all[bookId] || {};
    return {
      lastPage: st.lastPage || 1,
      lastOpenedAt: st.lastOpenedAt || 0,
      bookmarks: Array.isArray(st.bookmarks) ? st.bookmarks : [],
      notes: st.notes && typeof st.notes === "object" ? st.notes : {},
      drawings: st.drawings && typeof st.drawings === "object" ? st.drawings : {}
    };
  }

  function updateBookState(bookId, updater) {
    var all = getAllBookStates();
    var current = getBookState(bookId);
    var updated = updater(current) || current;
    all[bookId] = updated;
    saveAllBookStates(all);
    return updated;
  }

  function setLastPage(bookId, page) {
    return updateBookState(bookId, function (st) {
      st.lastPage = page;
      st.lastOpenedAt = Date.now();
      return st;
    });
  }

  function toggleBookmark(bookId, page, defaultLabel) {
    var added = false;
    var state = updateBookState(bookId, function (st) {
      var idx = st.bookmarks.findIndex(function (b) {
        return b.page === page;
      });
      if (idx >= 0) {
        st.bookmarks.splice(idx, 1);
        added = false;
      } else {
        st.bookmarks.push({
          page: page,
          label: defaultLabel || "Trang " + page,
          createdAt: Date.now()
        });
        st.bookmarks.sort(function (a, b) {
          return a.page - b.page;
        });
        added = true;
      }
      return st;
    });
    return { added: added, state: state };
  }

  function saveNote(bookId, page, text) {
    var clean = (text || "").trim();
    return updateBookState(bookId, function (st) {
      if (!clean) {
        delete st.notes[String(page)];
      } else {
        st.notes[String(page)] = {
          text: clean,
          updatedAt: Date.now()
        };
      }
      return st;
    });
  }

  function savePageStrokes(bookId, page, strokes) {
    return updateBookState(bookId, function (st) {
      if (!st.drawings || typeof st.drawings !== "object") st.drawings = {};
      if (!strokes || !strokes.length) {
        delete st.drawings[String(page)];
      } else {
        st.drawings[String(page)] = strokes;
      }
      return st;
    });
  }

  function deleteBookState(bookId) {
    var all = getAllBookStates();
    delete all[bookId];
    saveAllBookStates(all);
  }

  /* ========================================================================
     IndexedDB for User-Imported Books
     ======================================================================== */

  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error("IndexedDB open timeout"));
        }
      }, 3000);
      function finishOk(db) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          db.onversionchange = function () {
            try { db.close(); } catch (e) {}
          };
        } catch (e) {}
        resolve(db);
      }
      function finishErr(err) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(err || new Error("IndexedDB open error"));
      }
      try {
        var req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function (evt) {
          var db = evt.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains(DOC_FILES_STORE)) {
            db.createObjectStore(DOC_FILES_STORE, { keyPath: "docId" });
          }
        };
        req.onsuccess = function () { finishOk(req.result); };
        req.onerror = function () { finishErr(req.error); };
        req.onblocked = function () { finishErr(new Error("IndexedDB upgrade blocked")); };
      } catch (err) {
        finishErr(err);
      }
    });
  }

  function hydrateUserBook(record) {
    if (objectUrlCache.has(record.id)) {
      var cached = objectUrlCache.get(record.id);
      return Object.assign({}, record, {
        cover: cached[0] || "",
        pages: cached
      });
    }
    var urls = (record.pageBlobs || []).map(function (blob) {
      return URL.createObjectURL(blob);
    });
    objectUrlCache.set(record.id, urls);
    return {
      id: record.id,
      title: record.title,
      author: record.author || "Nguồn cá nhân",
      publisher: record.publisher || "Sách tự thêm",
      subject: record.subject || "Tài liệu cá nhân",
      description: record.description || "",
      sourceType: "imported",
      createdAt: record.createdAt || Date.now(),
      cover: urls[0] || "",
      pages: urls,
      toc: Array.isArray(record.toc) && record.toc.length
        ? record.toc
        : [{ title: "Trang đầu", page: 1, level: 1 }]
    };
  }

  function loadUserBooks() {
    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, "readonly");
          var store = tx.objectStore(STORE_NAME);
          var req = store.getAll();
          req.onsuccess = function () {
            var rows = req.result || [];
            rows.sort(function (a, b) {
              return (b.createdAt || 0) - (a.createdAt || 0);
            });
            resolve(rows.map(hydrateUserBook));
          };
          req.onerror = function () {
            reject(req.error);
          };
        });
      })
      .catch(function () {
        return sessionUserBooks.map(hydrateUserBook);
      });
  }

  function saveUserBook(bookRecord) {
    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, "readwrite");
          var store = tx.objectStore(STORE_NAME);
          store.put(bookRecord);
          tx.oncomplete = function () {
            resolve(hydrateUserBook(bookRecord));
          };
          tx.onerror = function () {
            reject(tx.error);
          };
        });
      })
      .catch(function () {
        sessionUserBooks.unshift(bookRecord);
        return hydrateUserBook(bookRecord);
      });
  }

  function deleteUserBook(bookId) {
    if (objectUrlCache.has(bookId)) {
      var urls = objectUrlCache.get(bookId);
      urls.forEach(function (u) {
        try {
          URL.revokeObjectURL(u);
        } catch (e) {}
      });
      objectUrlCache.delete(bookId);
    }
    sessionUserBooks = sessionUserBooks.filter(function (b) {
      return b.id !== bookId;
    });
    deleteBookState(bookId);

    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).delete(bookId);
          tx.oncomplete = function () {
            resolve();
          };
          tx.onerror = function () {
            reject(tx.error);
          };
        });
      })
      .catch(function () {
        return Promise.resolve();
      });
  }

  /* ========================================================================
     IndexedDB for Original Uploaded Document Files (Keep Files As-Is)
     ======================================================================== */

  function saveDocFile(docId, blob, fileName, fileType) {
    if (!docId || !blob) return Promise.resolve(false);
    var rec = {
      docId: docId,
      blob: blob,
      fileName: fileName || "tai-lieu",
      fileType: fileType || blob.type || "application/octet-stream",
      savedAt: Date.now()
    };
    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(DOC_FILES_STORE, "readwrite");
          tx.objectStore(DOC_FILES_STORE).put(rec);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { reject(tx.error); };
        });
      })
      .catch(function () {
        sessionDocFiles[docId] = rec;
        return true;
      });
  }

  function getDocFile(docId) {
    if (!docId) return Promise.resolve(null);
    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(DOC_FILES_STORE, "readonly");
          var req = tx.objectStore(DOC_FILES_STORE).get(docId);
          req.onsuccess = function () { resolve(req.result || sessionDocFiles[docId] || null); };
          req.onerror = function () { reject(req.error); };
        });
      })
      .catch(function () {
        return sessionDocFiles[docId] || null;
      });
  }

  function deleteDocFile(docId) {
    if (!docId) return Promise.resolve();
    delete sessionDocFiles[docId];
    return openDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(DOC_FILES_STORE, "readwrite");
          tx.objectStore(DOC_FILES_STORE).delete(docId);
          tx.oncomplete = function () { resolve(); };
          tx.onerror = function () { reject(tx.error); };
        });
      })
      .catch(function () {
        return Promise.resolve();
      });
  }

  global.StudyStorage = {
    getPrefs: getPrefs,
    savePrefs: savePrefs,
    getAllBookStates: getAllBookStates,
    getBookState: getBookState,
    setLastPage: setLastPage,
    toggleBookmark: toggleBookmark,
    saveNote: saveNote,
    savePageStrokes: savePageStrokes,
    loadUserBooks: loadUserBooks,
    saveUserBook: saveUserBook,
    deleteUserBook: deleteUserBook,
    saveDocFile: saveDocFile,
    getDocFile: getDocFile,
    deleteDocFile: deleteDocFile
  };
})(window);
