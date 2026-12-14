/**
 * Kingplace — Collected Exams (Đề sưu tầm) Module for All Subjects
 * Supports: Practice mode (instant step-by-step KaTeX solutions),
 * Timed Exam mode (countdown + grading + full review),
 * Combined mega-deck practice, Question Map grid, and Custom Exam importer.
 */
(function (global) {
  "use strict";

  var activeExam = null;
  var activeSubject = null;
  var runner = {
    mode: "practice", // practice | exam
    index: 0,
    answers: {},
    essayNotes: {},
    revealed: {}, // manually clicked "Xem giải" in practice mode
    submitted: false,
    remainingSec: 0,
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

  function formatInline(str) {
    if (global.StudyMath && global.StudyMath.renderInlineText) {
      return global.StudyMath.renderInlineText(str);
    }
    return escapeHtml(str);
  }

  function formatSolution(str) {
    if (global.StudyMath && global.StudyMath.renderRichMathHtml) {
      return global.StudyMath.renderRichMathHtml(str);
    }
    return escapeHtml(str);
  }

  function stopExamTimer() {
    if (runner.timerId) {
      clearInterval(runner.timerId);
      runner.timerId = null;
    }
  }

  function formatMMSS(sec) {
    var s = Math.max(0, sec);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function init() {
    var form = qs("add-exam-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!activeSubject) return;
        var title = qs("exam-title-input").value.trim();
        var source = qs("exam-source-input").value.trim() || "Sưu tầm cá nhân";
        var durationMin = parseInt(qs("exam-duration-input").value, 10) || 20;
        var raw = qs("exam-questions-input").value;
        var parsed = global.StudyCourses.parseTextToQuizzes(raw, title);

        if (!parsed.length) {
          global.StudyHubUI.toast("Chưa đúng định dạng câu hỏi (Câu 1: ... A. ... B. ... Đáp án: A / Giải thích: ...)");
          return;
        }

        // Map parsed explanation -> solution for exam runner
        var questions = parsed.map(function (q, i) {
          return {
            id: "uq-" + Date.now() + "-" + i,
            question: q.question,
            options: q.options,
            answerIndex: q.answerIndex,
            solution: q.explanation || ""
          };
        });

        global.StudyCourses.addExam(activeSubject.id, {
          title: title,
          source: source,
          durationMin: durationMin,
          tag: "Đề tự thêm",
          questions: questions
        });

        global.StudyHubUI.closeAllModals();
        if (global.StudySubjects) {
          global.StudySubjects.renderSubjectWorkspace();
          global.StudySubjects.renderSubjectsOverview();
        }
        global.StudyHubUI.toast('Đã thêm đề "' + title + '" (' + questions.length + " câu)!");
      });
    }
  }

  function exitRunner() {
    stopExamTimer();
    activeExam = null;
  }

  function startExam(sub, examObj, mode) {
    stopExamTimer();
    activeSubject = sub;
    activeExam = examObj;
    runner = {
      mode: mode || "practice",
      index: 0,
      answers: {},
      essayNotes: {},
      revealed: {},
      submitted: false,
      remainingSec: (examObj.durationMin || 20) * 60,
      timerId: null
    };

    if (runner.mode === "exam") {
      runner.timerId = setInterval(function () {
        runner.remainingSec -= 1;
        var el = qs("exam-live-timer");
        if (el) el.textContent = formatMMSS(runner.remainingSec);
        if (runner.remainingSec <= 0) {
          submitExam(qs("sub-pane-exams"), sub);
          global.StudyHubUI.toast("Hết giờ làm bài! Hệ thống đã tự động chấm điểm.");
        }
      }, 1000);
    }

    renderPane(qs("sub-pane-exams"), sub);
    var detail = qs("view-subject-detail");
    if (detail) detail.scrollTop = 0;
  }

  function submitExam(pane, sub) {
    stopExamTimer();
    runner.submitted = true;
    var mcqQs = (activeExam.questions || []).filter(function (q) { return q.type !== "essay"; });
    var total = mcqQs.length;
    var correct = 0;
    mcqQs.forEach(function (q) {
      if (runner.answers[q.id] === q.answerIndex) correct++;
    });
    if (total > 0 && activeExam.id && activeExam.id.indexOf("combined-") !== 0) {
      global.StudyCourses.saveExamBestScore(activeExam.id, correct, total);
    }
    renderPane(pane, sub);
    var detail = qs("view-subject-detail");
    if (detail) detail.scrollTop = 0;
  }

  function renderPane(pane, sub) {
    if (!pane || !sub) return;
    if (activeSubject && activeSubject.id !== sub.id) {
      exitRunner();
    }
    activeSubject = sub;
    pane.innerHTML = "";

    if (activeExam) {
      renderExamRunner(pane, sub);
      return;
    }

    renderExamsList(pane, sub);
  }

  /* ========================================================================
     Collected Exams List View
     ======================================================================== */

  function renderExamsList(pane, sub) {
    var exams = global.StudyCourses.getExams(sub.id);
    var totalQuestions = exams.reduce(function (acc, ex) { return acc + (ex.questions ? ex.questions.length : 0); }, 0);

    var toolbar = document.createElement("div");
    toolbar.className = "fc-toolbar";
    toolbar.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<h3 class="section-title" style="margin:0;">Bộ đề sưu tầm (' + exams.length + ' đề · ' + totalQuestions + ' câu)</h3>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        (exams.length >= 2
          ? '<button class="btn btn-secondary btn-sm" id="btn-exam-all-practice">Luyện tổng hợp cả ' + totalQuestions + ' câu</button>'
          : "") +
        '<button class="btn btn-primary btn-sm" id="btn-add-exam">+ Thêm đề sưu tầm</button>' +
      '</div>';
    pane.appendChild(toolbar);

    var btnAll = toolbar.querySelector("#btn-exam-all-practice");
    if (btnAll) {
      btnAll.addEventListener("click", function () {
        var allQs = [];
        exams.forEach(function (ex) {
          (ex.questions || []).forEach(function (q) { allQs.push(q); });
        });
        startExam(sub, {
          id: "combined-" + sub.id,
          title: "Tổng hợp toàn bộ đề sưu tầm — " + sub.name,
          source: "Tổng hợp " + exams.length + " chuyên đề",
          durationMin: Math.max(30, Math.round(allQs.length * 1.5)),
          questions: allQs
        }, "practice");
      });
    }

    toolbar.querySelector("#btn-add-exam").addEventListener("click", function () {
      qs("add-exam-form").reset();
      global.StudyHubUI.openModal("modal-add-exam");
    });

    if (!exams.length) {
      var empty = document.createElement("div");
      empty.className = "empty-module-box";
      empty.innerHTML =
        '<h3>Chưa có đề sưu tầm cho môn ' + escapeHtml(sub.name) + '</h3>' +
        '<p>Khi bạn có đề thi cũ, đề giữa kỳ/cuối kỳ hoặc bộ câu hỏi sưu tầm của môn này, hãy bấm nút bên dưới để thêm vào (hỗ trợ dán nhanh kèm lời giải chi tiết bằng LaTeX).</p>' +
        '<button class="btn btn-primary btn-sm" id="btn-empty-add-exam" style="margin-top:6px;">+ Thêm đề sưu tầm đầu tiên</button>';
      empty.querySelector("#btn-empty-add-exam").addEventListener("click", function () {
        qs("add-exam-form").reset();
        global.StudyHubUI.openModal("modal-add-exam");
      });
      pane.appendChild(empty);
      return;
    }

    var grid = document.createElement("div");
    grid.className = "exams-grid";

    exams.forEach(function (ex) {
      var best = global.StudyCourses.getExamBestScore(ex.id);
      var allQs = ex.questions || [];
      var mcqCount = allQs.filter(function (q) { return q.type !== "essay"; }).length;
      var essayCount = allQs.length - mcqCount;
      var countText = essayCount > 0
        ? '<strong>' + mcqCount + '</strong> câu TN + <strong>' + essayCount + '</strong> bài Tự luận'
        : '<strong>' + mcqCount + '</strong> câu trắc nghiệm';

      var card = document.createElement("article");
      card.className = "exam-card";
      card.innerHTML =
        '<div class="exam-card-top">' +
          '<span class="exam-tag-pill">' + escapeHtml(ex.tag || "Đề sưu tầm") + '</span>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            (best ? '<span class="exam-best-badge">Cao nhất: ' + best.correct + '/' + best.total + ' (' + best.pct + '%)</span>' : "") +
            (!ex.builtin
              ? '<button class="icon-btn" data-del-exam="' + ex.id + '" title="Xóa đề này" style="width:26px;height:26px;">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
                '</button>'
              : "") +
          '</div>' +
        '</div>' +
        '<h4 class="exam-card-title">' + escapeHtml(ex.title) + '</h4>' +
        '<div class="exam-card-meta">' +
          '<span>' + countText + '</span>' +
          '<span>•</span>' +
          '<span>' + (ex.durationMin || 20) + ' phút</span>' +
          '<span>•</span>' +
          '<span>' + escapeHtml(ex.source || "Sưu tầm") + '</span>' +
        '</div>' +
        '<div class="exam-card-actions">' +
          '<button class="btn btn-primary btn-sm" data-start-practice style="flex:1;">Luyện tập (Xem giải)</button>' +
          '<button class="btn btn-secondary btn-sm" data-start-exam style="flex:1;">Thi thử (' + (ex.durationMin || 20) + 'p)</button>' +
        '</div>';

      card.querySelector("[data-start-practice]").addEventListener("click", function () {
        startExam(sub, ex, "practice");
      });
      card.querySelector("[data-start-exam]").addEventListener("click", function () {
        startExam(sub, ex, "exam");
      });
      var delBtn = card.querySelector("[data-del-exam]");
      if (delBtn) {
        delBtn.addEventListener("click", function () {
          if (window.confirm('Xóa đề "' + ex.title + '"?')) {
            global.StudyCourses.deleteExam(sub.id, ex.id);
            if (global.StudySubjects) {
              global.StudySubjects.renderSubjectWorkspace();
              global.StudySubjects.renderSubjectsOverview();
            }
            global.StudyHubUI.toast("Đã xóa đề sưu tầm");
          }
        });
      }

      grid.appendChild(card);
    });

    pane.appendChild(grid);
  }

  /* ========================================================================
     Active Exam Runner (Practice Mode & Timed Exam Mode)
     ======================================================================== */

  function renderExamRunner(pane, sub) {
    var qsList = activeExam.questions || [];
    if (!qsList.length) {
      exitRunner();
      renderExamsList(pane, sub);
      return;
    }

    var total = qsList.length;
    var mcqList = qsList.filter(function (item) { return item.type !== "essay"; });
    var essayCount = total - mcqList.length;
    var answeredCount = Object.keys(runner.answers).length;
    var correctCount = 0;
    mcqList.forEach(function (item) {
      if (runner.answers[item.id] === item.answerIndex) correctCount++;
    });

    // Runner Top Header
    var head = document.createElement("div");
    head.className = "exam-runner-head";
    head.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
        '<button class="btn btn-secondary btn-sm" id="btn-exam-back">← Danh sách đề</button>' +
        '<div style="min-width:0;">' +
          '<div style="font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(activeExam.title) + '</div>' +
          '<div style="font-size:11.5px;color:var(--ink-muted);">' +
            (runner.mode === "exam" ? "Chế độ Thi thử" : "Chế độ Luyện tập · Giải chi tiết") +
            ' · Đã làm TN ' + answeredCount + '/' + mcqList.length +
            (essayCount > 0 ? ' (+ ' + essayCount + ' Tự luận)' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        (runner.mode === "exam" && !runner.submitted
          ? '<span class="exam-timer-pill">⏱ <span id="exam-live-timer">' + formatMMSS(runner.remainingSec) + '</span></span>'
          : "") +
        (!runner.submitted
          ? '<button class="btn btn-primary btn-sm" id="btn-exam-submit">' + (runner.mode === "exam" ? "Nộp bài &amp; Chấm điểm" : "Xem tổng kết điểm") + '</button>'
          : '<button class="btn btn-secondary btn-sm" id="btn-exam-redo">Làm lại đề này</button>') +
      '</div>';
    pane.appendChild(head);

    head.querySelector("#btn-exam-back").addEventListener("click", function () {
      exitRunner();
      renderExamsList(pane, sub);
    });

    var btnSubmit = head.querySelector("#btn-exam-submit");
    if (btnSubmit) {
      btnSubmit.addEventListener("click", function () {
        submitExam(pane, sub);
      });
    }
    var btnRedo = head.querySelector("#btn-exam-redo");
    if (btnRedo) {
      btnRedo.addEventListener("click", function () {
        startExam(sub, activeExam, runner.mode);
      });
    }

    // Score Banner if submitted
    if (runner.submitted && mcqList.length > 0) {
      var score10 = ((correctCount / mcqList.length) * 10).toFixed(1);
      var pct = Math.round((correctCount / mcqList.length) * 100);
      var wrongQs = mcqList.filter(function (item) { return runner.answers[item.id] !== item.answerIndex; });

      var banner = document.createElement("div");
      banner.className = "exam-runner-head";
      banner.style.cssText = "border-color:var(--accent-border);background:var(--accent-soft);";
      banner.innerHTML =
        '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
          '<div style="font-size:24px;font-weight:800;color:var(--accent);">' + score10 + ' / 10 điểm TN</div>' +
          '<div style="font-size:13.5px;color:var(--ink-primary);">Đúng <strong>' + correctCount + '/' + mcqList.length + '</strong> câu trắc nghiệm (' + pct + '%).' + (essayCount > 0 ? ' Phần <strong>Tự luận (TL1–TL' + essayCount + ')</strong> đã mở sẵn lời giải chi tiết để bạn tự đối chiếu!' : ' Bấm vào từng số câu để xem lời giải chi tiết!') + '</div>' +
        '</div>' +
        (wrongQs.length
          ? '<button class="btn btn-primary btn-sm" id="btn-exam-retry-wrong">Ôn lại ' + wrongQs.length + ' câu sai</button>'
          : "");
      pane.appendChild(banner);

      var btnRetryWrong = banner.querySelector("#btn-exam-retry-wrong");
      if (btnRetryWrong) {
        btnRetryWrong.addEventListener("click", function () {
          startExam(sub, {
            id: "wrong-" + activeExam.id,
            title: "Ôn lại câu sai — " + activeExam.title,
            source: activeExam.source,
            durationMin: Math.max(10, wrongQs.length * 2),
            questions: wrongQs
          }, "practice");
        });
      }
    }

    // Main 2-Column Layout: Active Question + Question Map
    bindExamKeyboardShortcuts();
    var layout = document.createElement("div");
    layout.className = "exam-runner-layout";

    var mainCol = document.createElement("div");
    mainCol.className = "exam-runner-main";

    var q = qsList[runner.index];
    var isEssay = q.type === "essay";
    var isLast = runner.index === total - 1;

    var stageWrap = document.createElement("div");
    stageWrap.className = "quiz-stage-wrap";

    var sidePrev = document.createElement("button");
    sidePrev.type = "button";
    sidePrev.className = "quiz-side-arrow prev";
    sidePrev.id = "btn-ex-side-prev";
    sidePrev.title = "Câu trước (←)";
    sidePrev.setAttribute("aria-label", "Câu trước");
    if (runner.index === 0) sidePrev.disabled = true;
    sidePrev.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';

    var qCard = document.createElement("div");
    qCard.className = "quiz-card";

    if (isEssay) {
      var showEssaySol = runner.revealed.hasOwnProperty(q.id) ? !!runner.revealed[q.id] : runner.submitted;
      var essayDraft = runner.essayNotes[q.id] || "";
      qCard.innerHTML =
        '<div class="quiz-meta-row">' +
          '<span class="essay-badge">Phần Tự luận · ' + escapeHtml(q.label || "Bài tự luận") + '</span>' +
          '<button class="btn btn-secondary btn-sm" id="btn-toggle-essay-sol">' + (showEssaySol ? "Ẩn lời giải" : "Xem hướng dẫn giải chi tiết") + '</button>' +
        '</div>' +
        '<div class="essay-prompt-body">' + formatSolution(q.question) + '</div>' +
        '<div class="form-group">' +
          '<label for="essay-draft-area">Nháp bài làm tự luận của bạn (tùy chọn)</label>' +
          '<textarea class="textarea-field" id="essay-draft-area" rows="4" placeholder="Ghi nhanh hướng làm, công thức hoặc đáp số tính được trước khi mở lời giải...">' + escapeHtml(essayDraft) + '</textarea>' +
        '</div>' +
        (showEssaySol
          ? '<div class="solution-box is-correct">' +
              '<strong style="color:var(--emerald);">Đáp án &amp; Lời giải chi tiết:</strong>' +
              '<div>' + formatSolution(q.solution || "") + '</div>' +
            '</div>'
          : "") +
        '<div class="quiz-footer-nav">' +
          '<button class="btn btn-secondary btn-sm" id="btn-ex-prev"' + (runner.index === 0 ? " disabled" : "") + '>← Câu trước</button>' +
          '<button class="btn btn-primary btn-sm" id="btn-ex-next">' + (isLast ? (runner.submitted ? "Về câu 1" : "Hoàn thành &amp; Chấm điểm") : "Câu tiếp theo →") + '</button>' +
        '</div>' +
        '<div class="quiz-kbd-legend">' +
          '<span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>' +
        '</div>';

      stageWrap.appendChild(sidePrev);
      stageWrap.appendChild(qCard);

      qCard.querySelector("#btn-toggle-essay-sol").addEventListener("click", function () {
        runner.revealed[q.id] = !showEssaySol;
        renderPane(pane, sub);
      });
      qCard.querySelector("#essay-draft-area").addEventListener("input", function (e) {
        runner.essayNotes[q.id] = e.target.value;
      });
    } else {
      var chosen = runner.answers.hasOwnProperty(q.id) ? runner.answers[q.id] : -1;
      var showAnswer = runner.submitted || (runner.mode === "practice" && (chosen !== -1 || runner.revealed[q.id]));

      var optionsHtml = q.options
        .map(function (opt, idx) {
          var cls = "quiz-option-btn";
          if (showAnswer) {
            if (idx === q.answerIndex) cls += " correct";
            else if (idx === chosen) cls += " wrong";
          } else if (idx === chosen) {
            cls += " selected";
          }
          return (
            '<button class="' + cls + '" data-ex-opt="' + idx + '"' + (showAnswer ? " disabled" : "") + '>' +
              '<span class="quiz-option-letter">' + String.fromCharCode(65 + idx) + '</span>' +
              '<span class="quiz-option-text">' + formatInline(opt) + '</span>' +
              '<kbd class="quiz-key-hint">' + (idx + 1) + '</kbd>' +
            '</button>'
          );
        })
        .join("");

      var figureHtml = q.image
        ? '<div class="exam-figure-box"><img src="' + q.image + '" alt="Hình minh họa câu ' + (runner.index + 1) + '" /></div>'
        : "";

      var solutionHtml = "";
      if (showAnswer) {
        var isRight = chosen === q.answerIndex;
        var statusCls = chosen === -1 ? "" : isRight ? "is-correct" : "is-wrong";
        var statusTitle =
          chosen === -1
            ? "Lời giải chi tiết — Đáp án đúng: " + String.fromCharCode(65 + q.answerIndex)
            : isRight
              ? "Chính xác! Lời giải chi tiết:"
              : "Chưa đúng (Đáp án đúng: " + String.fromCharCode(65 + q.answerIndex) + ") — Lời giải chi tiết:";
        var statusColor = chosen === -1 ? "var(--accent)" : isRight ? "var(--emerald)" : "var(--crimson)";

        solutionHtml =
          '<div class="solution-box ' + statusCls + '">' +
            '<strong style="color:' + statusColor + ';">' + statusTitle + '</strong>' +
            '<div>' + formatSolution(q.solution || q.explanation || "Xem lại công thức lý thuyết tương ứng.") + '</div>' +
          '</div>';
      }

      qCard.innerHTML =
        '<div class="quiz-meta-row">' +
          '<span>Câu <strong>' + (runner.index + 1) + '</strong> / ' + mcqList.length + '</span>' +
          (runner.mode === "practice" && !showAnswer
            ? '<button class="btn btn-ghost btn-sm" id="btn-peek-solution" style="padding:3px 9px;">Xem lời giải</button>'
            : '<span>' + (chosen !== -1 ? "Đã chọn " + String.fromCharCode(65 + chosen) : "Chưa chọn") + '</span>') +
        '</div>' +
        '<div class="quiz-question-text" style="font-size:17.5px;font-weight:600;font-family:var(--font-sans);">' + formatInline(q.question) + '</div>' +
        figureHtml +
        '<div class="quiz-options">' + optionsHtml + '</div>' +
        solutionHtml +
        '<div class="quiz-footer-nav">' +
          '<button class="btn btn-secondary btn-sm" id="btn-ex-prev"' + (runner.index === 0 ? " disabled" : "") + '>← Câu trước</button>' +
          '<button class="btn btn-primary btn-sm" id="btn-ex-next">' + (isLast ? (runner.submitted ? "Về câu 1" : "Hoàn thành &amp; Chấm điểm") : "Câu tiếp theo →") + '</button>' +
        '</div>' +
        '<div class="quiz-kbd-legend">' +
          '<span><kbd>1</kbd>–<kbd>4</kbd> Chọn A–D</span>' +
          '<span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>' +
        '</div>';

      stageWrap.appendChild(sidePrev);
      stageWrap.appendChild(qCard);

      qCard.querySelectorAll("[data-ex-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          runner.answers[q.id] = parseInt(btn.dataset.exOpt, 10);
          renderPane(pane, sub);
        });
      });

      var peekBtn = qCard.querySelector("#btn-peek-solution");
      if (peekBtn) {
        peekBtn.addEventListener("click", function () {
          runner.revealed[q.id] = true;
          renderPane(pane, sub);
        });
      }
    }

    var sideNext = document.createElement("button");
    sideNext.type = "button";
    sideNext.className = "quiz-side-arrow next";
    sideNext.id = "btn-ex-side-next";
    sideNext.title = isLast ? (runner.submitted ? "Về câu 1 (→)" : "Hoàn thành & Chấm điểm (→)") : "Câu tiếp theo (→)";
    sideNext.setAttribute("aria-label", isLast ? "Hoàn thành" : "Câu tiếp theo");
    sideNext.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';

    stageWrap.appendChild(sideNext);
    mainCol.appendChild(stageWrap);

    function goPrevExam() {
      if (runner.index > 0) {
        runner.index--;
        renderPane(pane, sub);
      }
    }
    function goNextExam() {
      if (isLast) {
        if (runner.submitted) {
          runner.index = 0;
          renderPane(pane, sub);
        } else {
          submitExam(pane, sub);
        }
      } else {
        runner.index++;
        renderPane(pane, sub);
      }
    }

    // Touch swipe on mobile
    var eTouchX = 0, eTouchY = 0;
    qCard.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) {
        eTouchX = e.touches[0].clientX;
        eTouchY = e.touches[0].clientY;
      }
    }, { passive: true });
    qCard.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - eTouchX;
      var dy = e.changedTouches[0].clientY - eTouchY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goNextExam();
        else goPrevExam();
      }
    }, { passive: true });

    sidePrev.addEventListener("click", goPrevExam);
    sideNext.addEventListener("click", goNextExam);
    qCard.querySelector("#btn-ex-prev").addEventListener("click", goPrevExam);
    qCard.querySelector("#btn-ex-next").addEventListener("click", goNextExam);

    // Right Column: Question Navigator Map
    var mapCard = document.createElement("aside");
    mapCard.className = "exam-map-card";
    mapCard.innerHTML =
      '<div class="exam-map-title">' +
        '<span>Phiếu câu hỏi</span>' +
        '<span style="color:var(--ink-muted);font-weight:600;">' + answeredCount + '/' + mcqList.length + '</span>' +
      '</div>' +
      '<div class="exam-map-grid" id="exam-map-grid"></div>';

    var mapGrid = mapCard.querySelector("#exam-map-grid");
    var essayCounter = 0;
    qsList.forEach(function (item, idx) {
      var btn = document.createElement("button");
      var cls = "exam-map-btn";

      if (item.type === "essay") {
        essayCounter++;
        cls += " is-essay";
        if (runner.revealed[item.id] || runner.submitted) cls += " answered";
        btn.textContent = "TL" + essayCounter;
      } else {
        var ans = runner.answers.hasOwnProperty(item.id) ? runner.answers[item.id] : -1;
        var graded = runner.submitted || (runner.mode === "practice" && ans !== -1);
        if (graded && ans !== -1) {
          cls += ans === item.answerIndex ? " is-correct" : " is-wrong";
        } else if (ans !== -1) {
          cls += " answered";
        }
        btn.textContent = String(idx + 1);
      }

      if (idx === runner.index) cls += " current";
      btn.className = cls;
      btn.addEventListener("click", function () {
        runner.index = idx;
        renderPane(pane, sub);
      });
      mapGrid.appendChild(btn);
    });

    layout.appendChild(mainCol);
    layout.appendChild(mapCard);
    pane.appendChild(layout);
  }

  var examShortcutsBound = false;
  function bindExamKeyboardShortcuts() {
    if (examShortcutsBound) return;
    examShortcutsBound = true;
    document.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector(".modal-backdrop.open")) return;
      var shell = document.getElementById("app-shell");
      if (shell && shell.classList.contains("reader-active")) return;
      var detailView = document.getElementById("view-subject-detail");
      var examPane = document.getElementById("sub-pane-exams");
      if (!detailView || !detailView.classList.contains("active") || !examPane || !examPane.classList.contains("active")) return;
      if (!activeExam || !activeSubject || !Array.isArray(activeExam.questions)) return;

      var qsList = activeExam.questions;
      var q = qsList[runner.index];
      if (!q) return;

      if (q.type !== "essay") {
        var optIdx = -1;
        var lower = (e.key || "").toLowerCase();
        if (e.key === "1" || lower === "a") optIdx = 0;
        else if (e.key === "2" || lower === "b") optIdx = 1;
        else if (e.key === "3" || lower === "c") optIdx = 2;
        else if (e.key === "4" || lower === "d") optIdx = 3;

        if (optIdx >= 0 && optIdx < (q.options ? q.options.length : 0)) {
          var chosen = runner.answers.hasOwnProperty(q.id) ? runner.answers[q.id] : -1;
          var locked = runner.submitted || (runner.mode === "practice" && (chosen !== -1 || runner.revealed[q.id]));
          if (!locked) {
            e.preventDefault();
            runner.answers[q.id] = optIdx;
            renderPane(examPane, activeSubject);
          }
          return;
        }
      }

      if (e.key === "ArrowLeft" && runner.index > 0) {
        e.preventDefault();
        runner.index--;
        renderPane(examPane, activeSubject);
      } else if (e.key === "ArrowRight" && runner.index < qsList.length - 1) {
        e.preventDefault();
        runner.index++;
        renderPane(examPane, activeSubject);
      }
    });
  }

  global.StudyExams = {
    init: init,
    renderPane: renderPane,
    exitRunner: exitRunner
  };
})(window);
