/**
 * Kingplace — Scientific Flashcard Studio (FSRS-5 DSR + Active Recall + Analytics)
 * Implements Anki-grade FSRS-5 spaced repetition, bidirectional active recall,
 * progressive scaffolding hints, think-time metacognition, undo/bury, cram mode,
 * SVG forgetting curve, 7-day workload forecast, and atomic Formula Quiz.
 */
(function (global) {
  "use strict";

  var state = {
    subjectId: null,
    mode: "fsrs",          // fsrs | cram | formula-quiz
    direction: "forward",  // forward (Concept -> Formula) | reverse (Formula -> Concept)
    tagFilter: "all",      // "all" or specific tag string
    deckListFilter: "all", // all | due | new | learning | mature | leech
    deckSearch: "",
    showAnalytics: false,
    extraNewToday: 0,      // user clicked "Học thêm 10 thẻ mới"

    // Active card runtime state
    activeCardId: null,
    cramQueue: [],
    cramIndex: 0,
    flipped: false,
    hintShown: false,
    recallDraft: "",
    cardShownAt: 0,
    lastThinkMs: 0,
    timerInterval: null,
    undoStack: [],

    // Formula Quiz state
    fqQuestions: [],
    fqIndex: 0,
    fqAnswers: {},
    fqFinished: false
  };

  var callbacks = {
    onOpenBookPage: function () {},
    onOpenAddModal: function () {},
    onOpenEditModal: function () {},
    onDeckChanged: function () {}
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

  function formatInlineMath(str) {
    if (global.StudyMath && global.StudyMath.renderInlineText) {
      return global.StudyMath.renderInlineText(str);
    }
    return escapeHtml(str);
  }

  function formatRichMath(str) {
    if (global.StudyMath && global.StudyMath.renderRichMathHtml) {
      return global.StudyMath.renderRichMathHtml(str);
    }
    return formatInlineMath(str);
  }

  function formatFormula(str, isMini) {
    if (global.StudyMath && global.StudyMath.renderFormulaBlock) {
      return global.StudyMath.renderFormulaBlock(str, !!isMini);
    }
    return formatInlineMath(str);
  }

  function findBookById(bookId) {
    if (!bookId || !global.StudyLibrary) return null;
    var books = global.StudyLibrary.getBooks() || [];
    return books.find(function (b) { return b.id === bookId; }) || null;
  }

  function stopThinkTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startThinkTimer() {
    stopThinkTimer();
    state.cardShownAt = Date.now();
    state.lastThinkMs = 0;
    state.timerInterval = setInterval(function () {
      if (state.flipped) {
        stopThinkTimer();
        return;
      }
      var el = qs("fc-think-timer");
      if (!el) {
        stopThinkTimer();
        return;
      }
      var sec = ((Date.now() - state.cardShownAt) / 1000).toFixed(1);
      el.textContent = sec + "s";
    }, 100);
  }

  function init(cbs) {
    if (cbs) {
      callbacks = Object.assign({}, callbacks, cbs);
    }
    bindSettingsModal();
    bindKeyboardShortcuts();
  }

  function resetForSubject(subjectId, focusCardId) {
    stopThinkTimer();
    state.subjectId = subjectId;
    state.tagFilter = "all";
    state.deckListFilter = "all";
    state.deckSearch = "";
    state.extraNewToday = 0;
    state.activeCardId = focusCardId || null;
    state.flipped = false;
    state.hintShown = false;
    state.recallDraft = "";
    state.undoStack = [];
    state.cramQueue = [];
    state.cramIndex = 0;
    state.fqQuestions = [];
    state.fqIndex = 0;
    state.fqAnswers = {};
    state.fqFinished = false;
    if (focusCardId) {
      state.mode = "cram";
    } else {
      state.mode = "fsrs";
    }
  }

  /* ========================================================================
     Deck Filtering & Queue Helpers
     ======================================================================== */

  function getFilteredCards(allCards) {
    var list = allCards.slice();
    if (state.tagFilter && state.tagFilter !== "all") {
      list = list.filter(function (c) { return (c.tag || "Công thức") === state.tagFilter; });
    }
    if (state.direction === "reverse") {
      var withFormula = list.filter(function (c) { return c.formula && c.formula.trim(); });
      if (withFormula.length) list = withFormula;
    }
    return list;
  }

  function getUniqueTags(allCards) {
    var seen = {};
    var out = [];
    allCards.forEach(function (c) {
      var t = (c.tag || "Công thức").trim();
      if (!seen[t]) {
        seen[t] = true;
        out.push(t);
      }
    });
    return out;
  }

  function rebuildCramQueue(cards, shuffleFlag) {
    var list = cards.slice();
    if (shuffleFlag) {
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = list[i];
        list[i] = list[j];
        list[j] = tmp;
      }
    } else if (global.StudyFSRS && global.StudyCourses.getFsrsSettings().interleaving) {
      list = global.StudyFSRS.interleaveByTag(list);
    }
    state.cramQueue = list.map(function (c) { return c.id; });
    if (state.activeCardId) {
      var idx = state.cramQueue.indexOf(state.activeCardId);
      state.cramIndex = idx >= 0 ? idx : 0;
    } else {
      state.cramIndex = 0;
    }
  }

  function buildFormulaQuizDeck(cards) {
    var eligible = cards.filter(function (c) { return c.front && c.formula; });
    if (eligible.length < 2) return [];

    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    }

    return shuffle(eligible).map(function (card) {
      var others = eligible.filter(function (o) { return o.id !== card.id && o.formula !== card.formula; });
      var sameTag = shuffle(others.filter(function (o) { return o.tag && card.tag && o.tag === card.tag; }));
      var diffTag = shuffle(others.filter(function (o) { return !o.tag || !card.tag || o.tag !== card.tag; }));
      var distractors = sameTag.concat(diffTag).slice(0, 3);
      var choices = shuffle([card].concat(distractors));
      var correctIdx = choices.findIndex(function (c) { return c.id === card.id; });
      return {
        id: "fq-" + card.id,
        card: card,
        options: choices.map(function (c) { return c.formula; }),
        answerIndex: correctIdx
      };
    });
  }

  /* ========================================================================
     SVG Forgetting Curve & 7-Day Forecast Charts
     ======================================================================== */

  function buildForgettingCurveSvg(card, settings, avgStability) {
    var FSRS = global.StudyFSRS;
    var rTarget = settings.desiredRetention || 0.90;
    var f = card ? FSRS.ensureCardFsrs(card) : null;
    var isRealCard = f && f.state !== "new" && f.stability > 0;
    var stability = isRealCard ? f.stability : (avgStability > 0 ? avgStability : 3.17);
    var elapsedDays = isRealCard && f.lastReview ? Math.max(0, (Date.now() - f.lastReview) / FSRS.DAY_MS) : 0;
    var optimalDays = FSRS.nextIntervalDays(stability, rTarget, 365);
    var maxDays = Math.max(10, Math.ceil(Math.max(optimalDays * 2.2, elapsedDays * 1.3, stability * 2.2)));

    var W = 380;
    var H = 152;
    var padL = 34;
    var padR = 14;
    var padT = 14;
    var padB = 26;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function xPos(day) { return padL + (Math.min(day, maxDays) / maxDays) * plotW; }
    function yPos(r) { return padT + (1 - Math.max(0, Math.min(1, r))) * plotH; }

    var pts = [];
    var steps = 48;
    for (var i = 0; i <= steps; i++) {
      var d = (maxDays * i) / steps;
      var r = FSRS.forgettingCurve(d, stability);
      pts.push(xPos(d).toFixed(1) + "," + yPos(r).toFixed(1));
    }
    var areaPts = padL + "," + (padT + plotH) + " " + pts.join(" ") + " " + xPos(maxDays).toFixed(1) + "," + (padT + plotH);

    var yTarget = yPos(rTarget).toFixed(1);
    var xOptNum = xPos(optimalDays);
    var xOpt = xOptNum.toFixed(1);
    var yOpt = yPos(FSRS.forgettingCurve(optimalDays, stability)).toFixed(1);
    var showOptXTick = (xOptNum - padL >= 36) && ((W - padR) - xOptNum >= 40);
    var optDotLabel = !showOptXTick
      ? '<text x="' + (xOptNum + 8).toFixed(1) + '" y="' + Math.max(padT + 9, parseFloat(yOpt) - 6).toFixed(1) + '" text-anchor="start" class="fc-svg-lbl is-emerald">' + optimalDays + 'd</text>'
      : "";

    var nowMarker = "";
    if (isRealCard && elapsedDays > 0) {
      var rNow = FSRS.forgettingCurve(elapsedDays, stability);
      var xNow = xPos(elapsedDays).toFixed(1);
      var yNow = yPos(rNow).toFixed(1);
      nowMarker =
        '<line x1="' + xNow + '" y1="' + yNow + '" x2="' + xNow + '" y2="' + (padT + plotH) + '" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="3,2"/>' +
        '<circle cx="' + xNow + '" cy="' + yNow + '" r="4.5" fill="var(--amber)" stroke="#fff" stroke-width="1.5"/>';
    }

    var titleText = isRealCard
      ? "Đường cong quên thẻ hiện tại (S = " + stability + " ngày)"
      : "Mô phỏng đường cong quên FSRS-5 (S = " + stability + " ngày)";

    return (
      '<div class="fc-chart-box">' +
        '<div class="fc-chart-head">' +
          '<span>' + titleText + '</span>' +
          '<span class="fc-chart-badge">Mục tiêu R = ' + Math.round(rTarget * 100) + '% · Ôn sau ' + optimalDays + ' ngày</span>' +
        '</div>' +
        '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fc-curve-svg" aria-label="Đường cong quên FSRS-5">' +
          '<defs>' +
            '<linearGradient id="fsrsCurveGrad" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/>' +
              '<stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>' +
            '</linearGradient>' +
          '</defs>' +
          // Grid horizontal lines (100%, 75%, 50%)
          '<line x1="' + padL + '" y1="' + yPos(1) + '" x2="' + (W - padR) + '" y2="' + yPos(1) + '" stroke="var(--border-subtle)" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + yPos(0.5) + '" x2="' + (W - padR) + '" y2="' + yPos(0.5) + '" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="2,3"/>' +
          '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="var(--border-strong)" stroke-width="1"/>' +
          // Target Retention dashed line
          '<line x1="' + padL + '" y1="' + yTarget + '" x2="' + (W - padR) + '" y2="' + yTarget + '" stroke="var(--emerald)" stroke-width="1.3" stroke-dasharray="4,3"/>' +
          // Area & Curve
          '<polygon points="' + areaPts + '" fill="url(#fsrsCurveGrad)"/>' +
          '<polyline points="' + pts.join(" ") + '" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          // Optimal Review Marker
          '<line x1="' + xOpt + '" y1="' + yOpt + '" x2="' + xOpt + '" y2="' + (padT + plotH) + '" stroke="var(--emerald)" stroke-width="1.2" stroke-dasharray="3,2"/>' +
          '<circle cx="' + xOpt + '" cy="' + yOpt + '" r="4.5" fill="var(--emerald)" stroke="#fff" stroke-width="1.5"/>' +
          optDotLabel +
          nowMarker +
          // Y-axis labels
          '<text x="' + (padL - 5) + '" y="' + (yPos(1) + 3) + '" text-anchor="end" class="fc-svg-lbl">100%</text>' +
          '<text x="' + (padL - 5) + '" y="' + (parseFloat(yTarget) + 3) + '" text-anchor="end" class="fc-svg-lbl is-emerald">' + Math.round(rTarget * 100) + '%</text>' +
          '<text x="' + (padL - 5) + '" y="' + (yPos(0.5) + 3) + '" text-anchor="end" class="fc-svg-lbl">50%</text>' +
          '<text x="' + (padL - 5) + '" y="' + (padT + plotH + 3) + '" text-anchor="end" class="fc-svg-lbl">0%</text>' +
          // X-axis labels
          '<text x="' + padL + '" y="' + (H - 6) + '" text-anchor="start" class="fc-svg-lbl">0 ngày</text>' +
          (showOptXTick ? '<text x="' + xOpt + '" y="' + (H - 6) + '" text-anchor="middle" class="fc-svg-lbl is-emerald">' + optimalDays + 'd</text>' : "") +
          '<text x="' + (W - padR) + '" y="' + (H - 6) + '" text-anchor="end" class="fc-svg-lbl">' + maxDays + ' ngày</text>' +
        '</svg>' +
      '</div>'
    );
  }

  function buildForecastHtml(analytics) {
    var maxC = Math.max(1, Math.max.apply(null, analytics.forecast.map(function (d) { return d.count; })));
    var bars = analytics.forecast
      .map(function (day, idx) {
        var hPct = Math.round((day.count / maxC) * 100);
        return (
          '<div class="fc-forecast-col">' +
            '<span class="fc-forecast-num">' + (day.count || "") + '</span>' +
            '<div class="fc-forecast-track">' +
              '<div class="fc-forecast-bar' + (idx === 0 ? " is-today" : "") + '" style="height:' + (day.count ? Math.max(10, hPct) : 0) + '%"></div>' +
            '</div>' +
            '<span class="fc-forecast-day">' + (idx === 0 ? "Nay" : idx === 1 ? "Mai" : "+" + idx + "d") + '</span>' +
          '</div>'
        );
      })
      .join("");

    var total = Math.max(1, analytics.totalCards);
    var m = analytics.maturity;
    var pNew = (m.new / total) * 100;
    var pLearn = (m.learning / total) * 100;
    var pYoung = (m.young / total) * 100;
    var pMature = (m.mature / total) * 100;

    return (
      '<div class="fc-chart-box">' +
        '<div class="fc-chart-head">' +
          '<span>Dự báo lịch ôn 7 ngày tới</span>' +
          '<span class="fc-chart-badge">' + analytics.totalCards + ' thẻ tổng</span>' +
        '</div>' +
        '<div class="fc-forecast-grid">' + bars + '</div>' +
        '<div class="fc-maturity-wrap">' +
          '<div class="fc-maturity-bar">' +
            '<span class="fc-mat-seg is-mature" style="width:' + pMature + '%"></span>' +
            '<span class="fc-mat-seg is-young" style="width:' + pYoung + '%"></span>' +
            '<span class="fc-mat-seg is-learning" style="width:' + pLearn + '%"></span>' +
            '<span class="fc-mat-seg is-new" style="width:' + pNew + '%"></span>' +
          '</div>' +
          '<div class="fc-maturity-legend">' +
            '<span><i class="dot is-mature"></i>Chín muồi: <strong>' + m.mature + '</strong></span>' +
            '<span><i class="dot is-young"></i>Còn non: <strong>' + m.young + '</strong></span>' +
            '<span><i class="dot is-learning"></i>Đang học: <strong>' + m.learning + '</strong></span>' +
            '<span><i class="dot is-new"></i>Mới: <strong>' + m.new + '</strong></span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     Main Render Entry Point
     ======================================================================== */

  function renderPane(pane, sub) {
    if (!pane || !sub) return;
    stopThinkTimer();

    if (state.subjectId !== sub.id) {
      resetForSubject(sub.id);
    }

    var all = global.StudyCourses.getFlashcards(sub.id);
    var settings = global.StudyCourses.getFsrsSettings();
    var logs = global.StudyCourses.getReviewLogs(sub.id);
    var FSRS = global.StudyFSRS;
    var analytics = FSRS.computeDeckAnalytics(all, logs, settings);

    // Apply extraNewToday budget if user asked to learn more new cards
    var effSettings = Object.assign({}, settings, {
      newCardsPerDay: (settings.newCardsPerDay || 20) + state.extraNewToday
    });

    var filteredPool = getFilteredCards(all);
    var smart = FSRS.buildSmartQueue(filteredPool, effSettings, analytics.todayNew);
    var tags = getUniqueTags(all);

    pane.innerHTML = "";

    /* 1. Top Scientific Studio Toolbar */
    var toolbar = document.createElement("div");
    toolbar.className = "fc-toolbar";
    toolbar.innerHTML =
      '<div class="fc-toolbar-left">' +
        '<div class="segmented-control">' +
          '<button class="seg-btn ' + (state.mode === "fsrs" ? "active" : "") + '" data-fc-mode="fsrs" title="Lịch lặp lại ngắt quãng khoa học FSRS-5">Học FSRS-5</button>' +
          '<button class="seg-btn ' + (state.mode === "cram" ? "active" : "") + '" data-fc-mode="cram" title="Ôn tự do trước kỳ thi, không làm thay đổi lịch FSRS">Ôn cấp tốc</button>' +
          '<button class="seg-btn ' + (state.mode === "formula-quiz" ? "active" : "") + '" data-fc-mode="formula-quiz" title="Trắc nghiệm nhận diện công thức tự động">Trắc nghiệm CT</button>' +
        '</div>' +
        (state.mode !== "formula-quiz"
          ? '<div class="segmented-control fc-dir-control">' +
              '<button class="seg-btn ' + (state.direction === "forward" ? "active" : "") + '" data-fc-dir="forward" title="Nhìn tên định lý → nhớ công thức">Xuôi</button>' +
              '<button class="seg-btn ' + (state.direction === "reverse" ? "active" : "") + '" data-fc-dir="reverse" title="Nhìn công thức → gọi tên & bản chất">Ngược</button>' +
            '</div>'
          : "") +
      '</div>' +
      '<div class="fc-toolbar-right">' +
        '<button class="btn btn-secondary btn-sm ' + (state.showAnalytics ? "is-active-toggle" : "") + '" id="btn-fc-analytics" title="Đường cong quên & Dự báo ôn tập 7 ngày">' +
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' +
          '<span>Phân tích</span>' +
        '</button>' +
        '<button class="btn btn-secondary btn-sm" id="btn-fc-settings" title="Cài đặt thuật toán FSRS-5 & Độ nhớ mục tiêu">' +
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>' +
          '<span>FSRS ' + Math.round(settings.desiredRetention * 100) + '%</span>' +
        '</button>' +
        '<button class="btn btn-secondary btn-sm" id="btn-fc-bulk">Tạo hàng loạt</button>' +
        '<button class="btn btn-primary btn-sm" id="btn-fc-add">+ Thêm thẻ</button>' +
      '</div>';
    pane.appendChild(toolbar);

    toolbar.querySelectorAll("[data-fc-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextMode = btn.dataset.fcMode;
        if (nextMode === state.mode) return;
        state.mode = nextMode;
        state.flipped = false;
        state.hintShown = false;
        state.recallDraft = "";
        if (nextMode === "cram") {
          rebuildCramQueue(filteredPool, false);
        } else if (nextMode === "formula-quiz") {
          state.fqQuestions = buildFormulaQuizDeck(filteredPool.length >= 2 ? filteredPool : all);
          state.fqIndex = 0;
          state.fqAnswers = {};
          state.fqFinished = false;
        }
        renderPane(pane, sub);
      });
    });

    toolbar.querySelectorAll("[data-fc-dir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.direction = btn.dataset.fcDir;
        state.flipped = false;
        state.hintShown = false;
        state.recallDraft = "";
        if (state.mode === "cram") rebuildCramQueue(getFilteredCards(all), false);
        renderPane(pane, sub);
      });
    });

    toolbar.querySelector("#btn-fc-analytics").addEventListener("click", function () {
      state.showAnalytics = !state.showAnalytics;
      renderPane(pane, sub);
    });
    toolbar.querySelector("#btn-fc-settings").addEventListener("click", function () {
      openSettingsModal(sub);
    });
    toolbar.querySelector("#btn-fc-add").addEventListener("click", function () {
      callbacks.onOpenAddModal(sub.id);
    });
    toolbar.querySelector("#btn-fc-bulk").addEventListener("click", function () {
      qs("bulk-fc-text").value = "";
      global.StudyHubUI.openModal("modal-bulk-flashcard");
    });

    /* Empty Deck State */
    if (!all.length) {
      var empty = document.createElement("div");
      empty.className = "empty-module-box";
      empty.innerHTML =
        '<h3>Chưa có Flashcard cho môn ' + escapeHtml(sub.name) + '</h3>' +
        '<p>Hệ thống đã sẵn sàng với thuật toán <strong>FSRS-5 (DSR)</strong> chuẩn Anki. Tạo thẻ công thức đầu tiên hoặc dán tóm tắt để tách hàng loạt!</p>' +
        '<div style="display:flex;gap:8px;margin-top:6px;">' +
          '<button class="btn btn-primary btn-sm" id="btn-empty-fc-add">+ Tạo Flashcard đầu tiên</button>' +
          '<button class="btn btn-secondary btn-sm" id="btn-empty-fc-bulk">Tạo từ văn bản</button>' +
        '</div>';
      empty.querySelector("#btn-empty-fc-add").addEventListener("click", function () {
        callbacks.onOpenAddModal(sub.id);
      });
      empty.querySelector("#btn-empty-fc-bulk").addEventListener("click", function () {
        qs("bulk-fc-text").value = "";
        global.StudyHubUI.openModal("modal-bulk-flashcard");
      });
      pane.appendChild(empty);
      return;
    }

    /* Formula Quiz Mode */
    if (state.mode === "formula-quiz") {
      if (!state.fqQuestions.length) {
        state.fqQuestions = buildFormulaQuizDeck(filteredPool.length >= 2 ? filteredPool : all);
      }
      renderFormulaQuiz(pane, sub, all, filteredPool);
      return;
    }

    /* Resolve Active Card (for Analytics Curve + Study Stage) */
    var activeCard = null;
    if (state.mode === "fsrs") {
      if (smart.queue.length) {
        if (state.activeCardId) {
          activeCard = smart.queue.find(function (c) { return c.id === state.activeCardId; }) || smart.queue[0];
        } else {
          activeCard = smart.queue[0];
        }
        state.activeCardId = activeCard.id;
      } else {
        state.activeCardId = null;
      }
    } else {
      // Cram Mode
      var mapById = {};
      filteredPool.forEach(function (c) { mapById[c.id] = c; });
      state.cramQueue = state.cramQueue.filter(function (id) { return !!mapById[id]; });
      if (!state.cramQueue.length) {
        rebuildCramQueue(filteredPool, false);
      }
      if (state.cramIndex >= state.cramQueue.length) state.cramIndex = 0;
      activeCard = state.cramQueue.length ? mapById[state.cramQueue[state.cramIndex]] : null;
      state.activeCardId = activeCard ? activeCard.id : null;
    }

    /* 2. Collapsible Memory Science Analytics Dashboard */
    if (state.showAnalytics) {
      var dash = document.createElement("div");
      dash.className = "fc-analytics-panel";
      dash.innerHTML =
        '<div class="fc-kpi-grid">' +
          '<div class="fc-kpi-card">' +
            '<span class="fc-kpi-label">Tỉ lệ nhớ thực tế</span>' +
            '<strong class="fc-kpi-val is-emerald">' + (analytics.trueRetention !== null ? analytics.trueRetention + "%" : "—") + '</strong>' +
            '<span class="fc-kpi-sub">Mục tiêu FSRS: ' + Math.round(settings.desiredRetention * 100) + '%</span>' +
          '</div>' +
          '<div class="fc-kpi-card">' +
            '<span class="fc-kpi-label">Xác suất nhớ TB (R)</span>' +
            '<strong class="fc-kpi-val is-accent">' + (analytics.avgRetrievability !== null ? analytics.avgRetrievability + "%" : "—") + '</strong>' +
            '<span class="fc-kpi-sub">Độ ổn định S: ' + analytics.avgStability + ' ngày</span>' +
          '</div>' +
          '<div class="fc-kpi-card">' +
            '<span class="fc-kpi-label">Hôm nay &amp; Phản xạ</span>' +
            '<strong class="fc-kpi-val">' + analytics.todayTotal + ' lượt</strong>' +
            '<span class="fc-kpi-sub">' + (analytics.avgThinkSec ? "TB " + analytics.avgThinkSec + "s / thẻ" : "Chưa có lượt ôn") + '</span>' +
          '</div>' +
          '<div class="fc-kpi-card">' +
            '<span class="fc-kpi-label">Chuỗi học &amp; Thẻ yếu</span>' +
            '<strong class="fc-kpi-val is-amber">' + analytics.streak + ' ngày</strong>' +
            '<span class="fc-kpi-sub">' + (analytics.leeches > 0 ? analytics.leeches + " thẻ Hay quên (Leech)" : "Không có thẻ Hay quên") + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="fc-charts-grid">' +
          buildForgettingCurveSvg(activeCard, settings, analytics.avgStability) +
          buildForecastHtml(analytics) +
        '</div>';
      pane.appendChild(dash);
    }

    /* 3. Anki-style Live Queue Strip + Chapter Filter + Undo/Bury */
    var statusStrip = document.createElement("div");
    statusStrip.className = "fc-queue-strip";

    var tagOptionsHtml =
      '<option value="all">Tất cả chương (' + all.length + ')</option>' +
      tags
        .map(function (t) {
          var cnt = all.filter(function (c) { return (c.tag || "Công thức") === t; }).length;
          return '<option value="' + escapeHtml(t) + '"' + (state.tagFilter === t ? " selected" : "") + '>' + escapeHtml(t) + ' (' + cnt + ')</option>';
        })
        .join("");

    statusStrip.innerHTML =
      '<div class="fc-queue-counters">' +
        (state.mode === "fsrs"
          ? '<span class="fsrs-q-pill is-new" title="Thẻ mới trong hạn mức hôm nay">Mới <strong>' + smart.counts.newCount + '</strong></span>' +
            '<span class="fsrs-q-pill is-learning" title="Thẻ đang học / học lại trong phiên">Đang học <strong>' + smart.counts.learningCount + '</strong></span>' +
            '<span class="fsrs-q-pill is-review" title="Thẻ đến hạn ôn tập dài hạn">Cần ôn <strong>' + smart.counts.reviewCount + '</strong></span>' +
            (settings.interleaving ? '<span class="fsrs-meta-chip" title="Rohrer & Taylor: Trộn xen kẽ chương giúp tăng khả năng phân biệt công thức">Xen kẽ</span>' : "")
          : '<span class="fsrs-q-pill is-cram">Ôn cấp tốc <strong>' + (state.cramIndex + 1) + '/' + state.cramQueue.length + '</strong></span>' +
            '<span class="fsrs-meta-chip">Không làm xáo lịch FSRS</span>' +
            '<button class="btn btn-secondary btn-xs" id="btn-fc-cram-shuffle">Xáo trộn</button>') +
      '</div>' +
      '<div class="fc-queue-tools">' +
        '<select class="select-field fc-tag-select" id="fc-tag-select" aria-label="Lọc theo chương">' + tagOptionsHtml + '</select>' +
        (state.mode === "fsrs"
          ? '<button class="btn btn-secondary btn-xs" id="btn-fc-undo" title="Hoàn tác lượt chấm vừa rồi (Phím Z)"' + (!state.undoStack.length ? " disabled" : "") + '>Hoàn tác (Z)</button>'
          : "") +
        (state.mode === "fsrs" && activeCard
          ? '<button class="btn btn-secondary btn-xs" id="btn-fc-bury" title="Tạm hoãn thẻ này sang ngày mai (Phím B)">Hoãn (B)</button>'
          : "") +
      '</div>';
    pane.appendChild(statusStrip);

    statusStrip.querySelector("#fc-tag-select").addEventListener("change", function (e) {
      state.tagFilter = e.target.value;
      state.flipped = false;
      state.hintShown = false;
      state.recallDraft = "";
      state.activeCardId = null;
      if (state.mode === "cram") rebuildCramQueue(getFilteredCards(all), false);
      renderPane(pane, sub);
    });

    var cramShufBtn = statusStrip.querySelector("#btn-fc-cram-shuffle");
    if (cramShufBtn) {
      cramShufBtn.addEventListener("click", function () {
        rebuildCramQueue(filteredPool, true);
        state.flipped = false;
        state.hintShown = false;
        renderPane(pane, sub);
        global.StudyHubUI.toast("Đã xáo trộn bộ thẻ ôn cấp tốc");
      });
    }

    var undoBtn = statusStrip.querySelector("#btn-fc-undo");
    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        performUndo(pane, sub);
      });
    }

    var buryBtn = statusStrip.querySelector("#btn-fc-bury");
    if (buryBtn && activeCard) {
      buryBtn.addEventListener("click", function () {
        performBury(pane, sub, activeCard);
      });
    }

    /* 4. Study Stage: Either Completed State or Active 3D Card */
    if (!activeCard) {
      renderCompletedTodayBox(pane, sub, all, smart, analytics);
    } else {
      renderActiveCardStage(pane, sub, activeCard, settings, smart);
    }

    /* 5. Full Scientific Deck Overview Grid Below */
    renderDeckOverview(pane, sub, all, settings);
  }

  /* ========================================================================
     Active 3D Card Stage (Active Recall + Hint + Rating Lock + FSRS Buttons)
     ======================================================================== */

  function renderActiveCardStage(pane, sub, card, settings, smart) {
    var FSRS = global.StudyFSRS;
    var f = FSRS.ensureCardFsrs(card);
    var rNow = FSRS.getCardRetrievability(card);
    var stageCode = FSRS.getCardMaturityStage(card);
    var isLeech = FSRS.isCardLeech(card, settings);
    var previews = FSRS.previewAllRatings(card, settings);
    var srcBook = card.sourceBookId ? findBookById(card.sourceBookId) : null;
    var isReverse = state.direction === "reverse" && card.formula;

    var stageBadgeMap = {
      new: { text: "Thẻ mới", cls: "is-new" },
      learning: { text: f.state === "relearning" ? "Học lại" : "Đang học", cls: "is-learning" },
      young: { text: "Còn non" + (rNow !== null ? " · R " + Math.round(rNow * 100) + "%" : ""), cls: "is-young" },
      mature: { text: "Chín muồi" + (rNow !== null ? " · R " + Math.round(rNow * 100) + "%" : ""), cls: "is-mature" }
    };
    var stBadge = stageBadgeMap[stageCode] || stageBadgeMap.new;

    var hintText = state.hintShown ? FSRS.extractSmartHint(card, state.direction) : "";
    var thinkSec = state.lastThinkMs ? (state.lastThinkMs / 1000).toFixed(1) : "0.0";
    var thinkTone = state.lastThinkMs < 6000 ? "is-fast" : state.lastThinkMs <= 14000 ? "is-med" : "is-slow";

    // Front face content
    var frontMainHtml = isReverse
      ? '<div class="fc-reverse-cue">Nhìn công thức — tự truy xuất tên định luật &amp; ý nghĩa các đại lượng</div>' +
        '<div class="fc-formula-box">' + formatFormula(card.formula, false) + '</div>'
      : '<div class="fc-front-text">' + formatInlineMath(card.front) + '</div>';

    // Back face content
    var backMainHtml = isReverse
      ? '<div class="fc-front-text" style="font-size:21px;">' + formatInlineMath(card.front) + '</div>' +
        '<div class="fc-formula-box is-compact">' + formatFormula(card.formula, false) + '</div>' +
        (card.back ? '<div class="fc-back-explain">' + formatRichMath(card.back) + '</div>' : "")
      : (card.formula ? '<div class="fc-formula-box">' + formatFormula(card.formula, false) + '</div>' : "") +
        (card.back ? '<div class="fc-back-explain">' + formatRichMath(card.back) + '</div>' : "");

    var telemetryHtml =
      f.state === "new"
        ? '<span class="fc-telemetry-pill">Chưa có lịch sử FSRS · Sẽ khởi tạo DSR sau lượt này</span>'
        : '<span class="fc-telemetry-pill" title="Độ ổn định trí nhớ (số ngày để R giảm về 90%)">S: <strong>' + f.stability + ' ngày</strong></span>' +
          '<span class="fc-telemetry-pill" title="Độ khó nội tại của thẻ theo thang 1–10">D: <strong>' + f.difficulty + '/10</strong></span>' +
          (rNow !== null ? '<span class="fc-telemetry-pill" title="Xác suất nhớ tại thời điểm hiện tại">R: <strong>' + Math.round(rNow * 100) + '%</strong></span>' : "");

    var leechTipHtml = isLeech
      ? '<div class="fc-leech-alert">' +
          '<strong>Thẻ Hay quên (Leech · quên ' + f.lapses + ' lần):</strong> Theo quy tắc <em>SuperMemo 20 Rules</em>, hãy tách thẻ thành ý nhỏ hơn, thêm ví dụ số hoặc sửa cách diễn đạt cho dễ nhớ.' +
        '</div>'
      : "";

    var draftCompareHtml =
      '<div class="fc-draft-compare" id="fc-draft-compare" style="' + (state.recallDraft.trim() ? "" : "display:none;") + '">' +
        '<strong>Nháp tự kiểm tra của bạn:</strong> <span id="fc-draft-compare-text">' + escapeHtml(state.recallDraft.trim()) + '</span>' +
      '</div>';

    var stage = document.createElement("div");
    stage.className = "fc-stage";
    stage.innerHTML =
      '<div class="fc-scene" id="fc-scene">' +
        '<div class="fc-card-3d ' + (state.flipped ? "is-flipped" : "") + '" id="fc-card-3d">' +
          /* FRONT FACE */
          '<div class="fc-face fc-face-front">' +
            '<div class="fc-face-top">' +
              '<div class="fc-face-badges">' +
                '<span class="fc-tag-chip">' + escapeHtml(card.tag || "Công thức") + '</span>' +
                (isReverse ? '<span class="fc-dir-chip">Chiều ngược</span>' : "") +
                (isLeech ? '<span class="fc-leech-pill">Hay quên · ' + f.lapses + 'x</span>' : "") +
              '</div>' +
              '<div class="fc-face-badges">' +
                '<span class="fc-timer-pill" title="Thời gian phản xạ truy xuất chủ động">' +
                  '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
                  '<span id="fc-think-timer">' + thinkSec + 's</span>' +
                '</span>' +
                '<span class="fc-state-pill ' + stBadge.cls + '">' + stBadge.text + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="fc-face-body">' +
              frontMainHtml +
              (hintText
                ? '<div class="fc-hint-box"><strong>Gợi ý truy xuất:</strong> ' + formatRichMath(hintText) + '</div>'
                : "") +
              (settings.showRecallInput
                ? '<div class="fc-recall-input-wrap" id="fc-recall-wrap">' +
                    '<input type="text" class="input-field fc-recall-input" id="fc-recall-input" placeholder="Tự gõ nhanh công thức hoặc ý chính trong đầu trước khi lật (Generation Effect)..." value="' + escapeHtml(state.recallDraft) + '" />' +
                  '</div>'
                : "") +
            '</div>' +
            '<div class="fc-face-footer">' +
              '<span>' + (state.mode === "fsrs" ? "Còn " + smart.counts.totalDue + " thẻ cần xử lý" : "Thẻ " + (state.cramIndex + 1) + " / " + state.cramQueue.length) + '</span>' +
              '<span>Hãy tự nhớ trong đầu trước khi lật · <kbd class="kbd">Space</kbd></span>' +
            '</div>' +
          '</div>' +

          /* BACK FACE */
          '<div class="fc-face fc-face-back">' +
            '<div class="fc-face-top">' +
              '<div class="fc-face-badges">' +
                '<span style="color:var(--accent);font-weight:700;">Đáp án &amp; Bản chất</span>' +
                '<span class="fc-react-pill ' + thinkTone + '" id="fc-react-pill" style="' + (state.lastThinkMs > 0 ? "" : "display:none;") + '">Phản xạ: ' + thinkSec + 's</span>' +
              '</div>' +
              '<div class="fc-face-badges">' +
                telemetryHtml +
              '</div>' +
            '</div>' +
            '<div class="fc-face-body">' +
              backMainHtml +
              draftCompareHtml +
              leechTipHtml +
            '</div>' +
            '<div class="fc-face-footer">' +
              '<span>Đã ôn ' + (f.reps || 0) + ' lượt' + (f.lapses ? ' · Quên ' + f.lapses + ' lần' : '') + '</span>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                '<button class="btn btn-secondary btn-xs" id="btn-fc-edit-active">Sửa thẻ</button>' +
                (srcBook && card.sourcePage
                  ? '<button class="btn btn-secondary btn-xs" id="btn-fc-open-source">Mở sách · Tr.' + card.sourcePage + '</button>'
                  : "") +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="fc-action-dock" id="fc-action-dock"></div>';

    pane.appendChild(stage);
    renderActionDock(stage.querySelector("#fc-action-dock"), pane, sub, card, settings, previews);

    // Card click flip (ignoring interactive elements inside)
    stage.querySelector("#fc-scene").addEventListener("click", function (e) {
      if (e.target.closest("button, input, textarea, #fc-recall-wrap")) return;
      toggleFlip(stage, pane, sub, card, settings, previews);
    });

    var recallInput = stage.querySelector("#fc-recall-input");
    if (recallInput) {
      recallInput.addEventListener("input", function (e) {
        state.recallDraft = e.target.value;
      });
      recallInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          if (!state.flipped) toggleFlip(stage, pane, sub, card, settings, previews);
        }
      });
    }

    var openSrcBtn = stage.querySelector("#btn-fc-open-source");
    if (openSrcBtn && srcBook) {
      openSrcBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        callbacks.onOpenBookPage(srcBook, card.sourcePage);
      });
    }

    var editBtn = stage.querySelector("#btn-fc-edit-active");
    if (editBtn) {
      editBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        callbacks.onOpenEditModal(sub.id, card);
      });
    }

    if (!state.flipped) {
      startThinkTimer();
    }
  }

  function toggleFlip(stage, pane, sub, card, settings, previews) {
    var card3d = qs("fc-card-3d");
    var dock = qs("fc-action-dock");
    if (!state.flipped) {
      state.lastThinkMs = state.cardShownAt ? Math.max(200, Date.now() - state.cardShownAt) : 0;
      stopThinkTimer();
      state.flipped = true;

      var sec = (state.lastThinkMs / 1000).toFixed(1);
      var tone = state.lastThinkMs < 6000 ? "is-fast" : state.lastThinkMs <= 14000 ? "is-med" : "is-slow";
      var reactPill = qs("fc-react-pill");
      if (reactPill) {
        reactPill.className = "fc-react-pill " + tone;
        reactPill.textContent = "Phản xạ: " + sec + "s";
        reactPill.style.display = "";
      }
      var draftBox = qs("fc-draft-compare");
      var draftTxt = qs("fc-draft-compare-text");
      if (draftBox && draftTxt) {
        if (state.recallDraft.trim()) {
          draftTxt.textContent = state.recallDraft.trim();
          draftBox.style.display = "";
        } else {
          draftBox.style.display = "none";
        }
      }
      if (card3d) card3d.classList.add("is-flipped");
      if (dock) renderActionDock(dock, pane, sub, card, settings, previews);
    } else {
      state.flipped = false;
      if (card3d) card3d.classList.remove("is-flipped");
      if (dock) renderActionDock(dock, pane, sub, card, settings, previews);
    }
  }

  function renderActionDock(dock, pane, sub, card, settings, previews) {
    if (!dock) return;
    if (!state.flipped) {
      dock.innerHTML =
        '<div class="fc-recall-dock">' +
          '<button class="btn btn-secondary btn-sm" id="btn-fc-hint"' + (state.hintShown ? " disabled" : "") + '>' +
            (state.hintShown ? "Đã hiện gợi ý" : "Gợi ý truy xuất (H)") +
          '</button>' +
          '<button class="btn btn-primary fc-reveal-btn" id="btn-fc-reveal">Hiện đáp án <span class="kbd-inline">Space</span></button>' +
          '<button class="btn btn-secondary btn-sm ' + (settings.showRecallInput ? "is-active-toggle" : "") + '" id="btn-fc-toggle-draft" title="Bật ô tự gõ nháp trước khi lật (Generation Effect)">' +
            (settings.showRecallInput ? "Ẩn ô nháp" : "Bật ô nháp") +
          '</button>' +
        '</div>';

      dock.querySelector("#btn-fc-hint").addEventListener("click", function () {
        state.hintShown = true;
        renderPane(pane, sub);
      });
      dock.querySelector("#btn-fc-reveal").addEventListener("click", function () {
        toggleFlip(pane, pane, sub, card, settings, previews);
      });
      dock.querySelector("#btn-fc-toggle-draft").addEventListener("click", function () {
        global.StudyCourses.saveFsrsSettings({ showRecallInput: !settings.showRecallInput });
        renderPane(pane, sub);
      });
      return;
    }

    // Flipped state!
    if (state.mode === "cram") {
      dock.innerHTML =
        '<div class="fc-cram-dock">' +
          '<button class="btn btn-secondary btn-sm" id="btn-cram-prev">← Thẻ trước</button>' +
          '<button class="btn btn-secondary btn-sm" id="btn-cram-requeue" title="Đẩy thẻ này về cuối vòng để ôn lại lần nữa">Chưa vững · Ôn lại cuối vòng (1)</button>' +
          '<button class="btn btn-primary btn-sm" id="btn-cram-next">Đã vững · Thẻ tiếp (3) →</button>' +
        '</div>';

      dock.querySelector("#btn-cram-prev").addEventListener("click", function () {
        state.cramIndex = (state.cramIndex - 1 + state.cramQueue.length) % state.cramQueue.length;
        state.flipped = false;
        state.hintShown = false;
        state.recallDraft = "";
        renderPane(pane, sub);
      });
      dock.querySelector("#btn-cram-requeue").addEventListener("click", function () {
        cramRequeueCurrent(pane, sub);
      });
      dock.querySelector("#btn-cram-next").addEventListener("click", function () {
        cramAdvanceNext(pane, sub);
      });
      return;
    }

    // FSRS-5 4-Button Rating Bar with Exact Next Interval Preview!
    var slowTip =
      state.lastThinkMs >= 13000
        ? '<div class="fc-metacog-tip">Phản xạ vừa rồi mất <strong>' + (state.lastThinkMs / 1000).toFixed(1) + 's</strong> — theo khoa học trí nhớ, bạn nên chấm <strong>Khó</strong> hoặc <strong>Tốt</strong> thay vì Dễ để FSRS-5 củng cố chắc hơn.</div>'
        : "";

    dock.innerHTML =
      '<div class="fsrs-rating-bar">' +
        '<button class="fsrs-rate-btn is-again" data-fsrs-grade="1">' +
          '<span class="fsrs-rate-top"><strong>Quên</strong><kbd>1</kbd></span>' +
          '<span class="fsrs-rate-ivl">' + escapeHtml(previews[1].label) + '</span>' +
        '</button>' +
        '<button class="fsrs-rate-btn is-hard" data-fsrs-grade="2">' +
          '<span class="fsrs-rate-top"><strong>Khó</strong><kbd>2</kbd></span>' +
          '<span class="fsrs-rate-ivl">' + escapeHtml(previews[2].label) + '</span>' +
        '</button>' +
        '<button class="fsrs-rate-btn is-good" data-fsrs-grade="3">' +
          '<span class="fsrs-rate-top"><strong>Tốt</strong><kbd>3</kbd></span>' +
          '<span class="fsrs-rate-ivl">' + escapeHtml(previews[3].label) + '</span>' +
        '</button>' +
        '<button class="fsrs-rate-btn is-easy" data-fsrs-grade="4">' +
          '<span class="fsrs-rate-top"><strong>Dễ</strong><kbd>4</kbd></span>' +
          '<span class="fsrs-rate-ivl">' + escapeHtml(previews[4].label) + '</span>' +
        '</button>' +
      '</div>' +
      slowTip;

    dock.querySelectorAll("[data-fsrs-grade]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var grade = parseInt(btn.dataset.fsrsGrade, 10);
        applyFsrsGrade(pane, sub, card, grade);
      });
    });
  }

  function applyFsrsGrade(pane, sub, card, grade) {
    var result = global.StudyCourses.recordCardReview(sub.id, card.id, grade, state.lastThinkMs);
    if (!result) return;

    state.undoStack.push(result.snapshot);
    if (state.undoStack.length > 20) state.undoStack.shift();

    var gradeNames = { 1: "Quên", 2: "Khó", 3: "Tốt", 4: "Dễ" };
    var msg = gradeNames[grade] + " · Ôn lại sau " + result.outcome.label;
    if (grade === 1) {
      msg = "Đã đưa vào hàng đợi học lại (" + result.outcome.label + ")";
    }
    global.StudyHubUI.toast(msg);

    state.flipped = false;
    state.hintShown = false;
    state.recallDraft = "";
    state.activeCardId = null;

    // Avoid immediately repeating the exact same intraday card if another card is waiting
    var allAfter = global.StudyCourses.getFlashcards(sub.id);
    var settings = global.StudyCourses.getFsrsSettings();
    var effSettings = Object.assign({}, settings, {
      newCardsPerDay: (settings.newCardsPerDay || 20) + state.extraNewToday
    });
    var logs = global.StudyCourses.getReviewLogs(sub.id);
    var analytics = global.StudyFSRS.computeDeckAnalytics(allAfter, logs, settings);
    var nextSmart = global.StudyFSRS.buildSmartQueue(getFilteredCards(allAfter), effSettings, analytics.todayNew);

    if (nextSmart.queue.length > 1 && nextSmart.queue[0].id === card.id) {
      state.activeCardId = nextSmart.queue[1].id;
    }

    callbacks.onDeckChanged();
    renderPane(pane, sub);
  }

  function performUndo(pane, sub) {
    if (!state.undoStack.length) return;
    var snap = state.undoStack.pop();
    var ok = global.StudyCourses.undoCardReview(snap);
    if (ok) {
      state.activeCardId = snap.cardId;
      state.flipped = false;
      state.hintShown = false;
      state.recallDraft = "";
      callbacks.onDeckChanged();
      renderPane(pane, sub);
      global.StudyHubUI.toast("Đã hoàn tác lượt chấm vừa rồi");
    }
  }

  function performBury(pane, sub, card) {
    global.StudyCourses.buryCardToday(sub.id, card.id);
    state.activeCardId = null;
    state.flipped = false;
    state.hintShown = false;
    state.recallDraft = "";
    renderPane(pane, sub);
    global.StudyHubUI.toast("Đã tạm hoãn thẻ này sang ngày mai");
  }

  function cramAdvanceNext(pane, sub) {
    state.cramIndex = (state.cramIndex + 1) % Math.max(1, state.cramQueue.length);
    state.flipped = false;
    state.hintShown = false;
    state.recallDraft = "";
    renderPane(pane, sub);
  }

  function cramRequeueCurrent(pane, sub) {
    if (state.cramQueue.length > 1) {
      var id = state.cramQueue.splice(state.cramIndex, 1)[0];
      state.cramQueue.push(id);
      if (state.cramIndex >= state.cramQueue.length) state.cramIndex = 0;
    }
    state.flipped = false;
    state.hintShown = false;
    state.recallDraft = "";
    renderPane(pane, sub);
    global.StudyHubUI.toast("Đã đẩy thẻ về cuối vòng để ôn lại");
  }

  /* ========================================================================
     Completed Today Celebration Card
     ======================================================================== */

  function renderCompletedTodayBox(pane, sub, all, smart, analytics) {
    var FSRS = global.StudyFSRS;
    var now = Date.now();
    var buriedCount = all.filter(function (c) { return FSRS.isBuried(c, now); }).length;

    // Find earliest future due time
    var nextDueMs = Infinity;
    all.forEach(function (c) {
      var f = FSRS.ensureCardFsrs(c, now);
      if (f.state !== "new" && f.due > now && f.due < nextDueMs) {
        nextDueMs = f.due;
      }
    });
    var nextDueText = nextDueMs < Infinity ? FSRS.formatInterval(nextDueMs - now) : "Chưa có thẻ hẹn lịch";

    var box = document.createElement("div");
    box.className = "fc-completed-card";
    box.innerHTML =
      '<div class="fc-completed-icon">' +
        '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
      '</div>' +
      '<h3>Hoàn thành mục tiêu ôn tập hôm nay!</h3>' +
      '<p>Bạn đã xử lý hết toàn bộ thẻ đến hạn theo thuật toán <strong>FSRS-5</strong> cho môn <strong>' + escapeHtml(sub.name) + '</strong>. Não bộ cần khoảng nghỉ giữa các lần lặp để củng cố trí nhớ dài hạn.</p>' +
      '<div class="fc-completed-stats">' +
        '<div><span>Hôm nay đã ôn</span><strong>' + analytics.todayTotal + ' lượt</strong></div>' +
        '<div><span>Tỉ lệ nhớ thực tế</span><strong>' + (analytics.trueRetention !== null ? analytics.trueRetention + "%" : "—") + '</strong></div>' +
        '<div><span>Thẻ đến hạn tiếp theo</span><strong>' + nextDueText + '</strong></div>' +
      '</div>' +
      '<div class="fc-completed-actions">' +
        '<button class="btn btn-primary btn-sm" id="btn-done-cram">Ôn cấp tốc trước kỳ thi (Cram)</button>' +
        (smart.counts.totalNewInDeck > 0
          ? '<button class="btn btn-secondary btn-sm" id="btn-done-more-new">+ Học thêm 10 thẻ mới (còn ' + smart.counts.totalNewInDeck + ')</button>'
          : "") +
        (buriedCount > 0
          ? '<button class="btn btn-secondary btn-sm" id="btn-done-unbury">Mở lại ' + buriedCount + ' thẻ đã hoãn</button>'
          : "") +
        '<button class="btn btn-secondary btn-sm" id="btn-done-fquiz">Làm Trắc nghiệm công thức</button>' +
      '</div>';

    box.querySelector("#btn-done-cram").addEventListener("click", function () {
      state.mode = "cram";
      rebuildCramQueue(getFilteredCards(all), true);
      renderPane(pane, sub);
    });
    var moreBtn = box.querySelector("#btn-done-more-new");
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        state.extraNewToday += 10;
        renderPane(pane, sub);
      });
    }
    var unburyBtn = box.querySelector("#btn-done-unbury");
    if (unburyBtn) {
      unburyBtn.addEventListener("click", function () {
        global.StudyCourses.unburyAllToday(sub.id);
        renderPane(pane, sub);
        global.StudyHubUI.toast("Đã mở lại các thẻ tạm hoãn");
      });
    }
    box.querySelector("#btn-done-fquiz").addEventListener("click", function () {
      state.mode = "formula-quiz";
      state.fqQuestions = buildFormulaQuizDeck(all);
      state.fqIndex = 0;
      state.fqAnswers = {};
      state.fqFinished = false;
      renderPane(pane, sub);
    });

    pane.appendChild(box);
  }

  /* ========================================================================
     Full Scientific Deck Overview Grid Below Stage
     ======================================================================== */

  function renderDeckOverview(pane, sub, all, settings) {
    var FSRS = global.StudyFSRS;
    var now = Date.now();

    var header = document.createElement("div");
    header.className = "fc-deck-header";
    header.innerHTML =
      '<div class="fc-deck-header-top">' +
        '<h3 class="section-title" style="margin:0;">Kho thẻ &amp; Trạng thái trí nhớ (' + all.length + ')</h3>' +
        '<input type="search" class="input-field fc-deck-search" id="fc-deck-search" placeholder="Tìm tên công thức, chương..." value="' + escapeHtml(state.deckSearch) + '" />' +
      '</div>' +
      '<div class="filter-pills">' +
        '<button class="filter-pill ' + (state.deckListFilter === "all" ? "active" : "") + '" data-dl-filter="all">Tất cả</button>' +
        '<button class="filter-pill ' + (state.deckListFilter === "due" ? "active" : "") + '" data-dl-filter="due">Đến hạn</button>' +
        '<button class="filter-pill ' + (state.deckListFilter === "new" ? "active" : "") + '" data-dl-filter="new">Mới</button>' +
        '<button class="filter-pill ' + (state.deckListFilter === "learning" ? "active" : "") + '" data-dl-filter="learning">Đang học</button>' +
        '<button class="filter-pill ' + (state.deckListFilter === "mature" ? "active" : "") + '" data-dl-filter="mature">Chín muồi</button>' +
        '<button class="filter-pill ' + (state.deckListFilter === "leech" ? "active" : "") + '" data-dl-filter="leech">Hay quên</button>' +
      '</div>';
    pane.appendChild(header);

    header.querySelectorAll("[data-dl-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.deckListFilter = btn.dataset.dlFilter;
        renderPane(pane, sub);
      });
    });

    var searchInput = header.querySelector("#fc-deck-search");
    searchInput.addEventListener("input", function (e) {
      state.deckSearch = e.target.value;
      renderDeckCardsGrid(gridWrap, pane, sub, all, settings);
    });

    var gridWrap = document.createElement("div");
    pane.appendChild(gridWrap);
    renderDeckCardsGrid(gridWrap, pane, sub, all, settings);
  }

  function renderDeckCardsGrid(container, pane, sub, all, settings) {
    var FSRS = global.StudyFSRS;
    var now = Date.now();
    var q = (state.deckSearch || "").trim().toLowerCase();

    var filtered = all.filter(function (c) {
      var f = FSRS.ensureCardFsrs(c, now);
      var stage = FSRS.getCardMaturityStage(c, now);
      if (state.deckListFilter === "due") {
        if (!(f.state === "new" || f.due <= now)) return false;
      } else if (state.deckListFilter === "new") {
        if (stage !== "new") return false;
      } else if (state.deckListFilter === "learning") {
        if (stage !== "learning" && stage !== "young") return false;
      } else if (state.deckListFilter === "mature") {
        if (stage !== "mature") return false;
      } else if (state.deckListFilter === "leech") {
        if (!FSRS.isCardLeech(c, settings)) return false;
      }
      if (q) {
        var hay = ((c.front || "") + " " + (c.formula || "") + " " + (c.back || "") + " " + (c.tag || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    container.innerHTML = "";
    if (!filtered.length) {
      container.innerHTML = '<div class="empty-module-box" style="padding:24px;"><p style="margin:0;">Không có thẻ nào khớp bộ lọc hiện tại.</p></div>';
      return;
    }

    var deckGrid = document.createElement("div");
    deckGrid.className = "deck-list-grid";

    filtered.forEach(function (card) {
      var f = FSRS.ensureCardFsrs(card, now);
      var rNow = FSRS.getCardRetrievability(card, now);
      var rPct = rNow !== null ? Math.round(rNow * 100) : null;
      var dueText = FSRS.formatDueRelative(f, now);
      var isDue = f.state !== "new" && f.due <= now;
      var isLeech = FSRS.isCardLeech(card, settings);
      var rTone = rPct === null ? "is-new" : rPct >= 85 ? "is-high" : rPct >= 65 ? "is-mid" : "is-low";

      var mini = document.createElement("div");
      mini.className = "deck-mini-card" + (state.activeCardId === card.id ? " is-active-card" : "");
      mini.innerHTML =
        '<div class="deck-mini-head">' +
          '<div class="deck-mini-front">' + formatInlineMath(card.front) + '</div>' +
          '<div class="deck-mini-actions">' +
            '<button class="icon-btn" data-edit-fc="' + card.id + '" title="Sửa thẻ" style="width:24px;height:24px;">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
            '</button>' +
            '<button class="icon-btn" data-del-fc="' + card.id + '" title="Xóa thẻ" style="width:24px;height:24px;">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        (card.formula ? '<div class="deck-mini-formula">' + formatFormula(card.formula, true) + '</div>' : "") +
        '<div class="deck-mini-fsrs">' +
          '<div class="deck-mini-r-bar"><div class="deck-mini-r-fill ' + rTone + '" style="width:' + (rPct !== null ? rPct : 0) + '%"></div></div>' +
          '<div class="deck-mini-meta">' +
            '<span>' + escapeHtml(card.tag || "") + '</span>' +
            '<div style="display:flex;align-items:center;gap:5px;">' +
              (isLeech ? '<span class="fc-leech-pill" style="padding:1px 6px;font-size:10px;">Hay quên</span>' : "") +
              (rPct !== null ? '<span class="fc-mini-stat">R ' + rPct + '% · S ' + f.stability + 'd</span>' : "") +
              '<span class="fc-due-pill ' + (isDue ? "is-due" : f.state === "new" ? "is-new" : "is-ok") + '">' + escapeHtml(dueText) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';

      mini.addEventListener("click", function (e) {
        if (e.target.closest("[data-edit-fc]")) {
          e.stopPropagation();
          callbacks.onOpenEditModal(sub.id, card);
          return;
        }
        if (e.target.closest("[data-del-fc]")) {
          e.stopPropagation();
          global.StudyCourses.deleteFlashcard(sub.id, card.id);
          if (state.activeCardId === card.id) state.activeCardId = null;
          callbacks.onDeckChanged();
          renderPane(pane, sub);
          global.StudyHubUI.toast("Đã xóa Flashcard");
          return;
        }
        // Jump directly to studying this card
        state.activeCardId = card.id;
        state.flipped = false;
        state.hintShown = false;
        state.recallDraft = "";
        if (state.mode === "cram") {
          var idx = state.cramQueue.indexOf(card.id);
          if (idx >= 0) state.cramIndex = idx;
          else {
            state.cramQueue.unshift(card.id);
            state.cramIndex = 0;
          }
        } else {
          // If card isn't currently due in FSRS queue, open it cleanly in Cram mode
          var pool = getFilteredCards(all);
          var logs = global.StudyCourses.getReviewLogs(sub.id);
          var ana = FSRS.computeDeckAnalytics(all, logs, settings);
          var sm = FSRS.buildSmartQueue(pool, settings, ana.todayNew);
          if (!sm.queue.some(function (x) { return x.id === card.id; })) {
            state.mode = "cram";
            rebuildCramQueue(pool, false);
            var cIdx = state.cramQueue.indexOf(card.id);
            if (cIdx >= 0) state.cramIndex = cIdx;
          }
        }
        renderPane(pane, sub);
        var detail = qs("view-subject-detail");
        if (detail) detail.scrollTo({ top: 0, behavior: "smooth" });
      });

      deckGrid.appendChild(mini);
    });

    container.appendChild(deckGrid);
  }

  /* ========================================================================
     Formula Recognition Quiz Mode (Preserved & Integrated)
     ======================================================================== */

  function renderFormulaQuiz(pane, sub, all, filteredPool) {
    var topBar = document.createElement("div");
    topBar.className = "fc-queue-strip";
    topBar.innerHTML =
      '<div class="fc-queue-counters">' +
        '<span class="fsrs-q-pill is-cram">Trắc nghiệm nhận diện công thức · <strong>' + state.fqQuestions.length + ' câu</strong></span>' +
        '<span class="fsrs-meta-chip">Nhiễu cùng chương (Interleaved Distractors)</span>' +
      '</div>' +
      '<div class="fc-queue-tools">' +
        '<button class="btn btn-secondary btn-xs" id="btn-fq-rebuild">Tạo đề mới</button>' +
      '</div>';
    pane.appendChild(topBar);

    topBar.querySelector("#btn-fq-rebuild").addEventListener("click", function () {
      state.fqQuestions = buildFormulaQuizDeck(filteredPool.length >= 2 ? filteredPool : all);
      state.fqIndex = 0;
      state.fqAnswers = {};
      state.fqFinished = false;
      renderPane(pane, sub);
      global.StudyHubUI.toast("Đã tạo bộ đề trắc nghiệm công thức mới");
    });

    if (!state.fqQuestions.length) {
      var needMore = document.createElement("div");
      needMore.className = "empty-module-box";
      needMore.innerHTML =
        '<h3>Cần ít nhất 2 thẻ có công thức để tạo đề trắc nghiệm</h3>' +
        '<p>Hãy thêm công thức vào các thẻ Flashcard của môn ' + escapeHtml(sub.name) + ' để luyện trắc nghiệm nhận diện công thức tự động.</p>';
      pane.appendChild(needMore);
      return;
    }

    if (state.fqFinished) {
      var total = state.fqQuestions.length;
      var correct = state.fqQuestions.filter(function (q) { return state.fqAnswers[q.id] === q.answerIndex; }).length;
      var pct = Math.round((correct / total) * 100);

      var summary = document.createElement("div");
      summary.className = "quiz-score-card";
      summary.innerHTML =
        '<div class="quiz-score-big">' + correct + ' / ' + total + '</div>' +
        '<div style="font-size:16px;font-weight:700;color:var(--ink-primary);">Hoàn thành Trắc nghiệm Công thức (' + pct + '%)</div>' +
        '<p style="margin:0;font-size:13.5px;color:var(--ink-secondary);">' +
          (pct >= 85
            ? "Quá chuẩn! Bạn nhận diện công thức cực nhanh và không bị nhầm giữa các dạng tương tự."
            : "Các công thức hay nhầm nên được ôn lại ngay trong chế độ Học FSRS-5 để ghi nhớ sâu hơn!") +
        '</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px;">' +
          '<button class="btn btn-primary" id="btn-fq-retry">Làm lại bộ đề mới</button>' +
          '<button class="btn btn-secondary" id="btn-fq-back-fsrs">Về Học FSRS-5</button>' +
        '</div>';

      summary.querySelector("#btn-fq-retry").addEventListener("click", function () {
        state.fqQuestions = buildFormulaQuizDeck(filteredPool.length >= 2 ? filteredPool : all);
        state.fqIndex = 0;
        state.fqAnswers = {};
        state.fqFinished = false;
        renderPane(pane, sub);
      });
      summary.querySelector("#btn-fq-back-fsrs").addEventListener("click", function () {
        state.mode = "fsrs";
        renderPane(pane, sub);
      });
      pane.appendChild(summary);
      return;
    }

    var q = state.fqQuestions[state.fqIndex];
    var chosen = state.fqAnswers.hasOwnProperty(q.id) ? state.fqAnswers[q.id] : -1;
    var showFeedback = chosen !== -1;
    var srcBook = q.card.sourceBookId ? findBookById(q.card.sourceBookId) : null;

    var optionsHtml = q.options
      .map(function (optFormula, idx) {
        var cls = "quiz-option-btn";
        if (showFeedback) {
          if (idx === q.answerIndex) cls += " correct";
          else if (idx === chosen) cls += " wrong";
        }
        return (
          '<button class="' + cls + '" data-fq-opt="' + idx + '"' + (showFeedback ? " disabled" : "") + '>' +
            '<span class="quiz-option-letter">' + String.fromCharCode(65 + idx) + '</span>' +
            '<div class="formula-option-body">' + formatFormula(optFormula, true) + '</div>' +
          '</button>'
        );
      })
      .join("");

    var cardEl = document.createElement("div");
    cardEl.className = "quiz-card";
    cardEl.innerHTML =
      '<div class="quiz-meta-row">' +
        '<span>Câu ' + (state.fqIndex + 1) + ' / ' + state.fqQuestions.length + ' · ' + escapeHtml(q.card.tag || "Công thức") + '</span>' +
        '<span class="fc-state-pill is-young">Chọn công thức đúng</span>' +
      '</div>' +
      '<h3 class="quiz-question-text">Công thức đúng cho: "' + formatInlineMath(q.card.front) + '" là biểu thức nào?</h3>' +
      '<div class="quiz-options formula-quiz-grid">' + optionsHtml + '</div>' +
      (showFeedback
        ? '<div class="quiz-explanation">' +
            '<strong style="color:' + (chosen === q.answerIndex ? "var(--emerald)" : "var(--crimson)") + ';">' +
              (chosen === q.answerIndex ? "Chính xác! " : "Chưa đúng — Đáp án đúng là " + String.fromCharCode(65 + q.answerIndex) + ". ") +
            '</strong>' +
            formatRichMath(q.card.back || "Xem kỹ ký hiệu các đại lượng trong công thức trên.") +
            (srcBook && q.card.sourcePage
              ? '<div style="margin-top:8px;"><button class="btn btn-secondary btn-sm" id="btn-fq-src">Xem trong sách · Trang ' + q.card.sourcePage + '</button></div>'
              : "") +
          '</div>'
        : "") +
      '<div class="quiz-footer-nav">' +
        '<button class="btn btn-secondary btn-sm" id="btn-fq-prev"' + (state.fqIndex === 0 ? " disabled" : "") + '>← Câu trước</button>' +
        '<button class="btn btn-primary btn-sm" id="btn-fq-next">' + (state.fqIndex === state.fqQuestions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →") + '</button>' +
      '</div>';

    cardEl.querySelectorAll("[data-fq-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.dataset.fqOpt, 10);
        state.fqAnswers[q.id] = idx;
        renderPane(pane, sub);
      });
    });

    var srcBtn = cardEl.querySelector("#btn-fq-src");
    if (srcBtn && srcBook) {
      srcBtn.addEventListener("click", function () {
        callbacks.onOpenBookPage(srcBook, q.card.sourcePage);
      });
    }

    cardEl.querySelector("#btn-fq-prev").addEventListener("click", function () {
      if (state.fqIndex > 0) {
        state.fqIndex--;
        renderPane(pane, sub);
      }
    });
    cardEl.querySelector("#btn-fq-next").addEventListener("click", function () {
      if (state.fqIndex === state.fqQuestions.length - 1) {
        state.fqFinished = true;
      } else {
        state.fqIndex++;
      }
      renderPane(pane, sub);
    });

    pane.appendChild(cardEl);
  }

  /* ========================================================================
     FSRS-5 Settings & Science Reference Modal
     ======================================================================== */

  function openSettingsModal(sub) {
    var settings = global.StudyCourses.getFsrsSettings();
    var rPct = Math.round((settings.desiredRetention || 0.90) * 100);
    if (qs("fsrs-retention-slider")) qs("fsrs-retention-slider").value = String(rPct);
    if (qs("fsrs-retention-val")) qs("fsrs-retention-val").textContent = rPct + "%";
    if (qs("fsrs-new-limit")) qs("fsrs-new-limit").value = String(settings.newCardsPerDay || 20);
    if (qs("fsrs-leech-threshold")) qs("fsrs-leech-threshold").value = String(settings.leechThreshold || 4);
    if (qs("fsrs-interleaving-chk")) qs("fsrs-interleaving-chk").checked = !!settings.interleaving;
    if (qs("fsrs-fuzz-chk")) qs("fsrs-fuzz-chk").checked = !!settings.enableFuzz;
    if (qs("fsrs-draft-chk")) qs("fsrs-draft-chk").checked = !!settings.showRecallInput;
    updateRetentionHint(rPct);
    global.StudyHubUI.openModal("modal-fsrs-settings");
  }

  function updateRetentionHint(rPct) {
    var hint = qs("fsrs-retention-hint");
    if (!hint) return;
    if (rPct >= 94) {
      hint.textContent = "Chế độ Ôn thi cường độ cao: ghi nhớ cực chắc (" + rPct + "%), nhưng khối lượng thẻ mỗi ngày sẽ nhiều hơn ~40–60%.";
    } else if (rPct >= 88) {
      hint.textContent = "Điểm ngọt khoa học (88%–92%): cân bằng tối ưu giữa độ bền trí nhớ dài hạn và thời gian ôn mỗi ngày.";
    } else {
      hint.textContent = "Chế độ Nhẹ nhàng (" + rPct + "%): giảm ~30% số lượt ôn mỗi ngày, phù hợp khi học nhiều môn cùng lúc.";
    }
  }

  function bindSettingsModal() {
    var slider = qs("fsrs-retention-slider");
    if (slider) {
      slider.addEventListener("input", function () {
        var val = parseInt(slider.value, 10) || 90;
        if (qs("fsrs-retention-val")) qs("fsrs-retention-val").textContent = val + "%";
        updateRetentionHint(val);
      });
    }

    var form = qs("fsrs-settings-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var rPct = parseInt(qs("fsrs-retention-slider").value, 10) || 90;
        var newLim = Math.max(1, Math.min(200, parseInt(qs("fsrs-new-limit").value, 10) || 20));
        var leechT = Math.max(2, Math.min(15, parseInt(qs("fsrs-leech-threshold").value, 10) || 4));
        global.StudyCourses.saveFsrsSettings({
          desiredRetention: rPct / 100,
          newCardsPerDay: newLim,
          leechThreshold: leechT,
          interleaving: !!qs("fsrs-interleaving-chk").checked,
          enableFuzz: !!qs("fsrs-fuzz-chk").checked,
          showRecallInput: !!qs("fsrs-draft-chk").checked
        });
        global.StudyHubUI.closeAllModals();
        var sub = state.subjectId ? global.StudyCourses.getSubjectById(state.subjectId) : null;
        if (sub) {
          callbacks.onDeckChanged();
          renderPane(qs("sub-pane-flashcards"), sub);
        }
        global.StudyHubUI.toast("Đã lưu cấu hình FSRS-5 (Mục tiêu " + rPct + "%)");
      });
    }

    var resetBtn = qs("btn-fsrs-reset-deck");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!state.subjectId) return;
        var sub = global.StudyCourses.getSubjectById(state.subjectId);
        if (!sub) return;
        if (!window.confirm('Đặt lại toàn bộ tiến độ FSRS của môn "' + sub.name + '" về Thẻ mới?')) return;
        global.StudyCourses.resetDeckProgress(sub.id);
        state.undoStack = [];
        state.activeCardId = null;
        state.flipped = false;
        global.StudyHubUI.closeAllModals();
        callbacks.onDeckChanged();
        renderPane(qs("sub-pane-flashcards"), sub);
        global.StudyHubUI.toast("Đã đặt lại tiến độ Flashcard của môn " + sub.name);
      });
    }
  }

  /* ========================================================================
     Pro Anki-Grade Keyboard Shortcuts (Space, 1/2/3/4, H, Z, B)
     ======================================================================== */

  function bindKeyboardShortcuts() {
    document.addEventListener("keydown", function (e) {
      var reader = qs("view-reader");
      var detail = qs("view-subject-detail");
      var fcPane = qs("sub-pane-flashcards");
      if ((reader && reader.classList.contains("active")) || !detail || !detail.classList.contains("active")) return;
      if (!fcPane || !fcPane.classList.contains("active")) return;
      if (state.mode === "formula-quiz") return;

      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector(".modal-backdrop.open")) return;
      if (!state.subjectId) return;

      var sub = global.StudyCourses.getSubjectById(state.subjectId);
      if (!sub) return;

      // Z: Undo last FSRS review
      if ((e.key === "z" || e.key === "Z") && !e.ctrlKey && !e.metaKey && state.mode === "fsrs") {
        if (state.undoStack.length) {
          e.preventDefault();
          performUndo(fcPane, sub);
        }
        return;
      }

      if (!state.activeCardId) return;
      var all = global.StudyCourses.getFlashcards(sub.id);
      var card = all.find(function (c) { return c.id === state.activeCardId; });
      if (!card) return;

      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        var settings = global.StudyCourses.getFsrsSettings();
        var previews = global.StudyFSRS.previewAllRatings(card, settings);
        toggleFlip(fcPane, fcPane, sub, card, settings, previews);
        return;
      }

      if ((e.key === "h" || e.key === "H") && !state.flipped && !state.hintShown) {
        e.preventDefault();
        state.hintShown = true;
        renderPane(fcPane, sub);
        return;
      }

      if ((e.key === "b" || e.key === "B") && state.mode === "fsrs") {
        e.preventDefault();
        performBury(fcPane, sub, card);
        return;
      }

      if (state.mode === "cram") {
        if (e.key === "ArrowRight" || (state.flipped && e.key === "3")) {
          e.preventDefault();
          cramAdvanceNext(fcPane, sub);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          state.cramIndex = (state.cramIndex - 1 + state.cramQueue.length) % Math.max(1, state.cramQueue.length);
          state.flipped = false;
          state.hintShown = false;
          renderPane(fcPane, sub);
        } else if (state.flipped && e.key === "1") {
          e.preventDefault();
          cramRequeueCurrent(fcPane, sub);
        }
        return;
      }

      // Rating Lock: keys 1/2/3/4 only work AFTER flipping (prevents rating before active recall!)
      if (state.mode === "fsrs" && state.flipped && (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4")) {
        e.preventDefault();
        applyFsrsGrade(fcPane, sub, card, parseInt(e.key, 10));
      }
    });
  }

  global.StudyFlashcards = {
    init: init,
    resetForSubject: resetForSubject,
    renderPane: renderPane
  };
})(window);
