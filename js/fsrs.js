/**
 * Kingplace — FSRS-5 (Free Spaced Repetition Scheduler) Engine
 * Based on the official Open Spaced Repetition FSRS-5 DSR Memory Model
 * (Difficulty, Stability, Retrievability — Jarrett Ye / Anki 24.11+)
 * combined with Cognitive Science retrieval-practice guardrails.
 */
(function (global) {
  "use strict";

  // Official FSRS-5 global default weights (w0 .. w18) trained on millions of review logs
  var DEFAULT_W = [
    0.40255,  // w0:  S0(Again)
    1.18385,  // w1:  S0(Hard)
    3.173,    // w2:  S0(Good)
    15.69105, // w3:  S0(Easy)
    7.1949,   // w4:  D0 baseline
    0.5345,   // w5:  D0 grade slope
    1.4604,   // w6:  delta D weight
    0.0046,   // w7:  mean reversion weight toward D0(4)
    1.54575,  // w8:  stability increase base exp(w8)
    0.1192,   // w9:  stability power damping S^(-w9)
    1.01925,  // w10: retrievability gain exp(w10*(1-R)) - 1
    1.9395,   // w11: lapse scaling
    0.11,     // w12: lapse D exponent
    0.29605,  // w13: lapse S exponent
    2.2698,   // w14: lapse R exponent
    0.2315,   // w15: Hard penalty
    2.9898,   // w16: Easy bonus
    0.51655,  // w17: same-day / short-term slope
    0.6621    // w18: same-day / short-term offset
  ];

  // FSRS-4.5/5 power forgetting curve constants: R(S, S) = (1 + 19/81)^(-0.5) = 0.90 exactly
  var DECAY = -0.5;
  var FACTOR = 19 / 81;
  var MIN_MS = 60 * 1000;
  var HOUR_MS = 60 * MIN_MS;
  var DAY_MS = 24 * HOUR_MS;

  var RATINGS = {
    AGAIN: 1,
    HARD: 2,
    GOOD: 3,
    EASY: 4
  };

  var DEFAULT_SETTINGS = {
    desiredRetention: 0.90, // 0.80 .. 0.97
    newCardsPerDay: 20,
    maxIntervalDays: 365,
    interleaving: true,
    leechThreshold: 4,
    enableFuzz: true,
    showRecallInput: false
  };

  function clamp(val, lo, hi) {
    return Math.min(hi, Math.max(lo, val));
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  /* ========================================================================
     Core FSRS-5 Mathematical Equations (DSR Model)
     ======================================================================== */

  function forgettingCurve(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    if (!elapsedDays || elapsedDays <= 0) return 1;
    return Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY);
  }

  function nextIntervalDays(stability, desiredRetention, maxInterval) {
    var r = clamp(desiredRetention || 0.90, 0.70, 0.99);
    var maxIvl = maxInterval || 365;
    var ivl = (stability / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
    return clamp(Math.round(ivl), 1, maxIvl);
  }

  function initStability(grade) {
    var idx = clamp(grade, 1, 4) - 1;
    return Math.max(0.1, DEFAULT_W[idx]);
  }

  function initDifficulty(grade) {
    var d = DEFAULT_W[4] - Math.exp(DEFAULT_W[5] * (grade - 1)) + 1;
    return clamp(d, 1, 10);
  }

  // FSRS-5 Linear Damping + Mean Reversion (eliminates SM-2 "Ease Hell")
  function nextDifficulty(d, grade) {
    var deltaD = -DEFAULT_W[6] * (grade - 3);
    var damped = d + (deltaD * (10 - d)) / 9;
    var reverted = DEFAULT_W[7] * initDifficulty(4) + (1 - DEFAULT_W[7]) * damped;
    return clamp(reverted, 1, 10);
  }

  // Same-day / Short-term Stability update (FSRS-5 w17, w18)
  function shortTermStability(s, grade) {
    var nextS = s * Math.exp(DEFAULT_W[17] * (grade - 3 + DEFAULT_W[18]));
    if (grade >= RATINGS.GOOD) {
      nextS = Math.max(nextS, s);
    }
    return Math.max(0.1, nextS);
  }

  // Long-term Recall Stability update (Hard / Good / Easy)
  function nextRecallStability(d, s, r, grade) {
    var hardPenalty = grade === RATINGS.HARD ? DEFAULT_W[15] : 1;
    var easyBonus = grade === RATINGS.EASY ? DEFAULT_W[16] : 1;
    var sInc =
      Math.exp(DEFAULT_W[8]) *
      (11 - d) *
      Math.pow(s, -DEFAULT_W[9]) *
      (Math.exp((1 - r) * DEFAULT_W[10]) - 1) *
      hardPenalty *
      easyBonus;
    return Math.max(0.1, s * (1 + sInc));
  }

  // Post-Lapse Stability update (Again after Review) with FSRS-5 ceiling
  function nextForgetStability(d, s, r) {
    var raw =
      DEFAULT_W[11] *
      Math.pow(d, -DEFAULT_W[12]) *
      (Math.pow(s + 1, DEFAULT_W[13]) - 1) *
      Math.exp((1 - r) * DEFAULT_W[14]);
    var ceiling = s / Math.exp(DEFAULT_W[17] * DEFAULT_W[18]);
    return Math.max(0.1, Math.min(raw, ceiling, s));
  }

  // Gentle ±5% fuzz for mature/multi-day intervals to prevent "review cliffs"
  function applyFuzz(days, maxIvl) {
    if (days < 5) return days;
    var spread = Math.max(1, Math.round(days * 0.05));
    var delta = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
    return clamp(days + delta, 2, maxIvl || 365);
  }

  /* ========================================================================
     Card FSRS State Creation & Legacy Migration
     ======================================================================== */

  function createEmptyState() {
    return {
      state: "new",      // new | learning | review | relearning
      step: 0,
      stability: 0,
      difficulty: 0,
      reps: 0,
      lapses: 0,
      due: 0,            // epoch ms (0 = new / immediately available)
      lastReview: 0,     // epoch ms
      scheduledDays: 0,
      buriedUntil: 0
    };
  }

  /**
   * Ensures every flashcard has a valid FSRS object; gracefully migrates
   * legacy mastery (0/1/2) so existing user progress is preserved.
   */
  function ensureCardFsrs(card, now) {
    now = now || Date.now();
    if (card && card.fsrs && typeof card.fsrs.state === "string") {
      return card.fsrs;
    }
    var st = createEmptyState();
    var legacy = card && typeof card.mastery === "number" ? card.mastery : 0;
    if (legacy === 1) {
      // Previously "Hơi nhớ": start in learning/young review with ~1.5d stability
      st.state = "review";
      st.stability = 1.5;
      st.difficulty = 6.2;
      st.reps = 1;
      st.scheduledDays = 1;
      st.lastReview = now - DAY_MS;
      st.due = now; // Due now for reinforcement
    } else if (legacy === 2) {
      // Previously "Đã thuộc": start as solid review card with ~12d stability
      st.state = "review";
      st.stability = 12;
      st.difficulty = 4.2;
      st.reps = 3;
      st.scheduledDays = 12;
      st.lastReview = now - 3 * DAY_MS;
      st.due = now + 9 * DAY_MS;
    }
    return st;
  }

  function getCardRetrievability(card, now) {
    now = now || Date.now();
    var f = ensureCardFsrs(card, now);
    if (f.state === "new" || !f.stability || !f.lastReview) return null;
    var elapsedDays = Math.max(0, (now - f.lastReview) / DAY_MS);
    return forgettingCurve(elapsedDays, f.stability);
  }

  function deriveMasteryLevel(fsrsState, now) {
    now = now || Date.now();
    if (!fsrsState || fsrsState.state === "new") return 0;
    if (fsrsState.state === "learning" || fsrsState.state === "relearning") return 1;
    if (fsrsState.stability >= 7) {
      var r = fsrsState.lastReview
        ? forgettingCurve(Math.max(0, (now - fsrsState.lastReview) / DAY_MS), fsrsState.stability)
        : 0.9;
      return r >= 0.72 ? 2 : 1;
    }
    return 1;
  }

  function getCardMaturityStage(card, now) {
    now = now || Date.now();
    var f = ensureCardFsrs(card, now);
    if (f.state === "new") return "new";
    if (f.state === "learning" || f.state === "relearning") return "learning";
    if (f.scheduledDays >= 21 || f.stability >= 21) return "mature";
    return "young";
  }

  function isCardLeech(card, settings) {
    var thresh = (settings && settings.leechThreshold) || DEFAULT_SETTINGS.leechThreshold;
    var f = card && card.fsrs;
    return !!(f && f.lapses >= thresh);
  }

  function isBuried(card, now) {
    now = now || Date.now();
    var f = card && card.fsrs;
    return !!(f && f.buriedUntil && f.buriedUntil > now);
  }

  /* ========================================================================
     Scheduling Engine: Preview All 4 Ratings & Apply a Rating
     ======================================================================== */

  function computeGradeOutcome(prev, grade, now, settings, allowFuzz) {
    var cfg = Object.assign({}, DEFAULT_SETTINGS, settings || {});
    var rDes = clamp(cfg.desiredRetention, 0.80, 0.97);
    var maxIvl = cfg.maxIntervalDays || 365;
    var next = Object.assign({}, prev);
    next.reps = (prev.reps || 0) + 1;
    next.lastReview = now;
    next.buriedUntil = 0;

    if (prev.state === "new") {
      var s0 = initStability(grade);
      var d0 = initDifficulty(grade);
      next.stability = round2(s0);
      next.difficulty = round2(d0);

      if (grade === RATINGS.AGAIN) {
        next.state = "learning";
        next.step = 0;
        next.scheduledDays = 0;
        next.due = now + 1 * MIN_MS;
        return { fsrs: next, waitMs: 1 * MIN_MS, label: "1 phút", isIntraday: true };
      }
      if (grade === RATINGS.HARD) {
        next.state = "learning";
        next.step = 0;
        next.scheduledDays = 0;
        next.due = now + 5 * MIN_MS;
        return { fsrs: next, waitMs: 5 * MIN_MS, label: "5 phút", isIntraday: true };
      }
      if (grade === RATINGS.GOOD) {
        next.state = "learning";
        next.step = 1;
        next.scheduledDays = 0;
        next.due = now + 10 * MIN_MS;
        return { fsrs: next, waitMs: 10 * MIN_MS, label: "10 phút", isIntraday: true };
      }
      // EASY: graduate immediately
      var easyDays = nextIntervalDays(s0, rDes, maxIvl);
      if (allowFuzz && cfg.enableFuzz) easyDays = applyFuzz(easyDays, maxIvl);
      next.state = "review";
      next.step = 0;
      next.scheduledDays = easyDays;
      next.due = now + easyDays * DAY_MS;
      return { fsrs: next, waitMs: easyDays * DAY_MS, label: formatInterval(easyDays * DAY_MS), isIntraday: false };
    }

    if (prev.state === "learning" || prev.state === "relearning") {
      var sShort = shortTermStability(prev.stability || initStability(RATINGS.GOOD), grade);
      var dShort = nextDifficulty(prev.difficulty || initDifficulty(RATINGS.GOOD), grade);
      next.stability = round2(sShort);
      next.difficulty = round2(dShort);

      if (grade === RATINGS.AGAIN) {
        next.state = prev.state;
        next.step = 0;
        next.scheduledDays = 0;
        next.due = now + 1 * MIN_MS;
        return { fsrs: next, waitMs: 1 * MIN_MS, label: "1 phút", isIntraday: true };
      }
      if (grade === RATINGS.HARD) {
        var hardMin = prev.step === 0 ? 5 : 10;
        next.state = prev.state;
        next.scheduledDays = 0;
        next.due = now + hardMin * MIN_MS;
        return { fsrs: next, waitMs: hardMin * MIN_MS, label: hardMin + " phút", isIntraday: true };
      }
      if (grade === RATINGS.GOOD) {
        if (prev.state === "learning" && prev.step === 0) {
          next.state = "learning";
          next.step = 1;
          next.scheduledDays = 0;
          next.due = now + 10 * MIN_MS;
          return { fsrs: next, waitMs: 10 * MIN_MS, label: "10 phút", isIntraday: true };
        }
        // Graduate to Review!
        var gradDays = nextIntervalDays(sShort, rDes, maxIvl);
        if (allowFuzz && cfg.enableFuzz) gradDays = applyFuzz(gradDays, maxIvl);
        next.state = "review";
        next.step = 0;
        next.scheduledDays = gradDays;
        next.due = now + gradDays * DAY_MS;
        return { fsrs: next, waitMs: gradDays * DAY_MS, label: formatInterval(gradDays * DAY_MS), isIntraday: false };
      }
      // EASY: graduate with bonus
      var goodBase = nextIntervalDays(sShort, rDes, maxIvl);
      var easyGradDays = Math.max(goodBase + 1, nextIntervalDays(sShort * 1.35, rDes, maxIvl));
      if (allowFuzz && cfg.enableFuzz) easyGradDays = applyFuzz(easyGradDays, maxIvl);
      next.state = "review";
      next.step = 0;
      next.scheduledDays = easyGradDays;
      next.due = now + easyGradDays * DAY_MS;
      return { fsrs: next, waitMs: easyGradDays * DAY_MS, label: formatInterval(easyGradDays * DAY_MS), isIntraday: false };
    }

    // REVIEW state
    var elapsedDays = prev.lastReview ? Math.max(0, (now - prev.lastReview) / DAY_MS) : prev.scheduledDays || 1;
    var rNow = forgettingCurve(elapsedDays, prev.stability || 1);
    var dNext = nextDifficulty(prev.difficulty || 5, grade);
    next.difficulty = round2(dNext);

    if (grade === RATINGS.AGAIN) {
      var sForget = nextForgetStability(prev.difficulty || 5, prev.stability || 1, rNow);
      next.stability = round2(sForget);
      next.lapses = (prev.lapses || 0) + 1;
      next.state = "relearning";
      next.step = 0;
      next.scheduledDays = 0;
      next.due = now + 10 * MIN_MS;
      return { fsrs: next, waitMs: 10 * MIN_MS, label: "10 phút", isIntraday: true };
    }

    var sNext =
      elapsedDays < 1
        ? shortTermStability(prev.stability || 1, grade)
        : nextRecallStability(prev.difficulty || 5, prev.stability || 1, rNow, grade);

    next.stability = round2(sNext);
    next.state = "review";
    next.step = 0;

    var days = nextIntervalDays(sNext, rDes, maxIvl);
    if (allowFuzz && cfg.enableFuzz) days = applyFuzz(days, maxIvl);
    next.scheduledDays = days;
    next.due = now + days * DAY_MS;
    return { fsrs: next, waitMs: days * DAY_MS, label: formatInterval(days * DAY_MS), isIntraday: false };
  }

  /**
   * Computes all 4 rating outcomes cleanly with monotonic interval guarantee
   * (Hard <= Good < Easy in Review state) so button labels are always intuitive.
   */
  function previewAllRatings(card, settings, now) {
    now = now || Date.now();
    var prev = ensureCardFsrs(card, now);
    var res = {
      1: computeGradeOutcome(prev, RATINGS.AGAIN, now, settings, false),
      2: computeGradeOutcome(prev, RATINGS.HARD, now, settings, false),
      3: computeGradeOutcome(prev, RATINGS.GOOD, now, settings, false),
      4: computeGradeOutcome(prev, RATINGS.EASY, now, settings, false)
    };

    if (prev.state === "review") {
      var hardDays = res[2].fsrs.scheduledDays;
      var goodDays = res[3].fsrs.scheduledDays;
      var easyDays = res[4].fsrs.scheduledDays;

      if (hardDays > goodDays) {
        hardDays = goodDays;
        res[2].fsrs.scheduledDays = hardDays;
        res[2].fsrs.due = now + hardDays * DAY_MS;
        res[2].waitMs = hardDays * DAY_MS;
        res[2].label = formatInterval(res[2].waitMs);
      }
      if (goodDays <= hardDays && hardDays >= 2) {
        goodDays = hardDays + 1;
        res[3].fsrs.scheduledDays = goodDays;
        res[3].fsrs.due = now + goodDays * DAY_MS;
        res[3].waitMs = goodDays * DAY_MS;
        res[3].label = formatInterval(res[3].waitMs);
      }
      if (easyDays <= goodDays) {
        easyDays = goodDays + 1;
        res[4].fsrs.scheduledDays = easyDays;
        res[4].fsrs.due = now + easyDays * DAY_MS;
        res[4].waitMs = easyDays * DAY_MS;
        res[4].label = formatInterval(res[4].waitMs);
      }
    }

    return res;
  }

  function scheduleReview(card, grade, settings, now) {
    now = now || Date.now();
    var previews = previewAllRatings(card, settings, now);
    var chosen = previews[grade] || previews[RATINGS.GOOD];
    var cfg = Object.assign({}, DEFAULT_SETTINGS, settings || {});

    // Apply subtle fuzz only when persisting multi-day review intervals
    if (!chosen.isIntraday && cfg.enableFuzz && chosen.fsrs.scheduledDays >= 5) {
      var fuzzed = applyFuzz(chosen.fsrs.scheduledDays, cfg.maxIntervalDays);
      chosen.fsrs.scheduledDays = fuzzed;
      chosen.fsrs.due = now + fuzzed * DAY_MS;
      chosen.waitMs = fuzzed * DAY_MS;
      chosen.label = formatInterval(chosen.waitMs);
    }

    return chosen;
  }

  /* ========================================================================
     Smart Queue Builder (Anki FSRS + Interleaving by Topic)
     ======================================================================== */

  function endOfTodayMs(now) {
    var d = new Date(now || Date.now());
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  }

  function startOfDayKey(ts) {
    var d = new Date(ts || Date.now());
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  /**
   * Interleaves cards from different chapters/tags so consecutive cards
   * don't come from the exact same block (Rohrer & Taylor Interleaving Effect).
   */
  function interleaveByTag(cards) {
    if (cards.length <= 2) return cards.slice();
    var buckets = {};
    var tagOrder = [];
    cards.forEach(function (c) {
      var key = (c.tag || "Khác").trim();
      if (!buckets[key]) {
        buckets[key] = [];
        tagOrder.push(key);
      }
      buckets[key].push(c);
    });
    if (tagOrder.length <= 1) return cards.slice();

    // Round-robin pick from buckets (largest buckets first to spread evenly)
    tagOrder.sort(function (a, b) { return buckets[b].length - buckets[a].length; });
    var out = [];
    var remaining = cards.length;
    while (remaining > 0) {
      for (var i = 0; i < tagOrder.length; i++) {
        var b = buckets[tagOrder[i]];
        if (b.length) {
          out.push(b.shift());
          remaining--;
        }
      }
    }
    return out;
  }

  /**
   * Builds today's scientific study queue and returns live Anki-style counts.
   */
  function buildSmartQueue(cards, settings, newReviewedToday, now) {
    now = now || Date.now();
    var cfg = Object.assign({}, DEFAULT_SETTINGS, settings || {});
    var newBudget = Math.max(0, (cfg.newCardsPerDay || 20) - (newReviewedToday || 0));

    var learningDue = [];
    var learningSoon = [];
    var reviewDue = [];
    var newPool = [];

    cards.forEach(function (c) {
      if (isBuried(c, now)) return;
      var f = ensureCardFsrs(c, now);
      if (f.state === "learning" || f.state === "relearning") {
        if (f.due <= now) {
          learningDue.push(c);
        } else if (f.due <= now + 30 * MIN_MS) {
          // Cards within 30 min intraday learn-ahead window (like Anki's 20-min learn-ahead!)
          learningSoon.push(c);
        }
      } else if (f.state === "review") {
        if (f.due <= now) {
          reviewDue.push(c);
        }
      } else {
        newPool.push(c);
      }
    });

    // Sort learning by earliest due first
    learningDue.sort(function (a, b) { return a.fsrs.due - b.fsrs.due; });
    learningSoon.sort(function (a, b) { return a.fsrs.due - b.fsrs.due; });

    // Sort reviewDue by LOWEST retrievability first (highest forgetting risk!)
    reviewDue.sort(function (a, b) {
      var ra = getCardRetrievability(a, now);
      var rb = getCardRetrievability(b, now);
      return (ra === null ? 0 : ra) - (rb === null ? 0 : rb);
    });

    var newToday = newPool.slice(0, newBudget);
    if (cfg.interleaving) {
      reviewDue = interleaveByTag(reviewDue);
      newToday = interleaveByTag(newToday);
    }

    var queue = learningDue.concat(reviewDue, newToday, learningSoon);

    return {
      queue: queue,
      counts: {
        newCount: newToday.length,
        totalNewInDeck: newPool.length,
        learningCount: learningDue.length + learningSoon.length,
        reviewCount: reviewDue.length,
        totalDue: queue.length
      }
    };
  }

  /* ========================================================================
     Analytics: 7-Day Forecast, True Retention, Streak & Forgetting Curve Points
     ======================================================================== */

  function buildForecast7Days(cards, now) {
    now = now || Date.now();
    var todayEnd = endOfTodayMs(now);
    var days = [];
    var labels = ["Hôm nay", "Ngày mai", "+2 ngày", "+3 ngày", "+4 ngày", "+5 ngày", "+6 ngày"];

    for (var i = 0; i < 7; i++) {
      var start = i === 0 ? 0 : todayEnd + (i - 1) * DAY_MS;
      var end = todayEnd + i * DAY_MS;
      var count = 0;
      cards.forEach(function (c) {
        var f = ensureCardFsrs(c, now);
        if (f.state === "new") return;
        if (i === 0) {
          if (f.due <= end) count++;
        } else {
          if (f.due > start && f.due <= end) count++;
        }
      });
      days.push({ offset: i, label: labels[i], count: count });
    }
    return days;
  }

  function computeDeckAnalytics(cards, reviewLogs, settings, now) {
    now = now || Date.now();
    var maturity = { new: 0, learning: 0, young: 0, mature: 0 };
    var leeches = 0;
    var rSum = 0;
    var rCount = 0;
    var sSum = 0;
    var sCount = 0;

    cards.forEach(function (c) {
      var stage = getCardMaturityStage(c, now);
      maturity[stage]++;
      if (isCardLeech(c, settings)) leeches++;
      var f = ensureCardFsrs(c, now);
      if (f.state !== "new" && f.stability > 0) {
        sSum += f.stability;
        sCount++;
        var r = getCardRetrievability(c, now);
        if (r !== null) {
          rSum += r;
          rCount++;
        }
      }
    });

    // True Retention over review logs (last 30 days, review-state logs or all non-new passes)
    var logs = Array.isArray(reviewLogs) ? reviewLogs : [];
    var cutoff30 = now - 30 * DAY_MS;
    var recent = logs.filter(function (l) { return l.ts >= cutoff30; });
    var reviewOnly = recent.filter(function (l) { return l.prevState === "review"; });
    var retBase = reviewOnly.length >= 3 ? reviewOnly : recent;
    var passed = retBase.filter(function (l) { return l.grade >= RATINGS.HARD; }).length;
    var trueRetention = retBase.length ? Math.round((passed / retBase.length) * 100) : null;

    // Today's stats
    var todayKey = startOfDayKey(now);
    var todayLogs = logs.filter(function (l) { return startOfDayKey(l.ts) === todayKey; });
    var todayNew = todayLogs.filter(function (l) { return l.prevState === "new"; }).length;
    var todayTotal = todayLogs.length;
    var avgThinkMs = todayLogs.length
      ? Math.round(todayLogs.reduce(function (a, l) { return a + (l.thinkMs || 0); }, 0) / todayLogs.length)
      : 0;

    // Streak calculation (consecutive days with >= 1 review)
    var activeDays = {};
    logs.forEach(function (l) { activeDays[startOfDayKey(l.ts)] = true; });
    var streak = 0;
    var cursor = new Date(now);
    cursor.setHours(12, 0, 0, 0);
    if (!activeDays[startOfDayKey(cursor.getTime())]) {
      // Allow continuing streak from yesterday if user hasn't reviewed yet today
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDays[startOfDayKey(cursor.getTime())]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return {
      totalCards: cards.length,
      maturity: maturity,
      leeches: leeches,
      avgRetrievability: rCount ? Math.round((rSum / rCount) * 100) : null,
      avgStability: sCount ? round2(sSum / sCount) : 0,
      trueRetention: trueRetention,
      todayTotal: todayTotal,
      todayNew: todayNew,
      avgThinkSec: avgThinkMs ? (avgThinkMs / 1000).toFixed(1) : null,
      streak: streak,
      forecast: buildForecast7Days(cards, now)
    };
  }

  /* ========================================================================
     Progressive Scaffolding Hint Extractor (Tip-of-the-Tongue Cue)
     ======================================================================== */

  function extractSmartHint(card, direction) {
    if (!card) return "";
    if (direction === "reverse") {
      // In Reverse mode (Formula -> Concept), hint reveals chapter + first few words of concept
      var words = (card.front || "").trim().split(/\s+/);
      var lead = words.slice(0, Math.min(4, Math.max(2, Math.floor(words.length / 2)))).join(" ");
      var parts = [];
      if (card.tag) parts.push("Chương: **" + card.tag + "**");
      if (lead) parts.push('Bắt đầu bằng: "' + lead + '..."');
      return parts.join(" · ");
    }

    // In Forward mode (Concept -> Formula), reveal chapter + key math symbols/variables
    var raw = String(card.formula || "");
    var found = [];
    var seen = {};

    function pushSym(latex) {
      if (!seen[latex] && found.length < 7) {
        seen[latex] = true;
        found.push("$" + latex + "$");
      }
    }

    // Detect prominent LaTeX symbols first
    var knownSyms = [
      { re: /\\oint/, sym: "\\oint" },
      { re: /\\int/, sym: "\\int" },
      { re: /\\sum/, sym: "\\sum" },
      { re: /\\nabla/, sym: "\\nabla" },
      { re: /\\varepsilon_0/, sym: "\\varepsilon_0" },
      { re: /\\varepsilon(?!_0)/, sym: "\\varepsilon" },
      { re: /\\mu_0/, sym: "\\mu_0" },
      { re: /\\mu(?!_0)/, sym: "\\mu" },
      { re: /\\lambda/, sym: "\\lambda" },
      { re: /\\sigma/, sym: "\\sigma" },
      { re: /\\Phi/, sym: "\\Phi" },
      { re: /\\Delta/, sym: "\\Delta" },
      { re: /\\hbar/, sym: "\\hbar" },
      { re: /\\psi/, sym: "\\psi" },
      { re: /\\theta/, sym: "\\theta" },
      { re: /\\alpha/, sym: "\\alpha" },
      { re: /\\gamma/, sym: "\\gamma" },
      { re: /\\vec\{([A-Za-z])\}/, sym: null },
      { re: /\\mathcal\{E\}/, sym: "\\mathcal{E}" },
      { re: /\\ln/, sym: "\\ln" },
      { re: /\\sin/, sym: "\\sin" },
      { re: /\\cos/, sym: "\\cos" },
      { re: /\\tan/, sym: "\\tan" }
    ];

    knownSyms.forEach(function (item) {
      var m = raw.match(item.re);
      if (m) {
        if (item.sym) pushSym(item.sym);
        else if (m[1]) pushSym("\\vec{" + m[1] + "}");
      }
    });

    // Also pick left-hand side variable (e.g. C, E, B, W, F, i, K, λ)
    var lhs = raw.split("=")[0] || "";
    var lhsClean = lhs.replace(/\\[a-zA-Z]+(\{[^{}]*\})?/g, "").replace(/[^A-Za-z]/g, "");
    if (lhsClean.length === 1) {
      pushSym(lhsClean);
    }

    var hintParts = [];
    if (card.tag) hintParts.push("Chủ đề: **" + card.tag + "**");
    if (found.length) {
      hintParts.push("Đại lượng / phép toán xuất hiện: " + found.join(" , "));
    } else if (card.back) {
      var snippet = card.back.trim().slice(0, 65);
      hintParts.push("Gợi ý: " + snippet + (card.back.length > 65 ? "..." : ""));
    }
    return hintParts.join("  ·  ");
  }

  /* ========================================================================
     Formatting Helpers
     ======================================================================== */

  function formatInterval(ms) {
    if (!ms || ms <= 0) return "Ngay bây giờ";
    var mins = Math.round(ms / MIN_MS);
    if (mins < 60) return mins + " phút";
    var hrs = Math.round(ms / HOUR_MS);
    if (hrs < 24) return hrs + " giờ";
    var days = Math.round(ms / DAY_MS);
    if (days < 30) return days + " ngày";
    if (days < 365) {
      var months = Math.round((days / 30) * 10) / 10;
      return String(months).replace(".", ",") + " tháng";
    }
    var years = Math.round((days / 365) * 10) / 10;
    return String(years).replace(".", ",") + " năm";
  }

  function formatDueRelative(fsrs, now) {
    now = now || Date.now();
    if (!fsrs || fsrs.state === "new") return "Thẻ mới";
    var diff = fsrs.due - now;
    if (diff <= 0) {
      var overdueDays = Math.floor(Math.abs(diff) / DAY_MS);
      if (overdueDays >= 1) return "Quá hạn " + overdueDays + " ngày";
      return "Đến hạn ngay";
    }
    return "Sau " + formatInterval(diff);
  }

  global.StudyFSRS = {
    RATINGS: RATINGS,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    DAY_MS: DAY_MS,
    MIN_MS: MIN_MS,
    forgettingCurve: forgettingCurve,
    nextIntervalDays: nextIntervalDays,
    createEmptyState: createEmptyState,
    ensureCardFsrs: ensureCardFsrs,
    getCardRetrievability: getCardRetrievability,
    deriveMasteryLevel: deriveMasteryLevel,
    getCardMaturityStage: getCardMaturityStage,
    isCardLeech: isCardLeech,
    isBuried: isBuried,
    previewAllRatings: previewAllRatings,
    scheduleReview: scheduleReview,
    buildSmartQueue: buildSmartQueue,
    buildForecast7Days: buildForecast7Days,
    computeDeckAnalytics: computeDeckAnalytics,
    extractSmartHint: extractSmartHint,
    formatInterval: formatInterval,
    formatDueRelative: formatDueRelative,
    interleaveByTag: interleaveByTag,
    endOfTodayMs: endOfTodayMs,
    startOfDayKey: startOfDayKey
  };
})(window);
