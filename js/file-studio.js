/**
 * Kingplace — Smart File Processor & Document Studio (Xử lý File trực tiếp)
 * End-to-end in-browser pipeline:
 *   Drop/Pick Files (.pdf, .docx, .pptx, .png/.jpg, .txt/.md/.csv/.json)
 *   -> Extract Pages + Text + TOC (+ On-Demand OCR for scanned PDFs/images)
 *   -> Intelligent Offline Mining (Ebook, Clean Doc, Atomic FSRS-5 Flashcards,
 *      Vietnamese MCQ + Essay Exam Parser with Answer-Key Table Matching)
 *   -> Optional Bring-Your-Own Gemini API Key Deep AI Processing (Text + Vision)
 *   -> Interactive Review/Edit with Live KaTeX Preview
 *   -> 1-Click Save to Subject (IndexedDB + Optional Local Disk books/ Sync!)
 */
(function (global) {
  "use strict";

  var GEMINI_KEY_STORAGE = "kingplace_gemini_api_key";
  var GEMINI_MODEL_STORAGE = "kingplace_gemini_model";

  var state = {
    subjectId: "",
    queuedFiles: [],     // File[]
    processing: false,
    progressPct: 0,
    progressText: "",
    errorText: "",

    // Extracted & processed workspace data
    hasResult: false,
    activeTab: "text",   // text (Nội dung) | flashcards | quiz | ebook (tùy chọn)
    textViewMode: "edit", // edit | preview
    sourceSummary: "",
    sourceFiles: [],     // Original uploaded File[] kept as-is
    primaryKind: "text", // pdf | docx | pptx | image | text
    pdfPageCount: 0,
    keepOriginalFile: true,
    editingDocId: "",
    title: "",
    author: "",
    extractedText: "",
    pagesText: [],
    pageBlobs: [],
    pagePreviewUrls: [],
    toc: [],
    isScanned: false,

    // Mined structured outputs (user-editable before saving)
    cards: [],           // [{ selected, front, formula, back, tag, sourcePage }]
    questions: [],       // [{ selected, type, label, question, options, answerIndex, solution, tag }]
    quizDest: "exam",    // exam (Đề sưu tầm) | quiz (Trắc nghiệm Bản chất)
    examSource: "Tài liệu tải lên",
    examDuration: 30,

    // Persistence / Server state
    localServerReady: false,
    saveToDisk: true,
    savedBookId: "",

    // Optional AI panel state
    showAiBar: false,
    aiBusy: false,
    aiModel: "gemini-2.5-flash"
  };

  var callbacks = {
    onDataSaved: function () {},
    onOpenSubject: function () {},
    onOpenBook: function () {}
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

  function formatFormula(str) {
    if (global.StudyMath && global.StudyMath.renderFormulaBlock) {
      return global.StudyMath.renderFormulaBlock(str, true);
    }
    return formatInlineMath(str);
  }

  function formatBytes(bytes) {
    if (!bytes) return "0 B";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function slugify(str) {
    return String(str || "tai-lieu")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 56) || ("tai-lieu-" + Date.now().toString(36));
  }

  function revokePreviewUrls() {
    state.pagePreviewUrls.forEach(function (u) {
      try { URL.revokeObjectURL(u); } catch (e) {}
    });
    state.pagePreviewUrls = [];
  }

  function readSavedGeminiKey() {
    try { return localStorage.getItem(GEMINI_KEY_STORAGE) || ""; } catch (e) { return ""; }
  }

  function saveGeminiKey(val) {
    try {
      if (val) localStorage.setItem(GEMINI_KEY_STORAGE, val.trim());
      else localStorage.removeItem(GEMINI_KEY_STORAGE);
    } catch (e) {}
  }

  function readSavedGeminiModel() {
    try { return localStorage.getItem(GEMINI_MODEL_STORAGE) || "gemini-2.5-flash"; } catch (e) { return "gemini-2.5-flash"; }
  }

  /* ========================================================================
     1. Detect Local Kingplace Server Capability (/api/health)
     ======================================================================== */

  function probeLocalServer() {
    if (!global.location || global.location.protocol === "file:") {
      state.localServerReady = false;
      return Promise.resolve(false);
    }
    return fetch("/api/health", { cache: "no-store" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        state.localServerReady = !!(data && data.canSaveToDisk);
        return state.localServerReady;
      })
      .catch(function () {
        state.localServerReady = false;
        return false;
      });
  }

  /* ========================================================================
     2. Intelligent Offline Content Processing Algorithms
     ======================================================================== */

  function cleanExtractedText(raw) {
    return String(raw || "")
      .replace(/\r\n?/g, "\n")
      .replace(/\uFB01/g, "fi")
      .replace(/\uFB02/g, "fl")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  /**
   * Smart CSV/TSV parser supporting quoted fields.
   */
  function parseDelimitedFlashcards(text, defaultTag) {
    var lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length < 2) return [];
    var delim = lines[0].indexOf("\t") !== -1 ? "\t" : ",";
    var rows = [];

    lines.forEach(function (line, idx) {
      var cols = [];
      var cur = "";
      var inQuotes = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === delim && !inQuotes) {
          cols.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim());

      // Skip header row if detected
      if (idx === 0 && /^(front|mặt trước|tên|câu hỏi|term|question)/i.test(cols[0])) return;
      if (cols.length >= 2 && cols[0]) {
        rows.push({
          selected: true,
          front: cols[0],
          formula: cols.length >= 3 ? cols[1] : (/[=∫∑√πλσμεωΦΔΩ]/.test(cols[1]) ? cols[1] : ""),
          back: cols.length >= 3 ? cols.slice(2).join(" · ") : (/[=∫∑√πλσμεωΦΔΩ]/.test(cols[1]) ? "" : cols[1]),
          tag: defaultTag || "Từ CSV/TSV",
          sourcePage: 0
        });
      }
    });
    return rows;
  }

  /**
   * Multi-strategy Academic Flashcard Miner:
   *  1) JSON array
   *  2) CSV/TSV table
   *  3) Explicit structured lines ("Tên :: Công thức | Giải thích" or "Tên: ...")
   *  4) Heuristic Slide/PDF/Docx Equation & Definition Mining with page tracking!
   */
  function mineFlashcardsFromContent(rawText, defaultTag, fileExt) {
    var text = cleanExtractedText(rawText);
    if (!text) return [];

    // 1. JSON array
    if (text.charAt(0) === "[") {
      try {
        var parsed = JSON.parse(text);
        if (Array.isArray(parsed) && parsed.some(function (x) { return x && (x.front || x.term); })) {
          return parsed
            .filter(function (x) { return x && (x.front || x.term); })
            .map(function (x) {
              return {
                selected: true,
                front: String(x.front || x.term).trim(),
                formula: String(x.formula || "").trim(),
                back: String(x.back || x.definition || x.explanation || "").trim(),
                tag: String(x.tag || defaultTag || "Nhập từ JSON").trim(),
                sourcePage: parseInt(x.sourcePage || x.page || 0, 10) || 0
              };
            });
        }
      } catch (e) {}
    }

    // 2. CSV / TSV
    if (fileExt === "csv" || fileExt === "tsv") {
      var csvCards = parseDelimitedFlashcards(text, defaultTag);
      if (csvCards.length) return csvCards;
    }

    // 3. Explicit "::" or "|" formatted flashcards (high-confidence user syntax)
    var lines = text.split("\n");
    var explicitCards = [];
    var currentPage = 1;
    var explicitLineCount = lines.filter(function (l) { return l.indexOf("::") !== -1 || (l.indexOf(":") !== -1 && l.indexOf("|") !== -1); }).length;

    if (explicitLineCount >= 2) {
      lines.forEach(function (rawLine) {
        var pgM = rawLine.match(/^---\s*Trang\s+(\d+)\s*---$|^===\s*Slide\s+(\d+)\s*===$/i);
        if (pgM) { currentPage = parseInt(pgM[1] || pgM[2], 10) || currentPage; return; }
        var line = rawLine.replace(/^\s*[-*•\d.)]+\s*/, "").trim();
        if (!line || line.length < 5) return;
        if (/^(?:Câu|Cau|Bài|Bai|Question|Đáp án|Dap an|ĐA|Answer|Giải thích|Giai thich|Lời giải|Loi giai|Hướng dẫn)\b/i.test(line)) return;
        if (/^[A-D][.)]\s+/.test(line)) return;

        var front = "";
        var rest = "";
        if (line.indexOf("::") !== -1) {
          var p = line.split("::");
          front = p[0].trim();
          rest = p.slice(1).join("::").trim();
        } else if (line.indexOf(":") !== -1) {
          var ci = line.indexOf(":");
          front = line.slice(0, ci).trim();
          rest = line.slice(ci + 1).trim();
        }
        if (!front || !rest) return;
        if (line.indexOf("::") === -1 && rest.indexOf("|") === -1 && !/[=∫∑√πλσμεωΦΔΩ]/.test(rest)) return;
        var formula = "";
        var back = rest;
        if (rest.indexOf("|") !== -1) {
          var rp = rest.split("|");
          formula = rp[0].trim();
          back = rp.slice(1).join(" | ").trim();
        } else if (/[=∫∑√πλσμεωΦΔΩ]/.test(rest) && rest.length <= 100) {
          formula = rest;
          back = "";
        }
        explicitCards.push({
          selected: true,
          front: front,
          formula: formula,
          back: back,
          tag: defaultTag || "Tài liệu tải lên",
          sourcePage: currentPage
        });
      });
      if (explicitCards.length) return explicitCards;
    }

    // 4. Intelligent Academic Slide / PDF / Word Formula & Definition Miner
    var mined = [];
    var seenKeys = {};
    var lastHeading = "";
    var activeSection = defaultTag || "Tài liệu tải lên";
    currentPage = 1;

    function addCard(front, formula, back, page) {
      var cleanF = String(front || "").replace(/^[#•\-–*❖➢]+\s*/, "").replace(/[:：]+$/, "").trim();
      var cleanEq = String(formula || "").trim();
      var cleanB = String(back || "").trim();
      if (!cleanF || cleanF.length < 4 || cleanF.length > 140) return;
      if (!cleanEq && (!cleanB || cleanB.length < 10)) return;
      var key = (cleanF + "|" + cleanEq).toLowerCase().replace(/\s+/g, "");
      if (seenKeys[key]) return;
      seenKeys[key] = true;
      mined.push({
        selected: true,
        front: cleanF,
        formula: cleanEq,
        back: cleanB,
        tag: activeSection,
        sourcePage: page || 0
      });
    }

    function looksLikeFormula(s) {
      if (!s || s.length < 3 || s.length > 120) return false;
      if (!/[=≈≤≥⇔↔]/.test(s)) return false;
      // Exclude plain prose sentences that just happen to have "=" inside long text
      var words = s.split(/\s+/);
      if (words.length > 16) return false;
      return /[=∫∑∏√πλσμεωΦΔΩδθφ]|(sin|cos|tan|exp|ln|log|lim|rect|sinc)\s*\(|[a-zA-Z]\([tnsωΩx]\)|[A-Za-z]_?\d?\s*=/.test(s);
    }

    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i].trim();
      if (!raw) continue;

      var pageMatch = raw.match(/^---\s*Trang\s+(\d+)\s*---$|^===\s*Slide\s+(\d+)\s*===$/i);
      if (pageMatch) {
        currentPage = parseInt(pageMatch[1] || pageMatch[2], 10) || currentPage;
        continue;
      }

      // Skip exam question lines (handled by Exam/Quiz parser instead)
      if (/^(Câu|Cau|Bài|Bai|Question)\s*\d+\s*[:.)]/i.test(raw) || /^[A-D][.)]\s+/.test(raw)) {
        continue;
      }

      // Detect chapter / section header
      if (/^#{1,2}\s+/.test(raw) || /^(CHƯƠNG|PHẦN|CHUYÊN ĐỀ)\s+\d+/i.test(raw)) {
        var hdr = raw.replace(/^#{1,3}\s+/, "").trim();
        if (hdr.length <= 70) {
          activeSection = hdr;
          lastHeading = hdr;
        }
        continue;
      }

      // Pattern A: Inline "Label: Formula" where right side is a crisp equation
      var colonPos = raw.indexOf(":");
      if (colonPos > 3 && colonPos < 85 && raw.indexOf("http") === -1) {
        var left = raw.slice(0, colonPos).replace(/^[•\-–*❖➢\d.)]+\s*/, "").trim();
        var right = raw.slice(colonPos + 1).trim();

        if (/^(VD|Ví dụ|E\.?g\.?|Ghi chú|Lưu ý|Mục lục|Nội dung)/i.test(left)) {
          continue;
        }

        if (looksLikeFormula(right)) {
          var nextLine = (lines[i + 1] || "").trim();
          var ctx = (nextLine && !looksLikeFormula(nextLine) && !/^---/.test(nextLine) && nextLine.length <= 180)
            ? nextLine.replace(/^[•\-–*]+\s*/, "")
            : "";
          addCard(left, right, ctx, currentPage);
          continue;
        }

        // Pattern B: Clear academic definition/theorem/condition
        if (/^(Định nghĩa|Định lý|Định luật|Tính chất|Điều kiện|Nguyên lý|Hệ quả|Khái niệm|Quy tắc|Hệ |Tín hiệu |Bộ lọc )/i.test(left) && right.length >= 16 && right.length <= 320) {
          addCard(left, "", right, currentPage);
          continue;
        }
      }

      // Pattern C: Standalone formula line right underneath a descriptive heading
      if (looksLikeFormula(raw) && lastHeading && !/^(Mục lục|Nội dung|Ví dụ|VD|Tổng kết)/i.test(lastHeading)) {
        var explain = (lines[i + 1] || "").trim();
        var explainClean = (explain && !looksLikeFormula(explain) && !/^---/.test(explain) && explain.length >= 12 && explain.length <= 220)
          ? explain.replace(/^[•\-–*]+\s*/, "")
          : "";
        addCard(lastHeading, raw, explainClean, currentPage);
        lastHeading = "";
        continue;
      }

      // Pattern D: Vietnamese definition sentence ("X là ...")
      var defMatch = raw.replace(/^[•\-–*❖➢]+\s*/, "").match(/^([A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9\s()\-/]{3,58})\s+là\s+(.{18,240})$/);
      if (defMatch && !/^(Đây|Đó|Nó|Ta|Chúng ta|Ví dụ|Nếu|Khi|Trong|Một số)/i.test(defMatch[1])) {
        addCard(defMatch[1].trim() + " là gì?", "", defMatch[1].trim() + " là " + defMatch[2].trim(), currentPage);
        continue;
      }

      // Track candidate heading for upcoming formula lines
      if (raw.length >= 6 && raw.length <= 85 && !/[.?!]$/.test(raw) && !looksLikeFormula(raw)) {
        lastHeading = raw.replace(/^[•\-–*❖➢\d.)]+\s*/, "").replace(/[:：]+$/, "").trim();
      }
    }

    return mined.slice(0, 80);
  }

  /**
   * Upgraded Vietnamese Exam & Conceptual Quiz Parser:
   *  - Supports multi-line & single-line inline options (A. ... B. ... C. ... D. ...)
   *  - Supports end-of-document answer key tables (e.g. "1A 2B 3C", "1. D  2. A", "Câu 1: B")
   *  - Supports both MCQs and Essay questions (Bài 1, Bài 2, Tự luận)
   */
  function mineQuestionsFromText(rawText, defaultTag) {
    var text = cleanExtractedText(rawText);
    if (!text) return [];

    // 1. JSON array
    if (text.charAt(0) === "[") {
      try {
        var parsed = JSON.parse(text);
        if (Array.isArray(parsed) && parsed.some(function (x) { return x && x.question; })) {
          return parsed
            .filter(function (x) { return x && x.question; })
            .map(function (x, idx) {
              var isEssay = x.type === "essay" || !Array.isArray(x.options) || x.options.length < 2;
              return {
                selected: true,
                type: isEssay ? "essay" : "mcq",
                label: x.label || (isEssay ? "Bài " + (idx + 1) : ""),
                question: String(x.question).trim(),
                options: isEssay ? [] : x.options.map(function (o) { return String(o).trim(); }),
                answerIndex: isEssay ? 0 : Math.max(0, Math.min((x.options.length || 1) - 1, parseInt(x.answerIndex, 10) || 0)),
                solution: String(x.solution || x.explanation || "").trim(),
                tag: String(x.tag || defaultTag || "Từ file tải lên").trim()
              };
            });
        }
      } catch (e) {}
    }

    // Remove "--- Trang N ---" dividers before exam parsing
    var cleaned = text.replace(/^---\s*Trang\s+\d+\s*---$/gim, "").trim();

    // Extract end-of-document Answer Key section if present (supports both "1A 2B 3C" and multi-line tables)
    var answerKeyMap = {};
    var keySectionMatch = cleaned.match(/\n\s*(?:BẢNG\s+ĐÁP\s+ÁN|ĐÁP\s+ÁN\s+THAM\s+KHẢO|ĐÁP\s+ÁN\s+TRẮC\s+NGHIỆM|ĐÁP\s+ÁN|ANSWER\s+KEY)\s*[:\-]?\s*([\s\S]+)$/i);
    if (keySectionMatch) {
      var keyBody = keySectionMatch[1];
      var pairRe = /(?:Câu\s*)?(\d{1,3})\s*[:.\-\s)]*\s*([A-Da-d])(?=\s|$|,|;|\||\/)/g;
      var parsedPairs = {};
      var pairCount = 0;
      var pm;
      while ((pm = pairRe.exec(keyBody)) !== null) {
        parsedPairs[parseInt(pm[1], 10)] = pm[2].toUpperCase().charCodeAt(0) - 65;
        pairCount++;
      }
      if (pairCount >= 2) {
        answerKeyMap = parsedPairs;
        cleaned = cleaned.slice(0, keySectionMatch.index).trim();
      }
    }

    // Split into Question / Essay blocks
    var lines = cleaned.split("\n");
    var blocks = [];
    var curBlock = null;
    var inEssaySection = false;

    function flushBlock() {
      if (curBlock && curBlock.rawLines.length) {
        blocks.push(curBlock);
      }
      curBlock = null;
    }

    lines.forEach(function (rawLine) {
      var line = rawLine.trim();
      if (!line) return;

      if (/^(?:PHẦN\s*(?:II|2|B)[\s:.\-]*)?(?:TỰ\s*LUẬN|PHẦN\s+TỰ\s+LUẬN)/i.test(line)) {
        inEssaySection = true;
        flushBlock();
        return;
      }
      if (/^(?:PHẦN\s*(?:I|1|A)[\s:.\-]*)?(?:TRẮC\s*NGHIỆM)/i.test(line)) {
        inEssaySection = false;
        return;
      }

      var qStart = line.match(/^(?:Câu|Cau|Question|Q)\s*(\d+)\s*[:.)\-]?\s*(.*)$/i);
      var bStart = line.match(/^(?:Bài|Bai)\s*(\d+)\s*[:.)\-]?\s*(.*)$/i);

      if (qStart) {
        flushBlock();
        curBlock = {
          num: parseInt(qStart[1], 10),
          isEssayHint: inEssaySection,
          label: "Câu " + qStart[1],
          rawLines: qStart[2] ? [qStart[2]] : []
        };
      } else if (bStart) {
        flushBlock();
        curBlock = {
          num: parseInt(bStart[1], 10),
          isEssayHint: true,
          label: "Bài " + bStart[1],
          rawLines: bStart[2] ? [bStart[2]] : []
        };
      } else if (curBlock) {
        curBlock.rawLines.push(line);
      }
    });
    flushBlock();

    var results = [];

    blocks.forEach(function (blk) {
      var qLines = [];
      var options = [];
      var answerIndex = answerKeyMap.hasOwnProperty(blk.num) ? answerKeyMap[blk.num] : -1;
      var solLines = [];
      var inSolution = false;

      blk.rawLines.forEach(function (line) {
        var ansMatch = line.match(/^(?:Đáp án|Dap an|ĐA|Answer|Chọn)\s*[:\-]?\s*([A-Da-d])(?:\b|\.)(.*)$/i);
        var solMatch = line.match(/^(?:Giải thích|Giai thich|Lời giải|Loi giai|Hướng dẫn giải|HDG|Giải)\s*[:\-]\s*(.*)$/i);

        if (solMatch) {
          inSolution = true;
          if (solMatch[1].trim()) solLines.push(solMatch[1].trim());
          return;
        }
        if (ansMatch && !inSolution) {
          answerIndex = ansMatch[1].toUpperCase().charCodeAt(0) - 65;
          var trailing = (ansMatch[2] || "").replace(/^[\s\-–:.]+/, "").trim();
          if (trailing) solLines.push(trailing);
          return;
        }
        if (inSolution) {
          solLines.push(line);
          return;
        }

        // Check for single-line multiple options: "A. ...  B. ...  C. ...  D. ..."
        var inlineOptRegex = /(?:^|\s)\(?([A-D])[.)]\s+/g;
        var matches = [];
        var m;
        while ((m = inlineOptRegex.exec(line)) !== null) {
          matches.push({ letter: m[1], index: m.index, contentStart: m.index + m[0].length });
        }

        if (matches.length >= 2) {
          // Anything before first option belongs to question stem if options haven't started
          var prefix = line.slice(0, matches[0].index).trim();
          if (prefix && !options.length) qLines.push(prefix);
          for (var k = 0; k < matches.length; k++) {
            var endIdx = k + 1 < matches.length ? matches[k + 1].index : line.length;
            var optTxt = line.slice(matches[k].contentStart, endIdx).trim();
            if (optTxt) options.push(optTxt);
          }
          return;
        }

        var singleOpt = line.match(/^\(?([A-Da-d])[.)]\s+(.+)$/);
        if (singleOpt && !blk.isEssayHint) {
          options.push(singleOpt[2].trim());
        } else if (!options.length) {
          qLines.push(line);
        } else {
          // Continuation of last option
          options[options.length - 1] += " " + line;
        }
      });

      var qText = qLines.join("\n").trim();
      if (!qText) return;

      if (options.length >= 2 && !blk.isEssayHint) {
        results.push({
          selected: true,
          type: "mcq",
          label: "",
          question: qText,
          options: options.slice(0, 4),
          answerIndex: answerIndex >= 0 && answerIndex < options.length ? answerIndex : 0,
          answerDetected: answerIndex >= 0,
          solution: solLines.join("\n").trim(),
          tag: defaultTag || "Đề từ file"
        });
      } else if (blk.isEssayHint && qText.length >= 15) {
        results.push({
          selected: true,
          type: "essay",
          label: blk.label || "Bài tự luận",
          question: qText,
          options: [],
          answerIndex: 0,
          answerDetected: true,
          solution: solLines.join("\n").trim(),
          tag: defaultTag || "Tự luận"
        });
      }
    });

    return results;
  }

  /* ========================================================================
     3. Optional Bring-Your-Own Gemini API Key Deep AI Processing
     ======================================================================== */

  function blobToBase64Jpeg(blob, maxWidth) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(blob);
      img.onload = function () {
        URL.revokeObjectURL(url);
        var scale = Math.min(1, (maxWidth || 1200) / Math.max(1, img.width));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        var dataUrl = c.toDataURL("image/jpeg", 0.82);
        resolve(dataUrl.split(",")[1] || "");
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Không đọc được ảnh để gửi AI."));
      };
      img.src = url;
    });
  }

  function runGeminiAiProcess(taskType, apiKey, modelName) {
    var key = (apiKey || "").trim();
    if (!key) return Promise.reject(new Error("Vui lòng nhập Gemini API Key trước khi chạy xử lý AI."));
    var model = modelName || "gemini-2.5-flash";
    var endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(key);

    var prompts = {
      flashcards:
        "Bạn là giảng viên Đại học Bách Khoa. Từ nội dung tài liệu dưới đây, hãy trích xuất các Flashcards công thức & định lý NGUYÊN TỬ (mỗi thẻ CHỈ 1 công thức/ý chính, dùng LaTeX sạch tương thích KaTeX, không bao $$ ở trường formula, dùng $...$ ở trường front/back). Trả về ĐÚNG JSON mảng (không thêm text ngoài JSON): " +
        '[{"front":"Tên công thức/định lý","formula":"LaTeX thuần không có $","back":"Giải thích ngắn gọn các đại lượng ($...$)","tag":"Tên chương/chủ đề","sourcePage":1}]',
      quiz:
        "Bạn là giảng viên Đại học Bách Khoa. Từ nội dung tài liệu dưới đây, hãy trích xuất hoặc biên soạn bộ câu hỏi trắc nghiệm (và tự luận nếu có) kèm ĐÁP ÁN CHÍNH XÁC và LỜI GIẢI CHI TIẾT TỪNG BƯỚC bằng LaTeX ($...$ và $$...$$). Trả về ĐÚNG JSON mảng (không thêm text ngoài JSON): " +
        '[{"type":"mcq","question":"Nội dung câu hỏi","options":["A","B","C","D"],"answerIndex":0,"solution":"Lời giải chi tiết từng bước bằng LaTeX","tag":"Chủ đề"}]',
      summary:
        "Bạn là giảng viên Đại học Bách Khoa. Hãy tóm tắt toàn bộ tài liệu dưới đây thật khoa học, mạch lạc theo từng mục, giữ nguyên tất cả công thức toán/vật lý quan trọng viết bằng LaTeX ($...$ và $$...$$), làm nổi bật các định nghĩa, điều kiện áp dụng và lỗi hay gặp khi thi. Trả về văn bản Markdown sạch."
    };

    var parts = [{ text: prompts[taskType] || prompts.flashcards }];
    var trimmedText = (state.extractedText || "").slice(0, 48000);
    if (trimmedText) {
      parts.push({ text: "\n\n--- NỘI DUNG TÀI LIỆU ---\n" + trimmedText });
    }

    // Attach up to first 6 compressed JPEG pages for Gemini Vision on scanned PDFs, images, or short visual exam PDFs
    var hasPdfSources = state.sourceFiles.some(function (f) {
      return global.StudyFileExtractors && global.StudyFileExtractors.classifyFile(f) === "pdf";
    });
    var needVision = (trimmedText.length < 300 || state.isScanned) && (state.pageBlobs.length > 0 || hasPdfSources);
    var attachImagesProm = Promise.resolve();
    if (needVision) {
      var blobsProm = state.pageBlobs.length
        ? Promise.resolve(state.pageBlobs.slice(0, 6))
        : ensurePdfPagesRendered(6).then(function (b) { return b.slice(0, 6); });
      attachImagesProm = blobsProm.then(function (sampleBlobs) {
        return Promise.all(sampleBlobs.map(function (b) { return blobToBase64Jpeg(b, 1280); })).then(function (b64List) {
          b64List.forEach(function (b64) {
            if (b64) {
              parts.push({ inline_data: { mime_type: "image/jpeg", data: b64 } });
            }
          });
        });
      });
    }

    return attachImagesProm.then(function () {
      var payload = {
        contents: [{ role: "user", parts: parts }],
        generationConfig: {
          temperature: 0.2
        }
      };
      if (taskType !== "summary") {
        payload.generationConfig.responseMimeType = "application/json";
      }
      return fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) {
          var msg = (data && data.error && data.error.message) || ("HTTP " + res.status);
          throw new Error("Gemini API lỗi: " + msg);
        }
        var txt = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts)
          ? data.candidates[0].content.parts.map(function (p) { return p.text || ""; }).join("\n").trim()
          : "";
        if (!txt) throw new Error("Gemini không trả về nội dung.");
        return txt;
      });
    });
  }

  function parseAiJsonArray(rawText) {
    var clean = String(rawText || "").trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    var start = clean.indexOf("[");
    var end = clean.lastIndexOf("]");
    if (start !== -1 && end > start) {
      clean = clean.slice(start, end + 1);
    }
    return JSON.parse(clean);
  }

  /* ========================================================================
     4. Local Disk Book Sync (via mo-web.ps1 chunked binary API)
     ======================================================================== */

  function saveBookToLocalDisk(bookMeta, pageBlobs, onProgress) {
    var bookId = bookMeta.id;
    if (onProgress) onProgress({ stage: "Đang tạo thư mục sách trên ổ đĩa...", pct: 10 });

    return fetch("/api/book/init", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookMeta)
    }).then(function (res) {
      if (!res.ok) throw new Error("Không khởi tạo được thư mục sách trên server cục bộ.");
      return res.json();
    }).then(function () {
      var seq = Promise.resolve();
      var total = pageBlobs.length;
      pageBlobs.forEach(function (blob, idx) {
        seq = seq.then(function () {
          var pNum = idx + 1;
          if (onProgress) {
            onProgress({
              stage: "Đang lưu trang " + pNum + " / " + total + " vào books/" + bookId + "/...",
              pct: 15 + Math.round((pNum / total) * 75)
            });
          }
          var ext = (blob.type && blob.type.indexOf("jpeg") !== -1) ? "jpg" : "png";
          return fetch("/api/book/page?id=" + encodeURIComponent(bookId) + "&page=" + pNum + "&ext=" + ext, {
            method: "POST",
            headers: { "Content-Type": blob.type || "image/png" },
            body: blob
          }).then(function (r) {
            if (!r.ok) throw new Error("Lỗi khi lưu trang " + pNum);
          });
        });
      });
      return seq;
    }).then(function () {
      if (onProgress) onProgress({ stage: "Đang cập nhật books/catalog.js...", pct: 95 });
      return fetch("/api/book/finalize", { method: "POST" }).then(function (r) {
        if (!r.ok) throw new Error("Lỗi khi cập nhật catalog.js");
        return r.json();
      });
    }).then(function (finalData) {
      // Dynamically reload books/catalog.js so new built-in book appears immediately without page reload!
      return new Promise(function (resolve) {
        var s = document.createElement("script");
        s.src = "books/catalog.js?v=" + Date.now();
        s.onload = function () { resolve(finalData); };
        s.onerror = function () { resolve(finalData); };
        document.body.appendChild(s);
      });
    });
  }

  /* ========================================================================
     5. Execute File Queue Processing
     ======================================================================== */

  /**
   * Lazily renders PDF pages into PNG blobs ONLY when explicitly needed
   * (on-demand Ebook conversion, OCR for scanned PDFs, or Gemini Vision).
   */
  function ensurePdfPagesRendered(maxPages) {
    if (state.pageBlobs.length && (!maxPages || state.pageBlobs.length >= Math.min(maxPages, state.pdfPageCount || state.pageBlobs.length))) {
      return Promise.resolve(state.pageBlobs);
    }
    var Ext = global.StudyFileExtractors;
    var pdfFiles = state.sourceFiles.filter(function (f) { return Ext && Ext.classifyFile(f) === "pdf"; });
    if (!pdfFiles.length) return Promise.resolve(state.pageBlobs);

    var renderedBlobs = [];
    var seq = Promise.resolve();
    var totalFiles = pdfFiles.length;
    pdfFiles.forEach(function (pdfFile, idx) {
      seq = seq.then(function () {
        return Ext.extractFile(pdfFile, {
          renderImages: true,
          targetWidth: 1360,
          maxPages: maxPages || 0
        }, function (p) {
          var base = Math.round((idx / totalFiles) * 100);
          var span = Math.round(100 / totalFiles);
          state.progressPct = Math.min(99, base + Math.round(((p.pct || 0) / 100) * span));
          state.progressText = p.stage || "Đang dựng trang PDF...";
          updateProgressBarDom();
        }).then(function (r) {
          (r.pageBlobs || []).forEach(function (b) { renderedBlobs.push(b); });
        });
      });
    });

    return seq.then(function () {
      revokePreviewUrls();
      state.pageBlobs = renderedBlobs;
      state.pagePreviewUrls = renderedBlobs.slice(0, 12).map(function (b) { return URL.createObjectURL(b); });
      return renderedBlobs;
    });
  }

  function runExtractionPipeline() {
    if (!state.queuedFiles.length || state.processing) return;
    var Ext = global.StudyFileExtractors;
    if (!Ext) return;

    state.processing = true;
    state.errorText = "";
    state.progressPct = 5;
    state.progressText = "Đang trích xuất nội dung tài liệu...";
    state.savedBookId = "";
    state.editingDocId = "";
    render();

    var files = state.queuedFiles.slice();
    var imageFiles = files.filter(function (f) { return Ext.classifyFile(f) === "image"; });
    var otherFiles = files.filter(function (f) { return Ext.classifyFile(f) !== "image"; });

    var tasks = [];
    otherFiles.forEach(function (f) {
      tasks.push({ type: "single", file: f });
    });
    if (imageFiles.length) {
      tasks.push({ type: "imageBatch", files: imageFiles });
    }

    var results = [];
    var seq = Promise.resolve();
    var totalTasks = tasks.length;

    tasks.forEach(function (task, idx) {
      seq = seq.then(function () {
        var basePct = Math.round((idx / totalTasks) * 100);
        var spanPct = Math.round(100 / totalTasks);
        var onProg = function (p) {
          state.progressPct = Math.min(99, basePct + Math.round(((p.pct || 0) / 100) * spanPct));
          state.progressText = (totalTasks > 1 ? "[" + (idx + 1) + "/" + totalTasks + "] " : "") + (p.stage || "");
          updateProgressBarDom();
        };

        if (task.type === "imageBatch") {
          return Ext.extractImageBatch(task.files, onProg).then(function (r) { results.push(r); });
        }
        // Content-first: do NOT eagerly render PDF pages into Ebook images unless user explicitly asks later!
        return Ext.extractFile(task.file, { renderImages: false }, onProg).then(function (r) {
          results.push(r);
        });
      });
    });

    seq.then(function () {
      revokePreviewUrls();
      var combinedBlobs = [];
      var combinedPagesText = [];
      var combinedToc = [];
      var textBlocks = [];
      var pageOffset = 0;
      var totalPdfPages = 0;
      var anyScanned = false;
      var firstExt = "";
      var firstKind = "text";

      results.forEach(function (r, idx) {
        if (idx === 0) {
          if (r.ext) firstExt = r.ext;
          if (r.kind) firstKind = r.kind;
        }
        if (r.kind === "pdf") totalPdfPages += (r.pageCount || 0);
        if (r.isScannedPdf) anyScanned = true;
        if (r.text) {
          textBlocks.push(results.length > 1 ? ("# " + r.title + "\n\n" + r.text) : r.text);
        }
        if (results.length > 1) {
          combinedToc.push({ title: r.title, page: pageOffset + 1, level: 1 });
        } else if (r.toc && r.toc.length) {
          r.toc.forEach(function (t) {
            combinedToc.push({ title: t.title, page: (t.page || 1) + pageOffset, level: t.level || 1 });
          });
        }
        if (r.pageBlobs && r.pageBlobs.length) {
          r.pageBlobs.forEach(function (b) { combinedBlobs.push(b); });
        }
        (r.pagesText || []).forEach(function (pt) { combinedPagesText.push(pt); });
        pageOffset += (r.pageCount || (r.pageBlobs ? r.pageBlobs.length : 1));
      });

      state.title = results.length === 1
        ? results[0].title
        : results[0].title + " (+" + (results.length - 1) + " file)";
      state.author = "Tài liệu tải lên";
      state.sourceFiles = files.slice();
      state.primaryKind = firstKind;
      state.pdfPageCount = totalPdfPages;
      state.keepOriginalFile = files.length === 1 && files[0].size <= 35 * 1024 * 1024;
      state.extractedText = cleanExtractedText(textBlocks.join("\n\n"));
      state.pagesText = combinedPagesText;
      state.pageBlobs = combinedBlobs;
      state.pagePreviewUrls = combinedBlobs.slice(0, 12).map(function (b) { return URL.createObjectURL(b); });
      state.toc = combinedToc.length ? combinedToc : [{ title: "Trang đầu", page: 1, level: 1 }];
      state.isScanned = anyScanned;
      state.sourceSummary = files.map(function (f) { return f.name; }).join(", ");

      // Auto-mine Flashcards & Questions from extracted text
      state.cards = mineFlashcardsFromContent(state.extractedText, state.title, firstExt);
      state.questions = mineQuestionsFromText(state.extractedText, state.title);
      state.examDuration = Math.max(15, Math.min(120, state.questions.length * 2));

      // Content-first: always open Nội dung & Tài liệu tab so user reviews/edits content and decides next step!
      state.activeTab = "text";
      state.textViewMode = "edit";

      state.hasResult = true;
      state.processing = false;
      state.progressPct = 100;
      state.progressText = "Trích xuất nội dung hoàn tất!";
      render();
      global.StudyHubUI.toast("Đã đọc xong nội dung: " +
        (totalPdfPages ? totalPdfPages + " trang PDF · " : "") +
        state.cards.length + " Flashcards · " + state.questions.length + " câu hỏi!");
    }).catch(function (err) {
      state.processing = false;
      state.errorText = (err && err.message) || "Có lỗi xảy ra khi xử lý file.";
      render();
      global.StudyHubUI.toast(state.errorText);
    });
  }

  function updateProgressBarDom() {
    var fill = qs("fs-progress-fill");
    var lbl = qs("fs-progress-label");
    if (fill) fill.style.width = state.progressPct + "%";
    if (lbl) lbl.textContent = state.progressText + " (" + state.progressPct + "%)";
  }

  /* ========================================================================
     6. Save Actions (Ebook, Text Doc, FSRS Flashcards, Quiz/Collected Exam)
     ======================================================================== */

  function getSelectedSubject() {
    var subs = global.StudyCourses.getSubjects();
    if (!subs.length) return null;
    return subs.find(function (s) { return s.id === state.subjectId; }) || subs[0];
  }

  function saveEbookAction(openImmediately) {
    var sub = getSelectedSubject();
    if (!sub || !state.pageBlobs.length) {
      global.StudyHubUI.toast("Không có trang ảnh/PDF để lưu thành Ebook.");
      return Promise.resolve(null);
    }

    var title = (state.title || "Tài liệu mới").trim();
    var author = (state.author || "Nguồn cá nhân").trim();
    var useDisk = state.localServerReady && state.saveToDisk;
    var slugId = slugify(title) + "-" + Date.now().toString(36).slice(-4);

    state.processing = true;
    state.progressPct = 10;
    state.progressText = useDisk ? "Đang lưu Ebook vào thư mục books/ trên máy..." : "Đang lưu Ebook vào thư viện trình duyệt...";
    render();

    var savePromise;
    if (useDisk) {
      var diskMeta = {
        id: slugId,
        title: title,
        author: author,
        publisher: "Tài liệu tải lên",
        subject: sub.name,
        description: "Nhập trực tiếp qua Trung tâm Xử lý File Kingplace (" + state.pageBlobs.length + " trang).",
        toc: state.toc
      };
      savePromise = saveBookToLocalDisk(diskMeta, state.pageBlobs, function (p) {
        state.progressPct = p.pct;
        state.progressText = p.stage;
        updateProgressBarDom();
      }).then(function () {
        return global.StudyLibrary.reloadBooks().then(function (books) {
          return books.find(function (b) { return b.id === slugId; }) || null;
        });
      });
    } else {
      var bookRecord = {
        id: "user-book-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        title: title,
        author: author,
        publisher: "Tự nhập trong trình duyệt",
        subject: sub.name,
        description: "Nhập qua Trung tâm Xử lý File Kingplace (" + state.pageBlobs.length + " trang).",
        createdAt: Date.now(),
        pageBlobs: state.pageBlobs,
        toc: state.toc
      };
      savePromise = global.StudyStorage.saveUserBook(bookRecord).then(function (hydrated) {
        return global.StudyLibrary.reloadBooks().then(function () { return hydrated; });
      });
    }

    return savePromise.then(function (savedBook) {
      state.processing = false;
      state.savedBookId = savedBook ? savedBook.id : slugId;
      callbacks.onDataSaved();
      render();
      global.StudyHubUI.toast(
        (useDisk ? "Đã lưu vĩnh viễn vào thư mục books/ & " : "Đã lưu Ebook vào ") +
        'môn "' + sub.name + '" (' + state.pageBlobs.length + " trang)!"
      );
      if (openImmediately && savedBook) {
        callbacks.onOpenBook(savedBook, 1);
      }
      return savedBook;
    }).catch(function (err) {
      state.processing = false;
      state.errorText = (err && err.message) || "Lỗi khi lưu Ebook.";
      render();
      global.StudyHubUI.toast(state.errorText);
      return null;
    });
  }

  function saveTextDocAction() {
    var sub = getSelectedSubject();
    var txt = (state.extractedText || "").trim();
    var origFile = (state.keepOriginalFile && state.sourceFiles.length === 1) ? state.sourceFiles[0] : null;
    if (!sub || (!txt && !origFile)) {
      global.StudyHubUI.toast("Chưa có nội dung hoặc tệp gốc để lưu.");
      return;
    }
    var docTitle = (state.title || "Tài liệu trích xuất").trim();
    var contentToSave = txt || ("(Tài liệu đính kèm file gốc: " + (origFile ? origFile.name : "") + " — mở file gốc hoặc chạy OCR/AI để trích chữ)");

    if (state.editingDocId && global.StudyCourses.updateDoc) {
      global.StudyCourses.updateDoc(sub.id, state.editingDocId, {
        title: docTitle,
        content: contentToSave
      });
      callbacks.onDataSaved();
      global.StudyHubUI.toast('Đã cập nhật nội dung tài liệu trong môn "' + sub.name + '"!');
      return;
    }

    var savedDoc = global.StudyCourses.addDoc(sub.id, {
      title: docTitle,
      content: contentToSave,
      fileName: origFile ? origFile.name : (state.sourceFiles[0] ? state.sourceFiles[0].name : ""),
      fileKind: state.primaryKind || "text",
      hasOriginalFile: !!origFile
    });

    if (origFile && global.StudyStorage && global.StudyStorage.saveDocFile) {
      global.StudyStorage.saveDocFile(savedDoc.id, origFile, origFile.name, origFile.type).then(function () {
        callbacks.onDataSaved();
        global.StudyHubUI.toast('Đã lưu tài liệu & giữ nguyên file gốc vào môn "' + sub.name + '"!');
      }).catch(function () {
        callbacks.onDataSaved();
        global.StudyHubUI.toast('Đã lưu nội dung tài liệu vào môn "' + sub.name + '"!');
      });
    } else {
      callbacks.onDataSaved();
      global.StudyHubUI.toast('Đã lưu tài liệu vào môn "' + sub.name + '"!');
    }
  }

  function saveFlashcardsAction() {
    var sub = getSelectedSubject();
    var chosen = state.cards.filter(function (c) { return c.selected && c.front.trim(); });
    if (!sub || !chosen.length) {
      global.StudyHubUI.toast("Hãy tích chọn ít nhất 1 Flashcard hợp lệ.");
      return;
    }
    var payload = chosen.map(function (c) {
      return {
        front: c.front.trim(),
        formula: c.formula.trim(),
        back: c.back.trim(),
        tag: (c.tag || state.title || "Từ file").trim(),
        sourceBookId: state.savedBookId || "",
        sourcePage: parseInt(c.sourcePage, 10) || 0
      };
    });
    var added = global.StudyCourses.addFlashcardsBulk(sub.id, payload);
    callbacks.onDataSaved();
    global.StudyHubUI.toast("Đã lưu " + added + ' Flashcards FSRS-5 vào môn "' + sub.name + '"!');
  }

  function saveQuestionsAction() {
    var sub = getSelectedSubject();
    var chosen = state.questions.filter(function (q) { return q.selected && q.question.trim(); });
    if (!sub || !chosen.length) {
      global.StudyHubUI.toast("Hãy tích chọn ít nhất 1 câu hỏi hợp lệ.");
      return;
    }

    if (state.quizDest === "exam") {
      var formattedQs = chosen.map(function (q, idx) {
        if (q.type === "essay") {
          return {
            id: "ufq-" + Date.now() + "-" + idx,
            type: "essay",
            label: q.label || ("Bài " + (idx + 1)),
            question: q.question.trim(),
            solution: (q.solution || "").trim()
          };
        }
        return {
          id: "ufq-" + Date.now() + "-" + idx,
          question: q.question.trim(),
          options: q.options.filter(Boolean),
          answerIndex: Math.max(0, Math.min(q.options.length - 1, q.answerIndex || 0)),
          solution: (q.solution || "Xem lại lý thuyết trong tài liệu gốc.").trim()
        };
      });

      global.StudyCourses.addExam(sub.id, {
        title: (state.title || "Đề sưu tầm từ file").trim(),
        source: (state.examSource || "Tài liệu tải lên").trim(),
        durationMin: parseInt(state.examDuration, 10) || 30,
        tag: "Nhập từ file",
        questions: formattedQs
      });
      callbacks.onDataSaved();
      global.StudyHubUI.toast("Đã lưu bộ đề (" + formattedQs.length + ' câu) vào Đề sưu tầm môn "' + sub.name + '"!');
    } else {
      var mcqs = chosen.filter(function (q) { return q.type !== "essay" && q.options.length >= 2; });
      if (!mcqs.length) {
        global.StudyHubUI.toast("Trắc nghiệm bản chất chỉ nhận câu hỏi trắc nghiệm (có phương án A/B/C/D).");
        return;
      }
      var added = global.StudyCourses.addQuizzesBulk(sub.id, mcqs.map(function (q) {
        return {
          question: q.question.trim(),
          options: q.options,
          answerIndex: q.answerIndex || 0,
          explanation: (q.solution || "Xem lại lý thuyết tương ứng.").trim(),
          tag: q.tag || state.title || "Từ file",
          sourceBookId: state.savedBookId || "",
          sourcePage: 0
        };
      }));
      callbacks.onDataSaved();
      global.StudyHubUI.toast("Đã lưu " + added + ' câu Trắc nghiệm Bản chất vào môn "' + sub.name + '"!');
    }
  }

  /* ========================================================================
     7. Studio UI Rendering
     ======================================================================== */

  function init(cbs) {
    if (cbs) callbacks = Object.assign({}, callbacks, cbs);
    state.aiModel = readSavedGeminiModel();
    probeLocalServer();
  }

  function openWithSubject(subjectId) {
    if (subjectId) state.subjectId = subjectId;
    var prevReady = state.localServerReady;
    render();
    probeLocalServer().then(function (ready) {
      if (ready !== prevReady) render();
    });
  }

  function render() {
    var root = qs("file-studio-root");
    if (!root) return;

    var subjects = global.StudyCourses.getSubjects();
    if (!state.subjectId && subjects.length) {
      state.subjectId = subjects[0].id;
    }
    var activeSub = getSelectedSubject();

    var subjectOptionsHtml = subjects
      .map(function (s) {
        return '<option value="' + escapeHtml(s.id) + '"' + (activeSub && activeSub.id === s.id ? " selected" : "") + '>' + escapeHtml(s.name) + " (" + escapeHtml(s.code) + ")</option>";
      })
      .join("");

    var queueHtml = "";
    if (state.queuedFiles.length) {
      var itemsHtml = state.queuedFiles
        .map(function (f, idx) {
          var kind = global.StudyFileExtractors ? global.StudyFileExtractors.classifyFile(f) : "text";
          var kindMap = { pdf: "PDF", docx: "WORD", pptx: "SLIDE", image: "ẢNH", text: "TEXT", unknown: "FILE" };
          return (
            '<div class="fs-file-chip">' +
              '<span class="fs-kind-badge is-' + kind + '">' + (kindMap[kind] || "FILE") + '</span>' +
              '<span class="fs-file-name" title="' + escapeHtml(f.name) + '">' + escapeHtml(f.name) + '</span>' +
              '<span class="fs-file-size">' + formatBytes(f.size) + '</span>' +
              '<button type="button" class="icon-btn fs-file-rm" data-rm-file="' + idx + '" title="Gỡ file">×</button>' +
            '</div>'
          );
        })
        .join("");

      queueHtml =
        '<div class="fs-queue-box">' +
          '<div class="fs-queue-head">' +
            '<span>Đã chọn <strong>' + state.queuedFiles.length + '</strong> tệp</span>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-clear-queue"' + (state.processing ? " disabled" : "") + '>Xóa danh sách</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-run"' + (state.processing ? " disabled" : "") + '>' +
                (state.processing ? "Đang xử lý..." : "Trích xuất & Phân tích ngay →") +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="fs-file-chips">' + itemsHtml + '</div>' +
        '</div>';
    }

    var progressHtml = state.processing
      ? '<div class="fs-progress-card">' +
          '<div class="fs-progress-row">' +
            '<span id="fs-progress-label">' + escapeHtml(state.progressText) + ' (' + state.progressPct + '%)</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill" id="fs-progress-fill" style="width:' + state.progressPct + '%"></div></div>' +
        '</div>'
      : "";

    var errHtml = state.errorText
      ? '<div class="fs-error-banner">' + escapeHtml(state.errorText) + '</div>'
      : "";

    root.innerHTML =
      '<div class="fs-top-card">' +
        '<div class="fs-target-bar">' +
          '<div class="fs-target-field">' +
            '<label for="fs-subject-select">Lưu kết quả vào môn học:</label>' +
            '<select class="select-field" id="fs-subject-select">' + subjectOptionsHtml + '</select>' +
          '</div>' +
          '<div class="fs-server-status">' +
            (state.localServerReady
              ? '<span class="fs-status-pill is-online">● Máy chủ cục bộ sẵn sàng (hỗ trợ lưu ổ đĩa books/)</span>'
              : '<span class="fs-status-pill">● Chế độ trình duyệt độc lập (lưu IndexedDB)</span>') +
            '<button type="button" class="btn btn-secondary btn-sm ' + (state.showAiBar ? "is-active-toggle" : "") + '" id="btn-fs-toggle-ai">' +
              '<span>Xử lý sâu AI (Gemini)</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        renderAiConfigBar() +
        '<div class="fs-dropzone" id="fs-dropzone">' +
          '<div class="fs-drop-icon">' +
            '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' +
          '</div>' +
          '<h3>Kéo thả file tài liệu, bài giảng hoặc đề thi vào đây</h3>' +
          '<p>Hỗ trợ đầy đủ: <strong>PDF</strong> (giáo trình/slide/đề thi), <strong>Word (.docx)</strong>, <strong>PowerPoint (.pptx)</strong>, <strong>Ảnh đề (.png/.jpg)</strong>, <strong>TXT / MD / CSV / JSON</strong> — nhận nhiều file cùng lúc!</p>' +
          '<div class="fs-drop-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-pick">Chọn file từ máy</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-paste-mode">Hoặc dán trực tiếp văn bản</button>' +
          '</div>' +
          '<input type="file" id="fs-file-input" multiple accept=".pdf,.docx,.pptx,.png,.jpg,.jpeg,.webp,.bmp,.txt,.md,.csv,.tsv,.json" style="display:none;" />' +
        '</div>' +
        queueHtml +
        progressHtml +
        errHtml +
      '</div>' +
      (state.hasResult ? '<div id="fs-result-workspace" class="fs-result-workspace"></div>' : "");

    bindTopControls(root);
    if (state.hasResult) {
      renderResultWorkspace(qs("fs-result-workspace"), activeSub);
    }
  }

  function renderAiConfigBar() {
    if (!state.showAiBar) return "";
    var savedKey = readSavedGeminiKey();
    return (
      '<div class="fs-ai-bar">' +
        '<div class="fs-ai-row">' +
          '<div class="form-group" style="flex:1;min-width:220px;">' +
            '<label for="fs-gemini-key">Gemini API Key cá nhân (chỉ lưu trong trình duyệt của bạn)</label>' +
            '<input type="password" class="input-field" id="fs-gemini-key" value="' + escapeHtml(savedKey) + '" placeholder="AIzaSy... (tùy chọn — không nhập vẫn dùng bộ xử lý offline 100%)" />' +
          '</div>' +
          '<div class="form-group" style="width:190px;">' +
            '<label for="fs-gemini-model">Mô hình Gemini</label>' +
            '<select class="select-field" id="fs-gemini-model">' +
              '<option value="gemini-2.5-flash"' + (state.aiModel === "gemini-2.5-flash" ? " selected" : "") + '>gemini-2.5-flash</option>' +
              '<option value="gemini-2.0-flash"' + (state.aiModel === "gemini-2.0-flash" ? " selected" : "") + '>gemini-2.0-flash</option>' +
            '</select>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-save-key" style="align-self:flex-end;height:38px;">Lưu Key</button>' +
        '</div>' +
        '<div class="fs-ai-actions">' +
          '<span style="font-size:12px;color:var(--ink-secondary);">Khi đã có nội dung trích xuất (hoặc ảnh chụp đề), bấm để AI phân tích &amp; giải chi tiết bằng KaTeX:</span>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary btn-xs" data-ai-task="flashcards"' + (!state.hasResult || state.aiBusy ? " disabled" : "") + '>AI tạo Flashcards FSRS</button>' +
            '<button type="button" class="btn btn-primary btn-xs" data-ai-task="quiz"' + (!state.hasResult || state.aiBusy ? " disabled" : "") + '>AI tách &amp; giải Đề thi</button>' +
            '<button type="button" class="btn btn-secondary btn-xs" data-ai-task="summary"' + (!state.hasResult || state.aiBusy ? " disabled" : "") + '>AI tóm tắt bài giảng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function bindTopControls(root) {
    var sel = root.querySelector("#fs-subject-select");
    if (sel) {
      sel.addEventListener("change", function (e) {
        state.subjectId = e.target.value;
        render();
      });
    }

    var toggleAi = root.querySelector("#btn-fs-toggle-ai");
    if (toggleAi) {
      toggleAi.addEventListener("click", function () {
        state.showAiBar = !state.showAiBar;
        render();
      });
    }

    var saveKeyBtn = root.querySelector("#btn-fs-save-key");
    if (saveKeyBtn) {
      saveKeyBtn.addEventListener("click", function () {
        var k = (qs("fs-gemini-key").value || "").trim();
        var m = (qs("fs-gemini-model").value || "gemini-2.5-flash").trim();
        saveGeminiKey(k);
        state.aiModel = m;
        try { localStorage.setItem(GEMINI_MODEL_STORAGE, m); } catch (e) {}
        global.StudyHubUI.toast(k ? "Đã lưu Gemini API Key cục bộ trên trình duyệt!" : "Đã xóa Gemini API Key.");
      });
    }

    root.querySelectorAll("[data-ai-task]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var task = btn.dataset.aiTask;
        var key = qs("fs-gemini-key") ? qs("fs-gemini-key").value.trim() : readSavedGeminiKey();
        var model = qs("fs-gemini-model") ? qs("fs-gemini-model").value : state.aiModel;
        if (!key) {
          global.StudyHubUI.toast("Hãy nhập Gemini API Key của bạn trước nhé!");
          return;
        }
        saveGeminiKey(key);
        state.aiBusy = true;
        state.processing = true;
        state.progressPct = 35;
        state.progressText = "Đang gửi nội dung tới Gemini AI (" + model + ") để xử lý chuyên sâu...";
        state.errorText = "";
        render();

        runGeminiAiProcess(task, key, model).then(function (rawOut) {
          state.aiBusy = false;
          state.processing = false;
          if (task === "summary") {
            state.extractedText = rawOut;
            state.activeTab = "text";
            global.StudyHubUI.toast("AI đã tóm tắt bài giảng chuẩn LaTeX!");
          } else if (task === "flashcards") {
            var arr = parseAiJsonArray(rawOut);
            state.cards = arr.map(function (c) {
              return {
                selected: true,
                front: String(c.front || "").trim(),
                formula: String(c.formula || "").trim(),
                back: String(c.back || "").trim(),
                tag: String(c.tag || state.title || "AI FSRS").trim(),
                sourcePage: parseInt(c.sourcePage, 10) || 0
              };
            }).filter(function (c) { return c.front; });
            state.activeTab = "flashcards";
            global.StudyHubUI.toast("AI đã sinh " + state.cards.length + " Flashcards nguyên tử chuẩn KaTeX!");
          } else if (task === "quiz") {
            var qArr = parseAiJsonArray(rawOut);
            state.questions = qArr.map(function (q, idx) {
              var isEssay = q.type === "essay" || !Array.isArray(q.options) || q.options.length < 2;
              return {
                selected: true,
                type: isEssay ? "essay" : "mcq",
                label: q.label || (isEssay ? "Bài " + (idx + 1) : ""),
                question: String(q.question || "").trim(),
                options: isEssay ? [] : q.options.map(function (o) { return String(o).trim(); }),
                answerIndex: isEssay ? 0 : Math.max(0, Math.min(3, parseInt(q.answerIndex, 10) || 0)),
                answerDetected: true,
                solution: String(q.solution || q.explanation || "").trim(),
                tag: String(q.tag || state.title || "AI").trim()
              };
            }).filter(function (q) { return q.question; });
            state.activeTab = "quiz";
            global.StudyHubUI.toast("AI đã trích xuất & giải chi tiết " + state.questions.length + " câu hỏi!");
          }
          render();
        }).catch(function (err) {
          state.aiBusy = false;
          state.processing = false;
          state.errorText = (err && err.message) || "Không thể xử lý bằng Gemini AI.";
          render();
          global.StudyHubUI.toast(state.errorText);
        });
      });
    });

    var fileInput = root.querySelector("#fs-file-input");
    var dropzone = root.querySelector("#fs-dropzone");
    var pickBtn = root.querySelector("#btn-fs-pick");
    var pasteBtn = root.querySelector("#btn-fs-paste-mode");

    function addFiles(fileList) {
      var incoming = Array.from(fileList || []);
      if (!incoming.length) return;
      state.queuedFiles = state.queuedFiles.concat(incoming);
      state.errorText = "";
      render();
    }

    pickBtn.addEventListener("click", function () { fileInput.click(); });
    fileInput.addEventListener("change", function () {
      addFiles(fileInput.files);
      fileInput.value = "";
    });

    dropzone.addEventListener("dragover", function (e) {
      e.preventDefault();
      dropzone.classList.add("drag-over");
    });
    dropzone.addEventListener("dragleave", function () {
      dropzone.classList.remove("drag-over");
    });
    dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      dropzone.classList.remove("drag-over");
      if (e.dataTransfer && e.dataTransfer.files) {
        addFiles(e.dataTransfer.files);
      }
    });

    pasteBtn.addEventListener("click", function () {
      state.hasResult = true;
      state.activeTab = "text";
      state.title = state.title || "Tài liệu dán trực tiếp";
      state.sourceSummary = "Văn bản nhập tay";
      render();
      var ta = qs("fs-text-editor");
      if (ta) ta.focus();
    });

    root.querySelectorAll("[data-rm-file]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.dataset.rmFile, 10);
        state.queuedFiles.splice(idx, 1);
        render();
      });
    });

    var clearBtn = root.querySelector("#btn-fs-clear-queue");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        state.queuedFiles = [];
        state.errorText = "";
        render();
      });
    }

    var runBtn = root.querySelector("#btn-fs-run");
    if (runBtn) {
      runBtn.addEventListener("click", runExtractionPipeline);
    }
  }

  /* ========================================================================
     8. Result Workspace: 4 Interactive Processing Tabs
     ======================================================================== */

  function openWithDocument(subjectId, doc) {
    if (!doc) return;
    revokePreviewUrls();
    if (subjectId) state.subjectId = subjectId;
    state.queuedFiles = [];
    state.sourceFiles = [];
    state.pageBlobs = [];
    state.pdfPageCount = 0;
    state.isScanned = false;
    state.editingDocId = doc.id || "";
    state.primaryKind = doc.fileKind || "text";
    state.title = doc.title || "Tài liệu môn học";
    state.sourceSummary = doc.fileName || "Tài liệu đã lưu trong môn học";
    state.extractedText = doc.content || "";
    state.cards = mineFlashcardsFromContent(state.extractedText, state.title);
    state.questions = mineQuestionsFromText(state.extractedText, state.title);
    state.examDuration = Math.max(15, Math.min(120, state.questions.length * 2));
    state.activeTab = "text";
    state.textViewMode = "edit";
    state.hasResult = true;
    state.errorText = "";
    render();
  }

  function renderRichDocumentPreview(rawText) {
    var lines = String(rawText || "").split(/\r?\n/);
    var html = [];
    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      if (/^---\s*Trang\s+\d+\s*---$|^===\s*Slide\s+\d+\s*===$/i.test(line)) {
        html.push('<div class="fs-doc-divider">' + escapeHtml(line.replace(/^[-=\s]+|[-=\s]+$/g, "")) + '</div>');
      } else if (/^#\s+/.test(line)) {
        html.push('<h3 class="fs-doc-h1">' + formatInlineMath(line.replace(/^#\s+/, "")) + '</h3>');
      } else if (/^##+\s+/.test(line)) {
        html.push('<h4 class="fs-doc-h2">' + formatInlineMath(line.replace(/^##+\s+/, "")) + '</h4>');
      } else {
        html.push('<p class="fs-doc-p">' + formatRichMath(line) + '</p>');
      }
    });
    return html.length
      ? html.join("")
      : '<p style="color:var(--ink-muted);margin:0;">Chưa có nội dung để xem trước.</p>';
  }

  function renderResultWorkspace(container, activeSub) {
    if (!container) return;

    var selectedCards = state.cards.filter(function (c) { return c.selected; }).length;
    var selectedQs = state.questions.filter(function (q) { return q.selected; }).length;
    var wordCount = state.extractedText ? state.extractedText.split(/\s+/).filter(Boolean).length : 0;
    var ebookBadge = state.pageBlobs.length
      ? (state.pageBlobs.length + " trang")
      : (state.pdfPageCount ? (state.pdfPageCount + " tr. PDF") : "Tùy chọn");

    container.innerHTML =
      '<div class="fs-result-head">' +
        '<div>' +
          '<h3 style="margin:0;font-size:16px;">Nội dung đang xử lý: ' + escapeHtml(state.title || "Tài liệu mới") + '</h3>' +
          '<span style="font-size:12px;color:var(--ink-muted);">Nguồn: ' + escapeHtml(state.sourceSummary || "Tải lên trực tiếp") + ' · Môn đích: <strong>' + escapeHtml(activeSub ? activeSub.name : "") + '</strong></span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-open-sub">Mở môn ' + escapeHtml(activeSub ? activeSub.code : "") + ' →</button>' +
        '</div>' +
      '</div>' +
      '<div class="fs-result-tabs">' +
        '<button class="workspace-tab ' + (state.activeTab === "text" ? "active" : "") + '" data-fs-tab="text">' +
          '<span>Nội dung &amp; Tài liệu</span><span class="tab-count">' + wordCount + ' từ</span>' +
        '</button>' +
        '<button class="workspace-tab ' + (state.activeTab === "flashcards" ? "active" : "") + '" data-fs-tab="flashcards">' +
          '<span>Flashcards FSRS-5</span><span class="tab-count">' + selectedCards + '/' + state.cards.length + '</span>' +
        '</button>' +
        '<button class="workspace-tab ' + (state.activeTab === "quiz" ? "active" : "") + '" data-fs-tab="quiz">' +
          '<span>Trắc nghiệm &amp; Đề thi</span><span class="tab-count">' + selectedQs + '/' + state.questions.length + '</span>' +
        '</button>' +
        '<button class="workspace-tab ' + (state.activeTab === "ebook" ? "active" : "") + '" data-fs-tab="ebook">' +
          '<span>Chuyển thành Ebook (tùy chọn)</span><span class="tab-count">' + ebookBadge + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="fs-tab-body" id="fs-tab-body"></div>';

    container.querySelector("#btn-fs-open-sub").addEventListener("click", function () {
      if (activeSub) callbacks.onOpenSubject(activeSub.id);
    });

    container.querySelectorAll("[data-fs-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTab = btn.dataset.fsTab;
        renderResultWorkspace(container, activeSub);
      });
    });

    var body = container.querySelector("#fs-tab-body");
    if (state.activeTab === "text") renderTextTab(body, activeSub);
    else if (state.activeTab === "flashcards") renderFlashcardsTab(body, activeSub);
    else if (state.activeTab === "quiz") renderQuizTab(body, activeSub);
    else if (state.activeTab === "ebook") renderEbookTab(body, activeSub);
  }

  function renderEbookTab(body, activeSub) {
    var hasPdfSources = state.sourceFiles.some(function (f) {
      return global.StudyFileExtractors && global.StudyFileExtractors.classifyFile(f) === "pdf";
    });

    if (!state.pageBlobs.length && hasPdfSources) {
      body.innerHTML =
        '<div class="empty-module-box">' +
          '<h3>Chuyển đổi sang Ebook lật 2 trang (Tùy chọn)</h3>' +
          '<p>Mặc định Kingplace <strong>giữ nguyên tài liệu ở dạng nội dung</strong> (tab <strong>Nội dung &amp; Tài liệu</strong>) để nhẹ và nhanh hơn. Nếu bạn muốn đọc file PDF này (<strong>' + state.pdfPageCount + ' trang</strong>) như một cuốn sách lật 2 trang có mục lục và highlight, bấm nút bên dưới để dựng các trang ảnh:</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-convert-pdf-ebook"' + (state.processing ? " disabled" : "") + '>Dựng trang Ebook từ PDF (' + state.pdfPageCount + ' trang)</button>' +
        '</div>';
      body.querySelector("#btn-fs-convert-pdf-ebook").addEventListener("click", function () {
        if (state.processing) return;
        state.processing = true;
        state.progressPct = 5;
        state.progressText = "Đang chuyển đổi PDF sang các trang Ebook...";
        render();
        ensurePdfPagesRendered(0).then(function (blobs) {
          state.processing = false;
          render();
          global.StudyHubUI.toast("Đã dựng xong " + blobs.length + " trang Ebook sẵn sàng lưu!");
        }).catch(function (err) {
          state.processing = false;
          state.errorText = (err && err.message) || "Lỗi khi dựng trang Ebook từ PDF.";
          render();
        });
      });
      return;
    }

    if (!state.pageBlobs.length) {
      body.innerHTML =
        '<div class="empty-module-box">' +
          '<h3>Tài liệu văn bản không cần chuyển thành sách ảnh</h3>' +
          '<p>File Word (.docx), PowerPoint (.pptx) hoặc Text đã được giữ nguyên toàn bộ nội dung tại tab <strong>Nội dung &amp; Tài liệu</strong> để bạn đọc, chỉnh sửa, tạo <strong>Flashcards FSRS-5</strong> hoặc tách <strong>Đề thi</strong>.</p>' +
        '</div>';
      return;
    }

    var thumbsHtml = state.pagePreviewUrls
      .map(function (url, idx) {
        return '<div class="fs-thumb-card"><img src="' + url + '" alt="Trang ' + (idx + 1) + '" /><span>Tr.' + (idx + 1) + '</span></div>';
      })
      .join("") +
      (state.pageBlobs.length > state.pagePreviewUrls.length
        ? '<div class="fs-thumb-more">+' + (state.pageBlobs.length - state.pagePreviewUrls.length) + ' trang nữa</div>'
        : "");

    var tocHtml = state.toc
      .map(function (t) {
        return '<li><span>' + escapeHtml(t.title) + '</span><strong>Trang ' + t.page + '</strong></li>';
      })
      .join("");

    body.innerHTML =
      '<div class="fs-ebook-form">' +
        '<div class="form-row">' +
          '<div class="form-group">' +
            '<label for="fs-book-title">Tên sách / Tài liệu Ebook</label>' +
            '<input type="text" class="input-field" id="fs-book-title" value="' + escapeHtml(state.title) + '" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="fs-book-author">Tác giả / Nguồn</label>' +
            '<input type="text" class="input-field" id="fs-book-author" value="' + escapeHtml(state.author) + '" />' +
          '</div>' +
        '</div>' +
        (state.localServerReady
          ? '<label class="fsrs-toggle-item" style="margin-top:4px;">' +
              '<input type="checkbox" id="fs-save-disk-chk"' + (state.saveToDisk ? " checked" : "") + ' />' +
              '<div><strong>Lưu vĩnh viễn vào thư mục <code>books/</code> trên ổ đĩa (khuyên dùng)</strong>' +
              '<small>Tự động xuất toàn bộ ' + state.pageBlobs.length + ' trang PNG + <code>meta.json</code> + cập nhật <code>books/catalog.js</code> để sách không bao giờ mất kể cả khi dọn cache trình duyệt.</small></div>' +
            '</label>'
          : "") +
        '<div class="fs-thumbs-strip">' + thumbsHtml + '</div>' +
        '<div class="fs-toc-preview">' +
          '<div class="fs-toc-head">Mục lục tự động nhận diện (' + state.toc.length + ' mục)</div>' +
          '<ul class="fs-toc-list">' + tocHtml + '</ul>' +
        '</div>' +
        '<div class="fs-save-row">' +
          '<button type="button" class="btn btn-secondary" id="btn-fs-save-ebook">Lưu vào môn ' + escapeHtml(activeSub ? activeSub.name : "") + '</button>' +
          '<button type="button" class="btn btn-primary" id="btn-fs-save-open-ebook">Lưu Ebook &amp; Mở đọc 2 trang ngay</button>' +
        '</div>' +
      '</div>';

    body.querySelector("#fs-book-title").addEventListener("input", function (e) { state.title = e.target.value; });
    body.querySelector("#fs-book-author").addEventListener("input", function (e) { state.author = e.target.value; });
    var diskChk = body.querySelector("#fs-save-disk-chk");
    if (diskChk) {
      diskChk.addEventListener("change", function (e) { state.saveToDisk = !!e.target.checked; });
    }
    body.querySelector("#btn-fs-save-ebook").addEventListener("click", function () { saveEbookAction(false); });
    body.querySelector("#btn-fs-save-open-ebook").addEventListener("click", function () { saveEbookAction(true); });
  }

  function renderTextTab(body, activeSub) {
    var hasPdfSources = state.sourceFiles.some(function (f) {
      return global.StudyFileExtractors && global.StudyFileExtractors.classifyFile(f) === "pdf";
    });
    var canOcr = state.pageBlobs.length > 0 || hasPdfSources;
    var singleSourceFile = state.sourceFiles.length === 1 ? state.sourceFiles[0] : null;

    var scanNotice = state.isScanned && canOcr
      ? '<div class="helper-note" style="margin-bottom:4px;"><strong>Phát hiện tài liệu ảnh / PDF scan:</strong> Bạn có thể lưu nguyên file gốc vào môn học, hoặc bấm <strong>"Quét OCR ảnh (Việt + Anh)"</strong> / bật <strong>Xử lý sâu AI (Gemini)</strong> để trích xuất chữ &amp; công thức toán.</div>'
      : "";

    var origFileRow = singleSourceFile && !state.editingDocId
      ? '<div class="fs-orig-file-row">' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:12.5px;cursor:pointer;">' +
            '<input type="checkbox" id="fs-keep-orig-chk"' + (state.keepOriginalFile ? " checked" : "") + ' />' +
            '<span>Giữ nguyên &amp; đính kèm file gốc <strong>' + escapeHtml(singleSourceFile.name) + '</strong> (' + formatBytes(singleSourceFile.size) + ') khi lưu tài liệu</span>' +
          '</label>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="btn-fs-open-orig">Mở xem file gốc ↗</button>' +
        '</div>'
      : "";

    body.innerHTML =
      scanNotice +
      '<div class="fs-doc-meta-row">' +
        '<div class="form-group" style="flex:1;min-width:220px;">' +
          '<label for="fs-doc-title">Tên tài liệu</label>' +
          '<input type="text" class="input-field" id="fs-doc-title" value="' + escapeHtml(state.title) + '" placeholder="Đặt tên ngắn gọn cho tài liệu..." />' +
        '</div>' +
        '<div class="segmented-control" style="align-self:flex-end;">' +
          '<button type="button" class="seg-btn ' + (state.textViewMode === "edit" ? "active" : "") + '" data-text-mode="edit">Chỉnh sửa</button>' +
          '<button type="button" class="seg-btn ' + (state.textViewMode === "preview" ? "active" : "") + '" data-text-mode="preview">Xem đẹp (KaTeX)</button>' +
        '</div>' +
      '</div>' +
      origFileRow +
      '<div class="fs-text-toolbar">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          (canOcr
            ? '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-run-ocr"' + (state.processing ? " disabled" : "") + '>Quét OCR ảnh (Việt + Anh)</button>'
            : "") +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-clean-text">Làm sạch văn bản</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-remine">Phân tích lại Flashcards &amp; Câu hỏi</button>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-save-doc">' +
          (state.editingDocId ? "Cập nhật tài liệu" : ('Lưu vào Tài liệu môn ' + escapeHtml(activeSub ? activeSub.code : ""))) +
        '</button>' +
      '</div>' +
      (state.textViewMode === "preview"
        ? '<div class="fs-doc-preview-box">' + renderRichDocumentPreview(state.extractedText) + '</div>'
        : '<textarea class="textarea-field fs-text-editor" id="fs-text-editor" rows="16" placeholder="Nội dung tài liệu sẽ hiện tại đây — bạn có thể chỉnh sửa trực tiếp, lưu giữ nguyên vào môn học hoặc bấm Phân tích lại để tạo Flashcards & Đề thi...">' + escapeHtml(state.extractedText) + '</textarea>');

    var docTitleInp = body.querySelector("#fs-doc-title");
    if (docTitleInp) {
      docTitleInp.addEventListener("input", function (e) { state.title = e.target.value; });
    }

    body.querySelectorAll("[data-text-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.textViewMode = btn.dataset.textMode;
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });

    var keepChk = body.querySelector("#fs-keep-orig-chk");
    if (keepChk) {
      keepChk.addEventListener("change", function (e) { state.keepOriginalFile = !!e.target.checked; });
    }

    var openOrigBtn = body.querySelector("#btn-fs-open-orig");
    if (openOrigBtn && singleSourceFile) {
      openOrigBtn.addEventListener("click", function () {
        var url = URL.createObjectURL(singleSourceFile);
        window.open(url, "_blank", "noopener");
      });
    }

    var ta = body.querySelector("#fs-text-editor");
    if (ta) {
      ta.addEventListener("input", function (e) {
        state.extractedText = e.target.value;
      });
    }

    body.querySelector("#btn-fs-clean-text").addEventListener("click", function () {
      state.extractedText = cleanExtractedText(state.extractedText);
      render();
      global.StudyHubUI.toast("Đã làm sạch khoảng trắng & ký tự thừa");
    });

    body.querySelector("#btn-fs-remine").addEventListener("click", function () {
      state.cards = mineFlashcardsFromContent(state.extractedText, state.title);
      state.questions = mineQuestionsFromText(state.extractedText, state.title);
      state.examDuration = Math.max(15, Math.min(120, state.questions.length * 2));
      render();
      global.StudyHubUI.toast("Phân tích xong: " + state.cards.length + " Flashcards · " + state.questions.length + " câu hỏi!");
    });

    body.querySelector("#btn-fs-save-doc").addEventListener("click", saveTextDocAction);

    var ocrBtn = body.querySelector("#btn-fs-run-ocr");
    if (ocrBtn) {
      ocrBtn.addEventListener("click", function () {
        if (state.processing) return;
        var maxOcr = 20;
        if ((state.pageBlobs.length || state.pdfPageCount) > maxOcr) {
          global.StudyHubUI.toast("Sẽ quét OCR 20 trang đầu để đảm bảo tốc độ mượt mà.");
        }
        state.processing = true;
        state.progressPct = 5;
        state.progressText = "Đang chuẩn bị ảnh trang cho Tesseract OCR (vie+eng)...";
        render();

        ensurePdfPagesRendered(maxOcr).then(function (blobs) {
          if (!blobs || !blobs.length) throw new Error("Không có trang ảnh để quét OCR.");
          return global.StudyFileExtractors.runOcrOnBlobs(blobs.slice(0, maxOcr), "vie+eng", function (p) {
            state.progressPct = p.pct;
            state.progressText = p.stage;
            updateProgressBarDom();
          });
        }).then(function (res) {
          state.processing = false;
          state.extractedText = cleanExtractedText(res.text);
          state.isScanned = false;
          state.cards = mineFlashcardsFromContent(state.extractedText, state.title);
          state.questions = mineQuestionsFromText(state.extractedText, state.title);
          render();
          global.StudyHubUI.toast("Hoàn tất OCR! Trích được " + state.cards.length + " Flashcards & " + state.questions.length + " câu hỏi.");
        }).catch(function (err) {
          state.processing = false;
          state.errorText = (err && err.message) || "Lỗi khi chạy OCR.";
          render();
        });
      });
    }
  }

  function renderFlashcardsTab(body, activeSub) {
    var selectedCount = state.cards.filter(function (c) { return c.selected; }).length;
    var rowsHtml = state.cards
      .map(function (card, idx) {
        return (
          '<div class="fs-card-item' + (card.selected ? "" : " is-dim") + '">' +
            '<div class="fs-card-item-head">' +
              '<label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:12.5px;cursor:pointer;">' +
                '<input type="checkbox" data-fc-sel="' + idx + '"' + (card.selected ? " checked" : "") + ' />' +
                '<span>Thẻ #' + (idx + 1) + (card.sourcePage ? " · Trang " + card.sourcePage : "") + '</span>' +
              '</label>' +
              '<button type="button" class="icon-btn" data-fc-del="' + idx + '" title="Xóa thẻ" style="width:24px;height:24px;">×</button>' +
            '</div>' +
            '<div class="fs-card-edit-grid">' +
              '<input type="text" class="input-field" data-fc-field="front" data-fc-idx="' + idx + '" value="' + escapeHtml(card.front) + '" placeholder="Mặt trước (Tên công thức / Câu hỏi)" />' +
              '<input type="text" class="input-field" style="font-family:var(--font-mono);" data-fc-field="formula" data-fc-idx="' + idx + '" value="' + escapeHtml(card.formula) + '" placeholder="Công thức (LaTeX hoặc gõ thường)" />' +
              '<input type="text" class="input-field" data-fc-field="back" data-fc-idx="' + idx + '" value="' + escapeHtml(card.back) + '" placeholder="Giải thích / Điều kiện áp dụng" />' +
              '<input type="text" class="input-field" data-fc-field="tag" data-fc-idx="' + idx + '" value="' + escapeHtml(card.tag) + '" placeholder="Chương / Chủ đề" />' +
            '</div>' +
            '<div class="fs-math-preview" id="fs-fc-prev-' + idx + '"' + (card.formula ? "" : ' style="display:none;"') + '>' +
              (card.formula ? formatFormula(card.formula) : "") +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="fs-text-toolbar">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-fc-all">Chọn tất cả</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-fc-none">Bỏ chọn</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-fs-fc-add-row">+ Thêm thẻ</button>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-save-fcs"' + (!selectedCount ? " disabled" : "") + '>Lưu ' + selectedCount + ' Flashcards vào FSRS-5</button>' +
      '</div>' +
      (state.cards.length
        ? '<div class="fs-items-stack">' + rowsHtml + '</div>'
        : '<div class="empty-module-box"><h3>Chưa tách được Flashcard tự động từ nội dung này</h3><p>Hãy chuyển sang tab <strong>Văn bản &amp; OCR</strong> để kiểm tra văn bản (dùng định dạng <code>Tên: Công thức | Giải thích</code>), hoặc bấm <strong>+ Thêm thẻ</strong>, hoặc bật <strong>Xử lý sâu AI (Gemini)</strong> để AI tự tạo bộ thẻ nguyên tử chuẩn KaTeX!</p></div>');

    body.querySelector("#btn-fs-fc-all").addEventListener("click", function () {
      state.cards.forEach(function (c) { c.selected = true; });
      renderResultWorkspace(qs("fs-result-workspace"), activeSub);
    });
    body.querySelector("#btn-fs-fc-none").addEventListener("click", function () {
      state.cards.forEach(function (c) { c.selected = false; });
      renderResultWorkspace(qs("fs-result-workspace"), activeSub);
    });
    body.querySelector("#btn-fs-fc-add-row").addEventListener("click", function () {
      state.cards.unshift({ selected: true, front: "", formula: "", back: "", tag: state.title || "Công thức", sourcePage: 0 });
      renderResultWorkspace(qs("fs-result-workspace"), activeSub);
    });
    body.querySelector("#btn-fs-save-fcs").addEventListener("click", saveFlashcardsAction);

    body.querySelectorAll("[data-fc-sel]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        state.cards[parseInt(chk.dataset.fcSel, 10)].selected = chk.checked;
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });
    body.querySelectorAll("[data-fc-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cards.splice(parseInt(btn.dataset.fcDel, 10), 1);
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });
    body.querySelectorAll("[data-fc-field]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var idx = parseInt(inp.dataset.fcIdx, 10);
        var field = inp.dataset.fcField;
        state.cards[idx][field] = inp.value;
        if (field === "formula") {
          var prev = qs("fs-fc-prev-" + idx);
          if (prev) {
            if (inp.value.trim()) {
              prev.style.display = "";
              prev.innerHTML = formatFormula(inp.value);
            } else {
              prev.style.display = "none";
              prev.innerHTML = "";
            }
          }
        }
      });
    });
  }

  function renderQuizTab(body, activeSub) {
    var selectedCount = state.questions.filter(function (q) { return q.selected; }).length;
    var itemsHtml = state.questions
      .map(function (q, idx) {
        var optsHtml = q.type === "essay"
          ? '<span class="essay-badge">Phần Tự luận · ' + escapeHtml(q.label || "Bài tự luận") + '</span>'
          : '<div class="fs-quiz-opts">' +
              q.options.map(function (o, oIdx) {
                var isAns = oIdx === q.answerIndex;
                return (
                  '<button type="button" class="fs-opt-pill' + (isAns ? " is-ans" : "") + '" data-q-ans="' + idx + ':' + oIdx + '" title="Bấm để đặt làm đáp án đúng">' +
                    '<strong>' + String.fromCharCode(65 + oIdx) + '.</strong> ' + formatInlineMath(o) +
                  '</button>'
                );
              }).join("") +
            '</div>';

        return (
          '<div class="fs-card-item' + (q.selected ? "" : " is-dim") + '">' +
            '<div class="fs-card-item-head">' +
              '<label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:12.5px;cursor:pointer;">' +
                '<input type="checkbox" data-q-sel="' + idx + '"' + (q.selected ? " checked" : "") + ' />' +
                '<span>' + (q.type === "essay" ? escapeHtml(q.label || "Tự luận") : "Câu " + (idx + 1)) +
                  (q.type !== "essay" && !q.answerDetected ? ' <em style="color:var(--amber);font-weight:500;">(chưa có đáp án trong file — bấm A/B/C/D để chọn)</em>' : "") +
                '</span>' +
              '</label>' +
              '<button type="button" class="icon-btn" data-q-del="' + idx + '" title="Xóa câu" style="width:24px;height:24px;">×</button>' +
            '</div>' +
            '<div class="fs-quiz-stem">' + formatRichMath(q.question) + '</div>' +
            optsHtml +
            '<textarea class="textarea-field" rows="2" style="font-size:12.5px;" data-q-sol="' + idx + '" placeholder="Lời giải chi tiết (hỗ trợ LaTeX $...$ và $$...$$)...">' + escapeHtml(q.solution) + '</textarea>' +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="fs-quiz-dest-bar">' +
        '<div class="segmented-control">' +
          '<button type="button" class="seg-btn ' + (state.quizDest === "exam" ? "active" : "") + '" data-q-dest="exam">Lưu vào Đề sưu tầm</button>' +
          '<button type="button" class="seg-btn ' + (state.quizDest === "quiz" ? "active" : "") + '" data-q-dest="quiz">Lưu vào Trắc nghiệm Bản chất</button>' +
        '</div>' +
        (state.quizDest === "exam"
          ? '<div class="fs-exam-meta-inputs">' +
              '<input type="text" class="input-field" id="fs-exam-title" value="' + escapeHtml(state.title) + '" placeholder="Tên bộ đề" style="min-width:210px;" />' +
              '<input type="text" class="input-field" id="fs-exam-source" value="' + escapeHtml(state.examSource) + '" placeholder="Nguồn đề" style="width:160px;" />' +
              '<input type="number" class="input-field" id="fs-exam-dur" value="' + state.examDuration + '" min="5" max="180" style="width:82px;" title="Thời gian (phút)" />' +
            '</div>'
          : "") +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-fs-save-qs"' + (!selectedCount ? " disabled" : "") + '>Lưu ' + selectedCount + ' câu hỏi</button>' +
      '</div>' +
      (state.questions.length
        ? '<div class="fs-items-stack">' + itemsHtml + '</div>'
        : '<div class="empty-module-box"><h3>Chưa phát hiện cấu trúc câu hỏi (Câu 1: ... A. ... B. ...)</h3><p>Nếu file của bạn là ảnh chụp đề thi hoặc PDF scan chưa có lớp chữ, hãy vào tab <strong>Văn bản &amp; OCR</strong> để chạy <strong>Quét OCR</strong>, hoặc dùng <strong>Xử lý sâu AI (Gemini)</strong> để đọc trực tiếp ảnh đề và tự động viết lời giải KaTeX!</p></div>');

    body.querySelectorAll("[data-q-dest]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quizDest = btn.dataset.qDest;
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });

    var tInp = body.querySelector("#fs-exam-title");
    if (tInp) tInp.addEventListener("input", function (e) { state.title = e.target.value; });
    var sInp = body.querySelector("#fs-exam-source");
    if (sInp) sInp.addEventListener("input", function (e) { state.examSource = e.target.value; });
    var dInp = body.querySelector("#fs-exam-dur");
    if (dInp) dInp.addEventListener("input", function (e) { state.examDuration = parseInt(e.target.value, 10) || 30; });

    body.querySelector("#btn-fs-save-qs").addEventListener("click", saveQuestionsAction);

    body.querySelectorAll("[data-q-sel]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        state.questions[parseInt(chk.dataset.qSel, 10)].selected = chk.checked;
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });
    body.querySelectorAll("[data-q-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.questions.splice(parseInt(btn.dataset.qDel, 10), 1);
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });
    body.querySelectorAll("[data-q-ans]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var parts = btn.dataset.qAns.split(":");
        var qIdx = parseInt(parts[0], 10);
        var oIdx = parseInt(parts[1], 10);
        state.questions[qIdx].answerIndex = oIdx;
        state.questions[qIdx].answerDetected = true;
        renderResultWorkspace(qs("fs-result-workspace"), activeSub);
      });
    });
    body.querySelectorAll("[data-q-sol]").forEach(function (ta) {
      ta.addEventListener("input", function () {
        state.questions[parseInt(ta.dataset.qSol, 10)].solution = ta.value;
      });
    });
  }

  global.StudyFileStudio = {
    init: init,
    render: render,
    openWithSubject: openWithSubject,
    openWithDocument: openWithDocument,
    renderRichDocumentPreview: renderRichDocumentPreview,
    mineFlashcardsFromContent: mineFlashcardsFromContent,
    mineQuestionsFromText: mineQuestionsFromText
  };
})(window);
