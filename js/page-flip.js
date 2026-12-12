/**
 * StudyHub / Kingplace — Realistic 60fps Diagonal Corner-Curl Page-Flip Engine
 * Supports:
 *  - Smooth automatic diagonal corner-curl turn on click / arrow / keyboard
 *  - Interactive corner-drag page turning with real physical spine constraints
 *  - Subtle inviting corner-peek on hover near outer corners
 *  - Realistic moving fold highlight, paper curvature sheen, and cast drop shadows
 *  - Fast multi-click rapid page turning
 */
(function (global) {
  "use strict";

  function clipPolygonHalfPlane(poly, mx, my, nx, ny, keepPositive) {
    if (!poly.length) return [];
    var out = [];
    for (var i = 0; i < poly.length; i++) {
      var a = poly[i];
      var b = poly[(i + 1) % poly.length];
      var da = (a.x - mx) * nx + (a.y - my) * ny;
      var db = (b.x - mx) * nx + (b.y - my) * ny;
      var inA = keepPositive ? da >= 0 : da <= 0;
      var inB = keepPositive ? db >= 0 : db <= 0;

      if (inA) out.push(a);
      if (inA !== inB) {
        var denom = da - db;
        var t = Math.abs(denom) > 1e-6 ? da / denom : 0.5;
        out.push({
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t
        });
      }
    }
    return out;
  }

  function reflectPoint(x, y, mx, my, nx, ny) {
    var d = (x - mx) * nx + (y - my) * ny;
    return {
      x: x - 2 * d * nx,
      y: y - 2 * d * ny
    };
  }

  /**
   * Constrains dragged/animated corner point P so paper stays physically attached to the center spine.
   */
  function constrainPoint(px, py, W, H, cornerY) {
    var sx = W;
    var sy = cornerY;
    var dx = px - sx;
    var dy = py - sy;
    var dist = Math.hypot(dx, dy);
    if (dist > W && dist > 1e-5) {
      px = sx + (dx / dist) * W;
      py = sy + (dy / dist) * W;
    }

    var oSy = cornerY === H ? 0 : H;
    var odx = px - sx;
    var ody = py - oSy;
    var maxDiag = Math.hypot(W, H);
    var odist = Math.hypot(odx, ody);
    if (odist > maxDiag && odist > 1e-5) {
      px = sx + (odx / odist) * maxDiag;
      py = oSy + (ody / odist) * maxDiag;
    }

    return { x: px, y: py };
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  var PAD_Y = 80;

  /**
   * Draws one frame of a realistic diagonal page curl onto a 2D Canvas covering the 2-page spread [0..2W, -PAD_Y..H+PAD_Y].
   */
  function drawCurlFrame(ctx, opts) {
    var W = opts.pageW;
    var H = opts.pageH;
    var dir = opts.direction; // "next" (right->left) | "prev" (left->right)
    var cornerY = opts.cornerY; // H (bottom) or 0 (top)
    var cx = dir === "next" ? 2 * W : 0;
    var cy = cornerY;

    var constrained = constrainPoint(opts.px, opts.py, W, H, cornerY);
    var px = constrained.x;
    var py = constrained.y;

    ctx.clearRect(0, -PAD_Y, 2 * W, H + 2 * PAD_Y);

    var vx = cx - px;
    var vy = cy - py;
    var dist = Math.hypot(vx, vy);
    if (dist < 2) return;

    var nx = vx / dist;
    var ny = vy / dist;
    var mx = (cx + px) * 0.5;
    var my = (cy + py) * 0.5;

    var pageRect = dir === "next"
      ? [
          { x: W, y: 0 },
          { x: 2 * W, y: 0 },
          { x: 2 * W, y: H },
          { x: W, y: H }
        ]
      : [
          { x: 0, y: 0 },
          { x: W, y: 0 },
          { x: W, y: H },
          { x: 0, y: H }
        ];

    // Region on turning side that has been lifted up (reveals new page underneath)
    var liftedPoly = clipPolygonHalfPlane(pageRect, mx, my, nx, ny, true);
    if (liftedPoly.length < 3) return;

    // Reflected polygon = the curled back face of the turning sheet
    var flapPoly = liftedPoly.map(function (pt) {
      return reflectPoint(pt.x, pt.y, mx, my, nx, ny);
    });

    var progress = Math.min(1, dist / (2 * W));
    var filterStr = opts.filter || "none";

    // 1. Draw revealed page underneath in the lifted area
    ctx.save();
    tracePoly(ctx, liftedPoly);
    ctx.clip();

    if (opts.revealedImg && opts.revealedImg.complete && opts.revealedImg.naturalWidth > 0) {
      ctx.save();
      ctx.filter = filterStr;
      ctx.drawImage(opts.revealedImg, dir === "next" ? W : 0, 0, W, H);
      ctx.restore();
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(dir === "next" ? W : 0, 0, W, H);
    }

    // Center spine shadow on the revealed page
    var spineShadowW = 44;
    if (dir === "next") {
      var sgR = ctx.createLinearGradient(W, 0, W + spineShadowW, 0);
      sgR.addColorStop(0, "rgba(15, 23, 42, 0.18)");
      sgR.addColorStop(0.3, "rgba(15, 23, 42, 0.06)");
      sgR.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = sgR;
      ctx.fillRect(W, 0, spineShadowW, H);
    } else {
      var sgL = ctx.createLinearGradient(W, 0, W - spineShadowW, 0);
      sgL.addColorStop(0, "rgba(15, 23, 42, 0.22)");
      sgL.addColorStop(0.3, "rgba(15, 23, 42, 0.08)");
      sgL.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = sgL;
      ctx.fillRect(W - spineShadowW, 0, spineShadowW, H);
    }

    // Cast shadow from the lifting sheet onto the newly revealed page underneath
    var underShadowLen = Math.min(95, Math.max(22, dist * 0.24));
    var underAlpha = Math.min(0.32, 0.08 + progress * 0.24) * (1 - Math.max(0, (progress - 0.82) / 0.18));
    var gUnder = ctx.createLinearGradient(mx, my, mx + nx * underShadowLen, my + ny * underShadowLen);
    gUnder.addColorStop(0, "rgba(15, 23, 42, " + underAlpha.toFixed(3) + ")");
    gUnder.addColorStop(0.42, "rgba(15, 23, 42, " + (underAlpha * 0.34).toFixed(3) + ")");
    gUnder.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = gUnder;
    ctx.fillRect(0, 0, 2 * W, H);
    ctx.restore();

    // 2. Soft outer drop shadow beneath the folded flap on the opposite page
    ctx.save();
    tracePoly(ctx, flapPoly);
    var dropAlpha = 0.22 * Math.sin(Math.min(1, progress) * Math.PI);
    ctx.shadowColor = "rgba(15, 23, 42, " + Math.max(0.06, dropAlpha).toFixed(3) + ")";
    ctx.shadowBlur = 18 + progress * 16;
    ctx.shadowOffsetX = dir === "next" ? -6 : 6;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
    ctx.fill();
    ctx.restore();

    // 3. Draw the curled back face of the turning page with exact reflection matrix
    ctx.save();
    tracePoly(ctx, flapPoly);
    ctx.clip();

    // Affine transform mapping backImg local (u, v) in [0..W, 0..H] onto the reflected flap:
    //   dir === "next": (u, v) -> right-page back (2W - u, v) -> reflect across (M, n)
    //   dir === "prev": (u, v) -> left-page back  (W - u, v)  -> reflect across (M, n)
    var baseX = dir === "next" ? 2 * W : W;
    var oRef = reflectPoint(baseX, 0, mx, my, nx, ny);
    var a = 2 * nx * nx - 1;
    var b = 2 * nx * ny;
    var c = -2 * nx * ny;
    var d = 1 - 2 * ny * ny;

    ctx.save();
    ctx.transform(a, b, c, d, oRef.x, oRef.y);
    if (opts.backImg && opts.backImg.complete && opts.backImg.naturalWidth > 0) {
      ctx.filter = filterStr;
      ctx.drawImage(opts.backImg, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#faf9f5";
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();

    // Realistic cylindrical paper highlight + fold-crease shadow along the bending spine
    var sheenLen = Math.min(115, Math.max(28, dist * 0.28));
    var sheenIntensity = Math.sin(Math.min(1, Math.max(0.08, progress)) * Math.PI);
    var gFlap = ctx.createLinearGradient(mx, my, mx - nx * sheenLen, my - ny * sheenLen);
    gFlap.addColorStop(0, "rgba(15, 23, 42, " + (0.18 * sheenIntensity + 0.04).toFixed(3) + ")");
    gFlap.addColorStop(0.14, "rgba(255, 255, 255, " + (0.45 * sheenIntensity).toFixed(3) + ")");
    gFlap.addColorStop(0.36, "rgba(15, 23, 42, " + (0.09 * sheenIntensity).toFixed(3) + ")");
    gFlap.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = gFlap;
    ctx.fillRect(0, 0, 2 * W, H);

    // Delicate paper edge stroke along the curl border
    tracePoly(ctx, flapPoly);
    ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  }

  function tracePoly(ctx, poly) {
    ctx.beginPath();
    ctx.moveTo(poly[0].x, poly[0].y);
    for (var i = 1; i < poly.length; i++) {
      ctx.lineTo(poly[i].x, poly[i].y);
    }
    ctx.closePath();
  }

  /**
   * Runs a smooth 60fps automatic diagonal corner-curl flip animation.
   * Returns a controller with `.cancel()` so rapid clicks interrupt cleanly.
   */
  function animateCurlFlip(canvas, params) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = params.pageW;
    var H = params.pageH;

    canvas.width = Math.round(2 * W * dpr);
    canvas.height = Math.round((H + 2 * PAD_Y) * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, PAD_Y * dpr);

    var dir = params.direction;
    var cornerY = typeof params.cornerY === "number" ? params.cornerY : H;
    var duration = params.duration || 460;
    var startX = typeof params.startX === "number" ? params.startX : (dir === "next" ? 2 * W - 6 : 6);
    var startY = typeof params.startY === "number" ? params.startY : (cornerY === H ? H - 6 : 6);
    var endX = params.revert ? (dir === "next" ? 2 * W : 0) : (dir === "next" ? 0 : 2 * W);
    var endY = cornerY;
    var arcLift = params.revert ? 0 : (cornerY === H ? -H * 0.14 : H * 0.14);

    var rafId = null;
    var startTime = null;
    var cancelled = false;

    function frame(ts) {
      if (cancelled) return;
      if (startTime === null) startTime = ts;
      var rawT = Math.min(1, (ts - startTime) / duration);
      var t = params.revert ? easeOutCubic(rawT) : easeInOutQuad(rawT);

      var px = startX + (endX - startX) * t;
      var py = startY + (endY - startY) * t + Math.sin(rawT * Math.PI) * arcLift;

      drawCurlFrame(ctx, {
        pageW: W,
        pageH: H,
        direction: dir,
        cornerY: cornerY,
        px: px,
        py: py,
        revealedImg: params.revealedImg,
        backImg: params.backImg,
        filter: params.filter
      });

      if (rawT < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = null;
        if (params.onComplete) params.onComplete();
      }
    }

    rafId = requestAnimationFrame(frame);

    return {
      cancel: function () {
        cancelled = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };
  }

  /**
   * Renders a single static interactive frame (used for corner hover-peek & live mouse dragging).
   */
  function renderInteractiveCurl(canvas, params) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = params.pageW;
    var H = params.pageH;
    var targetW = Math.round(2 * W * dpr);
    var targetH = Math.round((H + 2 * PAD_Y) * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, PAD_Y * dpr);
    drawCurlFrame(ctx, params);
  }

  global.StudyPageFlip = {
    animateCurlFlip: animateCurlFlip,
    renderInteractiveCurl: renderInteractiveCurl
  };
})(window);
