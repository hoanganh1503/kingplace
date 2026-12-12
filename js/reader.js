/**
 * StudyHub — Full-Featured Ebook Reader Engine
 * Supports: Single Page, Two-Page Spread, Continuous Vertical Scroll,
 * Zoom/Fit/Pan, Rotation, Sepia & Dark Smart-Invert, Brightness,
 * Interactive TOC, Thumbnails, Bookmarks, Page Notes, Zen Mode, Shortcuts.
 */
(function (global) {
  "use strict";

  var MIN_ZOOM = 0.5;
  var MAX_ZOOM = 2.5;
  var ZOOM_STEP = 0.15;

  var state = {
    book: null,
    page: 1,
    viewMode: "double", // single | double | scroll
    fitMode: "height",  // height | width
    zoom: 1,
    rotation: 0,
    drawerOpen: false,
    drawerTab: "toc",
    zenMode: false,
    crispText: false,
    smartInvert: false,
    coverOffset: true,
    flipAnim: true,
    flipSound: true,
    flipVolume: 70,
    brightness: 100,
    annotateMode: false,
    drawTool: "hl-yellow",
    lastDrawnPage: null,
    scrollObserver: null,
    isProgrammaticScroll: false,
    thumbsBuiltForBookId: null,
    flipController: null,
    cleanupSpreadListeners: null
  };

  var audioCtx = null;
  var imageCache = new Map();

  var dom = {};
  var onCloseCallback = null;
  var onStateChangeCallback = null;

  function qs(id) {
    return document.getElementById(id);
  }

  function init(callbacks) {
    onCloseCallback = callbacks && callbacks.onClose ? callbacks.onClose : function () {};
    onStateChangeCallback = callbacks && callbacks.onStateChange ? callbacks.onStateChange : function () {};

    dom = {
      appShell: qs("app-shell"),
      readerView: qs("view-reader"),
      title: qs("reader-title"),
      chapter: qs("reader-chapter"),
      drawer: qs("reader-drawer"),
      viewport: qs("reader-viewport"),
      btnBack: qs("btn-back-library"),
      btnToggleDrawer: qs("btn-toggle-drawer"),
      btnPrev: qs("btn-prev-page"),
      btnNext: qs("btn-next-page"),
      btnFirst: qs("btn-first-page"),
      btnLast: qs("btn-last-page"),
      btnZoomIn: qs("btn-zoom-in"),
      btnZoomOut: qs("btn-zoom-out"),
      btnZoomReset: qs("btn-zoom-reset"),
      btnFitMode: qs("btn-fit-mode"),
      btnRotate: qs("btn-rotate"),
      btnBookmark: qs("btn-bookmark"),
      btnAppearance: qs("btn-appearance"),
      appearancePopover: qs("appearance-popover"),
      optCrispText: qs("opt-crisp-text"),
      optSmartInvert: qs("opt-smart-invert"),
      optCoverOffset: qs("opt-cover-offset"),
      optFlipAnim: qs("opt-flip-anim"),
      optFlipSound: qs("opt-flip-sound"),
      optFlipVolume: qs("opt-flip-volume"),
      flipVolVal: qs("flip-vol-val"),
      btnAnnotateMode: qs("btn-annotate-mode"),
      btnDrawUndo: qs("btn-draw-undo"),
      btnDrawClear: qs("btn-draw-clear"),
      btnDrawDone: qs("btn-draw-done"),
      optBrightness: qs("opt-brightness"),
      brightnessVal: qs("brightness-val"),
      btnZen: qs("btn-zen-mode"),
      btnExitZen: qs("btn-exit-zen"),
      btnFullscreen: qs("btn-fullscreen"),
      btnShortcuts: qs("btn-shortcuts"),
      pageJumpInput: qs("page-jump-input"),
      pageSpreadSuffix: qs("page-spread-suffix"),
      pageTotalLabel: qs("page-total-label"),
      pageScrubber: qs("page-scrubber"),
      bottomProgressFill: qs("bottom-progress-fill"),
      readingPercent: qs("reading-percent"),
      paneToc: qs("pane-toc"),
      thumbsGrid: qs("thumbs-grid"),
      paneBookmarks: qs("pane-bookmarks"),
      notePageLabel: qs("note-composer-page-label"),
      noteTextarea: qs("note-textarea"),
      btnSaveNote: qs("btn-save-note"),
      btnNoteToFlashcard: qs("btn-note-to-flashcard"),
      notesList: qs("notes-list")
    };

    loadPrefsIntoState();
    bindEvents();
  }

  function loadPrefsIntoState() {
    var prefs = global.StudyStorage.getPrefs();
    state.viewMode = prefs.viewMode || "double";
    if (global.innerWidth <= 768 && state.viewMode === "double") {
      state.viewMode = "single";
    }
    state.fitMode = prefs.fitMode || "height";
    state.crispText = !!prefs.crispText;
    state.smartInvert = !!prefs.smartInvert;
    state.coverOffset = prefs.coverOffset !== false;
    state.flipAnim = prefs.flipAnim !== false;
    state.flipSound = prefs.flipSound !== false;
    state.flipVolume = typeof prefs.flipVolume === "number" ? prefs.flipVolume : 70;
    state.brightness = prefs.brightness || 100;

    if (dom.optCrispText) dom.optCrispText.checked = state.crispText;
    if (dom.optSmartInvert) dom.optSmartInvert.checked = state.smartInvert;
    if (dom.optCoverOffset) dom.optCoverOffset.checked = state.coverOffset;
    if (dom.optFlipAnim) dom.optFlipAnim.checked = state.flipAnim;
    if (dom.optFlipSound) dom.optFlipSound.checked = state.flipSound;
    if (dom.optFlipVolume) dom.optFlipVolume.value = String(state.flipVolume);
    if (dom.flipVolVal) dom.flipVolVal.textContent = state.flipVolume + "%";
    if (dom.optBrightness) dom.optBrightness.value = String(state.brightness);
    if (dom.brightnessVal) dom.brightnessVal.textContent = state.brightness + "%";
  }

  /* ========================================================================
     Soft, Warm, Cozy Library Paper Page-Turn Sound (Web Audio API)
     ======================================================================== */

  function playPageTurnSound() {
    if (!state.flipSound) return;
    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(function () {});
      }

      var now = audioCtx.currentTime;
      var duration = 0.30;
      var sampleRate = audioCtx.sampleRate;
      var length = Math.floor(sampleRate * duration);

      // Warm silky pink-noise paper texture (zero harsh high-frequency hiss)
      var buffer = audioCtx.createBuffer(1, length, sampleRate);
      var data = buffer.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0, b3 = 0;
      for (var i = 0; i < length; i++) {
        var white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        b3 = 0.850 * b3 + white * 0.055;
        data[i] = (b0 + b1 + b2 + b3) * 0.42;
      }

      var source = audioCtx.createBufferSource();
      source.buffer = buffer;

      // Gentle high-pass removes low rumble
      var highpass = audioCtx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.setValueAtTime(260, now);

      // Warm low-pass removes all sharp sibilance / harsh hiss
      var lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(2350, now);

      // Silky paper lift-and-settle bandpass contour
      var jitter = 0.94 + Math.random() * 0.12;
      var bandpass = audioCtx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.Q.setValueAtTime(0.85, now);
      bandpass.frequency.setValueAtTime(840 * jitter, now);
      bandpass.frequency.exponentialRampToValueAtTime(1620 * jitter, now + 0.095);
      bandpass.frequency.exponentialRampToValueAtTime(620 * jitter, now + duration);

      var volScale = Math.max(0.05, Math.min(1, (state.flipVolume || 70) / 100));
      var peak = 0.115 * volScale;

      var gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(peak * 0.48, now + 0.145);
      gain.gain.linearRampToValueAtTime(peak * 0.68, now + 0.195);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      source.connect(highpass);
      highpass.connect(bandpass);
      bandpass.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(audioCtx.destination);

      source.start(now);
      source.stop(now + duration + 0.02);
    } catch (e) {}
  }

  function getCachedImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) return imageCache.get(src);
    var img = new Image();
    img.decoding = "sync";
    img.src = src;
    imageCache.set(src, img);
    // Keep cache bounded (~40 pages)
    if (imageCache.size > 48) {
      var firstKey = imageCache.keys().next().value;
      imageCache.delete(firstKey);
    }
    return img;
  }

  function cancelActiveFlip() {
    if (state.flipController) {
      state.flipController.cancel();
      state.flipController = null;
    }
  }

  function openBook(book, targetPage) {
    state.book = book;
    var saved = global.StudyStorage.getBookState(book.id);
    var total = book.pages.length;
    var startPage = targetPage || saved.lastPage || 1;
    state.page = clamp(startPage, 1, total);
    state.zoom = 1;
    state.rotation = 0;
    state.zenMode = false;

    // Keep drawer collapsed by default in 2-page open book mode for full spacious reading
    state.drawerOpen = state.viewMode !== "double" && window.innerWidth > 1180;
    dom.drawer.classList.toggle("collapsed", !state.drawerOpen);
    dom.btnToggleDrawer.classList.toggle("active", state.drawerOpen);

    dom.appShell.classList.add("reader-active");
    dom.readerView.classList.add("active");
    dom.readerView.classList.remove("zen-mode");

    dom.title.textContent = book.title;
    dom.pageTotalLabel.textContent = String(total);
    dom.pageScrubber.max = String(total);
    dom.pageJumpInput.max = String(total);

    syncViewModeButtons();
    syncThemeButtons();
    renderToc();
    renderBookmarksList();
    renderNotesList();

    // Reset thumbnail grid for the new book (built lazily when user opens Thumbs tab)
    if (state.thumbsBuiltForBookId !== book.id) {
      dom.thumbsGrid.innerHTML = "";
      state.thumbsBuiltForBookId = null;
      if (state.drawerTab === "thumbs") {
        buildThumbnails();
      }
    }

    renderViewport(true);
    updatePageUI();
    global.StudyStorage.setLastPage(book.id, state.page);
    setTimeout(redrawAllVisibleDrawCanvases, 90);
    onStateChangeCallback();
  }

  function closeReader() {
    cancelActiveFlip();
    if (state.annotateMode) toggleAnnotateMode(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    }
    disconnectScrollObserver();
    dom.appearancePopover.classList.remove("open");
    dom.readerView.classList.remove("active", "zen-mode");
    dom.appShell.classList.remove("reader-active");
    state.book = null;
    onCloseCallback();
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  /* ========================================================================
     Page Navigation
     ======================================================================== */

  function getSpreadPages(page) {
    var total = state.book.pages.length;
    if (state.viewMode !== "double") return [page];

    if (state.coverOffset) {
      if (page === 1) return [1];
      var left = page % 2 === 0 ? page : page - 1;
      var right = left + 1;
      return right <= total ? [left, right] : [left];
    } else {
      var leftNoCover = page % 2 === 1 ? page : page - 1;
      var rightNoCover = leftNoCover + 1;
      return rightNoCover <= total ? [leftNoCover, rightNoCover] : [leftNoCover];
    }
  }

  function goToPage(targetPage, options) {
    if (!state.book) return;
    options = options || {};
    var total = state.book.pages.length;
    var next = clamp(parseInt(targetPage, 10) || 1, 1, total);

    var oldSpread = getSpreadPages(state.page);
    var newSpread = getSpreadPages(next);
    var spreadChanged =
      oldSpread.length !== newSpread.length ||
      oldSpread[0] !== newSpread[0] ||
      oldSpread[oldSpread.length - 1] !== newSpread[newSpread.length - 1];

    var direction = options.direction || (next > state.page ? "next" : next < state.page ? "prev" : "");

    state.page = next;
    global.StudyStorage.setLastPage(state.book.id, next);

    if (state.viewMode === "scroll") {
      if (!options.fromScroll) {
        scrollToPageElement(next);
      }
    } else {
      cancelActiveFlip();
      if (spreadChanged && direction && state.flipSound && !options.silent) {
        playPageTurnSound();
      }

      var canFull3DFlip =
        spreadChanged &&
        direction &&
        state.flipAnim &&
        state.viewMode === "double" &&
        state.zoom <= 1.05 &&
        state.rotation === 0 &&
        oldSpread.length === 2 &&
        newSpread.length === 2;

      if (canFull3DFlip && global.StudyPageFlip) {
        renderCurlFlipTransition(oldSpread, newSpread, direction, options);
      } else {
        renderViewport(false, spreadChanged && state.flipAnim ? direction : "");
      }
      dom.viewport.scrollTop = 0;
    }

    updatePageUI();
    preloadNeighbors();
    onStateChangeCallback();
  }

  function nextPage() {
    if (!state.book) return;
    var total = state.book.pages.length;
    if (state.viewMode === "double") {
      var spread = getSpreadPages(state.page);
      var lastInSpread = spread[spread.length - 1];
      if (lastInSpread < total) {
        goToPage(lastInSpread + 1, { direction: "next" });
      }
    } else if (state.page < total) {
      goToPage(state.page + 1, { direction: "next" });
    }
  }

  function prevPage() {
    if (!state.book) return;
    if (state.viewMode === "double") {
      var spread = getSpreadPages(state.page);
      var firstInSpread = spread[0];
      if (firstInSpread > 1) {
        goToPage(firstInSpread - 1, { direction: "prev" });
      }
    } else if (state.page > 1) {
      goToPage(state.page - 1, { direction: "prev" });
    }
  }

  function preloadNeighbors() {
    if (!state.book || state.viewMode === "scroll") return;
    var pages = state.book.pages;
    for (var offset = -4; offset <= 5; offset++) {
      var idx = state.page - 1 + offset;
      if (idx >= 0 && idx < pages.length) {
        getCachedImage(pages[idx]);
      }
    }
  }

  /* ========================================================================
     Viewport Rendering
     ======================================================================== */

  function computeImageFilter() {
    var theme = document.documentElement.getAttribute("data-theme") || "light";
    var parts = [];

    if (state.crispText) {
      parts.push("url(#studyhub-sharpen) contrast(106%)");
    }

    if (state.smartInvert) {
      parts.push("invert(91%) hue-rotate(180deg) contrast(95%)");
    } else if (theme === "sepia") {
      parts.push("sepia(24%) contrast(97%)");
    }

    if (state.brightness !== 100) {
      parts.push("brightness(" + state.brightness + "%)");
    }

    return parts.join(" ") || "none";
  }

  function applyImageSizing(imgEl, isDouble) {
    var vw = Math.max(320, dom.viewport.clientWidth - (window.innerWidth > 980 ? 136 : 32));
    var vh = Math.max(320, dom.viewport.clientHeight - 30);

    imgEl.style.filter = computeImageFilter();

    if (state.fitMode === "height" && state.viewMode !== "scroll") {
      var targetH = Math.round(vh * state.zoom);
      imgEl.style.height = targetH + "px";
      imgEl.style.width = "auto";
      imgEl.style.maxWidth = isDouble ? Math.round((vw / 2) * state.zoom) + "px" : "none";
    } else {
      var baseW = isDouble ? Math.min(vw / 2 - 4, 620) : Math.min(vw, 840);
      var targetW = Math.round(baseW * state.zoom);
      imgEl.style.width = targetW + "px";
      imgEl.style.height = "auto";
      imgEl.style.maxWidth = "none";
    }

    if (state.rotation !== 0) {
      imgEl.style.transform = "rotate(" + state.rotation + "deg)";
    } else {
      imgEl.style.transform = "";
    }
  }

  /* ========================================================================
     Persistent Page Highlighter & Pen Drawing Layer
     ======================================================================== */

  var DRAW_STYLES = {
    "hl-yellow": { color: "rgba(253, 224, 71, 0.42)", width: 0.028 },
    "hl-green":  { color: "rgba(134, 239, 172, 0.42)", width: 0.028 },
    "hl-pink":   { color: "rgba(253, 164, 175, 0.42)", width: 0.028 },
    "pen-blue":  { color: "rgba(37, 99, 235, 0.88)", width: 0.0045 },
    "pen-red":   { color: "rgba(220, 38, 38, 0.88)", width: 0.0045 }
  };

  function redrawPageCanvas(canvas, pageNum) {
    if (!canvas || !state.book) return;
    var rect = canvas.getBoundingClientRect();
    var w = Math.round(rect.width);
    var h = Math.round(rect.height);
    if (w < 10 || h < 10) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var bookState = global.StudyStorage.getBookState(state.book.id);
    var strokes = (bookState.drawings && bookState.drawings[String(pageNum)]) || [];
    strokes.forEach(function (st) {
      if (!st.pts || st.pts.length < 2) return;
      var style = DRAW_STYLES[st.tool] || DRAW_STYLES["hl-yellow"];
      ctx.save();
      ctx.strokeStyle = style.color;
      ctx.lineWidth = Math.max(2, style.width * w);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(st.pts[0][0] * w, st.pts[0][1] * h);
      for (var i = 1; i < st.pts.length; i++) {
        ctx.lineTo(st.pts[i][0] * w, st.pts[i][1] * h);
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  function attachPageDrawCanvas(frame, pageNum) {
    var canvas = document.createElement("canvas");
    canvas.className = "page-draw-canvas";
    canvas.dataset.drawPage = String(pageNum);
    frame.appendChild(canvas);

    var drawing = false;
    var activeStroke = null;

    function getNormPt(e) {
      var rect = canvas.getBoundingClientRect();
      return [
        clamp((e.clientX - rect.left) / rect.width, 0, 1),
        clamp((e.clientY - rect.top) / rect.height, 0, 1)
      ];
    }

    canvas.addEventListener("mousedown", function (e) {
      if (!state.annotateMode || e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();
      drawing = true;
      state.lastDrawnPage = pageNum;
      var pt = getNormPt(e);
      activeStroke = { tool: state.drawTool, pts: [pt, pt] };
    });

    canvas.addEventListener("mousemove", function (e) {
      if (!drawing || !activeStroke) return;
      e.stopPropagation();
      var pt = getNormPt(e);
      var last = activeStroke.pts[activeStroke.pts.length - 1];
      if (Math.hypot(pt[0] - last[0], pt[1] - last[1]) > 0.0025) {
        activeStroke.pts.push(pt);
        redrawPageCanvas(canvas, pageNum);
        // Also draw in-progress stroke live
        var rect = canvas.getBoundingClientRect();
        var ctx = canvas.getContext("2d");
        var style = DRAW_STYLES[activeStroke.tool] || DRAW_STYLES["hl-yellow"];
        ctx.save();
        ctx.strokeStyle = style.color;
        ctx.lineWidth = Math.max(2, style.width * rect.width);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(activeStroke.pts[0][0] * rect.width, activeStroke.pts[0][1] * rect.height);
        for (var i = 1; i < activeStroke.pts.length; i++) {
          ctx.lineTo(activeStroke.pts[i][0] * rect.width, activeStroke.pts[i][1] * rect.height);
        }
        ctx.stroke();
        ctx.restore();
      }
    });

    function commitStroke() {
      if (!drawing || !activeStroke || !state.book) return;
      drawing = false;
      var bookState = global.StudyStorage.getBookState(state.book.id);
      var existing = ((bookState.drawings && bookState.drawings[String(pageNum)]) || []).slice();
      existing.push(activeStroke);
      activeStroke = null;
      global.StudyStorage.savePageStrokes(state.book.id, pageNum, existing);
      redrawPageCanvas(canvas, pageNum);
    }

    canvas.addEventListener("mouseup", commitStroke);
    canvas.addEventListener("mouseleave", commitStroke);

    // Paint saved highlights/drawings once image lays out
    var img = frame.querySelector("img");
    if (img) {
      img.addEventListener("load", function () {
        redrawPageCanvas(canvas, pageNum);
      });
    }
    requestAnimationFrame(function () {
      redrawPageCanvas(canvas, pageNum);
    });
  }

  function redrawAllVisibleDrawCanvases() {
    if (!dom.viewport) return;
    dom.viewport.querySelectorAll(".page-draw-canvas").forEach(function (c) {
      redrawPageCanvas(c, parseInt(c.dataset.drawPage, 10));
    });
  }

  function clearAllCurlCanvases() {
    if (!dom.viewport) return;
    dom.viewport.querySelectorAll(".flip-curl-canvas").forEach(function (c) {
      var ctx = c.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.restore();
      }
    });
  }

  function toggleAnnotateMode(forceVal) {
    state.annotateMode = typeof forceVal === "boolean" ? forceVal : !state.annotateMode;
    dom.readerView.classList.toggle("annotate-active", state.annotateMode);
    if (dom.btnAnnotateMode) dom.btnAnnotateMode.classList.toggle("active", state.annotateMode);
    clearAllCurlCanvases();
    redrawAllVisibleDrawCanvases();
  }

  function buildPageFrame(pageNum, isDouble) {
    var bookState = global.StudyStorage.getBookState(state.book.id);
    var isBookmarked = bookState.bookmarks.some(function (b) {
      return b.page === pageNum;
    });

    var frame = document.createElement("div");
    frame.className = "page-frame";
    frame.dataset.page = String(pageNum);

    if (isBookmarked) {
      var ribbon = document.createElement("div");
      ribbon.className = "page-bookmark-ribbon";
      ribbon.title = "Trang đã đánh dấu";
      frame.appendChild(ribbon);
    }

    var img = document.createElement("img");
    img.src = state.book.pages[pageNum - 1];
    img.alt = state.book.title + " — Trang " + pageNum;
    if (state.viewMode === "scroll") {
      img.loading = "lazy";
      img.decoding = "async";
    } else {
      img.decoding = "sync";
    }
    applyImageSizing(img, isDouble);
    frame.appendChild(img);
    attachPageDrawCanvas(frame, pageNum);

    return frame;
  }

  function disconnectScrollObserver() {
    if (state.scrollObserver) {
      state.scrollObserver.disconnect();
      state.scrollObserver = null;
    }
  }

  function renderCurlFlipTransition(oldSpread, newSpread, direction, options) {
    options = options || {};
    disconnectScrollObserver();

    // Ensure a live spread container exists with oldSpread rendered underneath
    var existingSpread = dom.viewport.querySelector(".page-spread.is-double");
    var leftFrame, rightFrame, spread;

    if (existingSpread && existingSpread.querySelectorAll(".page-frame").length === 2) {
      spread = existingSpread;
      leftFrame = spread.querySelector(".page-left");
      rightFrame = spread.querySelector(".page-right");
      // Make sure the stationary base shows oldSpread before curl lifts it
      var lImg = leftFrame.querySelector("img");
      var rImg = rightFrame.querySelector("img");
      if (lImg) lImg.src = state.book.pages[oldSpread[0] - 1];
      if (rImg) rImg.src = state.book.pages[oldSpread[1] - 1];
      var lDraw = leftFrame.querySelector(".page-draw-canvas");
      var rDraw = rightFrame.querySelector(".page-draw-canvas");
      if (lDraw) { lDraw.dataset.drawPage = String(oldSpread[0]); redrawPageCanvas(lDraw, oldSpread[0]); }
      if (rDraw) { rDraw.dataset.drawPage = String(oldSpread[1]); redrawPageCanvas(rDraw, oldSpread[1]); }
    } else {
      dom.viewport.innerHTML = "";
      spread = document.createElement("div");
      spread.className = "page-spread is-double curl-interactive";
      leftFrame = buildPageFrame(oldSpread[0], true);
      leftFrame.classList.add("page-left");
      rightFrame = buildPageFrame(oldSpread[1], true);
      rightFrame.classList.add("page-right");
      spread.appendChild(leftFrame);
      spread.appendChild(rightFrame);
      dom.viewport.appendChild(spread);
    }

    var canvas = spread.querySelector(".flip-curl-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "flip-curl-canvas";
      spread.appendChild(canvas);
    }

    var pageW = leftFrame.offsetWidth || Math.round(spread.offsetWidth / 2);
    var pageH = leftFrame.offsetHeight || spread.offsetHeight;
    if (pageW < 40 || pageH < 40) {
      renderViewport(false, "");
      return;
    }

    var revealedPage = direction === "next" ? newSpread[1] : newSpread[0];
    var backPage = direction === "next" ? newSpread[0] : newSpread[1];
    var revealedImg = getCachedImage(state.book.pages[revealedPage - 1]);
    var backImg = getCachedImage(state.book.pages[backPage - 1]);

    state.flipController = global.StudyPageFlip.animateCurlFlip(canvas, {
      pageW: pageW,
      pageH: pageH,
      direction: direction,
      cornerY: typeof options.cornerY === "number" ? options.cornerY : pageH,
      startX: options.startX,
      startY: options.startY,
      duration: options.duration || 430,
      revealedImg: revealedImg,
      backImg: backImg,
      filter: computeImageFilter(),
      onComplete: function () {
        state.flipController = null;
        if (!state.book || state.viewMode !== "double") return;
        // Settle cleanly onto newSpread with zero flash
        renderViewport(false, "");
      }
    });
  }

  function attachInteractiveCurlHandlers(spread, leftFrame, rightFrame, pagesToShow) {
    if (!global.StudyPageFlip || state.zoom > 1.05 || state.rotation !== 0) return;

    var canvas = document.createElement("canvas");
    canvas.className = "flip-curl-canvas";
    spread.classList.add("curl-interactive");
    spread.appendChild(canvas);

    var drag = null;
    var peeking = false;
    var total = state.book.pages.length;

    function canTurn(dir) {
      if (dir === "next") return pagesToShow[1] < total;
      return pagesToShow[0] > 1;
    }

    function getTargetSpread(dir) {
      if (dir === "next") return getSpreadPages(Math.min(total, pagesToShow[1] + 1));
      return getSpreadPages(Math.max(1, pagesToShow[0] - 1));
    }

    function clearCanvas() {
      var ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
    }

    spread.addEventListener("mousemove", function (e) {
      if (state.annotateMode || state.flipController || state.zoom > 1.05) return;
      var rect = spread.getBoundingClientRect();
      var W = rect.width / 2;
      var H = rect.height;
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      if (drag) {
        drag.moved = true;
        drag.lastX = x;
        drag.lastY = y;
        global.StudyPageFlip.renderInteractiveCurl(canvas, {
          pageW: W,
          pageH: H,
          direction: drag.dir,
          cornerY: drag.cornerY,
          px: x,
          py: y,
          revealedImg: drag.revealedImg,
          backImg: drag.backImg,
          filter: computeImageFilter()
        });
        return;
      }

      // Subtle inviting corner-peek when hovering near outer corners
      if (!state.flipAnim) return;
      var cornerZone = Math.min(95, W * 0.22);
      var nearRight = x > 2 * W - cornerZone && canTurn("next");
      var nearLeft = x < cornerZone && canTurn("prev");
      var nearBottom = y > H - cornerZone;
      var nearTop = y < cornerZone;

      if ((nearRight || nearLeft) && (nearBottom || nearTop)) {
        var dir = nearRight ? "next" : "prev";
        var target = getTargetSpread(dir);
        if (target.length === 2) {
          var cY = nearBottom ? H : 0;
          var peekX = dir === "next" ? 2 * W - 46 : 46;
          var peekY = cY === H ? H - 28 : 28;
          peeking = true;
          global.StudyPageFlip.renderInteractiveCurl(canvas, {
            pageW: W,
            pageH: H,
            direction: dir,
            cornerY: cY,
            px: peekX,
            py: peekY,
            revealedImg: getCachedImage(state.book.pages[(dir === "next" ? target[1] : target[0]) - 1]),
            backImg: getCachedImage(state.book.pages[(dir === "next" ? target[0] : target[1]) - 1]),
            filter: computeImageFilter()
          });
          return;
        }
      }

      if (peeking) {
        peeking = false;
        clearCanvas();
      }
    });

    spread.addEventListener("mouseleave", function () {
      if (peeking && !drag && !state.flipController) {
        peeking = false;
        clearCanvas();
      }
    });

    spread.addEventListener("mousedown", function (e) {
      if (state.annotateMode || e.button !== 0 || state.zoom > 1.05 || state.flipController) return;
      var rect = spread.getBoundingClientRect();
      var W = rect.width / 2;
      var H = rect.height;
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var dir = x >= W ? "next" : "prev";
      if (!canTurn(dir)) return;

      var target = getTargetSpread(dir);
      var cornerY = y < H * 0.35 ? 0 : H;

      if (!state.flipAnim || target.length !== 2) {
        // Simple click fallback for cover transitions or when animation disabled
        if (dir === "next") nextPage();
        else prevPage();
        return;
      }

      drag = {
        dir: dir,
        cornerY: cornerY,
        startX: x,
        startY: y,
        lastX: x,
        lastY: y,
        moved: false,
        targetSpread: target,
        revealedImg: getCachedImage(state.book.pages[(dir === "next" ? target[1] : target[0]) - 1]),
        backImg: getCachedImage(state.book.pages[(dir === "next" ? target[0] : target[1]) - 1])
      };
      spread.classList.add("curl-dragging");
      e.preventDefault();
    });

    function finishDrag(e) {
      if (!drag) return;
      var d = drag;
      drag = null;
      peeking = false;
      spread.classList.remove("curl-dragging");

      var rect = spread.getBoundingClientRect();
      var W = rect.width / 2;
      var H = rect.height;
      var endX = e ? e.clientX - rect.left : d.lastX;
      var endY = e ? e.clientY - rect.top : d.lastY;
      var dragDelta = Math.hypot(endX - d.startX, endY - d.startY);

      // Plain click (no drag): trigger smooth automatic full corner-curl flip!
      if (!d.moved || dragDelta < 10) {
        if (d.dir === "next") {
          goToPage(pagesToShow[1] + 1, { direction: "next", cornerY: d.cornerY });
        } else {
          goToPage(pagesToShow[0] - 1, { direction: "prev", cornerY: d.cornerY });
        }
        return;
      }

      // Dragged: commit if pulled past 28% across the book, otherwise gently snap back
      var pulledEnough = d.dir === "next" ? endX < 2 * W * 0.72 : endX > 2 * W * 0.28;
      if (pulledEnough) {
        var nextTargetPage = d.dir === "next" ? pagesToShow[1] + 1 : pagesToShow[0] - 1;
        goToPage(nextTargetPage, {
          direction: d.dir,
          cornerY: d.cornerY,
          startX: endX,
          startY: endY,
          duration: 300
        });
      } else {
        state.flipController = global.StudyPageFlip.animateCurlFlip(canvas, {
          pageW: W,
          pageH: H,
          direction: d.dir,
          cornerY: d.cornerY,
          startX: endX,
          startY: endY,
          revert: true,
          duration: 240,
          revealedImg: d.revealedImg,
          backImg: d.backImg,
          filter: computeImageFilter(),
          onComplete: function () {
            state.flipController = null;
            clearCanvas();
          }
        });
      }
    }

    window.addEventListener("mouseup", finishDrag, { passive: true });
    state.cleanupSpreadListeners = function () {
      window.removeEventListener("mouseup", finishDrag);
    };
  }

  function renderViewport(forceRebuildScroll, softDirection) {
    if (!state.book) return;
    if (state.cleanupSpreadListeners) {
      state.cleanupSpreadListeners();
      state.cleanupSpreadListeners = null;
    }

    dom.readerView.classList.toggle("scroll-mode", state.viewMode === "scroll");
    dom.viewport.classList.remove("mode-single", "mode-double", "mode-scroll");
    dom.viewport.classList.add("mode-" + state.viewMode);

    if (state.viewMode === "scroll") {
      if (forceRebuildScroll || !dom.viewport.querySelector(".scroll-page-wrapper")) {
        disconnectScrollObserver();
        dom.viewport.innerHTML = "";
        var frag = document.createDocumentFragment();
        var total = state.book.pages.length;

        for (var i = 1; i <= total; i++) {
          var wrap = document.createElement("div");
          wrap.className = "scroll-page-wrapper";
          wrap.dataset.scrollPage = String(i);

          wrap.appendChild(buildPageFrame(i, false));

          var cap = document.createElement("div");
          cap.className = "scroll-page-caption";
          cap.textContent = "Trang " + i + " / " + total;
          wrap.appendChild(cap);

          frag.appendChild(wrap);
        }
        dom.viewport.appendChild(frag);
        setupScrollObserver();
        scrollToPageElement(state.page, true);
      } else {
        updateAllRenderedImages();
      }
      updatePanCursor();
      return;
    }

    // Single or Double mode
    disconnectScrollObserver();
    dom.viewport.innerHTML = "";

    var pagesToShow = getSpreadPages(state.page);
    var isDouble = state.viewMode === "double" && pagesToShow.length === 2;

    var spread = document.createElement("div");
    spread.className =
      "page-spread" +
      (isDouble ? " is-double" : "") +
      (softDirection === "next" ? " anim-soft-next" : softDirection === "prev" ? " anim-soft-prev" : "");

    var leftFrame = null;
    var rightFrame = null;

    pagesToShow.forEach(function (pNum, idx) {
      var frame = buildPageFrame(pNum, isDouble);
      if (isDouble) {
        frame.classList.add(idx === 0 ? "page-left" : "page-right");
        if (idx === 0) leftFrame = frame;
        else rightFrame = frame;
      } else {
        // Single page or solo cover click navigation
        frame.addEventListener("click", function (e) {
          if (state.zoom > 1.05) return;
          var rect = frame.getBoundingClientRect();
          var relX = (e.clientX - rect.left) / rect.width;
          if (relX < 0.25) prevPage();
          else if (relX > 0.75) nextPage();
        });
      }
      spread.appendChild(frame);
    });

    if (isDouble) {
      attachInteractiveCurlHandlers(spread, leftFrame, rightFrame, pagesToShow);
    }

    dom.viewport.appendChild(spread);
    updatePanCursor();
    preloadNeighbors();
  }

  function updateAllRenderedImages() {
    if (!dom.viewport || !state.book) return;
    var isDouble = state.viewMode === "double" && dom.viewport.querySelectorAll(".page-frame").length === 2;
    var imgs = dom.viewport.querySelectorAll(".page-frame img");
    imgs.forEach(function (img) {
      applyImageSizing(img, isDouble);
    });
    updatePanCursor();
    requestAnimationFrame(redrawAllVisibleDrawCanvases);
  }

  function updatePanCursor() {
    var overflows =
      dom.viewport.scrollWidth > dom.viewport.clientWidth + 4 ||
      (state.viewMode !== "scroll" && dom.viewport.scrollHeight > dom.viewport.clientHeight + 4);
    dom.viewport.classList.toggle("can-pan", overflows && state.zoom > 1);
  }

  function setupScrollObserver() {
    if (!("IntersectionObserver" in window)) return;
    state.scrollObserver = new IntersectionObserver(
      function (entries) {
        if (state.isProgrammaticScroll || !state.book) return;
        var best = null;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        });
        if (best) {
          var p = parseInt(best.target.dataset.scrollPage, 10);
          if (p && p !== state.page) {
            state.page = p;
            global.StudyStorage.setLastPage(state.book.id, p);
            updatePageUI();
            onStateChangeCallback();
          }
        }
      },
      {
        root: dom.viewport,
        threshold: [0.35, 0.6]
      }
    );

    var wrappers = dom.viewport.querySelectorAll(".scroll-page-wrapper");
    wrappers.forEach(function (el) {
      state.scrollObserver.observe(el);
    });
  }

  function scrollToPageElement(pageNum, instant) {
    var el = dom.viewport.querySelector('.scroll-page-wrapper[data-scroll-page="' + pageNum + '"]');
    if (!el) return;
    state.isProgrammaticScroll = true;
    el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
    setTimeout(function () {
      state.isProgrammaticScroll = false;
    }, instant ? 120 : 450);
  }

  /* ========================================================================
     UI Sync (Scrubber, TOC, Bookmarks, Notes, Zoom)
     ======================================================================== */

  function getActiveChapterTitle(pageNum) {
    if (!state.book || !Array.isArray(state.book.toc) || !state.book.toc.length) {
      return "Trang " + pageNum;
    }
    var active = state.book.toc[0];
    for (var i = 0; i < state.book.toc.length; i++) {
      if (state.book.toc[i].page <= pageNum) {
        active = state.book.toc[i];
      } else {
        break;
      }
    }
    return active.title;
  }

  function updatePageUI() {
    if (!state.book) return;
    var total = state.book.pages.length;
    var spread = getSpreadPages(state.page);
    var bookState = global.StudyStorage.getBookState(state.book.id);

    dom.pageJumpInput.value = String(spread[0]);
    if (dom.pageSpreadSuffix) {
      dom.pageSpreadSuffix.textContent = spread.length === 2 ? "- " + spread[1] : "";
    }
    var pct = Math.round((spread[spread.length - 1] / total) * 100);
    dom.pageScrubber.value = String(spread[spread.length - 1]);
    if (dom.bottomProgressFill) {
      dom.bottomProgressFill.style.width = pct + "%";
    }
    var effectivePage = spread[spread.length - 1];
    dom.readingPercent.textContent = pct + "%";
    dom.chapter.textContent = getActiveChapterTitle(effectivePage);

    dom.btnPrev.disabled = spread[0] <= 1;
    dom.btnNext.disabled = spread[spread.length - 1] >= total;
    dom.btnFirst.disabled = state.page <= 1;
    dom.btnLast.disabled = state.page >= total;

    dom.btnZoomReset.textContent = Math.round(state.zoom * 100) + "%";

    var isBookmarked = bookState.bookmarks.some(function (b) {
      return spread.indexOf(b.page) >= 0;
    });
    dom.btnBookmark.classList.toggle("bookmarked", isBookmarked);

    // Sync active TOC item (reflect latest section visible on current spread)
    var tocBtns = dom.paneToc.querySelectorAll(".toc-item");
    var activeTocIndex = -1;
    if (state.book.toc) {
      for (var i = 0; i < state.book.toc.length; i++) {
        if (state.book.toc[i].page <= effectivePage) activeTocIndex = i;
      }
    }
    tocBtns.forEach(function (btn, idx) {
      btn.classList.toggle("active", idx === activeTocIndex);
    });

    // Sync active Thumbnail
    var thumbs = dom.thumbsGrid.querySelectorAll(".thumb-card");
    thumbs.forEach(function (card) {
      var p = parseInt(card.dataset.thumbPage, 10);
      card.classList.toggle("active", spread.indexOf(p) >= 0);
    });

    // Sync Note composer for current page
    dom.notePageLabel.textContent = "Ghi chú cho trang " + state.page;
    var existingNote = bookState.notes[String(state.page)];
    dom.noteTextarea.value = existingNote ? existingNote.text : "";
  }

  function syncViewModeButtons() {
    var btns = document.querySelectorAll("[data-view-mode]");
    btns.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.viewMode === state.viewMode);
    });
  }

  function syncThemeButtons() {
    var theme = document.documentElement.getAttribute("data-theme") || "light";
    var cards = document.querySelectorAll("[data-reader-theme]");
    cards.forEach(function (c) {
      c.classList.toggle("active", c.dataset.readerTheme === theme);
    });
  }

  /* ========================================================================
     Drawer Content Renderers
     ======================================================================== */

  function renderToc() {
    dom.paneToc.innerHTML = "";
    var toc = (state.book && state.book.toc) || [];
    if (!toc.length) {
      dom.paneToc.innerHTML = '<div class="empty-drawer-state">Cuốn sách này chưa có mục lục chi tiết. Bạn có thể chuyển sang tab <strong>Trang</strong> để xem nhanh hình thu nhỏ.</div>';
      return;
    }

    var frag = document.createDocumentFragment();
    toc.forEach(function (item) {
      var btn = document.createElement("button");
      btn.className = "toc-item level-" + (item.level || 1);
      btn.innerHTML =
        '<span>' + escapeHtml(item.title) + '</span>' +
        '<span class="toc-page-num">tr. ' + item.page + '</span>';
      btn.addEventListener("click", function () {
        goToPage(item.page);
      });
      frag.appendChild(btn);
    });
    dom.paneToc.appendChild(frag);
  }

  function buildThumbnails() {
    if (!state.book) return;
    dom.thumbsGrid.innerHTML = "";
    var bookState = global.StudyStorage.getBookState(state.book.id);
    var bmSet = new Set(bookState.bookmarks.map(function (b) { return b.page; }));
    var noteKeys = bookState.notes || {};

    var frag = document.createDocumentFragment();
    state.book.pages.forEach(function (src, index) {
      var pageNum = index + 1;
      var card = document.createElement("button");
      card.className = "thumb-card" + (pageNum === state.page ? " active" : "");
      card.dataset.thumbPage = String(pageNum);

      var badgesHtml = "";
      if (bmSet.has(pageNum) || noteKeys[String(pageNum)]) {
        badgesHtml = '<div class="thumb-badges">' +
          (bmSet.has(pageNum) ? '<span class="thumb-dot bm" title="Đã đánh dấu"></span>' : "") +
          (noteKeys[String(pageNum)] ? '<span class="thumb-dot note" title="Có ghi chú"></span>' : "") +
          '</div>';
      }

      card.innerHTML =
        badgesHtml +
        '<div class="thumb-img-wrap"><img src="' + src + '" alt="Trang ' + pageNum + '" loading="lazy" decoding="async" /></div>' +
        '<span class="thumb-label">Trang ' + pageNum + '</span>';

      card.addEventListener("click", function () {
        goToPage(pageNum);
      });
      frag.appendChild(card);
    });

    dom.thumbsGrid.appendChild(frag);
    state.thumbsBuiltForBookId = state.book.id;
  }

  function refreshThumbBadges(pageNum) {
    if (!state.book || state.thumbsBuiltForBookId !== state.book.id) return;
    var card = dom.thumbsGrid.querySelector('.thumb-card[data-thumb-page="' + pageNum + '"]');
    if (!card) return;
    var old = card.querySelector(".thumb-badges");
    if (old) old.remove();

    var bookState = global.StudyStorage.getBookState(state.book.id);
    var hasBm = bookState.bookmarks.some(function (b) { return b.page === pageNum; });
    var hasNote = !!bookState.notes[String(pageNum)];
    if (hasBm || hasNote) {
      var wrap = document.createElement("div");
      wrap.className = "thumb-badges";
      if (hasBm) wrap.innerHTML += '<span class="thumb-dot bm" title="Đã đánh dấu"></span>';
      if (hasNote) wrap.innerHTML += '<span class="thumb-dot note" title="Có ghi chú"></span>';
      card.insertBefore(wrap, card.firstChild);
    }
  }

  function renderBookmarksList() {
    if (!state.book) return;
    var bookState = global.StudyStorage.getBookState(state.book.id);
    dom.paneBookmarks.innerHTML = "";

    if (!bookState.bookmarks.length) {
      dom.paneBookmarks.innerHTML =
        '<div class="empty-drawer-state">Chưa có trang nào được đánh dấu.<br />Nhấn biểu tượng dấu trang hoặc phím <strong>B</strong> khi đọc để lưu lại trang quan trọng.</div>';
      return;
    }

    bookState.bookmarks.forEach(function (bm) {
      var card = document.createElement("div");
      card.className = "saved-item-card";
      card.innerHTML =
        '<div class="saved-item-head">' +
          '<span class="saved-page-pill">Trang ' + bm.page + '</span>' +
          '<button class="icon-btn" data-remove-bm="' + bm.page + '" title="Bỏ đánh dấu" style="width:26px;height:26px;">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="saved-item-text">' + escapeHtml(bm.label || getActiveChapterTitle(bm.page)) + '</div>';

      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-remove-bm]")) {
          e.stopPropagation();
          handleToggleBookmark(bm.page);
          return;
        }
        goToPage(bm.page);
      });

      dom.paneBookmarks.appendChild(card);
    });
  }

  function renderNotesList() {
    if (!state.book) return;
    var bookState = global.StudyStorage.getBookState(state.book.id);
    var entries = Object.keys(bookState.notes)
      .map(function (k) {
        return { page: parseInt(k, 10), text: bookState.notes[k].text };
      })
      .sort(function (a, b) {
        return a.page - b.page;
      });

    dom.notesList.innerHTML = "";
    if (!entries.length) {
      dom.notesList.innerHTML =
        '<div class="empty-drawer-state">Chưa có ghi chú nào cho cuốn sách này. Hãy viết ghi chú ở khung phía trên để lưu công thức hoặc bài tập quan trọng!</div>';
      return;
    }

    entries.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "saved-item-card";
      card.innerHTML =
        '<div class="saved-item-head">' +
          '<span class="saved-page-pill" style="background:var(--emerald-soft);color:var(--emerald);">Trang ' + item.page + '</span>' +
          '<button class="icon-btn" data-remove-note="' + item.page + '" title="Xóa ghi chú" style="width:26px;height:26px;">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="saved-item-text">' + escapeHtml(item.text) + '</div>';

      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-remove-note]")) {
          e.stopPropagation();
          global.StudyStorage.saveNote(state.book.id, item.page, "");
          renderNotesList();
          refreshThumbBadges(item.page);
          if (item.page === state.page) dom.noteTextarea.value = "";
          onStateChangeCallback();
          global.StudyHubUI.toast("Đã xóa ghi chú trang " + item.page);
          return;
        }
        goToPage(item.page);
      });

      dom.notesList.appendChild(card);
    });
  }

  /* ========================================================================
     Actions (Bookmark, Notes, Zoom, Modes, Theme)
     ======================================================================== */

  function handleToggleBookmark(pageOverride) {
    if (!state.book) return;
    var p = pageOverride || state.page;
    var res = global.StudyStorage.toggleBookmark(state.book.id, p, getActiveChapterTitle(p));
    renderBookmarksList();
    refreshThumbBadges(p);
    if (state.viewMode !== "scroll") {
      renderViewport(false);
    } else {
      // Update ribbon on that page in scroll mode
      var frame = dom.viewport.querySelector('.page-frame[data-page="' + p + '"]');
      if (frame) {
        var existing = frame.querySelector(".page-bookmark-ribbon");
        if (res.added && !existing) {
          var ribbon = document.createElement("div");
          ribbon.className = "page-bookmark-ribbon";
          frame.insertBefore(ribbon, frame.firstChild);
        } else if (!res.added && existing) {
          existing.remove();
        }
      }
    }
    updatePageUI();
    onStateChangeCallback();
    global.StudyHubUI.toast(res.added ? "Đã đánh dấu trang " + p : "Đã bỏ đánh dấu trang " + p);
  }

  function setViewMode(mode) {
    if (state.viewMode === mode) return;
    state.viewMode = mode;
    global.StudyStorage.savePrefs({ viewMode: mode });
    syncViewModeButtons();
    renderViewport(true);
    updatePageUI();
  }

  function setZoom(nextZoom) {
    state.zoom = Math.round(clamp(nextZoom, MIN_ZOOM, MAX_ZOOM) * 100) / 100;
    dom.btnZoomReset.textContent = Math.round(state.zoom * 100) + "%";
    clearAllCurlCanvases();
    updateAllRenderedImages();
  }

  function toggleFitMode() {
    state.fitMode = state.fitMode === "height" ? "width" : "height";
    state.zoom = 1;
    global.StudyStorage.savePrefs({ fitMode: state.fitMode });
    updateAllRenderedImages();
    dom.btnZoomReset.textContent = "100%";
    global.StudyHubUI.toast(state.fitMode === "height" ? "Chế độ: Vừa chiều cao màn hình" : "Chế độ: Vừa chiều rộng đọc");
  }

  function toggleDrawer() {
    state.drawerOpen = !state.drawerOpen;
    dom.drawer.classList.toggle("collapsed", !state.drawerOpen);
    dom.btnToggleDrawer.classList.toggle("active", state.drawerOpen);
    setTimeout(updateAllRenderedImages, 260);
  }

  function toggleZenMode() {
    state.zenMode = !state.zenMode;
    dom.readerView.classList.toggle("zen-mode", state.zenMode);
    if (state.zenMode && state.drawerOpen) {
      state.drawerOpen = false;
      dom.drawer.classList.add("collapsed");
      dom.btnToggleDrawer.classList.remove("active");
    }
    setTimeout(updateAllRenderedImages, 260);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      dom.readerView.requestFullscreen().catch(function () {});
    } else {
      document.exitFullscreen().catch(function () {});
    }
  }

  /* ========================================================================
     Event Binding (Controls, Drag-to-Pan, Wheel Zoom, Keyboard)
     ======================================================================== */

  function bindEvents() {
    dom.btnBack.addEventListener("click", closeReader);
    dom.btnToggleDrawer.addEventListener("click", toggleDrawer);
    dom.btnPrev.addEventListener("click", prevPage);
    dom.btnNext.addEventListener("click", nextPage);
    dom.btnFirst.addEventListener("click", function () { goToPage(1); });
    dom.btnLast.addEventListener("click", function () {
      if (state.book) goToPage(state.book.pages.length);
    });

    // View mode buttons
    document.querySelectorAll("[data-view-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setViewMode(btn.dataset.viewMode);
      });
    });

    // Zoom & Fit & Rotate
    dom.btnZoomIn.addEventListener("click", function () { setZoom(state.zoom + ZOOM_STEP); });
    dom.btnZoomOut.addEventListener("click", function () { setZoom(state.zoom - ZOOM_STEP); });
    dom.btnZoomReset.addEventListener("click", function () { setZoom(1); });
    dom.btnFitMode.addEventListener("click", toggleFitMode);
    dom.btnRotate.addEventListener("click", function () {
      state.rotation = (state.rotation + 90) % 360;
      updateAllRenderedImages();
    });

    // Bookmark
    dom.btnBookmark.addEventListener("click", function () { handleToggleBookmark(); });

    // Save note
    dom.btnSaveNote.addEventListener("click", function () {
      if (!state.book) return;
      global.StudyStorage.saveNote(state.book.id, state.page, dom.noteTextarea.value);
      renderNotesList();
      refreshThumbBadges(state.page);
      onStateChangeCallback();
      global.StudyHubUI.toast("Đã lưu ghi chú cho trang " + state.page);
    });

    // Turn current page/note directly into a Flashcard
    if (dom.btnNoteToFlashcard) {
      dom.btnNoteToFlashcard.addEventListener("click", function () {
        if (!state.book || !global.StudySubjects) return;
        global.StudySubjects.openAddFlashcardModal({
          subjectName: state.book.subject,
          front: getActiveChapterTitle(state.page) + " (Trang " + state.page + ")",
          back: dom.noteTextarea.value.trim(),
          sourceBookId: state.book.id,
          sourcePage: state.page
        });
      });
    }

    // Appearance Popover
    dom.btnAppearance.addEventListener("click", function (e) {
      e.stopPropagation();
      dom.appearancePopover.classList.toggle("open");
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".popover-anchor")) {
        dom.appearancePopover.classList.remove("open");
      }
    });

    document.querySelectorAll("[data-reader-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextTheme = btn.dataset.readerTheme;
        global.StudyHubUI.applyTheme(nextTheme);
        syncThemeButtons();
        // Auto-enable smart invert when switching to dark if user hasn't touched it
        if (nextTheme === "dark" && !state.smartInvert) {
          state.smartInvert = true;
          dom.optSmartInvert.checked = true;
          global.StudyStorage.savePrefs({ smartInvert: true });
        } else if (nextTheme !== "dark" && state.smartInvert) {
          state.smartInvert = false;
          dom.optSmartInvert.checked = false;
          global.StudyStorage.savePrefs({ smartInvert: false });
        }
        updateAllRenderedImages();
      });
    });

    dom.optCrispText.addEventListener("change", function () {
      state.crispText = dom.optCrispText.checked;
      global.StudyStorage.savePrefs({ crispText: state.crispText });
      updateAllRenderedImages();
    });

    dom.optSmartInvert.addEventListener("change", function () {
      state.smartInvert = dom.optSmartInvert.checked;
      global.StudyStorage.savePrefs({ smartInvert: state.smartInvert });
      updateAllRenderedImages();
    });

    dom.optCoverOffset.addEventListener("change", function () {
      state.coverOffset = dom.optCoverOffset.checked;
      global.StudyStorage.savePrefs({ coverOffset: state.coverOffset });
      if (state.viewMode === "double") {
        renderViewport(false);
        updatePageUI();
      }
    });

    if (dom.optFlipAnim) {
      dom.optFlipAnim.addEventListener("change", function () {
        state.flipAnim = dom.optFlipAnim.checked;
        global.StudyStorage.savePrefs({ flipAnim: state.flipAnim });
      });
    }

    if (dom.optFlipSound) {
      dom.optFlipSound.addEventListener("change", function () {
        state.flipSound = dom.optFlipSound.checked;
        global.StudyStorage.savePrefs({ flipSound: state.flipSound });
        if (state.flipSound) playPageTurnSound();
      });
    }

    if (dom.optFlipVolume) {
      dom.optFlipVolume.addEventListener("input", function () {
        state.flipVolume = parseInt(dom.optFlipVolume.value, 10) || 70;
        if (dom.flipVolVal) dom.flipVolVal.textContent = state.flipVolume + "%";
        global.StudyStorage.savePrefs({ flipVolume: state.flipVolume });
      });
      dom.optFlipVolume.addEventListener("change", function () {
        if (state.flipSound) playPageTurnSound();
      });
    }

    // Annotation Pen / Highlighter controls
    if (dom.btnAnnotateMode) {
      dom.btnAnnotateMode.addEventListener("click", function () { toggleAnnotateMode(); });
    }
    if (dom.btnDrawDone) {
      dom.btnDrawDone.addEventListener("click", function () { toggleAnnotateMode(false); });
    }
    document.querySelectorAll("[data-draw-tool]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.drawTool = btn.dataset.drawTool;
        document.querySelectorAll("[data-draw-tool]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });
    if (dom.btnDrawUndo) {
      dom.btnDrawUndo.addEventListener("click", function () {
        if (!state.book) return;
        var spread = getSpreadPages(state.page);
        var targetPage = state.lastDrawnPage && spread.indexOf(state.lastDrawnPage) >= 0 ? state.lastDrawnPage : spread[0];
        var st = global.StudyStorage.getBookState(state.book.id);
        var list = ((st.drawings && st.drawings[String(targetPage)]) || []).slice();
        if (!list.length && spread.length === 2) {
          targetPage = targetPage === spread[0] ? spread[1] : spread[0];
          list = ((st.drawings && st.drawings[String(targetPage)]) || []).slice();
        }
        if (!list.length) return;
        list.pop();
        global.StudyStorage.savePageStrokes(state.book.id, targetPage, list);
        redrawAllVisibleDrawCanvases();
      });
    }
    if (dom.btnDrawClear) {
      dom.btnDrawClear.addEventListener("click", function () {
        if (!state.book) return;
        var spread = getSpreadPages(state.page);
        spread.forEach(function (p) {
          global.StudyStorage.savePageStrokes(state.book.id, p, []);
        });
        redrawAllVisibleDrawCanvases();
        global.StudyHubUI.toast("Đã xóa nét vẽ trên trang hiện tại");
      });
    }

    dom.optBrightness.addEventListener("input", function () {
      state.brightness = parseInt(dom.optBrightness.value, 10) || 100;
      dom.brightnessVal.textContent = state.brightness + "%";
      global.StudyStorage.savePrefs({ brightness: state.brightness });
      updateAllRenderedImages();
    });

    // Zen / Fullscreen / Shortcuts
    dom.btnZen.addEventListener("click", toggleZenMode);
    dom.btnExitZen.addEventListener("click", toggleZenMode);
    dom.btnFullscreen.addEventListener("click", toggleFullscreen);
    dom.btnShortcuts.addEventListener("click", function () {
      global.StudyHubUI.openModal("modal-shortcuts");
    });

    // Drawer tabs
    document.querySelectorAll("[data-drawer-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var name = tab.dataset.drawerTab;
        state.drawerTab = name;
        document.querySelectorAll("[data-drawer-tab]").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        document.querySelectorAll(".drawer-pane").forEach(function (p) {
          p.classList.toggle("active", p.id === "pane-" + name);
        });
        if (name === "thumbs" && state.book && state.thumbsBuiltForBookId !== state.book.id) {
          buildThumbnails();
        }
      });
    });

    // Page Scrubber & Jump Input
    dom.pageScrubber.addEventListener("input", function () {
      var p = parseInt(dom.pageScrubber.value, 10);
      dom.pageJumpInput.value = String(p);
      if (state.book) {
        var pct = Math.round((p / state.book.pages.length) * 100);
        dom.readingPercent.textContent = pct + "%";
        if (dom.bottomProgressFill) dom.bottomProgressFill.style.width = pct + "%";
      }
    });

    dom.pageScrubber.addEventListener("change", function () {
      goToPage(parseInt(dom.pageScrubber.value, 10));
    });

    dom.pageJumpInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        goToPage(parseInt(dom.pageJumpInput.value, 10));
        dom.pageJumpInput.blur();
      } else if (e.key === "Escape") {
        e.preventDefault();
        dom.pageJumpInput.blur();
      }
    });

    dom.pageJumpInput.addEventListener("change", function () {
      goToPage(parseInt(dom.pageJumpInput.value, 10));
    });

    // Ctrl + Wheel Zoom
    dom.viewport.addEventListener(
      "wheel",
      function (e) {
        if (e.ctrlKey && state.book) {
          e.preventDefault();
          var delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
          setZoom(state.zoom + delta);
        }
      },
      { passive: false }
    );

    // Double-click viewport to toggle quick zoom (disabled while annotating or on unzoomed 2-page flipbook)
    dom.viewport.addEventListener("dblclick", function (e) {
      if (state.annotateMode) return;
      if (!e.target.closest(".page-frame")) return;
      if (state.viewMode === "double" && state.zoom <= 1.05) return;
      setZoom(state.zoom > 1.1 ? 1 : 1.55);
    });

    // Drag to Pan when zoomed
    var isPanning = false;
    var panStartX = 0;
    var panStartY = 0;
    var panScrollLeft = 0;
    var panScrollTop = 0;

    dom.viewport.addEventListener("mousedown", function (e) {
      if (state.zoom <= 1 || e.button !== 0) return;
      isPanning = true;
      dom.viewport.classList.add("panning");
      panStartX = e.clientX;
      panStartY = e.clientY;
      panScrollLeft = dom.viewport.scrollLeft;
      panScrollTop = dom.viewport.scrollTop;
    });

    window.addEventListener("mousemove", function (e) {
      if (!isPanning) return;
      dom.viewport.scrollLeft = panScrollLeft - (e.clientX - panStartX);
      dom.viewport.scrollTop = panScrollTop - (e.clientY - panStartY);
    });

    window.addEventListener("mouseup", function () {
      if (!isPanning) return;
      isPanning = false;
      dom.viewport.classList.remove("panning");
    });

    // Touch swipe page navigation on mobile (when zoom is 1x and not annotating/scrolling)
    var touchStartX = 0;
    var touchStartY = 0;
    var touchTracking = false;
    dom.viewport.addEventListener("touchstart", function (e) {
      if (!state.book || state.annotateMode || state.viewMode === "scroll" || state.zoom > 1.05) {
        touchTracking = false;
        return;
      }
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchTracking = true;
      } else {
        touchTracking = false;
      }
    }, { passive: true });

    dom.viewport.addEventListener("touchend", function (e) {
      if (!touchTracking || !e.changedTouches || !e.changedTouches.length) return;
      touchTracking = false;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) nextPage();
        else prevPage();
      }
    }, { passive: true });

    // Resize listener
    window.addEventListener("resize", function () {
      if (state.book) updateAllRenderedImages();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", function (e) {
      if (!state.book) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector(".modal-backdrop.open")) {
        if (e.key === "Escape") global.StudyHubUI.closeAllModals();
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          if (state.viewMode !== "scroll") {
            e.preventDefault();
            nextPage();
          }
          break;
        case "ArrowLeft":
        case "PageUp":
          if (state.viewMode !== "scroll") {
            e.preventDefault();
            prevPage();
          }
          break;
        case "Home":
          e.preventDefault();
          goToPage(1);
          break;
        case "End":
          e.preventDefault();
          goToPage(state.book.pages.length);
          break;
        case "1":
          setViewMode("single");
          break;
        case "2":
          setViewMode("double");
          break;
        case "3":
          setViewMode("scroll");
          break;
        case "+":
        case "=":
          e.preventDefault();
          setZoom(state.zoom + ZOOM_STEP);
          break;
        case "-":
        case "_":
          e.preventDefault();
          setZoom(state.zoom - ZOOM_STEP);
          break;
        case "0":
          e.preventDefault();
          setZoom(1);
          break;
        case "w":
        case "W":
          toggleFitMode();
          break;
        case "r":
        case "R":
          state.rotation = (state.rotation + 90) % 360;
          updateAllRenderedImages();
          break;
        case "b":
        case "B":
          handleToggleBookmark();
          break;
        case "s":
        case "S":
          toggleDrawer();
          break;
        case "h":
        case "H":
          toggleAnnotateMode();
          break;
        case "z":
        case "Z":
          toggleZenMode();
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "g":
        case "G":
          e.preventDefault();
          dom.pageJumpInput.focus();
          dom.pageJumpInput.select();
          break;
        case "?":
          global.StudyHubUI.openModal("modal-shortcuts");
          break;
        case "Escape":
          var openUtil = document.querySelector(".utility-panel.open");
          if (openUtil) {
            document.querySelectorAll(".utility-panel.open").forEach(function (p) { p.classList.remove("open"); });
          } else if (dom.appearancePopover.classList.contains("open")) {
            dom.appearancePopover.classList.remove("open");
          } else if (state.annotateMode) {
            toggleAnnotateMode(false);
          } else if (state.zenMode) {
            toggleZenMode();
          } else {
            closeReader();
          }
          break;
      }
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  global.StudyReader = {
    init: init,
    openBook: openBook,
    closeReader: closeReader,
    syncThemeButtons: syncThemeButtons,
    updateAllRenderedImages: updateAllRenderedImages
  };
})(window);
