/**
 * StudyHub — Built-in Study Utilities
 * 1. Live Pomodoro Focus Timer (persisted daily count, works inside Ebook Reader too)
 * 2. Scientific Calculator & Physics/Engineering Constants Sheet
 * 3. Ctrl+K Global Command Search (Subjects, Books, TOC Chapters, Flashcards, Quizzes, Notes)
 */
(function (global) {
  "use strict";

  var POMO_KEY = "studyhub_pomo_stats_v1";
  var SCRATCHPAD_KEY = "studyhub_scratchpad_v1";

  var ambient = {
    type: "off", // off | rain | brown | library
    volume: 0.35,
    ctx: null,
    nodes: []
  };

  var PHYSICS_CONSTANTS = [
    { sym: "ε₀", name: "Hằng số điện môi chân không", val: "8.854e-12", unit: "F/m (C²/N·m²)", expr: "8.8541878e-12" },
    { sym: "k", name: "Hằng số Coulomb 1/(4πε₀)", val: "8.988e9", unit: "N·m²/C²", expr: "8.9875518e9" },
    { sym: "μ₀", name: "Hằng số từ trường chân không", val: "4π × 10⁻⁷", unit: "H/m", expr: "(4*pi*1e-7)" },
    { sym: "c", name: "Tốc độ ánh sáng chân không", val: "2.998e8", unit: "m/s", expr: "2.99792458e8" },
    { sym: "e", name: "Điện tích nguyên tố", val: "1.602e-19", unit: "C", expr: "1.6021766e-19" },
    { sym: "mₑ", name: "Khối lượng electron", val: "9.109e-31", unit: "kg", expr: "9.1093837e-31" },
    { sym: "mₚ", name: "Khối lượng proton", val: "1.673e-27", unit: "kg", expr: "1.6726219e-27" },
    { sym: "h", name: "Hằng số Planck", val: "6.626e-34", unit: "J·s", expr: "6.62607015e-34" },
    { sym: "k_B", name: "Hằng số Boltzmann", val: "1.381e-23", unit: "J/K", expr: "1.380649e-23" },
    { sym: "N_A", name: "Hằng số Avogadro", val: "6.022e23", unit: "mol⁻¹", expr: "6.02214076e23" },
    { sym: "R", name: "Hằng số khí lý tưởng", val: "8.314", unit: "J/(mol·K)", expr: "8.3144626" },
    { sym: "g", name: "Gia tốc trọng trường chuẩn", val: "9.807", unit: "m/s²", expr: "9.80665" }
  ];

  var pomo = {
    mode: "focus", // focus | deep | break
    durationSec: 25 * 60,
    remainingSec: 25 * 60,
    running: false,
    timerId: null
  };

  function qs(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMathHtml(str) {
    if (global.StudyMath && global.StudyMath.renderInlineText) {
      return global.StudyMath.renderInlineText(str);
    }
    return escapeHtml(str).replace(/([A-Za-z0-9]+)\u20D7/g, '<span class="math-vec">$1</span>');
  }

  function init() {
    initPomodoro();
    initAmbientSoundscape();
    initScratchpad();
    initCalculatorAndConstants();
    initCommandSearch();

    // Close utility floating panels when clicking outside
    document.addEventListener("click", function (e) {
      var panels = [
        { id: "panel-pomodoro", trigger: "[data-toggle-pomo]" },
        { id: "panel-calculator", trigger: "[data-toggle-calc]" },
        { id: "panel-scratchpad", trigger: "[data-toggle-scratch]" }
      ];
      panels.forEach(function (cfg) {
        var el = qs(cfg.id);
        if (el && el.classList.contains("open")) {
          if (!e.target.closest("#" + cfg.id) && !e.target.closest(cfg.trigger)) {
            el.classList.remove("open");
          }
        }
      });
    });
  }

  function closeOtherPanels(exceptId) {
    ["panel-pomodoro", "panel-calculator", "panel-scratchpad"].forEach(function (id) {
      if (id !== exceptId) {
        var el = qs(id);
        if (el) el.classList.remove("open");
      }
    });
  }

  /* ========================================================================
     1. Live Pomodoro Focus Timer
     ======================================================================== */

  function getTodayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function getPomoStats() {
    try {
      var raw = localStorage.getItem(POMO_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && parsed.date === getTodayKey()) return parsed;
    } catch (e) {}
    return { date: getTodayKey(), sessions: 0, minutes: 0 };
  }

  function recordCompletedSession(mins) {
    var st = getPomoStats();
    st.sessions += 1;
    st.minutes += mins;
    try {
      localStorage.setItem(POMO_KEY, JSON.stringify(st));
    } catch (e) {}
    renderPomoStats();
  }

  function renderPomoStats() {
    var el = qs("pomo-today-stats");
    if (!el) return;
    var st = getPomoStats();
    el.textContent = "Hôm nay: " + st.sessions + " phiên · " + st.minutes + " phút tập trung";
  }

  function formatMMSS(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function playGentleChime() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      [523.25, 659.25, 783.99].forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.48);
      });
    } catch (e) {}
  }

  function syncPomoUI() {
    var formatted = formatMMSS(pomo.remainingSec);
    var big = qs("pomo-big-time");
    if (big) big.textContent = formatted;

    var modeLabel = qs("pomo-mode-label");
    if (modeLabel) {
      modeLabel.textContent =
        pomo.mode === "break" ? "Nghỉ ngơi thư giãn" : pomo.mode === "deep" ? "Phiên học sâu 50 phút" : "Tập trung Pomodoro";
    }

    var startBtn = qs("btn-pomo-start");
    if (startBtn) {
      startBtn.textContent = pomo.running ? "Tạm dừng" : "Bắt đầu";
    }

    document.querySelectorAll("[data-pomo-time]").forEach(function (el) {
      el.textContent = formatted;
    });

    document.querySelectorAll("[data-toggle-pomo]").forEach(function (pill) {
      pill.classList.toggle("running", pomo.running && pomo.mode !== "break");
      pill.classList.toggle("break-mode", pomo.running && pomo.mode === "break");
    });

    document.querySelectorAll("[data-pomo-preset]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.pomoPreset === pomo.mode);
    });
  }

  function startOrPausePomo() {
    if (pomo.running) {
      clearInterval(pomo.timerId);
      pomo.timerId = null;
      pomo.running = false;
      syncPomoUI();
      return;
    }

    pomo.running = true;
    syncPomoUI();
    pomo.timerId = setInterval(function () {
      pomo.remainingSec -= 1;
      if (pomo.remainingSec <= 0) {
        clearInterval(pomo.timerId);
        pomo.timerId = null;
        pomo.running = false;
        pomo.remainingSec = 0;
        syncPomoUI();
        playGentleChime();
        if (pomo.mode !== "break") {
          recordCompletedSession(Math.round(pomo.durationSec / 60));
          global.StudyHubUI.toast("Hoàn thành phiên tập trung! Hãy nghỉ 5 phút nhé.");
        } else {
          global.StudyHubUI.toast("Hết giờ nghỉ! Sẵn sàng quay lại học tiếp.");
        }
        return;
      }
      syncPomoUI();
    }, 1000);
  }

  function setPomoPreset(mode) {
    if (pomo.running) {
      clearInterval(pomo.timerId);
      pomo.timerId = null;
      pomo.running = false;
    }
    pomo.mode = mode;
    pomo.durationSec = mode === "deep" ? 50 * 60 : mode === "break" ? 5 * 60 : 25 * 60;
    pomo.remainingSec = pomo.durationSec;
    syncPomoUI();
  }

  function initPomodoro() {
    document.querySelectorAll("[data-toggle-pomo]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeOtherPanels("panel-pomodoro");
        qs("panel-pomodoro").classList.toggle("open");
      });
    });

    qs("btn-close-pomo").addEventListener("click", function () {
      qs("panel-pomodoro").classList.remove("open");
    });

    qs("btn-pomo-start").addEventListener("click", startOrPausePomo);
    qs("btn-pomo-reset").addEventListener("click", function () {
      setPomoPreset(pomo.mode);
    });

    document.querySelectorAll("[data-pomo-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPomoPreset(btn.dataset.pomoPreset);
      });
    });

    renderPomoStats();
    syncPomoUI();
  }

  /* ========================================================================
     1B. Ambient Study Soundscape (Soft Rain / Brown Noise / Warm Library)
     ======================================================================== */

  function stopAmbientAudio() {
    ambient.nodes.forEach(function (n) {
      try {
        if (n.stop) n.stop();
        if (n.disconnect) n.disconnect();
      } catch (e) {}
    });
    ambient.nodes = [];
    ambient.masterGain = null;
  }

  function startAmbientAudio(type) {
    stopAmbientAudio();
    ambient.type = type;

    document.querySelectorAll("[data-ambient]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.ambient === type);
    });

    if (type === "off") return;

    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!ambient.ctx) ambient.ctx = new AudioCtor();
      if (ambient.ctx.state === "suspended") {
        ambient.ctx.resume().catch(function () {});
      }

      var ctx = ambient.ctx;
      var sr = ctx.sampleRate;
      var len = sr * 4; // 4s seamless loop buffer
      var buf = ctx.createBuffer(1, len, sr);
      var out = buf.getChannelData(0);

      if (type === "brown" || type === "library") {
        var last = 0;
        for (var i = 0; i < len; i++) {
          var w = Math.random() * 2 - 1;
          last = (last + 0.02 * w) / 1.02;
          out[i] = last * 3.2;
        }
      } else {
        // Soft rain: pink noise with subtle gentle droplet modulation
        var b0 = 0, b1 = 0, b2 = 0, b3 = 0;
        for (var j = 0; j < len; j++) {
          var wn = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + wn * 0.029;
          b1 = 0.985 * b1 + wn * 0.032;
          b2 = 0.950 * b2 + wn * 0.048;
          b3 = 0.850 * b3 + wn * 0.060;
          var drop = Math.random() < 0.0007 ? (Math.random() - 0.5) * 0.35 : 0;
          out[j] = (b0 + b1 + b2 + b3) * 0.52 + drop;
        }
      }

      // Crossfade last 0.1s into first 0.1s for seamless click-free loop
      var fadeSamples = Math.floor(sr * 0.1);
      for (var k = 0; k < fadeSamples; k++) {
        var alpha = k / fadeSamples;
        out[k] = out[k] * alpha + out[len - fadeSamples + k] * (1 - alpha);
      }

      var src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      var filter = ctx.createBiquadFilter();
      if (type === "rain") {
        filter.type = "bandpass";
        filter.frequency.value = 1100;
        filter.Q.value = 0.45;
      } else if (type === "library") {
        filter.type = "lowpass";
        filter.frequency.value = 420;
      } else {
        filter.type = "lowpass";
        filter.frequency.value = 280;
      }

      var gain = ctx.createGain();
      gain.gain.value = ambient.volume * (type === "rain" ? 0.28 : 0.36);
      ambient.masterGain = gain;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();

      ambient.nodes = [src, filter, gain];
    } catch (e) {}
  }

  function initAmbientSoundscape() {
    document.querySelectorAll("[data-ambient]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startAmbientAudio(btn.dataset.ambient);
      });
    });

    var volSlider = qs("ambient-vol-slider");
    if (volSlider) {
      volSlider.addEventListener("input", function () {
        ambient.volume = (parseInt(volSlider.value, 10) || 0) / 100;
        if (ambient.masterGain) {
          ambient.masterGain.gain.value = ambient.volume * (ambient.type === "rain" ? 0.28 : 0.36);
        }
      });
    }
  }

  /* ========================================================================
     1C. Floating Quick Scratchpad (Giấy nháp giải bài nhanh)
     ======================================================================== */

  function initScratchpad() {
    var area = qs("scratchpad-textarea");
    var status = qs("scratchpad-status");
    if (!area) return;

    try {
      area.value = localStorage.getItem(SCRATCHPAD_KEY) || "";
    } catch (e) {}

    document.querySelectorAll("[data-toggle-scratch]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeOtherPanels("panel-scratchpad");
        var panel = qs("panel-scratchpad");
        panel.classList.toggle("open");
        if (panel.classList.contains("open")) {
          setTimeout(function () { area.focus(); }, 40);
        }
      });
    });

    qs("btn-close-scratch").addEventListener("click", function () {
      qs("panel-scratchpad").classList.remove("open");
    });

    var saveTimer = null;
    area.addEventListener("input", function () {
      if (status) status.textContent = "Đang lưu...";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        try {
          localStorage.setItem(SCRATCHPAD_KEY, area.value);
        } catch (e) {}
        if (status) status.textContent = "Đã tự động lưu";
      }, 300);
    });

    qs("btn-scratch-copy").addEventListener("click", function () {
      if (!area.value.trim()) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(area.value).catch(function () {});
      }
      global.StudyHubUI.toast("Đã sao chép nội dung giấy nháp");
    });

    qs("btn-scratch-clear").addEventListener("click", function () {
      if (!area.value.trim()) return;
      if (window.confirm("Xóa toàn bộ nội dung giấy nháp?")) {
        area.value = "";
        try { localStorage.removeItem(SCRATCHPAD_KEY); } catch (e) {}
        if (status) status.textContent = "Đã xóa nháp";
      }
    });
  }

  /* ========================================================================
     2. Scientific Calculator & Physics Constants Panel
     ======================================================================== */

  function safeEvaluateExpr(raw) {
    var expr = String(raw || "").trim();
    if (!expr) return "";

    // Replace friendly tokens with safe JS Math equivalents
    var normalized = expr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/,/g, ".")
      .replace(/\^/g, "**")
      .replace(/π/g, "pi")
      .replace(/ε₀/g, "eps0")
      .replace(/μ₀/g, "mu0");

    // Allow only safe identifier tokens, numbers, operators, parens, whitespace
    if (/[^0-9a-zA-Z_+\-*/().\s]/.test(normalized)) {
      throw new Error("Biểu thức chứa ký tự không hợp lệ");
    }

    var scope = {
      pi: Math.PI,
      e: Math.E,
      eps0: 8.8541878e-12,
      mu0: 4 * Math.PI * 1e-7,
      c: 2.99792458e8,
      qe: 1.6021766e-19,
      h: 6.62607015e-34,
      kB: 1.380649e-23,
      me: 9.1093837e-31,
      sqrt: Math.sqrt,
      abs: Math.abs,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      asin: Math.asin,
      acos: Math.acos,
      atan: Math.atan,
      ln: Math.log,
      log: function (x) { return Math.log(x) / Math.LN10; },
      exp: Math.exp,
      pow: Math.pow
    };

    var keys = Object.keys(scope);
    var vals = keys.map(function (k) { return scope[k]; });
    var fn = new Function(keys.join(","), '"use strict"; return (' + normalized + ");");
    var res = fn.apply(null, vals);

    if (typeof res !== "number" || !isFinite(res)) {
      throw new Error("Không xác định");
    }
    return res;
  }

  function formatNumberResult(num) {
    if (num === 0) return "0";
    var abs = Math.abs(num);
    if (abs >= 1e6 || abs < 1e-3) {
      return num.toExponential(4);
    }
    return String(Number(num.toPrecision(8)));
  }

  function initCalculatorAndConstants() {
    document.querySelectorAll("[data-toggle-calc]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeOtherPanels("panel-calculator");
        qs("panel-calculator").classList.toggle("open");
      });
    });

    qs("btn-close-calc").addEventListener("click", function () {
      qs("panel-calculator").classList.remove("open");
    });

    // Switch Calculator vs Constants tabs
    document.querySelectorAll("[data-calc-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.dataset.calcTab;
        document.querySelectorAll("[data-calc-tab]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        qs("calc-pane-eval").style.display = tab === "eval" ? "flex" : "none";
        qs("calc-pane-const").style.display = tab === "const" ? "flex" : "none";
      });
    });

    var exprInput = qs("calc-expr-input");
    var outputEl = qs("calc-output");

    function runCalc() {
      var val = exprInput.value.trim();
      if (!val) {
        outputEl.textContent = "0";
        return;
      }
      try {
        var num = safeEvaluateExpr(val);
        outputEl.textContent = formatNumberResult(num);
      } catch (e) {
        outputEl.textContent = "Lỗi cú pháp";
      }
    }

    exprInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        runCalc();
      }
    });
    qs("btn-calc-eval").addEventListener("click", runCalc);
    qs("btn-calc-clear").addEventListener("click", function () {
      exprInput.value = "";
      outputEl.textContent = "0";
      exprInput.focus();
    });

    // Quick insert buttons
    document.querySelectorAll("[data-calc-insert]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tok = btn.dataset.calcInsert;
        var pos = exprInput.selectionStart || exprInput.value.length;
        exprInput.value = exprInput.value.slice(0, pos) + tok + exprInput.value.slice(pos);
        exprInput.focus();
      });
    });

    // Build Physics Constants list
    var constList = qs("physics-constants-list");
    constList.innerHTML = "";
    PHYSICS_CONSTANTS.forEach(function (c) {
      var row = document.createElement("div");
      row.className = "constant-row";
      row.title = "Nhấn để đưa vào máy tính & sao chép";
      row.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
          '<span class="constant-sym">' + escapeHtml(c.sym) + '</span>' +
          '<div class="constant-name">' + escapeHtml(c.name) + '</div>' +
        '</div>' +
        '<div class="constant-val">' +
          '<div>' + escapeHtml(c.val) + '</div>' +
          '<div style="font-size:10px;color:var(--ink-muted);font-weight:500;">' + escapeHtml(c.unit) + '</div>' +
        '</div>';
      row.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(c.val).catch(function () {});
        }
        exprInput.value = (exprInput.value ? exprInput.value + "*" : "") + c.expr;
        global.StudyHubUI.toast("Đã chép " + c.sym + " = " + c.val + " vào máy tính");
      });
      constList.appendChild(row);
    });
  }

  /* ========================================================================
     3. Global Command Search (Ctrl + K)
     ======================================================================== */

  function openCommandSearch() {
    global.StudyHubUI.openModal("modal-cmd-search");
    var input = qs("cmd-search-input");
    input.value = "";
    renderCommandResults("");
    setTimeout(function () {
      input.focus();
    }, 30);
  }

  function renderCommandResults(query) {
    var container = qs("cmd-search-results");
    var q = (query || "").trim().toLowerCase();
    container.innerHTML = "";

    var sections = [];

    // 1. Subjects
    var subjects = global.StudyCourses.getSubjects();
    var matchedSubjects = subjects.filter(function (s) {
      return !q || s.name.toLowerCase().indexOf(q) !== -1 || s.code.toLowerCase().indexOf(q) !== -1 || s.description.toLowerCase().indexOf(q) !== -1;
    });
    if (matchedSubjects.length) {
      sections.push({
        title: "Môn học",
        items: matchedSubjects.slice(0, 6).map(function (s) {
          return {
            title: s.name,
            sub: s.description,
            badge: s.code,
            action: function () {
              global.StudySubjects.openSubjectWorkspace(s.id, "materials");
            }
          };
        })
      });
    }

    // 2. Books & TOC Chapters
    var books = global.StudyLibrary ? global.StudyLibrary.getBooks() : [];
    var bookMatches = [];
    books.forEach(function (b) {
      if (!q || b.title.toLowerCase().indexOf(q) !== -1 || (b.author || "").toLowerCase().indexOf(q) !== -1) {
        bookMatches.push({
          title: b.title,
          sub: b.subject + " · " + b.pages.length + " trang",
          badge: "Ebook",
          action: function () {
            var st = global.StudyStorage.getBookState(b.id);
            global.StudyReader.openBook(b, st.lastPage);
          }
        });
      }
      if (q && Array.isArray(b.toc)) {
        b.toc.forEach(function (ch) {
          if (ch.title.toLowerCase().indexOf(q) !== -1) {
            bookMatches.push({
              title: ch.title,
              sub: b.title + " · Trang " + ch.page,
              badge: "Mục lục",
              action: function () {
                global.StudyReader.openBook(b, ch.page);
              }
            });
          }
        });
      }
    });
    if (bookMatches.length) {
      sections.push({ title: "Sách & Mục lục", items: bookMatches.slice(0, 6) });
    }

    // 3. Flashcards across all subjects
    var fcMatches = [];
    subjects.forEach(function (s) {
      var cards = global.StudyCourses.getFlashcards(s.id);
      cards.forEach(function (c) {
        if (
          !q ||
          c.front.toLowerCase().indexOf(q) !== -1 ||
          (c.formula || "").toLowerCase().indexOf(q) !== -1 ||
          (c.back || "").toLowerCase().indexOf(q) !== -1
        ) {
          fcMatches.push({
            title: c.front,
            sub: s.name + (c.formula ? " · $" + c.formula.split("\n")[0] + "$" : ""),
            badge: "Flashcard",
            action: function () {
              global.StudySubjects.openSubjectWorkspace(s.id, "flashcards", { focusCardId: c.id });
            }
          });
        }
      });
    });
    if (fcMatches.length && (q || fcMatches.length <= 4)) {
      sections.push({ title: "Flashcards công thức", items: fcMatches.slice(0, 6) });
    }

    // 4. Conceptual Quizzes
    var qzMatches = [];
    if (q) {
      subjects.forEach(function (s) {
        var qsList = global.StudyCourses.getQuizzes(s.id);
        qsList.forEach(function (item) {
          if (item.question.toLowerCase().indexOf(q) !== -1 || (item.explanation || "").toLowerCase().indexOf(q) !== -1) {
            qzMatches.push({
              title: item.question,
              sub: s.name + " · " + (item.tag || "Trắc nghiệm"),
              badge: "Trắc nghiệm",
              action: function () {
                global.StudySubjects.openSubjectWorkspace(s.id, "quiz", { focusQuizId: item.id });
              }
            });
          }
        });
      });
    }
    if (qzMatches.length) {
      sections.push({ title: "Trắc nghiệm bản chất", items: qzMatches.slice(0, 5) });
    }

    // 5. Collected Exams (Đề sưu tầm)
    var examMatches = [];
    if (global.StudyCourses.getExams) {
      subjects.forEach(function (s) {
        var exList = global.StudyCourses.getExams(s.id);
        exList.forEach(function (ex) {
          if (!q || ex.title.toLowerCase().indexOf(q) !== -1 || (ex.tag || "").toLowerCase().indexOf(q) !== -1) {
            examMatches.push({
              title: ex.title,
              sub: s.name + " · " + (ex.questions ? ex.questions.length : 0) + " câu · " + (ex.source || ""),
              badge: "Đề sưu tầm",
              action: function () {
                global.StudySubjects.openSubjectWorkspace(s.id, "exams");
              }
            });
          }
        });
      });
    }
    if (examMatches.length && q) {
      sections.push({ title: "Đề sưu tầm", items: examMatches.slice(0, 6) });
    }

    if (!sections.length) {
      container.innerHTML =
        '<div style="padding:32px 16px;text-align:center;color:var(--ink-muted);font-size:13px;">Không tìm thấy kết quả nào cho "' + escapeHtml(query) + '".</div>';
      return;
    }

    sections.forEach(function (sec) {
      var title = document.createElement("div");
      title.className = "cmd-group-title";
      title.textContent = sec.title;
      container.appendChild(title);

      sec.items.forEach(function (item) {
        var btn = document.createElement("button");
        btn.className = "cmd-item";
        btn.innerHTML =
          '<div style="min-width:0;">' +
            '<div class="cmd-item-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + formatMathHtml(item.title) + '</div>' +
            '<div class="cmd-item-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + formatMathHtml(item.sub) + '</div>' +
          '</div>' +
          '<span class="cmd-type-badge">' + escapeHtml(item.badge) + '</span>';
        btn.addEventListener("click", function () {
          global.StudyHubUI.closeAllModals();
          item.action();
        });
        container.appendChild(btn);
      });
    });
  }

  function initCommandSearch() {
    document.querySelectorAll("[data-open-cmd]").forEach(function (btn) {
      btn.addEventListener("click", openCommandSearch);
    });

    var input = qs("cmd-search-input");
    if (input) {
      input.addEventListener("input", function () {
        renderCommandResults(input.value);
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCommandSearch();
      } else if (e.key === "Escape") {
        var cmdModal = qs("modal-cmd-search");
        if (cmdModal && cmdModal.classList.contains("open")) {
          global.StudyHubUI.closeAllModals();
        }
        closeOtherPanels("");
      }
    });
  }

  global.StudyUtilities = {
    init: init,
    openCommandSearch: openCommandSearch
  };
})(window);
