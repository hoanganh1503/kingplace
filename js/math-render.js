/**
 * StudyHub — Textbook-Grade Mathematical Typesetting (KaTeX + Smart Auto-LaTeX + Offline Fallback)
 */
(function (global) {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Converts user-friendly plain formulas (e.g. "C_phẳng = εε₀S / d") into clean LaTeX.
   * Leaves already-written LaTeX commands intact.
   */
  function normalizeToLatex(input) {
    var s = String(input || "").trim();
    if (!s) return "";

    // Strip wrapping $ or $$ if user pasted them into formula box
    s = s.replace(/^\$\$?/, "").replace(/\$\$?$/, "").trim();

    // If it already contains explicit LaTeX commands, do light Unicode cleanup only
    var hasLatex = /\\(frac|dfrac|vec|oint|int|sum|sqrt|text|cdot|ln|sin|cos|tan|varepsilon|mu|pi|Phi|Delta|nabla|infty|left|right)/.test(s);

    // Replace Unicode combining vector arrow X⃗ -> \vec{X}
    s = s.replace(/([A-Za-z0-9]+)\u20D7/g, "\\vec{$1}");

    // Common Unicode math symbols -> LaTeX
    var replacements = [
      [/ε₀/g, "\\varepsilon_0"],
      [/μ₀/g, "\\mu_0"],
      [/ε/g, "\\varepsilon"],
      [/μ/g, "\\mu"],
      [/π/g, "\\pi"],
      [/λ/g, "\\lambda"],
      [/σ/g, "\\sigma"],
      [/ρ/g, "\\rho"],
      [/τ/g, "\\tau"],
      [/θ/g, "\\theta"],
      [/φ/g, "\\varphi"],
      [/Φ/g, "\\Phi"],
      [/Δ/g, "\\Delta"],
      [/ω/g, "\\omega"],
      [/Ω/g, "\\Omega"],
      [/∞/g, "\\infty"],
      [/∮/g, "\\oint "],
      [/∫/g, "\\int "],
      [/∑/g, "\\sum "],
      [/∇/g, "\\nabla "],
      [/·/g, " \\cdot "],
      [/×/g, " \\times "],
      [/±/g, " \\pm "],
      [/≠/g, " \\neq "],
      [/≤/g, " \\le "],
      [/≥/g, " \\ge "],
      [/≈/g, " \\approx "],
      [/⊥/g, " \\perp "],
      [/→/g, " \\to "],
      [/−/g, "-"],
      [/½/g, "\\frac{1}{2}"],
      [/⁻¹/g, "^{-1}"],
      [/⁻²/g, "^{-2}"],
      [/²/g, "^2"],
      [/³/g, "^3"],
      [/₀/g, "_0"],
      [/₁/g, "_1"],
      [/₂/g, "_2"],
      [/₃/g, "_3"],
      [/₄/g, "_4"],
      [/ᵢ/g, "_i"],
      [/ₖ/g, "_k"],
      [/ₑ/g, "_e"],
      [/ₚ/g, "_p"]
    ];

    replacements.forEach(function (pair) {
      s = s.replace(pair[0], pair[1]);
    });

    if (!hasLatex) {
      // Convert Vietnamese/multi-letter subscripts like C_phẳng, B_thẳng, E_tc -> C_{\text{phẳng}}
      s = s.replace(/([A-Za-z])_([A-Za-zÀ-ỹ]{2,})/g, "$1_{\\text{$2}}");
      // Convert simple standalone fractions around " / " (e.g. "A = B / C" -> "A = \dfrac{B}{C}")
      s = s.replace(/([^=;,]+?)\s+\/\s+([^=;,]+)/g, function (match, num, den) {
        var cleanNum = num.trim().replace(/^\((.+)\)$/, "$1");
        var cleanDen = den.trim().replace(/^\((.+)\)$/, "$1");
        return "\\dfrac{" + cleanNum + "}{" + cleanDen + "}";
      });
      // Replace ln(...) with \ln(...)
      s = s.replace(/\bln\s*\(/g, "\\ln(");
      s = s.replace(/\bsin\s*\(/g, "\\sin(");
      s = s.replace(/\bcos\s*\(/g, "\\cos(");
    }

    return s;
  }

  /**
   * Graceful offline HTML renderer if KaTeX CDN is unavailable
   */
  function fallbackRenderLatex(latex) {
    var html = escapeHtml(latex)
      .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="fb-frac"><span class="fb-num">$1</span><span class="fb-den">$2</span></span>')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="fb-frac"><span class="fb-num">$1</span><span class="fb-den">$2</span></span>')
      .replace(/\\vec\{([^{}]+)\}/g, '<span class="math-vec">$1</span>')
      .replace(/\\text\{([^{}]+)\}/g, '<span class="fb-text">$1</span>')
      .replace(/\\varepsilon/g, "ε")
      .replace(/\\mu/g, "μ")
      .replace(/\\pi/g, "π")
      .replace(/\\lambda/g, "λ")
      .replace(/\\sigma/g, "σ")
      .replace(/\\rho/g, "ρ")
      .replace(/\\theta/g, "θ")
      .replace(/\\Phi/g, "Φ")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\omega/g, "ω")
      .replace(/\\Omega/g, "Ω")
      .replace(/\\infty/g, "∞")
      .replace(/\\oint/g, "∮")
      .replace(/\\int/g, "∫")
      .replace(/\\sum/g, "∑")
      .replace(/\\nabla/g, "∇")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\neq/g, "≠")
      .replace(/\\approx/g, "≈")
      .replace(/\\perp/g, "⊥")
      .replace(/\\to/g, "→")
      .replace(/\\ln/g, "ln")
      .replace(/\\cos/g, "cos")
      .replace(/\\sin/g, "sin")
      .replace(/\\left|\\right|\\,|\\;|\\quad/g, " ")
      .replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>")
      .replace(/_([A-Za-z0-9])/g, "<sub>$1</sub>")
      .replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>")
      .replace(/\^([A-Za-z0-9])/g, "<sup>$1</sup>");
    return '<span class="fb-math">' + html + "</span>";
  }

  function renderLatexString(latex, displayMode) {
    if (!latex) return "";
    if (global.katex && typeof global.katex.renderToString === "function") {
      try {
        return global.katex.renderToString(latex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        });
      } catch (e) {
        return fallbackRenderLatex(latex);
      }
    }
    return fallbackRenderLatex(latex);
  }

  /**
   * Renders a multi-line formula block (e.g. Flashcard back formula area or mini-card).
   */
  function renderFormulaBlock(raw, isMini) {
    var text = String(raw || "").trim();
    if (!text) return "";

    var lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var htmlLines = lines.map(function (line) {
      var latex = normalizeToLatex(line);
      return '<div class="formula-row' + (isMini ? " is-mini" : "") + '">' +
        renderLatexString(latex, !isMini) +
      '</div>';
    });

    return '<div class="formula-stack' + (isMini ? " is-mini" : "") + '">' + htmlLines.join("") + "</div>";
  }

  /**
   * Renders prose containing inline $...$ LaTeX expressions (and legacy X⃗ arrows).
   */
  function renderInlineText(raw) {
    var text = String(raw || "");
    if (!text) return "";

    // Split on $...$ segments
    var parts = text.split(/(\$[^$\n]+\$)/g);
    return parts
      .map(function (part) {
        if (part.length >= 2 && part.charAt(0) === "$" && part.charAt(part.length - 1) === "$") {
          var inner = part.slice(1, -1).trim();
          return '<span class="inline-math">' + renderLatexString(normalizeToLatex(inner), false) + "</span>";
        }
        return escapeHtml(part).replace(/([A-Za-z0-9]+)\u20D7/g, '<span class="math-vec">$1</span>');
      })
      .join("");
  }

  /**
   * Renders rich step-by-step solution text supporting $$...$$ display math, $...$ inline math,
   * **bold**, *italic*, and newlines cleanly.
   */
  function renderRichMathHtml(raw) {
    var text = String(raw || "");
    if (!text) return "";

    var blocks = text.split(/(\$\$[\s\S]+?\$\$)/g);
    return blocks
      .map(function (blk) {
        if (blk.length >= 4 && blk.slice(0, 2) === "$$" && blk.slice(-2) === "$$") {
          var expr = blk.slice(2, -2).trim();
          return '<div class="solution-display-math">' + renderLatexString(normalizeToLatex(expr), true) + "</div>";
        }
        // Inline $...$ segments within prose lines
        var lines = blk.split(/\r?\n/);
        return lines
          .map(function (line) {
            var trimmed = line.trim();
            if (!trimmed) return "";
            var mathTokens = [];
            var tokenized = trimmed.replace(/\$[^$\n]+\$/g, function (match) {
              var idx = mathTokens.length;
              mathTokens.push(
                '<span class="inline-math">' +
                  renderLatexString(normalizeToLatex(match.slice(1, -1).trim()), false) +
                "</span>"
              );
              return "\uE000MATH" + idx + "\uE001";
            });
            var safe = escapeHtml(tokenized)
              .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
              .replace(/\*([^*]+)\*/g, "<em>$1</em>")
              .replace(/([A-Za-z0-9]+)\u20D7/g, '<span class="math-vec">$1</span>');
            var lineHtml = safe.replace(/\uE000MATH(\d+)\uE001/g, function (_, idx) {
              return mathTokens[Number(idx)] || "";
            });
            return '<div class="solution-line">' + lineHtml + "</div>";
          })
          .join("");
      })
      .join("");
  }

  global.StudyMath = {
    renderFormulaBlock: renderFormulaBlock,
    renderInlineText: renderInlineText,
    renderRichMathHtml: renderRichMathHtml,
    normalizeToLatex: normalizeToLatex
  };
})(window);
