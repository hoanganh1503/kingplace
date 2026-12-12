/**
 * StudyHub — Library Manager, Book Importer & Aggregated Notes View
 */
(function (global) {
  "use strict";

  var allBooks = [];
  var activeSubject = "all";
  var searchQuery = "";
  var stagedFiles = [];
  var onOpenBookCallback = null;

  var dom = {};

  function qs(id) {
    return document.getElementById(id);
  }

  function init(callbacks) {
    onOpenBookCallback = callbacks && callbacks.onOpenBook ? callbacks.onOpenBook : function () {};

    dom = {
      continueSlot: qs("continue-reading-slot"),
      searchInput: qs("library-search"),
      subjectFilters: qs("subject-filters"),
      booksGrid: qs("books-grid"),
      booksCountLabel: qs("books-count-label"),
      navBookCount: qs("nav-book-count"),
      navNotesCount: qs("nav-notes-count"),
      allNotesContainer: qs("all-notes-container"),
      btnExportNotes: qs("btn-export-all-notes"),
      btnOpenImport: qs("btn-open-import"),
      importForm: qs("import-book-form"),
      dropzone: qs("import-dropzone"),
      btnPickFolder: qs("btn-pick-folder"),
      btnPickFiles: qs("btn-pick-files"),
      inputFolder: qs("input-folder"),
      inputFiles: qs("input-files"),
      uploadSummary: qs("upload-summary"),
      uploadSummaryText: qs("upload-summary-text"),
      btnClearFiles: qs("btn-clear-files"),
      importTitle: qs("import-title"),
      importAuthor: qs("import-author"),
      importSubject: qs("import-subject"),
      btnSubmitImport: qs("btn-submit-import")
    };

    bindEvents();
    return reloadBooks();
  }

  function reloadBooks() {
    var builtin = Array.isArray(global.BOOK_CATALOG) ? global.BOOK_CATALOG.slice() : [];
    return global.StudyStorage.loadUserBooks().then(function (userBooks) {
      allBooks = builtin.concat(userBooks);
      render();
      renderAllNotesView();
      return allBooks;
    });
  }

  function getBooks() {
    return allBooks;
  }

  /* ========================================================================
     Render Library View
     ======================================================================== */

  function render() {
    updateNavBadges();
    renderContinueSpotlight();
    renderSubjectFilters();
    renderBooksGrid();
  }

  function updateNavBadges() {
    dom.navBookCount.textContent = String(allBooks.length);

    var states = global.StudyStorage.getAllBookStates();
    var totalItems = 0;
    allBooks.forEach(function (book) {
      var st = states[book.id];
      if (!st) return;
      if (Array.isArray(st.bookmarks)) totalItems += st.bookmarks.length;
      if (st.notes) totalItems += Object.keys(st.notes).length;
    });
    dom.navNotesCount.textContent = String(totalItems);
  }

  function renderContinueSpotlight() {
    if (!allBooks.length) {
      dom.continueSlot.innerHTML = "";
      return;
    }

    // Pick most recently opened book, or fallback to first book
    var featured = allBooks[0];
    var bestTime = -1;
    allBooks.forEach(function (book) {
      var st = global.StudyStorage.getBookState(book.id);
      if (st.lastOpenedAt > bestTime) {
        bestTime = st.lastOpenedAt;
        featured = book;
      }
    });

    var st = global.StudyStorage.getBookState(featured.id);
    var total = featured.pages.length;
    var pct = Math.max(1, Math.round((st.lastPage / total) * 100));
    var bmCount = st.bookmarks.length;
    var noteCount = Object.keys(st.notes).length;
    var hasStarted = st.lastOpenedAt > 0 && st.lastPage > 1;

    dom.continueSlot.innerHTML =
      '<div class="continue-reading-card">' +
        '<div class="spotlight-cover" id="spotlight-cover-click">' +
          '<img src="' + featured.cover + '" alt="' + escapeHtml(featured.title) + '" />' +
        '</div>' +
        '<div class="spotlight-info">' +
          '<div class="spotlight-eyebrow">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><polygon points="5 3 19 12 5 21 5 3"/></svg>' +
            '<span>' + (hasStarted ? "Tiếp tục đọc gần đây" : "Sách nổi bật trong thư viện") + '</span>' +
          '</div>' +
          '<h2 class="spotlight-title">' + escapeHtml(featured.title) + '</h2>' +
          '<div class="spotlight-meta">' +
            '<span class="meta-chip">' + escapeHtml(featured.author) + '</span>' +
            '<span class="meta-chip" style="padding:2px 8px;border-radius:999px;background:var(--bg-surface-hover);">' + total + ' trang</span>' +
            '<span class="meta-chip" style="padding:2px 8px;border-radius:999px;background:var(--bg-surface-hover);">' + bmCount + ' đánh dấu · ' + noteCount + ' ghi chú</span>' +
          '</div>' +
          '<div class="spotlight-progress-wrap">' +
            '<div class="progress-header">' +
              '<span>Đang ở trang ' + st.lastPage + ' / ' + total + '</span>' +
              '<strong>' + pct + '%</strong>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<div class="spotlight-cta">' +
            '<button class="btn btn-primary" id="btn-spotlight-read">' +
              (hasStarted ? "Đọc tiếp trang " + st.lastPage : "Bắt đầu đọc ngay") +
            '</button>' +
            (hasStarted
              ? '<button class="btn btn-secondary" id="btn-spotlight-start">Đọc từ bìa</button>'
              : "") +
          '</div>' +
        '</div>' +
      '</div>';

    var openCurrent = function () {
      onOpenBookCallback(featured, st.lastPage);
    };
    qs("spotlight-cover-click").addEventListener("click", openCurrent);
    qs("btn-spotlight-read").addEventListener("click", openCurrent);
    var btnStart = qs("btn-spotlight-start");
    if (btnStart) {
      btnStart.addEventListener("click", function () {
        onOpenBookCallback(featured, 1);
      });
    }
  }

  function renderSubjectFilters() {
    var subjects = ["all"];
    allBooks.forEach(function (b) {
      var s = (b.subject || "Khác").trim();
      if (subjects.indexOf(s) === -1) subjects.push(s);
    });

    if (subjects.indexOf(activeSubject) === -1) {
      activeSubject = "all";
    }

    dom.subjectFilters.innerHTML = "";
    subjects.forEach(function (sub) {
      var btn = document.createElement("button");
      btn.className = "filter-pill" + (sub === activeSubject ? " active" : "");
      btn.textContent = sub === "all" ? "Tất cả (" + allBooks.length + ")" : sub;
      btn.addEventListener("click", function () {
        activeSubject = sub;
        renderSubjectFilters();
        renderBooksGrid();
      });
      dom.subjectFilters.appendChild(btn);
    });
  }

  function renderBooksGrid() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = allBooks.filter(function (book) {
      var matchSub = activeSubject === "all" || (book.subject || "Khác").trim() === activeSubject;
      var matchSearch =
        !q ||
        book.title.toLowerCase().indexOf(q) !== -1 ||
        (book.author || "").toLowerCase().indexOf(q) !== -1 ||
        (book.subject || "").toLowerCase().indexOf(q) !== -1;
      return matchSub && matchSearch;
    });

    dom.booksCountLabel.textContent = filtered.length + " cuốn sách";
    dom.booksGrid.innerHTML = "";

    filtered.forEach(function (book) {
      var st = global.StudyStorage.getBookState(book.id);
      var total = book.pages.length;
      var pct = Math.max(1, Math.round((st.lastPage / total) * 100));

      var card = document.createElement("article");
      card.className = "book-card";

      var deleteBtnHtml =
        book.sourceType === "imported"
          ? '<button class="book-delete-btn" data-delete-book="' + book.id + '" title="Xóa sách tự thêm">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>' +
            '</button>'
          : "";

      card.innerHTML =
        '<div class="book-cover-wrap">' +
          '<img src="' + book.cover + '" alt="' + escapeHtml(book.title) + '" loading="lazy" />' +
          '<span class="book-source-tag">' + (book.sourceType === "imported" ? "Tự thêm" : total + " trang") + '</span>' +
          deleteBtnHtml +
        '</div>' +
        '<div class="book-card-body">' +
          '<span class="book-subject-label">' + escapeHtml(book.subject || "Tài liệu") + '</span>' +
          '<h3 class="book-card-title" title="' + escapeHtml(book.title) + '">' + escapeHtml(book.title) + '</h3>' +
          '<div class="book-card-author">' + escapeHtml(book.author || "Nguồn cá nhân") + '</div>' +
          '<div class="book-card-footer">' +
            '<div class="book-card-stats">' +
              '<span>Trang ' + st.lastPage + '/' + total + '</span>' +
              '<strong>' + pct + '%</strong>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '</div>' +
        '</div>';

      card.addEventListener("click", function (e) {
        var delBtn = e.target.closest("[data-delete-book]");
        if (delBtn) {
          e.stopPropagation();
          if (window.confirm('Bạn có chắc muốn xóa cuốn "' + book.title + '" khỏi thư viện trình duyệt?')) {
            global.StudyStorage.deleteUserBook(book.id).then(function () {
              return reloadBooks();
            }).then(function () {
              if (global.StudySubjects) {
                global.StudySubjects.renderSidebarSubjects();
                global.StudySubjects.renderSubjectsOverview();
                global.StudySubjects.renderSubjectWorkspace();
              }
              global.StudyHubUI.toast("Đã xóa sách khỏi thư viện");
            });
          }
          return;
        }
        onOpenBookCallback(book, st.lastPage);
      });

      dom.booksGrid.appendChild(card);
    });

    // Always append "+ Thêm sách mới" tile at the end
    var addTile = document.createElement("button");
    addTile.className = "book-card book-card-add";
    addTile.innerHTML =
      '<div class="add-tile-icon">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
      '</div>' +
      '<div style="font-weight:700;font-size:14px;">Thêm sách từ máy</div>' +
      '<div style="font-size:12px;color:var(--ink-muted);">Chọn thư mục hoặc nhiều ảnh trang sách để đưa vào kệ</div>';
    addTile.addEventListener("click", openImportModal);
    dom.booksGrid.appendChild(addTile);
  }

  /* ========================================================================
     Render Aggregated Notes & Bookmarks View
     ======================================================================== */

  function renderAllNotesView() {
    dom.allNotesContainer.innerHTML = "";
    var hasAny = false;

    allBooks.forEach(function (book) {
      var st = global.StudyStorage.getBookState(book.id);
      var notePages = Object.keys(st.notes)
        .map(function (k) { return parseInt(k, 10); })
        .sort(function (a, b) { return a - b; });
      var bms = st.bookmarks || [];

      if (!notePages.length && !bms.length) return;
      hasAny = true;

      var group = document.createElement("div");
      group.style.cssText =
        "background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:14px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;";

      group.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--border-subtle);padding-bottom:10px;">' +
          '<div>' +
            '<div style="font-weight:700;font-size:15px;">' + escapeHtml(book.title) + '</div>' +
            '<div style="font-size:12px;color:var(--ink-muted);">' + bms.length + ' trang đánh dấu · ' + notePages.length + ' ghi chú</div>' +
          '</div>' +
          '<button class="btn btn-secondary btn-sm" data-jump-book="' + book.id + '">Mở sách</button>' +
        '</div>' +
        '<div class="notes-group-items" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;"></div>';

      group.querySelector("[data-jump-book]").addEventListener("click", function () {
        onOpenBookCallback(book, st.lastPage);
      });

      var grid = group.querySelector(".notes-group-items");

      notePages.forEach(function (p) {
        var card = document.createElement("div");
        card.className = "saved-item-card";
        card.innerHTML =
          '<div class="saved-item-head">' +
            '<span class="saved-page-pill" style="background:var(--emerald-soft);color:var(--emerald);">Ghi chú · Trang ' + p + '</span>' +
          '</div>' +
          '<div class="saved-item-text">' + escapeHtml(st.notes[String(p)].text) + '</div>';
        card.addEventListener("click", function () {
          onOpenBookCallback(book, p);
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
          onOpenBookCallback(book, bm.page);
        });
        grid.appendChild(card);
      });

      dom.allNotesContainer.appendChild(group);
    });

    if (!hasAny) {
      dom.allNotesContainer.innerHTML =
        '<div class="coming-soon-panel" style="padding:56px 20px;">' +
          '<div class="coming-soon-icon">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>' +
          '</div>' +
          '<h2>Chưa có ghi chú hay đánh dấu nào</h2>' +
          '<p>Khi đọc sách trong trình đọc Ebook, bạn có thể nhấn phím <strong>B</strong> để đánh dấu trang quan trọng hoặc viết ghi chú cho từng trang — tất cả sẽ tự động gom về đây để tiện ôn tập.</p>' +
        '</div>';
    }
  }

  function exportAllNotesMarkdown() {
    var lines = ["# Kingplace — Tổng hợp Ghi chú & Đánh dấu\n"];
    var count = 0;

    allBooks.forEach(function (book) {
      var st = global.StudyStorage.getBookState(book.id);
      var notePages = Object.keys(st.notes).map(Number).sort(function (a, b) { return a - b; });
      var bms = st.bookmarks || [];
      if (!notePages.length && !bms.length) return;

      lines.push("## " + book.title + "\n");
      if (bms.length) {
        lines.push("### Trang đã đánh dấu");
        bms.forEach(function (b) {
          lines.push("- **Trang " + b.page + "**: " + (b.label || ""));
          count++;
        });
        lines.push("");
      }
      if (notePages.length) {
        lines.push("### Ghi chú học tập");
        notePages.forEach(function (p) {
          lines.push("- **Trang " + p + "**: " + st.notes[String(p)].text);
          count++;
        });
        lines.push("");
      }
    });

    if (!count) {
      global.StudyHubUI.toast("Chưa có ghi chú hoặc đánh dấu nào để xuất");
      return;
    }

    var blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "Kingplace-Ghi-chu.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    global.StudyHubUI.toast("Đã tải xuống file Kingplace-Ghi-chu.md");
  }

  /* ========================================================================
     Import New Book Flow (Folder / Multiple Images / Drag & Drop)
     ======================================================================== */

  function openImportModal(preferredSubjectName) {
    resetImportForm();
    if (global.StudySubjects) {
      global.StudySubjects.populateImportSubjectSelect(preferredSubjectName);
    }
    global.StudyHubUI.openModal("modal-import");
  }

  function resetImportForm() {
    stagedFiles = [];
    dom.importForm.reset();
    dom.inputFolder.value = "";
    dom.inputFiles.value = "";
    dom.uploadSummary.classList.remove("visible");
  }

  function acceptImageFiles(fileList) {
    var arr = Array.prototype.slice.call(fileList || []).filter(function (f) {
      return f.type && f.type.indexOf("image/") === 0 || /\.(png|jpe?g|webp|gif|bmp)$/i.test(f.name);
    });

    if (!arr.length) {
      global.StudyHubUI.toast("Không tìm thấy file ảnh hợp lệ (PNG, JPG, WEBP)");
      return;
    }

    // Natural sort by filename so page 2 comes before page 10 and timestamps sort chronologically
    arr.sort(function (a, b) {
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });
    });

    stagedFiles = arr;
    dom.uploadSummaryText.textContent = "Đã chọn " + arr.length + " trang ảnh (tự động sắp xếp)";
    dom.uploadSummary.classList.add("visible");

    // Auto-fill title from folder name if available & title is empty
    if (!dom.importTitle.value.trim()) {
      var rel = arr[0].webkitRelativePath || "";
      if (rel && rel.indexOf("/") !== -1) {
        dom.importTitle.value = rel.split("/")[0];
      }
    }
  }

  function handleImportSubmit(e) {
    e.preventDefault();
    if (!stagedFiles.length) {
      global.StudyHubUI.toast("Vui lòng chọn thư mục hoặc các file ảnh trang sách trước");
      return;
    }
    var title = dom.importTitle.value.trim();
    if (!title) {
      dom.importTitle.focus();
      return;
    }

    dom.btnSubmitImport.disabled = true;
    dom.btnSubmitImport.textContent = "Đang lưu...";

    var record = {
      id: "user-" + Date.now(),
      title: title,
      author: dom.importAuthor.value.trim() || "Nguồn cá nhân",
      subject: dom.importSubject.value.trim() || "Tài liệu cá nhân",
      createdAt: Date.now(),
      pageBlobs: stagedFiles
    };

    global.StudyStorage.saveUserBook(record)
      .then(function () {
        return reloadBooks();
      })
      .then(function () {
        if (global.StudySubjects) {
          global.StudySubjects.renderSidebarSubjects();
          global.StudySubjects.renderSubjectsOverview();
          global.StudySubjects.renderSubjectWorkspace();
        }
        global.StudyHubUI.closeAllModals();
        global.StudyHubUI.toast('Đã thêm "' + title + '" (' + stagedFiles.length + " trang)");
      })
      .catch(function () {
        global.StudyHubUI.toast("Có lỗi khi lưu sách. Hãy thử lại!");
      })
      .finally(function () {
        dom.btnSubmitImport.disabled = false;
        dom.btnSubmitImport.textContent = "Lưu vào thư viện";
      });
  }

  function bindEvents() {
    dom.searchInput.addEventListener("input", function () {
      searchQuery = dom.searchInput.value;
      renderBooksGrid();
    });

    dom.btnOpenImport.addEventListener("click", openImportModal);
    dom.btnExportNotes.addEventListener("click", exportAllNotesMarkdown);

    dom.btnPickFolder.addEventListener("click", function () {
      dom.inputFolder.click();
    });
    dom.btnPickFiles.addEventListener("click", function () {
      dom.inputFiles.click();
    });
    dom.inputFolder.addEventListener("change", function () {
      acceptImageFiles(dom.inputFolder.files);
    });
    dom.inputFiles.addEventListener("change", function () {
      acceptImageFiles(dom.inputFiles.files);
    });
    dom.btnClearFiles.addEventListener("click", function () {
      stagedFiles = [];
      dom.inputFolder.value = "";
      dom.inputFiles.value = "";
      dom.uploadSummary.classList.remove("visible");
    });

    // Drag & Drop support
    ["dragenter", "dragover"].forEach(function (evtName) {
      dom.dropzone.addEventListener(evtName, function (e) {
        e.preventDefault();
        dom.dropzone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach(function (evtName) {
      dom.dropzone.addEventListener(evtName, function (e) {
        e.preventDefault();
        dom.dropzone.classList.remove("drag-over");
      });
    });
    dom.dropzone.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files) {
        acceptImageFiles(e.dataTransfer.files);
      }
    });

    dom.importForm.addEventListener("submit", handleImportSubmit);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  global.StudyLibrary = {
    init: init,
    render: render,
    renderAllNotesView: renderAllNotesView,
    reloadBooks: reloadBooks,
    getBooks: getBooks,
    openImportModal: openImportModal
  };
})(window);
