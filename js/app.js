/**
 * StudyHub — Main Platform Controller & Extensible Module Router
 */
(function (global) {
  "use strict";

  var FUTURE_MODULES = {
    flashcards: {
      title: "Flashcards Ôn tập thông minh",
      desc: "Tạo bộ thẻ ghi nhớ công thức Vật lý, từ vựng và ôn tập theo phương pháp lặp lại ngắt quãng (Spaced Repetition). Bạn có thể bảo mình kích hoạt module này ở bước tiếp theo!",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="16" height="14" rx="2"/><path d="M22 9v10a2 2 0 0 1-2 2H6"/></svg>'
    },
    pomodoro: {
      title: "Đồng hồ tập trung Pomodoro",
      desc: "Chia phiên học 25/5 hoặc 50/10, thống kê thời gian học theo từng môn và có thể ghim nhỏ ngay góc màn hình khi đang đọc Ebook.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/></svg>'
    },
    planner: {
      title: "Kế hoạch & Tiến độ ôn thi",
      desc: "Lập lịch học theo chương sách, đặt mục tiêu số bài tập mỗi ngày và theo dõi tiến độ chuẩn bị kỳ thi.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
    }
  };

  function applyTheme(theme) {
    var valid = theme === "sepia" || theme === "dark" ? theme : "light";
    document.documentElement.setAttribute("data-theme", valid);
    global.StudyStorage.savePrefs({ theme: valid });

    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.setTheme === valid);
    });
    if (global.StudyReader && global.StudyReader.syncThemeButtons) {
      global.StudyReader.syncThemeButtons();
      global.StudyReader.updateAllRenderedImages();
    }
  }

  function toast(message) {
    var container = document.getElementById("toast-container");
    if (!container) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(function () {
        el.remove();
      }, 220);
    }, 2400);
  }

  function openModal(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach(function (m) {
      m.classList.remove("open");
      if (m.id === "modal-pdf-viewer") {
        var frame = document.getElementById("pdf-viewer-frame");
        if (frame && frame.getAttribute("src") !== "about:blank") {
          frame.setAttribute("src", "about:blank");
        }
      }
    });
  }

  var navHistory = [];
  var currentRoute = { type: "nav", nav: "library" };
  var ignoreNextPopstate = false;

  function routesEqual(a, b) {
    if (!a || !b || a.type !== b.type) return false;
    if (a.type === "subject") return a.subjectId === b.subjectId;
    return a.nav === b.nav;
  }

  function pushCurrentToHistory() {
    if (!currentRoute) return;
    var last = navHistory.length ? navHistory[navHistory.length - 1] : null;
    if (!routesEqual(last, currentRoute)) {
      navHistory.push(Object.assign({}, currentRoute));
      if (navHistory.length > 30) navHistory.shift();
    }
    try {
      if (global.history && global.history.pushState) {
        global.history.pushState({ kp: true }, "");
      }
    } catch (e) {}
  }

  function updateBackButtonVisibility() {
    var btn = document.getElementById("btn-global-back");
    if (!btn) return;
    var canGoBack = navHistory.length > 0 || (currentRoute && (currentRoute.type !== "nav" || currentRoute.nav !== "library"));
    btn.hidden = !canGoBack;
  }

  function recordSubjectRoute(subjectId, tabName, options) {
    var nextRoute = { type: "subject", subjectId: subjectId, tabName: tabName || "materials" };
    if (!(options && options.fromBack)) {
      if (!routesEqual(currentRoute, nextRoute)) {
        pushCurrentToHistory();
      }
    }
    currentRoute = nextRoute;
    updateBackButtonVisibility();
  }

  function switchView(navName, options) {
    var nextRoute = { type: "nav", nav: navName };
    if (!(options && options.fromBack)) {
      if (!routesEqual(currentRoute, nextRoute)) {
        pushCurrentToHistory();
      }
    }
    currentRoute = nextRoute;

    document.querySelectorAll("[data-nav], [data-subject-nav]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.nav === navName);
    });

    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.remove("active");
    });

    if (navName === "subjects") {
      document.getElementById("view-subjects").classList.add("active");
      global.StudySubjects.renderSubjectsOverview();
    } else if (navName === "library") {
      document.getElementById("view-library").classList.add("active");
      global.StudyLibrary.render();
    } else if (navName === "notes") {
      document.getElementById("view-notes").classList.add("active");
      global.StudyLibrary.renderAllNotesView();
    } else if (navName === "file-studio") {
      document.getElementById("view-file-studio").classList.add("active");
      if (global.StudyFileStudio) {
        global.StudyFileStudio.openWithSubject();
      }
    } else if (FUTURE_MODULES[navName]) {
      var mod = FUTURE_MODULES[navName];
      document.getElementById("cs-icon").innerHTML = mod.icon;
      document.getElementById("cs-title").textContent = mod.title;
      document.getElementById("cs-desc").textContent = mod.desc;
      document.getElementById("view-coming-soon").classList.add("active");
    }

    updateBackButtonVisibility();
  }

  function goBack() {
    if (document.querySelector(".modal-backdrop.open")) {
      closeAllModals();
      return;
    }
    var shell = document.getElementById("app-shell");
    if (shell && shell.classList.contains("reader-active")) {
      var readerBack = document.getElementById("btn-back-library");
      if (readerBack) readerBack.click();
      return;
    }
    if (navHistory.length > 0) {
      var prev = navHistory.pop();
      if (prev.type === "subject" && global.StudySubjects) {
        global.StudySubjects.openSubjectWorkspace(prev.subjectId, prev.tabName || "materials", { fromBack: true });
      } else {
        switchView(prev.nav || "library", { fromBack: true });
      }
      updateBackButtonVisibility();
      return;
    }
    if (currentRoute.type !== "nav" || currentRoute.nav !== "library") {
      switchView("library", { fromBack: true });
    }
  }

  function openFileStudio(subjectId) {
    switchView("file-studio");
    if (global.StudyFileStudio && global.StudyFileStudio.openWithSubject) {
      global.StudyFileStudio.openWithSubject(subjectId);
    }
  }

  function openFileStudioWithDoc(subjectId, doc) {
    switchView("file-studio");
    if (global.StudyFileStudio && global.StudyFileStudio.openWithDocument) {
      global.StudyFileStudio.openWithDocument(subjectId, doc);
    }
  }

  global.StudyHubUI = {
    applyTheme: applyTheme,
    toast: toast,
    openModal: openModal,
    closeAllModals: closeAllModals,
    switchView: switchView,
    goBack: goBack,
    recordSubjectRoute: recordSubjectRoute,
    openFileStudio: openFileStudio,
    openFileStudioWithDoc: openFileStudioWithDoc
  };

  document.addEventListener("DOMContentLoaded", function () {
    // Init Reader first so DOM refs are ready
    global.StudyReader.init({
      onClose: function () {
        global.StudyLibrary.render();
        global.StudyLibrary.renderAllNotesView();
        if (global.StudySubjects) {
          global.StudySubjects.renderSidebarSubjects();
          global.StudySubjects.renderSubjectsOverview();
          global.StudySubjects.renderSubjectWorkspace();
        }
      },
      onStateChange: function () {
        // Keep badges & notes in sync when returning
      }
    });

    // Init Subjects Hub & Collected Exams
    if (global.StudyExams) global.StudyExams.init();
    global.StudySubjects.init({
      onOpenBookPage: function (book, page) {
        global.StudyReader.openBook(book, page);
      }
    });

    // Init Library & refresh subject counts once books finish loading
    global.StudyLibrary.init({
      onOpenBook: function (book, page) {
        global.StudyReader.openBook(book, page);
      }
    }).then(function () {
      global.StudySubjects.renderSidebarSubjects();
      global.StudySubjects.renderSubjectsOverview();
    });

    // Init In-Browser File Processing Studio
    if (global.StudyFileStudio) {
      global.StudyFileStudio.init({
        onDataSaved: function () {
          if (global.StudyLibrary) global.StudyLibrary.render();
          if (global.StudySubjects) {
            global.StudySubjects.renderSidebarSubjects();
            global.StudySubjects.renderSubjectsOverview();
            global.StudySubjects.renderSubjectWorkspace();
          }
        },
        onOpenSubject: function (subjectId) {
          if (global.StudySubjects) {
            global.StudySubjects.openSubjectWorkspace(subjectId, "materials");
          }
        },
        onOpenBook: function (book, page) {
          global.StudyReader.openBook(book, page || 1);
        }
      });
    }

    // Init Built-in Study Utilities (Pomodoro, Calculator & Constants, Ctrl+K Search)
    if (global.StudyUtilities) {
      global.StudyUtilities.init();
    }

    // Restore saved theme
    var prefs = global.StudyStorage.getPrefs();
    applyTheme(prefs.theme);

    // Brand logo returns to Library
    var brandHome = document.getElementById("brand-home-btn");
    if (brandHome) {
      brandHome.addEventListener("click", function () {
        switchView("library");
      });
    }

    // Global & Contextual Back Buttons + Phone/Browser Hardware Back + Alt+ArrowLeft
    ["btn-global-back", "btn-studio-back", "btn-notes-back"].forEach(function (btnId) {
      var b = document.getElementById(btnId);
      if (b) {
        b.addEventListener("click", function () {
          goBack();
        });
      }
    });

    try {
      if (global.history && global.history.replaceState) {
        global.history.replaceState({ kp: true }, "");
      }
    } catch (e) {}

    window.addEventListener("popstate", function () {
      if (ignoreNextPopstate) {
        ignoreNextPopstate = false;
        return;
      }
      goBack();
    });

    document.addEventListener("keydown", function (e) {
      if (e.altKey && e.key === "ArrowLeft") {
        e.preventDefault();
        goBack();
      }
    });

    updateBackButtonVisibility();

    // Top Navigation
    document.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.dataset.nav);
      });
    });

    document.querySelectorAll("[data-nav-go]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.dataset.navGo);
      });
    });

    // Theme pills in topbar
    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.dataset.setTheme);
      });
    });

    // Modal closing
    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", closeAllModals);
    });
    document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeAllModals();
      });
    });
  });
})(window);
