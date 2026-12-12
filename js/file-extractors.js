/**
 * Kingplace — Multi-Format Browser File Extractor
 * Extracts text, page images, and Table of Contents directly in-browser:
 *  - PDF (.pdf): lazy-loaded PDF.js (render crisp page blobs + line-aware text + PDF outline/TOC)
 *  - Word (.docx) & PowerPoint (.pptx): 100% offline zero-dependency ZIP/DecompressionStream + XML parser
 *  - Images (.png/.jpg/.jpeg/.webp/.bmp): multi-page ebook bundling + lazy on-demand Tesseract.js OCR
 *  - Text / Markdown / CSV / TSV / JSON (.txt/.md/.csv/.tsv/.json): instant UTF-8 decoding
 */
(function (global) {
  "use strict";

  var PDFJS_CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
  var PDFJS_WORKER_CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  var TESSERACT_CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";

  var pdfjsPromise = null;
  var tesseractPromise = null;

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing && existing.dataset.loaded === "1") {
        resolve();
        return;
      }
      var s = existing || document.createElement("script");
      s.src = src;
      s.async = true;
      s.crossOrigin = "anonymous";
      s.addEventListener("load", function () {
        s.dataset.loaded = "1";
        resolve();
      });
      s.addEventListener("error", function () {
        reject(new Error("Không tải được thư viện từ " + src + " (kiểm tra kết nối mạng)."));
      });
      if (!existing) document.head.appendChild(s);
    });
  }

  function ensurePdfJs() {
    if (global.pdfjsLib) return Promise.resolve(global.pdfjsLib);
    if (!pdfjsPromise) {
      pdfjsPromise = loadScriptOnce(PDFJS_CDN).then(function () {
        if (!global.pdfjsLib) {
          throw new Error("PDF.js không khả dụng sau khi tải.");
        }
        var isFileProto = !!(global.location && global.location.protocol === "file:");
        if (isFileProto) {
          // On file://, Web Workers are origin-restricted; pre-load worker script so PDF.js FakeWorker runs smoothly
          global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_CDN;
          return loadScriptOnce(PDFJS_WORKER_CDN).catch(function () {}).then(function () {
            return global.pdfjsLib;
          });
        }
        // On http(s):// (including localhost), wrap CDN worker in a same-origin Blob Worker to avoid cross-origin Worker errors
        try {
          var blob = new Blob(['importScripts("' + PDFJS_WORKER_CDN + '");'], { type: "application/javascript" });
          global.pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob);
        } catch (e) {
          global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_CDN;
        }
        return global.pdfjsLib;
      }).catch(function (err) {
        pdfjsPromise = null;
        throw err;
      });
    }
    return pdfjsPromise;
  }

  function ensureTesseract() {
    if (global.Tesseract) return Promise.resolve(global.Tesseract);
    if (!tesseractPromise) {
      tesseractPromise = loadScriptOnce(TESSERACT_CDN).then(function () {
        if (!global.Tesseract) {
          throw new Error("Tesseract OCR không khả dụng sau khi tải.");
        }
        return global.Tesseract;
      }).catch(function (err) {
        tesseractPromise = null;
        throw err;
      });
    }
    return tesseractPromise;
  }

  function getFileExt(name) {
    var m = String(name || "").toLowerCase().match(/\.([a-z0-9]+)$/);
    return m ? m[1] : "";
  }

  function classifyFile(file) {
    var ext = getFileExt(file.name);
    var mime = (file.type || "").toLowerCase();
    if (ext === "pdf" || mime === "application/pdf") return "pdf";
    if (ext === "docx" || mime.indexOf("wordprocessingml") !== -1) return "docx";
    if (ext === "pptx" || mime.indexOf("presentationml") !== -1) return "pptx";
    if (["png", "jpg", "jpeg", "webp", "bmp", "gif"].indexOf(ext) !== -1 || mime.indexOf("image/") === 0) return "image";
    if (["txt", "md", "markdown", "json", "csv", "tsv", "tex"].indexOf(ext) !== -1 || mime.indexOf("text/") === 0) return "text";
    return "unknown";
  }

  /* ========================================================================
     1. Zero-Dependency ZIP Reader (for .docx & .pptx — works 100% offline!)
     ======================================================================== */

  function inflateRaw(bytes) {
    if (typeof global.DecompressionStream === "undefined") {
      return Promise.reject(new Error("Trình duyệt không hỗ trợ DecompressionStream để giải nén DOCX/PPTX."));
    }
    var ds = new global.DecompressionStream("deflate-raw");
    var stream = new Response(new Blob([bytes]).stream().pipeThrough(ds));
    return stream.arrayBuffer().then(function (ab) {
      return new Uint8Array(ab);
    });
  }

  function readZipEntries(arrayBuffer) {
    var bytes = new Uint8Array(arrayBuffer);
    var view = new DataView(arrayBuffer);
    var len = bytes.length;

    // Locate End of Central Directory (signature 0x06054b50)
    var eocdOffset = -1;
    var minSearch = Math.max(0, len - 65557);
    for (var i = len - 22; i >= minSearch; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) {
      return Promise.reject(new Error("File không đúng cấu trúc ZIP / Office Open XML (.docx/.pptx)."));
    }

    var totalEntries = view.getUint16(eocdOffset + 10, true);
    var cdOffset = view.getUint32(eocdOffset + 16, true);
    var decoder = new TextDecoder("utf-8");

    var entries = {};
    var cursor = cdOffset;
    var tasks = [];

    for (var idx = 0; idx < totalEntries; idx++) {
      if (cursor + 46 > len || view.getUint32(cursor, true) !== 0x02014b50) break;
      var method = view.getUint16(cursor + 10, true);
      var compSize = view.getUint32(cursor + 20, true);
      var nameLen = view.getUint16(cursor + 28, true);
      var extraLen = view.getUint16(cursor + 30, true);
      var commentLen = view.getUint16(cursor + 32, true);
      var localOffset = view.getUint32(cursor + 42, true);

      var entryName = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLen));
      cursor += 46 + nameLen + extraLen + commentLen;

      // Only unpack XML text entries we actually care about
      if (!/\.xml$/i.test(entryName)) continue;

      (function (name, mtd, cSize, locOff) {
        if (locOff + 30 > len || view.getUint32(locOff, true) !== 0x04034b50) return;
        var lNameLen = view.getUint16(locOff + 26, true);
        var lExtraLen = view.getUint16(locOff + 28, true);
        var dataStart = locOff + 30 + lNameLen + lExtraLen;
        var slice = bytes.subarray(dataStart, dataStart + cSize);

        if (mtd === 0) {
          entries[name] = decoder.decode(slice);
        } else if (mtd === 8) {
          tasks.push(
            inflateRaw(slice).then(function (raw) {
              entries[name] = decoder.decode(raw);
            })
          );
        }
      })(entryName, method, compSize, localOffset);
    }

    return Promise.all(tasks).then(function () {
      return entries;
    });
  }

  /* ========================================================================
     2. DOCX & PPTX XML Content Extractors
     ======================================================================== */

  function extractDocx(file, onProgress) {
    if (onProgress) onProgress({ stage: "Đang giải nén tài liệu Word (.docx)...", pct: 25 });
    return file.arrayBuffer().then(readZipEntries).then(function (entries) {
      var xmlStr = entries["word/document.xml"];
      if (!xmlStr) throw new Error("Không tìm thấy word/document.xml trong file Word.");
      if (onProgress) onProgress({ stage: "Đang trích xuất nội dung & cấu trúc mục lục...", pct: 70 });

      var parser = new DOMParser();
      var xml = parser.parseFromString(xmlStr, "application/xml");
      var lines = [];
      var toc = [];

      // Walk paragraphs in document order (handles both normal text and table cells)
      var paragraphs = xml.getElementsByTagNameNS("*", "p");
      for (var i = 0; i < paragraphs.length; i++) {
        var p = paragraphs[i];
        var texts = [];
        var tNodes = p.getElementsByTagNameNS("*", "t");
        for (var j = 0; j < tNodes.length; j++) {
          texts.push(tNodes[j].textContent || "");
        }
        var line = texts.join("").replace(/\s+/g, " ").trim();
        if (!line) continue;

        // Detect Heading style
        var styleNode = p.getElementsByTagNameNS("*", "pStyle")[0];
        var styleVal = styleNode ? (styleNode.getAttribute("w:val") || styleNode.getAttribute("val") || "") : "";
        if (/Heading1|Title|Heading\s*1/i.test(styleVal)) {
          lines.push("\n# " + line);
          toc.push({ title: line, page: 1, level: 1 });
        } else if (/Heading2|Heading3|Subtitle/i.test(styleVal)) {
          lines.push("\n## " + line);
          toc.push({ title: line, page: 1, level: 2 });
        } else {
          lines.push(line);
        }
      }

      if (onProgress) onProgress({ stage: "Hoàn tất trích xuất Word", pct: 100 });
      var fullText = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
      return {
        kind: "docx",
        title: file.name.replace(/\.docx$/i, ""),
        text: fullText,
        pagesText: [fullText],
        pageBlobs: [],
        toc: toc,
        pageCount: 1
      };
    });
  }

  function extractPptx(file, onProgress) {
    if (onProgress) onProgress({ stage: "Đang giải nén bài giảng PowerPoint (.pptx)...", pct: 25 });
    return file.arrayBuffer().then(readZipEntries).then(function (entries) {
      var slideKeys = Object.keys(entries)
        .filter(function (k) { return /^ppt\/slides\/slide\d+\.xml$/i.test(k); })
        .sort(function (a, b) {
          var na = parseInt((a.match(/slide(\d+)\.xml/i) || [0, 0])[1], 10);
          var nb = parseInt((b.match(/slide(\d+)\.xml/i) || [0, 0])[1], 10);
          return na - nb;
        });

      if (!slideKeys.length) throw new Error("Không tìm thấy slide nào trong file PowerPoint.");
      if (onProgress) onProgress({ stage: "Đang đọc " + slideKeys.length + " slide...", pct: 65 });

      var parser = new DOMParser();
      var pagesText = [];
      var toc = [];

      slideKeys.forEach(function (key, idx) {
        var xml = parser.parseFromString(entries[key], "application/xml");
        var pNodes = xml.getElementsByTagNameNS("*", "p");
        var slideLines = [];
        for (var i = 0; i < pNodes.length; i++) {
          var tNodes = pNodes[i].getElementsByTagNameNS("*", "t");
          var buf = [];
          for (var j = 0; j < tNodes.length; j++) buf.push(tNodes[j].textContent || "");
          var l = buf.join("").replace(/\s+/g, " ").trim();
          if (l) slideLines.push(l);
        }
        var slideText = slideLines.join("\n");
        pagesText.push(slideText);
        if (slideLines.length) {
          var heading = slideLines[0].slice(0, 72);
          if (!toc.length || toc[toc.length - 1].title !== heading) {
            toc.push({ title: heading, page: idx + 1, level: 1 });
          }
        }
      });

      if (onProgress) onProgress({ stage: "Hoàn tất trích xuất PowerPoint", pct: 100 });
      var fullText = pagesText
        .map(function (txt, idx) {
          return "=== Slide " + (idx + 1) + " ===\n" + txt;
        })
        .join("\n\n");

      return {
        kind: "pptx",
        title: file.name.replace(/\.pptx$/i, ""),
        text: fullText,
        pagesText: pagesText,
        pageBlobs: [],
        toc: toc.slice(0, 30),
        pageCount: slideKeys.length
      };
    });
  }

  /* ========================================================================
     3. PDF Extractor (Text + Watermark Filter + Outline TOC + Crisp Page Blobs)
     ======================================================================== */

  function reconstructPdfPageLines(textContent) {
    var items = (textContent && textContent.items) || [];
    if (!items.length) return [];

    // Collect items with geometric coordinates
    var positioned = items
      .filter(function (it) { return it.str && it.str.trim(); })
      .map(function (it) {
        var tr = it.transform || [1, 0, 0, 1, 0, 0];
        return {
          str: it.str,
          x: tr[4],
          y: tr[5],
          h: Math.abs(tr[3]) || Math.abs(tr[0]) || 12
        };
      });

    // Sort top-to-bottom (higher y first in PDF coordinate space), then left-to-right
    positioned.sort(function (a, b) {
      if (Math.abs(a.y - b.y) > Math.min(a.h, b.h) * 0.45) {
        return b.y - a.y;
      }
      return a.x - b.x;
    });

    // Group into lines
    var lines = [];
    positioned.forEach(function (it) {
      var lastLine = lines.length ? lines[lines.length - 1] : null;
      if (lastLine && Math.abs(lastLine.y - it.y) <= Math.max(lastLine.h, it.h) * 0.55) {
        lastLine.items.push(it);
      } else {
        lines.push({ y: it.y, h: it.h, items: [it] });
      }
    });

    return lines.map(function (ln) {
      ln.items.sort(function (a, b) { return a.x - b.x; });
      return ln.items.map(function (x) { return x.str; }).join(" ").replace(/\s+/g, " ").trim();
    }).filter(Boolean);
  }

  /**
   * Filters repeating watermarks / footers (e.g. "SEE-HUST" or standalone slide numbers)
   * appearing on >= 40% of pages so extracted text stays super clean.
   */
  function cleanRepeatingPageNoise(pagesLines) {
    if (pagesLines.length < 4) {
      return pagesLines.map(function (lns) { return lns.join("\n"); });
    }
    var freq = {};
    pagesLines.forEach(function (lns) {
      var seenOnPage = {};
      lns.forEach(function (line) {
        var key = line.trim().toLowerCase();
        if (key && key.length <= 45 && !seenOnPage[key]) {
          seenOnPage[key] = true;
          freq[key] = (freq[key] || 0) + 1;
        }
      });
    });

    var threshold = Math.max(3, Math.floor(pagesLines.length * 0.42));
    return pagesLines.map(function (lns) {
      return lns
        .filter(function (line) {
          var trimmed = line.trim();
          if (/^\d{1,3}$/.test(trimmed)) return false; // orphan page number
          var key = trimmed.toLowerCase();
          if (freq[key] >= threshold) return false;
          return true;
        })
        .join("\n");
    });
  }

  function extractPdf(file, options, onProgress) {
    options = options || {};
    var renderImages = options.renderImages !== false;
    var targetWidth = options.targetWidth || 1360;

    if (onProgress) onProgress({ stage: "Đang tải bộ đọc PDF.js...", pct: 5 });

    return ensurePdfJs().then(function (pdfjsLib) {
      return file.arrayBuffer().then(function (ab) {
        var loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(ab),
          useSystemFonts: true
        });
        return loadingTask.promise;
      });
    }).then(function (pdfDoc) {
      var totalPages = pdfDoc.numPages;
      var pagesLines = [];
      var pageBlobs = [];
      var toc = [];

      // Try native PDF bookmark outline first
      var outlinePromise = pdfDoc.getOutline().then(function (outline) {
        if (!Array.isArray(outline) || !outline.length) return [];
        var flat = [];
        function walk(items, lvl) {
          items.forEach(function (item) {
            if (item && item.title) {
              flat.push({ title: item.title.trim(), dest: item.dest, level: lvl });
            }
            if (item && Array.isArray(item.items) && item.items.length) {
              walk(item.items, Math.min(2, lvl + 1));
            }
          });
        }
        walk(outline, 1);

        var resolved = [];
        var chain = Promise.resolve();
        flat.slice(0, 40).forEach(function (entry) {
          chain = chain.then(function () {
            if (!entry.dest) return;
            var destProm = typeof entry.dest === "string"
              ? pdfDoc.getDestination(entry.dest)
              : Promise.resolve(entry.dest);
            return destProm.then(function (d) {
              if (!Array.isArray(d) || !d[0]) return;
              return pdfDoc.getPageIndex(d[0]).then(function (pIdx) {
                resolved.push({ title: entry.title, page: pIdx + 1, level: entry.level });
              });
            }).catch(function () {});
          });
        });
        return chain.then(function () { return resolved; });
      }).catch(function () { return []; });

      return outlinePromise.then(function (nativeToc) {
        toc = nativeToc;

        var limitPages = options.maxPages ? Math.min(totalPages, options.maxPages) : totalPages;
        var canvas = renderImages ? document.createElement("canvas") : null;
        var ctx = canvas ? canvas.getContext("2d") : null;
        var seq = Promise.resolve();

        for (var p = 1; p <= limitPages; p++) {
          (function (pageNum) {
            seq = seq.then(function () {
              var pct = 10 + Math.round((pageNum / limitPages) * 86);
              if (onProgress) {
                onProgress({
                  stage: (renderImages ? "Đang dựng trang Ebook " : "Đang đọc nội dung PDF: trang ") + pageNum + " / " + limitPages + "...",
                  pct: pct
                });
              }

              return pdfDoc.getPage(pageNum).then(function (page) {
                var textProm = page.getTextContent().then(function (tc) {
                  var lns = reconstructPdfPageLines(tc);
                  pagesLines.push(lns);
                }).catch(function () {
                  pagesLines.push([]);
                });

                var imgProm = Promise.resolve();
                if (renderImages) {
                  var baseVp = page.getViewport({ scale: 1 });
                  var scale = Math.min(2.2, Math.max(1.2, targetWidth / Math.max(1, baseVp.width)));
                  var vp = page.getViewport({ scale: scale });
                  canvas.width = Math.round(vp.width);
                  canvas.height = Math.round(vp.height);
                  ctx.fillStyle = "#ffffff";
                  ctx.fillRect(0, 0, canvas.width, canvas.height);

                  imgProm = page.render({ canvasContext: ctx, viewport: vp }).promise.then(function () {
                    return new Promise(function (res) {
                      canvas.toBlob(function (blob) {
                        pageBlobs.push(blob);
                        res();
                      }, "image/png");
                    });
                  });
                }

                return Promise.all([textProm, imgProm]).then(function () {
                  if (page.cleanup) page.cleanup();
                });
              });
            });
          })(p);
        }

        return seq.then(function () {
          var cleanedPages = cleanRepeatingPageNoise(pagesLines);

          // Auto-generate heuristic TOC from unique slide/section titles if PDF had no native outline
          if (!toc.length) {
            var lastTitle = "";
            cleanedPages.forEach(function (pTxt, idx) {
              var firstLine = (pTxt.split("\n")[0] || "").trim();
              if (firstLine && firstLine.length >= 4 && firstLine.length <= 75 && firstLine !== lastTitle) {
                if (idx === 0 || /^(chương|phần|bài|mục lục|nội dung|ứng dụng|định nghĩa|phân loại|tổng kết|mở đầu)/i.test(firstLine) || firstLine === firstLine.toUpperCase()) {
                  toc.push({ title: firstLine, page: idx + 1, level: 1 });
                  lastTitle = firstLine;
                }
              }
            });
            if (!toc.length) {
              toc.push({ title: "Trang đầu", page: 1, level: 1 });
            } else if (toc.length > 24) {
              toc = toc.slice(0, 24);
            }
          }

          var nonEmptyCount = cleanedPages.filter(function (s) { return s.trim().length > 15; }).length;
          var isScannedPdf = limitPages > 0 && nonEmptyCount / limitPages < 0.25;
          var fullText = cleanedPages
            .map(function (txt, idx) {
              return txt.trim() ? "--- Trang " + (idx + 1) + " ---\n" + txt : "";
            })
            .filter(Boolean)
            .join("\n\n");

          if (onProgress) onProgress({ stage: "Hoàn tất trích xuất PDF (" + limitPages + " trang)", pct: 100 });

          return {
            kind: "pdf",
            title: file.name.replace(/\.pdf$/i, ""),
            text: fullText,
            pagesText: cleanedPages,
            pageBlobs: pageBlobs,
            toc: toc,
            pageCount: totalPages,
            renderedPages: pageBlobs.length,
            isScannedPdf: isScannedPdf
          };
        });
      });
    });
  }

  /* ========================================================================
     4. Plain Text / Markdown / CSV / JSON Extractor
     ======================================================================== */

  function extractTextFile(file, onProgress) {
    if (onProgress) onProgress({ stage: "Đang đọc tệp văn bản...", pct: 50 });
    return file.text().then(function (txt) {
      if (onProgress) onProgress({ stage: "Hoàn tất đọc văn bản", pct: 100 });
      var clean = String(txt || "").replace(/^\uFEFF/, "").trim();
      return {
        kind: "text",
        ext: getFileExt(file.name),
        title: file.name.replace(/\.[a-z0-9]+$/i, ""),
        text: clean,
        pagesText: [clean],
        pageBlobs: [],
        toc: [],
        pageCount: 1
      };
    });
  }

  /* ========================================================================
     5. Images Batch + On-Demand OCR (Tesseract.js Vietnamese + English)
     ======================================================================== */

  function naturalSortFiles(files) {
    return Array.from(files).sort(function (a, b) {
      var na = a.name.replace(/\d+/g, function (d) { return d.padStart(10, "0"); });
      var nb = b.name.replace(/\d+/g, function (d) { return d.padStart(10, "0"); });
      return na.localeCompare(nb);
    });
  }

  function extractImageBatch(imageFiles, onProgress) {
    var sorted = naturalSortFiles(imageFiles);
    if (onProgress) onProgress({ stage: "Đang chuẩn bị " + sorted.length + " trang ảnh...", pct: 60 });
    var baseTitle = sorted.length === 1
      ? sorted[0].name.replace(/\.[a-z0-9]+$/i, "")
      : "Bộ ảnh tài liệu (" + sorted.length + " trang)";
    if (onProgress) onProgress({ stage: "Đã sẵn sàng " + sorted.length + " ảnh (hỗ trợ OCR & Ebook)", pct: 100 });
    return Promise.resolve({
      kind: "image",
      title: baseTitle,
      text: "",
      pagesText: sorted.map(function () { return ""; }),
      pageBlobs: sorted,
      toc: [{ title: "Trang đầu", page: 1, level: 1 }],
      pageCount: sorted.length,
      isScannedPdf: true
    });
  }

  function runOcrOnBlobs(blobs, lang, onProgress) {
    if (!blobs || !blobs.length) return Promise.resolve({ text: "", pagesText: [] });
    var language = lang || "vie+eng";
    if (onProgress) onProgress({ stage: "Đang tải bộ nhận diện chữ OCR (Tesseract.js)...", pct: 5 });

    return ensureTesseract().then(function (Tesseract) {
      var pagesText = [];
      var seq = Promise.resolve();
      var total = blobs.length;

      blobs.forEach(function (blob, idx) {
        seq = seq.then(function () {
          return Tesseract.recognize(blob, language, {
            logger: function (m) {
              if (m && m.status === "recognizing text" && onProgress) {
                var subPct = Math.round(((idx + (m.progress || 0)) / total) * 100);
                onProgress({
                  stage: "Đang quét OCR trang " + (idx + 1) + " / " + total + " (" + Math.round((m.progress || 0) * 100) + "%)...",
                  pct: Math.max(8, subPct)
                });
              }
            }
          }).then(function (res) {
            var txt = (res && res.data && res.data.text ? res.data.text : "").trim();
            pagesText.push(txt);
          });
        });
      });

      return seq.then(function () {
        var full = pagesText
          .map(function (t, i) { return t ? "--- Trang " + (i + 1) + " ---\n" + t : ""; })
          .filter(Boolean)
          .join("\n\n");
        if (onProgress) onProgress({ stage: "Hoàn tất nhận diện chữ OCR (" + total + " trang)", pct: 100 });
        return { text: full, pagesText: pagesText };
      });
    });
  }

  /* ========================================================================
     Public Dispatch Helper
     ======================================================================== */

  function extractFile(file, options, onProgress) {
    var kind = classifyFile(file);
    if (kind === "pdf") return extractPdf(file, options, onProgress);
    if (kind === "docx") return extractDocx(file, onProgress);
    if (kind === "pptx") return extractPptx(file, onProgress);
    if (kind === "text") return extractTextFile(file, onProgress);
    if (kind === "image") return extractImageBatch([file], onProgress);
    return Promise.reject(new Error("Định dạng file chưa hỗ trợ: " + file.name));
  }

  global.StudyFileExtractors = {
    classifyFile: classifyFile,
    getFileExt: getFileExt,
    naturalSortFiles: naturalSortFiles,
    extractFile: extractFile,
    extractImageBatch: extractImageBatch,
    runOcrOnBlobs: runOcrOnBlobs
  };
})(window);
