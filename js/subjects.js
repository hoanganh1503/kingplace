/**
 * StudyHub — Subject Hub, Course Workspace, Flashcards Studio & Conceptual Quiz
 */
(function (global) {
  "use strict";

  var currentSubjectId = null;
  var currentTab = "materials"; // materials | flashcards | quiz | exams | notes

  // Quiz session state
  var quizState = {
    mode: "practice", // practice | exam
    tagFilter: "all",
    questions: [],
    index: 0,
    answers: {}, // { qId: selectedIndex }
    finished: false
  };

  var MATH_TEMPLATES = [
    { label: "Phân số", insert: "\\dfrac{a}{b}" },
    { label: "Vector", insert: "\\vec{E}" },
    { label: "Tích phân ∮", insert: "\\oint " },
    { label: "Tích phân ∫", insert: "\\int " },
    { label: "Tổng ∑", insert: "\\sum " },
    { label: "Căn √", insert: "\\sqrt{x}" },
    { label: "Chỉ số", insert: "_{0}" },
    { label: "Số mũ", insert: "^{2}" },
    { label: "ε₀", insert: "\\varepsilon_0" },
    { label: "μ₀", insert: "\\mu_0" },
    { label: "π", insert: "\\pi" },
    { label: "Φ", insert: "\\Phi" },
    { label: "Δ", insert: "\\Delta" },
    { label: "ω", insert: "\\omega" },
    { label: "∇", insert: "\\nabla" }
  ];
  var SUBJECT_COLORS = ["#274c77", "#6d28d9", "#0f766e", "#b45309", "#be123c", "#475569", "#1d4ed8", "#15803d"];

  var onOpenBookPage = null;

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

  function formatFormulaHtml(str, isMini) {
    if (global.StudyMath && global.StudyMath.renderFormulaBlock) {
      return global.StudyMath.renderFormulaBlock(str, !!isMini);
    }
    return formatMathHtml(str);
  }

  function init(callbacks) {
    onOpenBookPage = callbacks && callbacks.onOpenBookPage ? callbacks.onOpenBookPage : function () {};
    buildMathSymbolBars();
    buildColorSwatches();
    bindModalsAndGlobalEvents();
    if (global.StudyFlashcards) {
      global.StudyFlashcards.init({
        onOpenBookPage: onOpenBookPage,
        onOpenAddModal: function (subjectId) {
          openAddFlashcardModal({ subjectId: subjectId });
        },
        onOpenEditModal: function (subjectId, card) {
          openAddFlashcardModal({ subjectId: subjectId, editCard: card });
        },
        onDeckChanged: function () {
          renderSidebarSubjects();
          renderSubjectsOverview();
          if (currentSubjectId) {
            var fcs = global.StudyCourses.getFlashcards(currentSubjectId);
            if (qs("tab-count-flashcards")) qs("tab-count-flashcards").textContent = String(fcs.length);
          }
        }
      });
    }
    renderSidebarSubjects();
  }

  /* ========================================================================
     Helpers: Books matching a Subject
     ======================================================================== */

  function getBooksForSubject(subject) {
    if (!subject || !global.StudyLibrary) return [];
    var books = global.StudyLibrary.getBooks() || [];
    var targetName = subject.name.toLowerCase();
    return books.filter(function (b) {
      var s = (b.subject || "").trim().toLowerCase();
      return s === targetName || s === subject.id;
    });
  }

  function findBookById(bookId) {
    if (!bookId || !global.StudyLibrary) return null;
    var books = global.StudyLibrary.getBooks() || [];
    return books.find(function (b) { return b.id === bookId; }) || null;
  }

  /* ========================================================================
     Sidebar Subjects List & Subject Overview Hub
     ======================================================================== */

  function renderSidebarSubjects() {
    var listEl = qs("ribbon-subjects-list");
    if (!listEl) return;
    var subjects = global.StudyCourses.getSubjects();
    var isDetailActive = qs("view-subject-detail").classList.contains("active");
    listEl.innerHTML = "";

    subjects.forEach(function (sub) {
      var books = getBooksForSubject(sub);
      var originalPdfs = global.StudyCourses.getOriginalPdfs ? global.StudyCourses.getOriginalPdfs(sub.id) : [];
      var docs = global.StudyCourses.getDocs(sub.id);
      var matCount = books.length + docs.length;

      var btn = document.createElement("button");
      btn.className = "subject-chip" + (currentSubjectId === sub.id && isDetailActive ? " active" : "");
      btn.dataset.subjectNav = sub.id;
      btn.innerHTML =
        '<span class="subject-dot" style="background:' + sub.color + '"></span>' +
        '<span>' + escapeHtml(sub.name) + '</span>' +
        (matCount > 0 ? '<span class="subject-chip-count">' + matCount + '</span>' : "");

      btn.addEventListener("click", function () {
        openSubjectWorkspace(sub.id, "materials");
      });
      listEl.appendChild(btn);
    });

    populateImportSubjectSelect();
  }

  function populateImportSubjectSelect(preferredName) {
    var sel = qs("import-subject");
    if (!sel || sel.tagName !== "SELECT") return;
    var prev = preferredName || sel.value;
    var subjects = global.StudyCourses.getSubjects();
    sel.innerHTML = "";
    subjects.forEach(function (sub) {
      var opt = document.createElement("option");
      opt.value = sub.name;
      opt.textContent = sub.name + " (" + sub.code + ")";
      sel.appendChild(opt);
    });
    var other = document.createElement("option");
    other.value = "Tài liệu chung";
    other.textContent = "Tài liệu chung / Khác";
    sel.appendChild(other);

    if (prev) {
      sel.value = prev;
    }
  }

  function renderSubjectsOverview() {
    var grid = qs("subjects-overview-grid");
    if (!grid) return;
    var subjects = global.StudyCourses.getSubjects();
    var restoreBtn = qs("btn-restore-builtin-subjects");
    if (restoreBtn && global.StudyCourses.getMissingBuiltinSubjects) {
      var missing = global.StudyCourses.getMissingBuiltinSubjects();
      restoreBtn.hidden = missing.length === 0;
    }
    grid.innerHTML = "";

    subjects.forEach(function (sub) {
      var books = getBooksForSubject(sub);
      var originalPdfs = global.StudyCourses.getOriginalPdfs ? global.StudyCourses.getOriginalPdfs(sub.id) : [];
      var docs = global.StudyCourses.getDocs(sub.id);
      var fcs = global.StudyCourses.getFlashcards(sub.id);
      var qzs = global.StudyCourses.getQuizzes(sub.id);
      var exams = global.StudyCourses.getExams ? global.StudyCourses.getExams(sub.id) : [];
      var fcSummary = global.StudyCourses.getSubjectDueSummary
        ? global.StudyCourses.getSubjectDueSummary(sub.id)
        : { total: fcs.length, dueNow: 0, maturePct: 0 };
      var fcSubTag = fcs.length
        ? (fcSummary.dueNow > 0
            ? ' <small style="font-size:10px;color:var(--amber);">(' + fcSummary.dueNow + ' đến hạn)</small>'
            : ' <small style="font-size:10px;color:var(--emerald);">(✓ Xong)</small>')
        : "";

      var card = document.createElement("article");
      card.className = "subject-card";
      card.style.setProperty("--sub-color", sub.color);

      var delBtn =
        '<button class="icon-btn" data-del-subject="' + sub.id + '" title="Xóa môn học" style="width:28px;height:28px;color:var(--crimson);">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
        '</button>';

      card.innerHTML =
        '<div class="subject-card-head">' +
          '<span class="subject-code-pill">' +
            '<span class="subject-dot" style="background:' + sub.color + '"></span>' +
            escapeHtml(sub.code) +
          '</span>' +
          delBtn +
        '</div>' +
        '<div>' +
          '<h3 class="subject-card-title">' + escapeHtml(sub.name) + '</h3>' +
          '<p class="subject-card-desc">' + escapeHtml(sub.description) + '</p>' +
        '</div>' +
        '<div class="subject-stats-row" style="grid-template-columns:repeat(4,1fr);">' +
          '<div class="subject-stat-cell">' +
            '<span class="subject-stat-val">' + (books.length + docs.length + originalPdfs.length) + '</span>' +
            '<span class="subject-stat-lbl">Tài liệu</span>' +
          '</div>' +
          '<div class="subject-stat-cell">' +
            '<span class="subject-stat-val">' + fcs.length + fcSubTag + '</span>' +
            '<span class="subject-stat-lbl">Flashcards</span>' +
          '</div>' +
          '<div class="subject-stat-cell">' +
            '<span class="subject-stat-val">' + qzs.length + '</span>' +
            '<span class="subject-stat-lbl">Trắc nghiệm</span>' +
          '</div>' +
          '<div class="subject-stat-cell">' +
            '<span class="subject-stat-val">' + exams.length + '</span>' +
            '<span class="subject-stat-lbl">Đề sưu tầm</span>' +
          '</div>' +
        '</div>';

      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-del-subject]")) {
          e.stopPropagation();
          if (window.confirm('Xóa môn "' + sub.name + '" khỏi danh sách?')) {
            global.StudyCourses.deleteSubject(sub.id);
            if (currentSubjectId === sub.id) {
              currentSubjectId = null;
            }
            renderSidebarSubjects();
            renderSubjectsOverview();
            global.StudyHubUI.toast("Đã xóa môn học");
          }
          return;
        }
        openSubjectWorkspace(sub.id, "materials");
      });

      grid.appendChild(card);
    });

    // Add new subject tile
    var addCard = document.createElement("button");
    addCard.className = "subject-card";
    addCard.style.cssText = "border:2px dashed var(--border-strong);background:var(--bg-surface-subtle);align-items:center;justify-content:center;text-align:center;min-height:185px;--sub-color:transparent;";
    addCard.innerHTML =
      '<div class="add-tile-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></div>' +
      '<div style="font-weight:700;font-size:14.5px;color:var(--ink-primary);">Thêm môn học mới</div>' +
      '<div style="font-size:12px;color:var(--ink-muted);">Tạo không gian riêng cho tài liệu, công thức và trắc nghiệm</div>';
    addCard.addEventListener("click", function () {
      qs("add-subject-form").reset();
      global.StudyHubUI.openModal("modal-add-subject");
    });
    grid.appendChild(addCard);
  }

  /* ========================================================================
     Open Single Subject Workspace
     ======================================================================== */

  function openSubjectWorkspace(subjectId, tabName, options) {
    var sub = global.StudyCourses.getSubjectById(subjectId);
    if (!sub) return;
    options = options || {};
    currentSubjectId = subjectId;
    currentTab = tabName || "materials";

    // Switch main view panel
    document.querySelectorAll("[data-nav]").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".view-panel").forEach(function (p) { p.classList.remove("active"); });
    qs("view-subject-detail").classList.add("active");
    if (global.StudyHubUI && global.StudyHubUI.recordSubjectRoute) {
      global.StudyHubUI.recordSubjectRoute(subjectId, currentTab, options);
    }

    renderSidebarSubjects();

    // Reset session states for this subject
    if (global.StudyExams) global.StudyExams.exitRunner();
    if (global.StudyFlashcards) {
      global.StudyFlashcards.resetForSubject(subjectId, options.focusCardId || null);
    }
    quizState.tagFilter = "all";
    resetQuizSession();

    if (options.focusQuizId) {
      var qIdx = quizState.questions.findIndex(function (q) { return q.id === options.focusQuizId; });
      if (qIdx >= 0) quizState.index = qIdx;
    }

    renderSubjectWorkspace();
    var detailPanel = qs("view-subject-detail");
    if (detailPanel) detailPanel.scrollTop = 0;
  }

  function renderSubjectWorkspace() {
    var sub = global.StudyCourses.getSubjectById(currentSubjectId);
    if (!sub) return;

    var hero = qs("subject-hero");
    hero.style.setProperty("--sub-color", sub.color);
    qs("subject-detail-code").textContent = sub.code;
    qs("subject-detail-dot").style.background = sub.color;
    qs("subject-detail-title").textContent = sub.name;
    qs("subject-detail-desc").textContent = sub.description;

    var books = getBooksForSubject(sub);
    var originalPdfs = global.StudyCourses.getOriginalPdfs ? global.StudyCourses.getOriginalPdfs(sub.id) : [];
    var docs = global.StudyCourses.getDocs(sub.id);
    var fcs = global.StudyCourses.getFlashcards(sub.id);
    var qzs = global.StudyCourses.getQuizzes(sub.id);
    var exams = global.StudyCourses.getExams ? global.StudyCourses.getExams(sub.id) : [];
    var notesCount = countSubjectBookNotes(books);

    qs("tab-count-materials").textContent = String(books.length + docs.length + originalPdfs.length);
    qs("tab-count-flashcards").textContent = String(fcs.length);
    qs("tab-count-quiz").textContent = String(qzs.length);
    if (qs("tab-count-exams")) qs("tab-count-exams").textContent = String(exams.length);
    qs("tab-count-notes").textContent = String(notesCount);

    document.querySelectorAll("[data-sub-tab]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.subTab === currentTab);
    });
    document.querySelectorAll(".workspace-pane").forEach(function (pane) {
      pane.classList.toggle("active", pane.id === "sub-pane-" + currentTab);
    });

    if (currentTab === "materials") renderMaterialsPane(sub, books, docs);
    if (currentTab === "flashcards") renderFlashcardsPane(sub);
    if (currentTab === "quiz") renderQuizPane(sub);
    if (currentTab === "exams" && global.StudyExams) global.StudyExams.renderPane(qs("sub-pane-exams"), sub);
    if (currentTab === "notes") renderSubjectNotesPane(sub, books);
  }

  /* ========================================================================
     Tab 1: Materials (Content Documents First + Optional Ebooks)
     ======================================================================== */

  var activeViewerDoc = null;
  var docViewerBound = false;

  function openPdfViewerModal(title, url, downloadName, metaText) {
    var modal = qs("modal-pdf-viewer");
    if (!modal || !url) return;
    qs("pdf-viewer-heading").textContent = title || "Xem PDF bản gốc";
    qs("pdf-viewer-meta").textContent = metaText || "Bản PDF nguyên bản";
    var newTabBtn = qs("btn-pdfv-newtab");
    if (newTabBtn) newTabBtn.href = url;
    var dlBtn = qs("btn-pdfv-download");
    if (dlBtn) {
      dlBtn.href = url;
      dlBtn.setAttribute("download", downloadName || "tai-lieu-goc.pdf");
    }
    var frame = qs("pdf-viewer-frame");
    if (frame) frame.src = url;
    global.StudyHubUI.openModal("modal-pdf-viewer");
  }

  function openOriginalDocFile(doc) {
    if (!doc || !global.StudyStorage || !global.StudyStorage.getDocFile) return;
    global.StudyStorage.getDocFile(doc.id).then(function (rec) {
      if (!rec || !rec.blob) {
        global.StudyHubUI.toast("Không tìm thấy file gốc đính kèm trên trình duyệt này.");
        return;
      }
      var url = URL.createObjectURL(rec.blob);
      var isInlineViewable = /pdf|^image\/|^text\//i.test(rec.fileType || "") || /\.(pdf|png|jpe?g|webp|txt|md)$/i.test(rec.fileName || "");
      if (isInlineViewable) {
        window.open(url, "_blank", "noopener");
      } else {
        var a = document.createElement("a");
        a.href = url;
        a.download = rec.fileName || (doc.title + ".bin");
        a.click();
      }
    });
  }

  function renderDocPreviewHtml(rawText) {
    if (global.StudyFileStudio && global.StudyFileStudio.renderRichDocumentPreview) {
      return global.StudyFileStudio.renderRichDocumentPreview(rawText);
    }
    return '<pre style="white-space:pre-wrap;margin:0;font-family:inherit;">' + escapeHtml(rawText) + '</pre>';
  }

  function openDocViewerModal(sub, doc, startInEdit) {
    activeViewerDoc = { subjectId: sub.id, doc: doc };
    var modal = qs("modal-doc-viewer");
    if (!modal) return;

    var readPane = qs("doc-viewer-read-pane");
    var editPane = qs("doc-viewer-edit-pane");
    var btnRead = qs("btn-docv-mode-read");
    var btnEdit = qs("btn-docv-mode-edit");
    var btnSave = qs("btn-docv-save");
    var btnOrig = qs("btn-docv-open-orig");

    qs("doc-viewer-heading").textContent = doc.title || "Tài liệu môn học";
    qs("doc-viewer-title-input").value = doc.title || "";
    qs("doc-viewer-content-input").value = doc.content || "";
    readPane.innerHTML = renderDocPreviewHtml(doc.content || "");
    btnOrig.style.display = doc.hasOriginalFile ? "" : "none";
    var btnCompiledPdf = qs("btn-docv-open-compiled-pdf");
    if (btnCompiledPdf) {
      btnCompiledPdf.style.display = doc.compiledPdfUrl ? "" : "none";
      btnCompiledPdf.textContent = doc.compiledPdfLabel || "Xem PDF đã sửa";
    }
    var btnSrcPdf = qs("btn-docv-open-src-pdf");
    if (btnSrcPdf) {
      btnSrcPdf.style.display = doc.sourcePdfUrl ? "" : "none";
    }
    var btnExt = qs("btn-docv-open-ext");
    if (btnExt) {
      if (doc.externalUrl) {
        btnExt.href = doc.externalUrl;
        btnExt.textContent = doc.externalLabel || "Mở trang tương tác ↗";
        btnExt.style.display = "";
      } else {
        btnExt.style.display = "none";
      }
    }

    function setMode(mode) {
      var isEdit = mode === "edit";
      btnRead.classList.toggle("active", !isEdit);
      btnEdit.classList.toggle("active", isEdit);
      readPane.style.display = isEdit ? "none" : "flex";
      editPane.style.display = isEdit ? "flex" : "none";
      btnSave.style.display = isEdit ? "" : "none";
      if (!isEdit) {
        readPane.innerHTML = renderDocPreviewHtml(qs("doc-viewer-content-input").value);
      }
    }

    if (!docViewerBound) {
      docViewerBound = true;
      btnRead.addEventListener("click", function () { setMode("read"); });
      btnEdit.addEventListener("click", function () { setMode("edit"); });
      btnOrig.addEventListener("click", function () {
        if (activeViewerDoc) openOriginalDocFile(activeViewerDoc.doc);
      });
      if (btnCompiledPdf) {
        btnCompiledPdf.addEventListener("click", function () {
          if (!activeViewerDoc || !activeViewerDoc.doc.compiledPdfUrl) return;
          var d = activeViewerDoc.doc;
          var fname = d.compiledPdfUrl.split("/").pop() || "tai-lieu-da-chinh-sua.pdf";
          openPdfViewerModal(d.compiledPdfTitle || d.title, d.compiledPdfUrl, fname, "Bản PDF đã chỉnh sửa đầy đủ 25 câu · " + (d.title || ""));
        });
      }
      if (btnSrcPdf) {
        btnSrcPdf.addEventListener("click", function () {
          if (!activeViewerDoc || !activeViewerDoc.doc.sourcePdfUrl) return;
          var d = activeViewerDoc.doc;
          var fname = d.sourcePdfUrl.split("/").pop() || "tai-lieu-goc.pdf";
          openPdfViewerModal(d.sourcePdfTitle || d.title, d.sourcePdfUrl, fname, "Bản PDF gốc đối chiếu · " + (d.title || ""));
        });
      }
      qs("btn-docv-to-studio").addEventListener("click", function () {
        if (!activeViewerDoc) return;
        var cur = activeViewerDoc;
        global.StudyHubUI.closeAllModals();
        if (global.StudyHubUI.openFileStudioWithDoc) {
          global.StudyHubUI.openFileStudioWithDoc(cur.subjectId, cur.doc);
        }
      });
      btnSave.addEventListener("click", function () {
        if (!activeViewerDoc || !global.StudyCourses.updateDoc) return;
        var newTitle = qs("doc-viewer-title-input").value.trim() || activeViewerDoc.doc.title;
        var newContent = qs("doc-viewer-content-input").value;
        var updated = global.StudyCourses.updateDoc(activeViewerDoc.subjectId, activeViewerDoc.doc.id, {
          title: newTitle,
          content: newContent
        });
        if (updated) {
          activeViewerDoc.doc = updated;
          qs("doc-viewer-heading").textContent = updated.title;
          readPane.innerHTML = renderDocPreviewHtml(updated.content);
          renderSidebarSubjects();
          renderSubjectWorkspace();
          global.StudyHubUI.toast("Đã lưu chỉnh sửa tài liệu!");
          setMode("read");
        }
      });
    }

    setMode(startInEdit ? "edit" : "read");
    global.StudyHubUI.openModal("modal-doc-viewer");
  }

  function renderMaterialsPane(sub, books, docs) {
    var pane = qs("sub-pane-materials");
    pane.innerHTML = "";
    var originalPdfs = global.StudyCourses.getOriginalPdfs ? global.StudyCourses.getOriginalPdfs(sub.id) : [];
    var uploadedOrigDocs = docs.filter(function (d) { return !!d.hasOriginalFile; });

    function buildOriginalPdfsSection() {
      var totalOrig = originalPdfs.length + uploadedOrigDocs.length;
      var wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:12px;";

      var header = document.createElement("div");
      header.className = "section-header";
      header.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:2px;">' +
          '<h3 class="section-title">Tài liệu bản gốc · PDF nguyên bản (' + totalOrig + ')</h3>' +
          '<span style="font-size:12px;color:var(--ink-muted);">Giữ nguyên file gốc bạn đã gửi để mở xem lại bất cứ lúc nào — tách riêng khỏi các bản biên soạn / sửa lỗi.</span>' +
        '</div>' +
        '<button class="btn btn-secondary btn-sm" id="btn-orig-upload-pdf">+ Tải thêm file gốc</button>';
      wrap.appendChild(header);

      header.querySelector("#btn-orig-upload-pdf").addEventListener("click", function () {
        if (global.StudyHubUI && global.StudyHubUI.openFileStudio) {
          global.StudyHubUI.openFileStudio(sub.id);
        }
      });

      if (totalOrig > 0) {
        var grid = document.createElement("div");
        grid.className = "orig-pdfs-grid";

        originalPdfs.forEach(function (pdf) {
          var fname = pdf.url.split("/").pop() || "tai-lieu-goc.pdf";
          var card = document.createElement("article");
          card.className = "pdf-orig-card";
          card.dataset.origPdfId = pdf.id;
          card.innerHTML =
            '<div class="pdf-orig-head">' +
              '<h4 class="pdf-orig-title">' + escapeHtml(pdf.title) + '</h4>' +
              '<span class="pdf-orig-badge">PDF GỐC</span>' +
            '</div>' +
            '<div class="pdf-orig-meta">' +
              (pdf.tag ? '<span>' + escapeHtml(pdf.tag) + '</span>' : '') +
              (pdf.sizeText ? '<span>· ' + escapeHtml(pdf.sizeText) + '</span>' : '') +
            '</div>' +
            (pdf.note ? '<p class="pdf-orig-note">' + escapeHtml(pdf.note) + '</p>' : '') +
            '<div class="pdf-orig-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-view-pdf="' + escapeHtml(pdf.id) + '">Xem PDF ngay</button>' +
              '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(pdf.url) + '" target="_blank" rel="noopener">Mở tab mới ↗</a>' +
              '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(pdf.url) + '" download="' + escapeHtml(fname) + '">Tải về ↓</a>' +
            '</div>';
          card.querySelector("[data-view-pdf]").addEventListener("click", function () {
            openPdfViewerModal(
              pdf.title,
              pdf.url,
              fname,
              (pdf.originalName ? pdf.originalName + " · " : "") + (pdf.sizeText || "PDF nguyên bản")
            );
          });
          grid.appendChild(card);
        });

        uploadedOrigDocs.forEach(function (doc) {
          var card = document.createElement("article");
          card.className = "pdf-orig-card";
          card.innerHTML =
            '<div class="pdf-orig-head">' +
              '<h4 class="pdf-orig-title">' + escapeHtml(doc.fileName || doc.title) + '</h4>' +
              '<span class="pdf-orig-badge">FILE ĐÃ TẢI</span>' +
            '</div>' +
            '<div class="pdf-orig-meta"><span>Lưu cục bộ trong trình duyệt</span></div>' +
            '<p class="pdf-orig-note">File gốc đi kèm tài liệu: ' + escapeHtml(doc.title) + '</p>' +
            '<div class="pdf-orig-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-open-up-orig="' + escapeHtml(doc.id) + '">Mở file gốc ↗</button>' +
            '</div>';
          card.querySelector("[data-open-up-orig]").addEventListener("click", function () {
            openOriginalDocFile(doc);
          });
          grid.appendChild(card);
        });

        wrap.appendChild(grid);
      } else {
        var emptyOrig = document.createElement("div");
        emptyOrig.className = "helper-note";
        emptyOrig.innerHTML =
          'Chưa có file PDF bản gốc nào cho môn <strong>' + escapeHtml(sub.name) + '</strong>. Bấm <strong>+ Tải thêm file gốc</strong> để lưu giữ nguyên file PDF/Word/Slide.';
        wrap.appendChild(emptyOrig);
      }

      return wrap;
    }

    function buildDocsSection() {
      var wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:12px;";

      var docsHeader = document.createElement("div");
      docsHeader.className = "section-header";
      docsHeader.innerHTML =
        '<div style="display:flex;flex-direction:column;gap:2px;">' +
          '<h3 class="section-title">Tài liệu biên soạn, chuẩn hóa &amp; ghi chú (' + docs.length + ')</h3>' +
          '<span style="font-size:12px;color:var(--ink-muted);">Các bản viết lại, sửa lỗi KaTeX, sơ đồ tư duy và ghi chú học tập tách riêng khỏi file gốc.</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="btn btn-primary btn-sm" id="btn-sub-open-studio">+ Tải &amp; Xử lý File (PDF/Word/Slide/Đề)</button>' +
          '<button class="btn btn-secondary btn-sm" id="btn-sub-add-doc">+ Ghi chú / Văn bản nhanh</button>' +
        '</div>';
      wrap.appendChild(docsHeader);

      docsHeader.querySelector("#btn-sub-open-studio").addEventListener("click", function () {
        if (global.StudyHubUI && global.StudyHubUI.openFileStudio) {
          global.StudyHubUI.openFileStudio(sub.id);
        }
      });
      docsHeader.querySelector("#btn-sub-add-doc").addEventListener("click", function () {
        qs("add-doc-form").reset();
        global.StudyHubUI.openModal("modal-add-doc");
      });

      if (docs.length) {
        var docsGrid = document.createElement("div");
        docsGrid.className = "docs-grid";
        var kindLabelMap = { pdf: "PDF", docx: "WORD", pptx: "SLIDE", image: "ẢNH", text: "VĂN BẢN" };

        docs.forEach(function (doc) {
          var kind = doc.fileKind || "text";
          var card = document.createElement("div");
          card.className = "doc-card";
          card.innerHTML =
            '<div class="doc-card-head">' +
              '<div style="display:flex;flex-direction:column;gap:4px;min-width:0;flex:1;">' +
                '<h4 class="doc-card-title" style="cursor:pointer;" data-open-doc="' + doc.id + '">' + escapeHtml(doc.title) + '</h4>' +
                '<div class="doc-card-meta-row">' +
                  '<span class="fs-kind-badge is-' + escapeHtml(kind) + '">' + (kindLabelMap[kind] || "TÀI LIỆU") + '</span>' +
                  (doc.fileName ? '<span>' + escapeHtml(doc.fileName) + '</span>' : '') +
                  (doc.hasOriginalFile ? '<span style="color:var(--emerald);font-weight:600;">· Có file gốc</span>' : '') +
                '</div>' +
              '</div>' +
              '<button class="icon-btn" data-del-doc="' + doc.id + '" title="Xóa tài liệu" style="width:26px;height:26px;">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
              '</button>' +
            '</div>' +
            '<div class="doc-card-preview" style="cursor:pointer;" data-open-doc="' + doc.id + '">' + escapeHtml(doc.content) + '</div>' +
            '<div class="doc-card-actions">' +
              (doc.externalUrl ? '<a class="btn btn-primary btn-sm" href="' + escapeHtml(doc.externalUrl) + '" target="_blank" rel="noopener" style="text-decoration:none;">' + escapeHtml(doc.externalLabel || "Mở trang tương tác ↗") + '</a>' : '') +
              '<button class="btn ' + (doc.externalUrl ? 'btn-secondary' : 'btn-primary') + ' btn-sm" data-read-doc="' + doc.id + '">Đọc &amp; Chỉnh sửa</button>' +
              (doc.compiledPdfUrl ? '<button class="btn btn-secondary btn-sm" data-compiled-pdf="' + doc.id + '">' + escapeHtml(doc.compiledPdfLabel || "Xem PDF đã sửa") + '</button>' : '') +
              (doc.sourcePdfUrl ? '<button class="btn btn-secondary btn-sm" data-src-pdf="' + doc.id + '">Xem PDF gốc</button>' : '') +
              (doc.hasOriginalFile ? '<button class="btn btn-secondary btn-sm" data-orig-doc="' + doc.id + '">Mở file gốc ↗</button>' : '') +
              '<button class="btn btn-secondary btn-sm" data-studio-doc="' + doc.id + '">Tách Flashcards / Đề</button>' +
            '</div>';

          card.querySelectorAll("[data-open-doc], [data-read-doc]").forEach(function (el) {
            el.addEventListener("click", function () {
              openDocViewerModal(sub, doc, false);
            });
          });

          var compiledPdfBtn = card.querySelector("[data-compiled-pdf]");
          if (compiledPdfBtn) {
            compiledPdfBtn.addEventListener("click", function () {
              var fname = doc.compiledPdfUrl.split("/").pop() || "tai-lieu-da-chinh-sua.pdf";
              openPdfViewerModal(doc.compiledPdfTitle || doc.title, doc.compiledPdfUrl, fname, "Bản PDF đã chỉnh sửa đầy đủ 25 câu · " + (doc.title || ""));
            });
          }

          var srcPdfBtn = card.querySelector("[data-src-pdf]");
          if (srcPdfBtn) {
            srcPdfBtn.addEventListener("click", function () {
              var fname = doc.sourcePdfUrl.split("/").pop() || "tai-lieu-goc.pdf";
              openPdfViewerModal(doc.sourcePdfTitle || doc.title, doc.sourcePdfUrl, fname, "Bản PDF gốc đối chiếu · " + (doc.title || ""));
            });
          }

          var origBtn = card.querySelector("[data-orig-doc]");
          if (origBtn) {
            origBtn.addEventListener("click", function () {
              openOriginalDocFile(doc);
            });
          }

          card.querySelector("[data-studio-doc]").addEventListener("click", function () {
            if (global.StudyHubUI && global.StudyHubUI.openFileStudioWithDoc) {
              global.StudyHubUI.openFileStudioWithDoc(sub.id, doc);
            }
          });

          card.querySelector("[data-del-doc]").addEventListener("click", function () {
            global.StudyCourses.deleteDoc(sub.id, doc.id);
            renderSidebarSubjects();
            renderSubjectWorkspace();
            global.StudyHubUI.toast("Đã xóa tài liệu");
          });

          docsGrid.appendChild(card);
        });
        wrap.appendChild(docsGrid);
      } else {
        var noteBox = document.createElement("div");
        noteBox.className = "helper-note";
        noteBox.innerHTML =
          '<strong>Lưu tài liệu gọn nhẹ theo nội dung:</strong> Tải lên <strong>PDF, Word (.docx), PowerPoint (.pptx) hoặc Văn bản</strong> qua nút <strong>+ Tải &amp; Xử lý File</strong> để lưu giữ nguyên tài liệu gốc, đọc đẹp với KaTeX, chỉnh sửa bất cứ lúc nào và tự tách Flashcards/Đề thi cho môn <strong>' + escapeHtml(sub.name) + '</strong> mà không cần chuyển thành sách ảnh.';
        wrap.appendChild(noteBox);
      }
      return wrap;
    }

    function buildBooksSection() {
      var wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:12px;";

      var booksHeader = document.createElement("div");
      booksHeader.className = "section-header";
      booksHeader.innerHTML =
        '<h3 class="section-title">Sách lật 2 trang Ebook (' + books.length + ')</h3>' +
        '<button class="btn btn-secondary btn-sm" id="btn-sub-add-ebook">+ Thêm sách ảnh (tùy chọn)</button>';
      wrap.appendChild(booksHeader);

      booksHeader.querySelector("#btn-sub-add-ebook").addEventListener("click", function () {
        if (global.StudyLibrary && global.StudyLibrary.openImportModal) {
          global.StudyLibrary.openImportModal(sub.name);
        } else {
          populateImportSubjectSelect(sub.name);
          global.StudyHubUI.openModal("modal-import");
        }
      });

      if (books.length) {
        var grid = document.createElement("div");
        grid.className = "books-grid";
        books.forEach(function (book) {
          var st = global.StudyStorage.getBookState(book.id);
          var total = book.pages.length;
          var pct = Math.max(1, Math.round((st.lastPage / total) * 100));

          var card = document.createElement("article");
          card.className = "book-card";
          card.innerHTML =
            '<div class="book-cover-wrap">' +
              '<img src="' + book.cover + '" alt="' + escapeHtml(book.title) + '" loading="lazy" />' +
              '<span class="book-source-tag">' + total + ' trang</span>' +
            '</div>' +
            '<div class="book-card-body">' +
              '<h4 class="book-card-title">' + escapeHtml(book.title) + '</h4>' +
              '<div class="book-card-author">' + escapeHtml(book.author) + '</div>' +
              '<div class="book-card-footer">' +
                '<div class="book-card-stats"><span>Trang ' + st.lastPage + '/' + total + '</span><strong>' + pct + '%</strong></div>' +
                '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
              '</div>' +
            '</div>';
          card.addEventListener("click", function () {
            onOpenBookPage(book, st.lastPage);
          });
          grid.appendChild(card);
        });
        wrap.appendChild(grid);
      }
      return wrap;
    }

    // Always keep Original PDFs strictly separated above Rewritten/Compiled Docs & Ebooks
    pane.appendChild(buildOriginalPdfsSection());
    var div1 = document.createElement("hr");
    div1.className = "materials-section-divider";
    pane.appendChild(div1);
    pane.appendChild(buildDocsSection());
    if (books.length) {
      var div2 = document.createElement("hr");
      div2.className = "materials-section-divider";
      pane.appendChild(div2);
      pane.appendChild(buildBooksSection());
    }
  }

  /* ========================================================================
     Tab 2: Flashcards Studio (3D Flip + Leitner Mastery)
     ======================================================================== */

  function renderFlashcardsPane(sub) {
    if (global.StudyFlashcards) {
      global.StudyFlashcards.renderPane(qs("sub-pane-flashcards"), sub);
    }
  }

  /* ========================================================================
     Tab 3: Conceptual Quiz Engine
     ======================================================================== */

  function getFilteredQuizzes(subId) {
    var allQs = subId ? global.StudyCourses.getQuizzes(subId).slice() : [];
    if (quizState.tagFilter && quizState.tagFilter !== "all") {
      return allQs.filter(function (q) { return (q.tag || "") === quizState.tagFilter; });
    }
    return allQs;
  }

  function resetQuizSession(customQuestions) {
    var list = customQuestions || getFilteredQuizzes(currentSubjectId);
    quizState.questions = list;
    quizState.index = 0;
    quizState.answers = {};
    quizState.finished = false;
  }

  function renderQuizPane(sub) {
    var pane = qs("sub-pane-quiz");
    var allQs = global.StudyCourses.getQuizzes(sub.id);
    pane.innerHTML = "";

    // Toolbar
    var toolbar = document.createElement("div");
    toolbar.className = "fc-toolbar";
    toolbar.innerHTML =
      '<div class="filter-pills">' +
        '<button class="filter-pill ' + (quizState.mode === "practice" ? "active" : "") + '" id="qz-mode-practice">Luyện tập (Giải thích ngay)</button>' +
        '<button class="filter-pill ' + (quizState.mode === "exam" ? "active" : "") + '" id="qz-mode-exam">Kiểm tra (Chấm cuối bài)</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button class="btn btn-secondary btn-sm" id="btn-qz-restart">Làm lại từ đầu</button>' +
        '<button class="btn btn-secondary btn-sm" id="btn-qz-bulk">Nhập nhanh câu hỏi</button>' +
        '<button class="btn btn-primary btn-sm" id="btn-qz-add">+ Thêm câu hỏi</button>' +
      '</div>';
    pane.appendChild(toolbar);

    toolbar.querySelector("#qz-mode-practice").addEventListener("click", function () {
      quizState.mode = "practice";
      resetQuizSession();
      renderQuizPane(sub);
    });
    toolbar.querySelector("#qz-mode-exam").addEventListener("click", function () {
      quizState.mode = "exam";
      resetQuizSession();
      renderQuizPane(sub);
    });
    toolbar.querySelector("#btn-qz-restart").addEventListener("click", function () {
      resetQuizSession();
      renderQuizPane(sub);
    });
    toolbar.querySelector("#btn-qz-add").addEventListener("click", function () {
      qs("add-quiz-form").reset();
      global.StudyHubUI.openModal("modal-add-quiz");
    });
    toolbar.querySelector("#btn-qz-bulk").addEventListener("click", function () {
      qs("bulk-qz-text").value = "";
      global.StudyHubUI.openModal("modal-bulk-quiz");
    });

    if (!allQs.length) {
      var empty = document.createElement("div");
      empty.className = "empty-module-box";
      empty.innerHTML =
        '<h3>Chưa có câu hỏi trắc nghiệm cho môn ' + escapeHtml(sub.name) + '</h3>' +
        '<p>Thêm câu hỏi trắc nghiệm kèm phần <strong>Giải thích bản chất</strong> hoặc dán cả đề trắc nghiệm để luyện tập và hiểu sâu kiến thức.</p>' +
        '<div style="display:flex;gap:8px;margin-top:6px;">' +
          '<button class="btn btn-primary btn-sm" id="btn-empty-qz-add">+ Thêm câu hỏi đầu tiên</button>' +
          '<button class="btn btn-secondary btn-sm" id="btn-empty-qz-bulk">Nhập hàng loạt</button>' +
        '</div>';
      empty.querySelector("#btn-empty-qz-add").addEventListener("click", function () {
        qs("add-quiz-form").reset();
        global.StudyHubUI.openModal("modal-add-quiz");
      });
      empty.querySelector("#btn-empty-qz-bulk").addEventListener("click", function () {
        qs("bulk-qz-text").value = "";
        global.StudyHubUI.openModal("modal-bulk-quiz");
      });
      pane.appendChild(empty);
      return;
    }

    // Chapter/Tag filter pills for multi-chapter banks (e.g., 100-question TLH deck)
    var tagOrder = [];
    var tagCounts = {};
    allQs.forEach(function (item) {
      var t = item.tag || "";
      if (!t) return;
      if (!tagCounts.hasOwnProperty(t)) {
        tagCounts[t] = 0;
        tagOrder.push(t);
      }
      tagCounts[t]++;
    });
    if (quizState.tagFilter !== "all" && !tagCounts.hasOwnProperty(quizState.tagFilter)) {
      quizState.tagFilter = "all";
    }
    if (tagOrder.length >= 2 && allQs.length >= 15) {
      var filterRow = document.createElement("div");
      filterRow.className = "quiz-tag-filter-row";
      var allPill = document.createElement("button");
      allPill.type = "button";
      allPill.className = "filter-pill" + (quizState.tagFilter === "all" ? " active" : "");
      allPill.textContent = "Tất cả (" + allQs.length + ")";
      allPill.addEventListener("click", function () {
        quizState.tagFilter = "all";
        resetQuizSession(allQs.slice());
        renderQuizPane(sub);
      });
      filterRow.appendChild(allPill);
      tagOrder.forEach(function (t) {
        var pill = document.createElement("button");
        pill.type = "button";
        pill.className = "filter-pill" + (quizState.tagFilter === t ? " active" : "");
        pill.textContent = t + " (" + tagCounts[t] + ")";
        pill.addEventListener("click", function () {
          quizState.tagFilter = t;
          resetQuizSession(allQs.filter(function (item) { return (item.tag || "") === t; }));
          renderQuizPane(sub);
        });
        filterRow.appendChild(pill);
      });
      pane.appendChild(filterRow);
    }

    if (!quizState.questions.length) {
      resetQuizSession(getFilteredQuizzes(sub.id));
    }

    // Finished Summary View
    if (quizState.finished) {
      var total = quizState.questions.length;
      var correctCount = 0;
      var wrongQs = [];
      quizState.questions.forEach(function (q) {
        if (quizState.answers[q.id] === q.answerIndex) correctCount++;
        else wrongQs.push(q);
      });
      var scorePct = Math.round((correctCount / total) * 100);

      var summary = document.createElement("div");
      summary.className = "quiz-summary-card";
      summary.innerHTML =
        '<div class="quiz-score-ring">' +
          '<strong>' + scorePct + '%</strong>' +
          '<span>' + correctCount + '/' + total + ' đúng</span>' +
        '</div>' +
        '<h3 style="margin:0;font-family:var(--font-serif);font-size:22px;">' +
          (scorePct >= 80 ? "Nắm vững bản chất rất tốt!" : scorePct >= 50 ? "Khá ổn — hãy xem lại các câu sai!" : "Cần ôn kỹ lại lý thuyết nhé!") +
        '</h3>' +
        '<p style="margin:0;color:var(--ink-secondary);max-width:440px;">Bạn trả lời đúng <strong>' + correctCount + '</strong> trên <strong>' + total + '</strong> câu hỏi bản chất môn ' + escapeHtml(sub.name) + '.</p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">' +
          (wrongQs.length ? '<button class="btn btn-primary" id="btn-retry-wrong">Ôn lại ' + wrongQs.length + ' câu làm sai</button>' : "") +
          '<button class="btn btn-secondary" id="btn-retry-all">Làm lại toàn bộ</button>' +
        '</div>';
      pane.appendChild(summary);

      var retryWrong = summary.querySelector("#btn-retry-wrong");
      if (retryWrong) {
        retryWrong.addEventListener("click", function () {
          quizState.mode = "practice";
          resetQuizSession(wrongQs);
          renderQuizPane(sub);
        });
      }
      summary.querySelector("#btn-retry-all").addEventListener("click", function () {
        resetQuizSession();
        renderQuizPane(sub);
      });

      // Review list of wrong answers in Exam mode
      if (wrongQs.length) {
        var reviewWrap = document.createElement("div");
        reviewWrap.style.cssText = "max-width:760px;width:100%;margin:6px auto 0;display:flex;flex-direction:column;gap:12px;";
        reviewWrap.innerHTML = '<h4 style="margin:0;font-size:15px;">Giải thích các câu cần xem lại</h4>';
        wrongQs.forEach(function (q) {
          var box = document.createElement("div");
          box.className = "quiz-explanation-box is-wrong";
          box.innerHTML =
            '<strong>' + formatMathHtml(q.question) + '</strong>' +
            '<div style="color:var(--emerald);font-weight:600;">Đáp án đúng: ' + String.fromCharCode(65 + q.answerIndex) + '. ' + formatMathHtml(q.options[q.answerIndex]) + '</div>' +
            '<div>' + formatMathHtml(q.explanation) + '</div>';
          reviewWrap.appendChild(box);
        });
        pane.appendChild(reviewWrap);
      }
      return;
    }

    // Active Question Card
    bindQuizKeyboardShortcuts();
    var q = quizState.questions[quizState.index];
    var chosen = quizState.answers.hasOwnProperty(q.id) ? quizState.answers[q.id] : -1;
    var revealNow = quizState.mode === "practice" && chosen !== -1;
    var srcBook = q.sourceBookId ? findBookById(q.sourceBookId) : null;

    // Numbered Jump Pills Strip above Quiz Card
    var dotStrip = document.createElement("div");
    dotStrip.className = "quiz-dot-strip" + (quizState.questions.length > 30 ? " is-large" : "");
    var currentDotEl = null;
    quizState.questions.forEach(function (item, idx) {
      var dot = document.createElement("button");
      var ans = quizState.answers.hasOwnProperty(item.id) ? quizState.answers[item.id] : -1;
      var cls = "quiz-dot-pill";
      if (ans !== -1) {
        if (quizState.mode === "practice") {
          cls += ans === item.answerIndex ? " is-correct" : " is-wrong";
        } else {
          cls += " is-answered";
        }
      }
      if (idx === quizState.index) {
        cls += " is-current";
        currentDotEl = dot;
      }
      dot.className = cls;
      dot.textContent = String(idx + 1);
      dot.title = "Chuyển tới câu " + (idx + 1);
      dot.addEventListener("click", function () {
        quizState.index = idx;
        renderQuizPane(sub);
      });
      dotStrip.appendChild(dot);
    });
    pane.appendChild(dotStrip);
    if (currentDotEl && quizState.questions.length > 30) {
      requestAnimationFrame(function () {
        var topRel = currentDotEl.offsetTop - dotStrip.offsetTop;
        var targetScroll = topRel - (dotStrip.clientHeight / 2) + (currentDotEl.offsetHeight / 2);
        dotStrip.scrollTop = Math.max(0, targetScroll);
      });
    }

    var stageWrap = document.createElement("div");
    stageWrap.className = "quiz-stage-wrap";

    var sidePrev = document.createElement("button");
    sidePrev.type = "button";
    sidePrev.className = "quiz-side-arrow prev";
    sidePrev.id = "btn-qz-side-prev";
    sidePrev.title = "Câu trước (←)";
    sidePrev.setAttribute("aria-label", "Câu trước");
    if (quizState.index === 0) sidePrev.disabled = true;
    sidePrev.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';

    var qCard = document.createElement("div");
    qCard.className = "quiz-card";

    var optionsHtml = q.options
      .map(function (opt, idx) {
        var cls = "quiz-option-btn";
        if (revealNow) {
          if (idx === q.answerIndex) cls += " correct";
          else if (idx === chosen) cls += " wrong";
        } else if (idx === chosen) {
          cls += " selected";
        }
        return (
          '<button class="' + cls + '" data-opt-idx="' + idx + '"' + (revealNow ? " disabled" : "") + '>' +
            '<span class="quiz-option-letter">' + String.fromCharCode(65 + idx) + '</span>' +
            '<span class="quiz-option-text">' + formatMathHtml(opt) + '</span>' +
            '<kbd class="quiz-key-hint">' + (idx + 1) + '</kbd>' +
          '</button>'
        );
      })
      .join("");

    var explainHtml = "";
    if (revealNow) {
      var isRight = chosen === q.answerIndex;
      explainHtml =
        '<div class="quiz-explanation-box ' + (isRight ? "is-correct" : "is-wrong") + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
            '<strong style="color:' + (isRight ? "var(--emerald)" : "var(--crimson)") + ';">' +
              (isRight ? "Chính xác! Hiểu rõ bản chất:" : "Chưa chính xác — Giải thích bản chất:") +
            '</strong>' +
            (srcBook && q.sourcePage
              ? '<button class="btn btn-secondary btn-sm" id="btn-qz-open-source">Xem sách · Trang ' + q.sourcePage + '</button>'
              : "") +
          '</div>' +
          '<div>' + formatMathHtml(q.explanation) + '</div>' +
        '</div>';
    }

    var isLast = quizState.index === quizState.questions.length - 1;
    var answeredCount = Object.keys(quizState.answers).length;

    qCard.innerHTML =
      '<div class="quiz-meta-row">' +
        '<span>Câu <strong>' + (quizState.index + 1) + '</strong> / ' + quizState.questions.length + ' · ' + escapeHtml(q.tag || "Bản chất") + '</span>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span>Đã trả lời: ' + answeredCount + '/' + quizState.questions.length + '</span>' +
          '<button class="icon-btn" id="btn-del-this-quiz" title="Xóa câu hỏi này" style="width:26px;height:26px;">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round(((quizState.index + 1) / quizState.questions.length) * 100) + '%"></div></div>' +
      '<h3 class="quiz-question-text">' + formatMathHtml(q.question) + '</h3>' +
      '<div class="quiz-options">' + optionsHtml + '</div>' +
      explainHtml +
      '<div class="quiz-footer-nav">' +
        '<button class="btn btn-secondary btn-sm" id="btn-qz-prev"' + (quizState.index === 0 ? " disabled" : "") + '>← Câu trước</button>' +
        '<button class="btn btn-primary btn-sm" id="btn-qz-next">' + (isLast ? "Hoàn thành &amp; Xem kết quả" : "Câu tiếp theo →") + '</button>' +
      '</div>' +
      '<div class="quiz-kbd-legend">' +
        '<span><kbd>1</kbd>–<kbd>4</kbd> Chọn A–D</span>' +
        '<span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>' +
      '</div>';

    var sideNext = document.createElement("button");
    sideNext.type = "button";
    sideNext.className = "quiz-side-arrow next";
    sideNext.id = "btn-qz-side-next";
    sideNext.title = isLast ? "Hoàn thành & Xem kết quả (→)" : "Câu tiếp theo (→)";
    sideNext.setAttribute("aria-label", isLast ? "Xem kết quả" : "Câu tiếp theo");
    sideNext.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';

    stageWrap.appendChild(sidePrev);
    stageWrap.appendChild(qCard);
    stageWrap.appendChild(sideNext);
    pane.appendChild(stageWrap);

    function goPrevQuiz() {
      if (quizState.index > 0) {
        quizState.index--;
        renderQuizPane(sub);
      }
    }
    function goNextQuiz() {
      if (isLast) quizState.finished = true;
      else quizState.index++;
      renderQuizPane(sub);
    }

    // Touch swipe on mobile
    var qTouchX = 0, qTouchY = 0;
    qCard.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) {
        qTouchX = e.touches[0].clientX;
        qTouchY = e.touches[0].clientY;
      }
    }, { passive: true });
    qCard.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - qTouchX;
      var dy = e.changedTouches[0].clientY - qTouchY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goNextQuiz();
        else goPrevQuiz();
      }
    }, { passive: true });

    qCard.querySelectorAll("[data-opt-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        quizState.answers[q.id] = parseInt(btn.dataset.optIdx, 10);
        renderQuizPane(sub);
      });
    });

    var qSrcBtn = qCard.querySelector("#btn-qz-open-source");
    if (qSrcBtn && srcBook) {
      qSrcBtn.addEventListener("click", function () {
        onOpenBookPage(srcBook, q.sourcePage);
      });
    }

    sidePrev.addEventListener("click", goPrevQuiz);
    sideNext.addEventListener("click", goNextQuiz);
    qCard.querySelector("#btn-qz-prev").addEventListener("click", goPrevQuiz);
    qCard.querySelector("#btn-qz-next").addEventListener("click", goNextQuiz);

    qCard.querySelector("#btn-del-this-quiz").addEventListener("click", function () {
      if (window.confirm("Xóa câu hỏi trắc nghiệm này?")) {
        global.StudyCourses.deleteQuiz(sub.id, q.id);
        resetQuizSession();
        renderSidebarSubjects();
        renderSubjectWorkspace();
        global.StudyHubUI.toast("Đã xóa câu hỏi");
      }
    });
  }

  var quizShortcutsBound = false;
  function bindQuizKeyboardShortcuts() {
    if (quizShortcutsBound) return;
    quizShortcutsBound = true;
    document.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector(".modal-backdrop.open")) return;
      var shell = qs("app-shell");
      if (shell && shell.classList.contains("reader-active")) return;
      var detailView = qs("view-subject-detail");
      var quizPane = qs("sub-pane-quiz");
      if (!detailView || !detailView.classList.contains("active") || !quizPane || !quizPane.classList.contains("active")) return;
      if (quizState.finished || !quizState.questions.length || !currentSubjectId) return;

      var sub = global.StudyCourses.getSubjectById(currentSubjectId);
      if (!sub) return;
      var q = quizState.questions[quizState.index];
      if (!q) return;

      var optIdx = -1;
      var lower = (e.key || "").toLowerCase();
      if (e.key === "1" || lower === "a") optIdx = 0;
      else if (e.key === "2" || lower === "b") optIdx = 1;
      else if (e.key === "3" || lower === "c") optIdx = 2;
      else if (e.key === "4" || lower === "d") optIdx = 3;

      if (optIdx >= 0 && optIdx < (q.options ? q.options.length : 0)) {
        var alreadyLocked = quizState.mode === "practice" && quizState.answers.hasOwnProperty(q.id);
        if (!alreadyLocked) {
          e.preventDefault();
          quizState.answers[q.id] = optIdx;
          renderQuizPane(sub);
        }
        return;
      }

      if (e.key === "ArrowLeft" && quizState.index > 0) {
        e.preventDefault();
        quizState.index--;
        renderQuizPane(sub);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (quizState.index >= quizState.questions.length - 1) {
          quizState.finished = true;
        } else {
          quizState.index++;
        }
        renderQuizPane(sub);
      }
    });
  }

  /* ========================================================================
     Tab 4: Notes & Bookmarks for this Subject (with 1-click -> Flashcard)
     ======================================================================== */

  function countSubjectBookNotes(books) {
    var count = 0;
    books.forEach(function (b) {
      var st = global.StudyStorage.getBookState(b.id);
      count += (st.bookmarks || []).length + Object.keys(st.notes || {}).length;
    });
    return count;
  }

  function renderSubjectNotesPane(sub, books) {
    var pane = qs("sub-pane-notes");
    pane.innerHTML = "";
    var hasAny = false;

    books.forEach(function (book) {
      var st = global.StudyStorage.getBookState(book.id);
      var notePages = Object.keys(st.notes || {}).map(Number).sort(function (a, b) { return a - b; });
      var bms = st.bookmarks || [];
      if (!notePages.length && !bms.length) return;
      hasAny = true;

      var group = document.createElement("div");
      group.style.cssText = "background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:12px;";
      group.innerHTML =
        '<div style="font-weight:700;font-size:15px;">' + escapeHtml(book.title) + '</div>' +
        '<div class="sub-notes-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;"></div>';

      var grid = group.querySelector(".sub-notes-grid");

      notePages.forEach(function (p) {
        var noteText = st.notes[String(p)].text;
        var card = document.createElement("div");
        card.className = "saved-item-card";
        card.innerHTML =
          '<div class="saved-item-head">' +
            '<span class="saved-page-pill" style="background:var(--emerald-soft);color:var(--emerald);">Ghi chú · Trang ' + p + '</span>' +
            '<button class="btn btn-secondary btn-sm" data-to-fc style="padding:3px 8px;font-size:11px;">→ Tạo Flashcard</button>' +
          '</div>' +
          '<div class="saved-item-text">' + escapeHtml(noteText) + '</div>';

        card.addEventListener("click", function (e) {
          if (e.target.closest("[data-to-fc]")) {
            e.stopPropagation();
            openAddFlashcardModal({
              subjectId: sub.id,
              front: "Ghi chú trang " + p + " — " + book.title,
              back: noteText,
              sourceBookId: book.id,
              sourcePage: p
            });
            return;
          }
          onOpenBookPage(book, p);
        });
        grid.appendChild(card);
      });

      bms.forEach(function (bm) {
        var card = document.createElement("div");
        card.className = "saved-item-card";
        card.innerHTML =
          '<div class="saved-item-head">' +
            '<span class="saved-page-pill" style="background:var(--amber-soft);color:var(--amber);">Đánh dấu · Trang ' + bm.page + '</span>' +
          '</div>' +
          '<div class="saved-item-text">' + escapeHtml(bm.label || "Trang " + bm.page) + '</div>';
        card.addEventListener("click", function () {
          onOpenBookPage(book, bm.page);
        });
        grid.appendChild(card);
      });

      pane.appendChild(group);
    });

    if (!hasAny) {
      pane.innerHTML =
        '<div class="empty-module-box">' +
          '<h3>Chưa có ghi chú hay trang đánh dấu cho môn ' + escapeHtml(sub.name) + '</h3>' +
          '<p>Khi đọc Ebook của môn này, hãy nhấn <strong>B</strong> để đánh dấu hoặc viết ghi chú công thức — bạn có thể chuyển trực tiếp ghi chú thành Flashcard chỉ với 1 bấm!</p>' +
        '</div>';
    }
  }

  /* ========================================================================
     Modals & Quick Creators (Can be called from Subject Workspace OR Reader!)
     ======================================================================== */

  function openAddFlashcardModal(prefill) {
    prefill = prefill || {};
    var form = qs("add-fc-form");
    form.reset();

    var editCard = prefill.editCard || null;
    var heading = qs("modal-fc-heading");
    if (heading) {
      heading.textContent = editCard ? "Chỉnh sửa Flashcard" : "Tạo Flashcard công thức / khái niệm";
    }
    if (qs("fc-edit-id")) {
      qs("fc-edit-id").value = editCard ? editCard.id : "";
    }

    // Populate subject select inside flashcard modal
    var sel = qs("fc-subject-select");
    sel.innerHTML = "";
    global.StudyCourses.getSubjects().forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.name;
      sel.appendChild(opt);
    });
    sel.disabled = !!editCard;

    if (prefill.subjectId) {
      sel.value = prefill.subjectId;
    } else if (prefill.subjectName) {
      var matched = global.StudyCourses.findSubjectByName(prefill.subjectName);
      if (matched) sel.value = matched.id;
    } else if (currentSubjectId) {
      sel.value = currentSubjectId;
    }

    qs("fc-input-front").value = editCard ? (editCard.front || "") : (prefill.front || "");
    qs("fc-input-formula").value = editCard ? (editCard.formula || "") : (prefill.formula || "");
    qs("fc-input-back").value = editCard ? (editCard.back || "") : (prefill.back || "");
    qs("fc-input-tag").value = editCard ? (editCard.tag || "Công thức") : (prefill.tag || "Công thức");
    qs("fc-source-book-id").value = editCard ? (editCard.sourceBookId || "") : (prefill.sourceBookId || "");
    qs("fc-source-page").value = editCard && editCard.sourcePage ? String(editCard.sourcePage) : (prefill.sourcePage ? String(prefill.sourcePage) : "");
    updateFormulaPreview();

    global.StudyHubUI.openModal("modal-add-flashcard");
  }

  function updateFormulaPreview() {
    var preview = qs("fc-formula-preview");
    var input = qs("fc-input-formula");
    if (!preview || !input) return;
    var val = input.value.trim();
    if (!val) {
      preview.innerHTML = '<span style="font-size:12px;color:var(--ink-muted);">Xem trước công thức hiển thị đẹp tại đây...</span>';
      return;
    }
    preview.innerHTML = formatFormulaHtml(val, false);
  }

  function buildMathSymbolBars() {
    var bar = qs("math-symbol-bar");
    if (!bar) return;
    bar.innerHTML = "";
    MATH_TEMPLATES.forEach(function (tpl) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "math-sym-btn";
      btn.textContent = tpl.label;
      btn.addEventListener("click", function () {
        var input = qs("fc-input-formula");
        var start = input.selectionStart || input.value.length;
        var end = input.selectionEnd || input.value.length;
        input.value = input.value.slice(0, start) + tpl.insert + input.value.slice(end);
        input.focus();
        input.setSelectionRange(start + tpl.insert.length, start + tpl.insert.length);
        updateFormulaPreview();
      });
      bar.appendChild(btn);
    });

    var formulaInput = qs("fc-input-formula");
    if (formulaInput) {
      formulaInput.addEventListener("input", updateFormulaPreview);
    }
  }

  function buildColorSwatches() {
    var wrap = qs("subject-color-swatches");
    if (!wrap) return;
    wrap.innerHTML = "";
    SUBJECT_COLORS.forEach(function (hex, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "color-swatch" + (idx === 0 ? " active" : "");
      btn.style.background = hex;
      btn.dataset.colorHex = hex;
      btn.addEventListener("click", function () {
        wrap.querySelectorAll(".color-swatch").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        qs("subject-color-input").value = hex;
      });
      wrap.appendChild(btn);
    });
  }

  function bindModalsAndGlobalEvents() {
    // Workspace tab switching
    document.querySelectorAll("[data-sub-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTab = btn.dataset.subTab;
        renderSubjectWorkspace();
      });
    });

    // Quick add subject buttons
    var btnRibbonAdd = qs("btn-ribbon-add-subject");
    if (btnRibbonAdd) {
      btnRibbonAdd.addEventListener("click", function () {
        qs("add-subject-form").reset();
        global.StudyHubUI.openModal("modal-add-subject");
      });
    }
    var btnTopAdd = qs("btn-overview-add-subject");
    if (btnTopAdd) {
      btnTopAdd.addEventListener("click", function () {
        qs("add-subject-form").reset();
        global.StudyHubUI.openModal("modal-add-subject");
      });
    }

    var btnRestoreBuiltins = qs("btn-restore-builtin-subjects");
    if (btnRestoreBuiltins) {
      btnRestoreBuiltins.addEventListener("click", function () {
        var restored = global.StudyCourses.restoreBuiltinSubjects
          ? global.StudyCourses.restoreBuiltinSubjects()
          : 0;
        renderSidebarSubjects();
        renderSubjectsOverview();
        if (restored > 0) {
          global.StudyHubUI.toast("Đã khôi phục " + restored + " môn mặc định");
        }
      });
    }

    // Back to subjects overview
    var btnBackSubs = qs("btn-back-subjects");
    if (btnBackSubs) {
      btnBackSubs.addEventListener("click", function () {
        global.StudyHubUI.switchView("subjects");
      });
    }

    var btnDeleteCurrentSub = qs("btn-delete-current-subject");
    if (btnDeleteCurrentSub) {
      btnDeleteCurrentSub.addEventListener("click", function () {
        if (!currentSubjectId) return;
        var sub = global.StudyCourses.getSubjectById(currentSubjectId);
        var name = sub ? sub.name : "môn này";
        if (window.confirm('Xóa môn "' + name + '" khỏi danh sách?')) {
          global.StudyCourses.deleteSubject(currentSubjectId);
          currentSubjectId = null;
          renderSidebarSubjects();
          renderSubjectsOverview();
          global.StudyHubUI.switchView("subjects");
          global.StudyHubUI.toast("Đã xóa môn học");
        }
      });
    }

    // Add Subject form submit
    qs("add-subject-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = qs("subject-name-input").value.trim();
      if (!name) return;
      var code = qs("subject-code-input").value.trim() || name.slice(0, 4).toUpperCase();
      var desc = qs("subject-desc-input").value.trim();
      var color = qs("subject-color-input").value || "#274c77";

      var created = global.StudyCourses.addSubject({
        name: name,
        code: code,
        description: desc,
        color: color
      });
      global.StudyHubUI.closeAllModals();
      renderSidebarSubjects();
      renderSubjectsOverview();
      openSubjectWorkspace(created.id, "materials");
      global.StudyHubUI.toast('Đã thêm môn "' + created.name + '"');
    });

    // Add Text Document form + .txt/.md file picker
    var docFileInput = qs("doc-file-input");
    if (docFileInput) {
      docFileInput.addEventListener("change", function () {
        var f = docFileInput.files && docFileInput.files[0];
        if (!f) return;
        if (!qs("doc-title-input").value.trim()) {
          qs("doc-title-input").value = f.name.replace(/\.(txt|md)$/i, "");
        }
        var reader = new FileReader();
        reader.onload = function () {
          qs("doc-content-input").value = String(reader.result || "");
        };
        reader.readAsText(f, "UTF-8");
      });
    }

    qs("add-doc-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!currentSubjectId) return;
      var title = qs("doc-title-input").value.trim();
      var content = qs("doc-content-input").value.trim();
      if (!title || !content) return;
      global.StudyCourses.addDoc(currentSubjectId, { title: title, content: content });
      global.StudyHubUI.closeAllModals();
      renderSidebarSubjects();
      renderSubjectWorkspace();
      global.StudyHubUI.toast("Đã lưu tài liệu văn bản vào môn học");
    });

    // Add or Edit Single Flashcard form
    qs("add-fc-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var subId = qs("fc-subject-select").value || currentSubjectId;
      if (!subId) return;
      var front = qs("fc-input-front").value.trim();
      if (!front) return;
      var editId = qs("fc-edit-id") ? qs("fc-edit-id").value.trim() : "";

      if (editId && global.StudyCourses.updateFlashcard) {
        global.StudyCourses.updateFlashcard(subId, editId, {
          front: front,
          formula: qs("fc-input-formula").value.trim(),
          back: qs("fc-input-back").value.trim(),
          tag: qs("fc-input-tag").value.trim() || "Công thức"
        });
      } else {
        global.StudyCourses.addFlashcard(subId, {
          front: front,
          formula: qs("fc-input-formula").value.trim(),
          back: qs("fc-input-back").value.trim(),
          tag: qs("fc-input-tag").value.trim() || "Công thức",
          sourceBookId: qs("fc-source-book-id").value,
          sourcePage: qs("fc-source-page").value
        });
      }

      global.StudyHubUI.closeAllModals();
      renderSidebarSubjects();
      renderSubjectsOverview();
      if (currentSubjectId === subId && qs("view-subject-detail").classList.contains("active")) {
        renderSubjectWorkspace();
      }
      global.StudyHubUI.toast(editId ? "Đã cập nhật Flashcard!" : "Đã lưu Flashcard mới!");
    });

    // Bulk Flashcard Import
    qs("bulk-fc-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!currentSubjectId) return;
      var raw = qs("bulk-fc-text").value;
      var parsed = global.StudyCourses.parseTextToFlashcards(raw, "Tạo hàng loạt");
      if (!parsed.length) {
        global.StudyHubUI.toast("Không nhận diện được thẻ nào. Hãy kiểm tra lại định dạng!");
        return;
      }
      var added = global.StudyCourses.addFlashcardsBulk(currentSubjectId, parsed);
      global.StudyHubUI.closeAllModals();
      renderSidebarSubjects();
      renderSubjectsOverview();
      renderSubjectWorkspace();
      global.StudyHubUI.toast("Đã thêm " + added + " Flashcards mới!");
    });

    // Add Single Quiz Question form
    qs("add-quiz-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!currentSubjectId) return;
      var question = qs("qz-input-question").value.trim();
      var opts = [
        qs("qz-opt-0").value.trim(),
        qs("qz-opt-1").value.trim(),
        qs("qz-opt-2").value.trim(),
        qs("qz-opt-3").value.trim()
      ].filter(Boolean);

      if (!question || opts.length < 2) {
        global.StudyHubUI.toast("Cần nhập câu hỏi và ít nhất 2 phương án");
        return;
      }

      global.StudyCourses.addQuiz(currentSubjectId, {
        question: question,
        options: opts,
        answerIndex: parseInt(qs("qz-answer-select").value, 10) || 0,
        explanation: qs("qz-input-explain").value.trim(),
        tag: qs("qz-input-tag").value.trim() || "Hiểu bản chất"
      });

      global.StudyHubUI.closeAllModals();
      resetQuizSession();
      renderSidebarSubjects();
      renderSubjectWorkspace();
      global.StudyHubUI.toast("Đã thêm câu hỏi trắc nghiệm!");
    });

    // Bulk Quiz Import
    qs("bulk-qz-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!currentSubjectId) return;
      var raw = qs("bulk-qz-text").value;
      var parsed = global.StudyCourses.parseTextToQuizzes(raw, "Nhập nhanh");
      if (!parsed.length) {
        global.StudyHubUI.toast("Chưa đúng định dạng câu hỏi (Câu 1: ... A. ... B. ... Đáp án: A)");
        return;
      }
      var added = global.StudyCourses.addQuizzesBulk(currentSubjectId, parsed);
      global.StudyHubUI.closeAllModals();
      resetQuizSession();
      renderSidebarSubjects();
      renderSubjectWorkspace();
      global.StudyHubUI.toast("Đã thêm " + added + " câu hỏi trắc nghiệm!");
    });
  }

  global.StudySubjects = {
    init: init,
    renderSidebarSubjects: renderSidebarSubjects,
    renderSubjectsOverview: renderSubjectsOverview,
    renderSubjectWorkspace: renderSubjectWorkspace,
    openSubjectWorkspace: openSubjectWorkspace,
    openAddFlashcardModal: openAddFlashcardModal,
    populateImportSubjectSelect: populateImportSubjectSelect
  };
})(window);
