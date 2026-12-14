/* ==========================================================================
   ZAAB ELI (แซ่บอีลี่) — High-DPI Canvas 2D Poster Engine
   Built to ZAAB ELI Design System (ID Book 13-02-2025):
   - Official Palette: red-500 (#DB4E3A), red-700 (#B4242E), red-900 (#7E1319),
     blue-100 (#BED9E2), blue-700 (#155793), blue-900 (#103F6B),
     warm-charcoal (#2D2D2F), charcoal-cover (#39393B), grey-panel (#EFEFEF)
   - Typography: ZT Leelas / Niramit / Gotham / Montserrat
   - Urban chic flat geometry, WCAG >=4.5:1 text contrast, Thai Intl.Segmenter
   ========================================================================== */

(function (global) {
  "use strict";

  const FORMATS = {
    fb45: {
      id: "fb45",
      label: "Facebook แนวตั้ง 4:5",
      width: 1080,
      height: 1350,
      exportScale: 1,
      fileSuffix: "FB_4x5",
    },
    fb11: {
      id: "fb11",
      label: "Facebook จัตุรัส 1:1",
      width: 1080,
      height: 1080,
      exportScale: 1,
      fileSuffix: "FB_1x1",
    },
    a4: {
      id: "a4",
      label: "พิมพ์ A4 แนวตั้ง (300 DPI)",
      width: 1240,
      height: 1754,
      exportScale: 2, // Exports 2480 x 3508 (True A4 300 DPI)
      fileSuffix: "Print_A4",
    },
    story: {
      id: "story",
      label: "Story / TikTok 9:16",
      width: 1080,
      height: 1920,
      exportScale: 1,
      fileSuffix: "Story_9x16",
    },
  };

  // Official ZAAB ELI ID Book Brand Constants
  const BRAND = {
    red100: "#F3C7C8",
    red500: "#DB4E3A",
    red700: "#B4242E",
    red900: "#7E1319",
    blue100: "#BED9E2",
    blue500: "#3D82C5",
    blue700: "#155793",
    blue900: "#103F6B",
    warmWhite: "#FFFFFF",
    warmMist: "#E0E2E1",
    warmTaupe: "#B1A194",
    warmCharcoal: "#2D2D2F",
    charcoalCover: "#39393B",
    greyPanel: "#EFEFEF",
    inkMuted: "#6B6560",
    // Graphic-only accents (never text/UI)
    crabBlue: "#1D60AE",
    lime: "#88AF3F",
    mint: "#AFCDB1",
  };

  const FONT_DISPLAY = '"Prompt", "Sukhumvit Set", sans-serif';
  const FONT_BODY = '"Prompt", "Sukhumvit Set", sans-serif';
  const FONT_EN = '"Prompt", "Montserrat", sans-serif';

  let thaiSegmenter = null;
  try {
    if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
      thaiSegmenter = new Intl.Segmenter("th", { granularity: "word" });
    }
  } catch (_) {
    thaiSegmenter = null;
  }

  /* ---------- Color Helpers ---------- */
  function hexToRgb(hex) {
    const clean = String(hex || BRAND.red500).replace("#", "").trim();
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean.padEnd(6, "0").slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return { r: 219, g: 78, b: 58 };
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function mixColor(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = Math.max(0, Math.min(1, weightB));
    const r = Math.round(a.r * (1 - w) + b.r * w);
    const g = Math.round(a.g * (1 - w) + b.g * w);
    const bl = Math.round(a.b * (1 - w) + b.b * w);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  /* ---------- Drawing Primitives ---------- */
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = typeof r === "number" ? { tl: r, tr: r, br: r, bl: r } : r;
    const maxR = Math.min(w / 2, h / 2);
    const tl = Math.min(rad.tl || 0, maxR);
    const tr = Math.min(rad.tr || 0, maxR);
    const br = Math.min(rad.br || 0, maxR);
    const bl = Math.min(rad.bl || 0, maxR);

    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fillStyle) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  function strokeRoundRect(ctx, x, y, w, h, r, strokeStyle, lineWidth) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- ZAAB ELI Signature Vector Marks & Icons ---------- */
  function drawChiliMark(ctx, cx, cy, size, bodyColor, stemColor, angleRad = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angleRad);
    const s = size / 28;
    ctx.scale(s, s);
    ctx.translate(-14, -14);

    // Stem
    ctx.strokeStyle = stemColor || BRAND.lime;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(18.5, 4.2);
    ctx.quadraticCurveTo(18.8, 6.6, 16.9, 7.8);
    ctx.stroke();

    // Chili silhouette
    ctx.fillStyle = bodyColor || BRAND.red500;
    ctx.beginPath();
    ctx.moveTo(16.8, 7.9);
    ctx.bezierCurveTo(20.2, 8.7, 21.8, 12.2, 19.6, 16.7);
    ctx.bezierCurveTo(17.4, 21.1, 11.4, 23.6, 6.4, 22.9);
    ctx.bezierCurveTo(5.5, 22.8, 5.3, 21.7, 6.1, 21.2);
    ctx.bezierCurveTo(9.5, 19.3, 11.3, 16.5, 12.4, 12.6);
    ctx.bezierCurveTo(13.1, 10.1, 14.4, 7.4, 16.8, 7.9);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawPinIcon(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    const r = size * 0.36;
    ctx.arc(cx, cy - size * 0.14, r, Math.PI * 0.85, Math.PI * 2.15, false);
    ctx.lineTo(cx, cy + size * 0.48);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(cx, cy - size * 0.14, r * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCheckCircleIcon(ctx, cx, cy, size, bgColor, checkColor) {
    ctx.save();
    const r = size * 0.45;
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = checkColor;
    ctx.lineWidth = Math.max(2, size * 0.14);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.4, cy + r * 0.02);
    ctx.lineTo(cx - r * 0.1, cy + r * 0.32);
    ctx.lineTo(cx + r * 0.42, cy - r * 0.26);
    ctx.stroke();
    ctx.restore();
  }

  function drawPhoneIcon(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.12);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const s = size * 0.35;
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.85, cy - s * 0.85);
    ctx.lineTo(cx - s * 0.35, cy - s * 0.85);
    ctx.lineTo(cx - s * 0.15, cy - s * 0.25);
    ctx.lineTo(cx - s * 0.45, cy + s * 0.02);
    ctx.quadraticCurveTo(cx - s * 0.15, cy + s * 0.35, cx + s * 0.12, cy + s * 0.45);
    ctx.lineTo(cx + s * 0.35, cy + s * 0.18);
    ctx.lineTo(cx + s * 0.88, cy + s * 0.38);
    ctx.lineTo(cx + s * 0.88, cy + s * 0.85);
    ctx.quadraticCurveTo(cx - s * 0.85, cy + s * 0.85, cx - s * 0.85, cy - s * 0.85);
    ctx.stroke();
    ctx.restore();
  }

  function drawCalendarIcon(ctx, cx, cy, size, color) {
    ctx.save();
    const s = size * 0.42;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.085);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    roundRectPath(ctx, cx - s, cy - s * 0.78, s * 2, s * 1.78, s * 0.25);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - s, cy - s * 0.22);
    ctx.lineTo(cx + s, cy - s * 0.22);
    ctx.moveTo(cx - s * 0.48, cy - s * 1.05);
    ctx.lineTo(cx - s * 0.48, cy - s * 0.56);
    ctx.moveTo(cx + s * 0.48, cy - s * 1.05);
    ctx.lineTo(cx + s * 0.48, cy - s * 0.56);
    ctx.stroke();
    ctx.fillStyle = color;
    const dotR = Math.max(1.5, size * 0.065);
    [-0.45, 0, 0.45].forEach((dx) => {
      [0.18, 0.58].forEach((dy) => {
        ctx.beginPath();
        ctx.arc(cx + s * dx, cy + s * dy, dotR, 0, Math.PI * 2);
        ctx.fill();
      });
    });
    ctx.restore();
  }

  function drawBriefcaseIcon(ctx, cx, cy, size, color) {
    ctx.save();
    const w = size * 0.84;
    const h = size * 0.62;
    const x = cx - w / 2;
    const y = cy - h / 2 + size * 0.08;
    ctx.fillStyle = color;
    roundRectPath(ctx, x, y, w, h, size * 0.12);
    ctx.fill();
    // Handle
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.09);
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.22, y);
    ctx.lineTo(cx - w * 0.22, y - size * 0.16);
    ctx.quadraticCurveTo(cx, y - size * 0.24, cx + w * 0.22, y - size * 0.16);
    ctx.lineTo(cx + w * 0.22, y);
    ctx.stroke();
    // Clasp line
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(cx - w * 0.12, y + h * 0.42, w * 0.24, Math.max(2, size * 0.09));
    ctx.restore();
  }

  function drawCoinsIcon(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.075);
    const r = size * 0.26;
    // Left coin
    ctx.beginPath();
    ctx.arc(cx - size * 0.15, cy - size * 0.06, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color === "#FFFFFF" || color === "#FDE047" ? BRAND.red700 : "#FFFFFF";
    ctx.font = `700 ${Math.round(r * 1.25)}px ${FONT_EN}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("฿", cx - size * 0.15, cy - size * 0.04);
    // Right stack
    ctx.fillStyle = color;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx + size * 0.18, cy + size * 0.22 - i * size * 0.14, size * 0.22, size * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBenefitIcon(ctx, idx, cx, cy, size, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.085);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const s = size * 0.4;
    const type = idx % 6;

    if (type === 0) {
      // Shield with check
      ctx.beginPath();
      ctx.moveTo(cx, cy - s);
      ctx.lineTo(cx + s * 0.85, cy - s * 0.65);
      ctx.lineTo(cx + s * 0.78, cy + s * 0.18);
      ctx.quadraticCurveTo(cx, cy + s * 1.05, cx, cy + s * 1.05);
      ctx.quadraticCurveTo(cx, cy + s * 1.05, cx - s * 0.78, cy + s * 0.18);
      ctx.lineTo(cx - s * 0.85, cy - s * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.34, cy);
      ctx.lineTo(cx - s * 0.08, cy + s * 0.28);
      ctx.lineTo(cx + s * 0.38, cy - s * 0.24);
      ctx.stroke();
    } else if (type === 1) {
      // Bowl / Free meal
      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.05, s * 0.85, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(cx - s * 0.45, cy + s * 0.75, s * 0.9, s * 0.18);
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.35, cy - s * 0.45);
      ctx.lineTo(cx - s * 0.22, cy - s * 0.92);
      ctx.moveTo(cx + s * 0.12, cy - s * 0.45);
      ctx.lineTo(cx + s * 0.25, cy - s * 0.92);
      ctx.stroke();
    } else if (type === 2) {
      // Bonus / Star badge
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? s * 0.96 : s * 0.46;
        const ang = (Math.PI / 5) * i - Math.PI / 2;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (type === 3) {
      // Medical / Heart cross
      roundRectPath(ctx, cx - s * 0.86, cy - s * 0.62, s * 1.72, s * 1.32, s * 0.22);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.35, cy - s * 0.62);
      ctx.lineTo(cx - s * 0.35, cy - s * 0.88);
      ctx.lineTo(cx + s * 0.35, cy - s * 0.88);
      ctx.lineTo(cx + s * 0.35, cy - s * 0.62);
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(cx - s * 0.12, cy - s * 0.32, s * 0.24, s * 0.72);
      ctx.fillRect(cx - s * 0.36, cy - s * 0.08, s * 0.72, s * 0.24);
    } else if (type === 4) {
      // Growth arrow / Annual raise
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.85, cy + s * 0.65);
      ctx.lineTo(cx - s * 0.2, cy + s * 0.05);
      ctx.lineTo(cx + s * 0.15, cy + s * 0.35);
      ctx.lineTo(cx + s * 0.82, cy - s * 0.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.38, cy - s * 0.58);
      ctx.lineTo(cx + s * 0.84, cy - s * 0.58);
      ctx.lineTo(cx + s * 0.84, cy - s * 0.12);
      ctx.stroke();
    } else {
      // Gift box
      roundRectPath(ctx, cx - s * 0.78, cy - s * 0.22, s * 1.56, s * 1.05, s * 0.16);
      ctx.fill();
      roundRectPath(ctx, cx - s * 0.9, cy - s * 0.55, s * 1.8, s * 0.38, s * 0.12);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(cx - s * 0.12, cy - s * 0.55, s * 0.24, s * 1.38);
    }
    ctx.restore();
  }

  function drawMailIcon(ctx, cx, cy, size, color) {
    ctx.save();
    const w = size * 0.82;
    const h = size * 0.6;
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.1);
    ctx.lineJoin = "round";
    roundRectPath(ctx, x, y, w, h, size * 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 2);
    ctx.lineTo(cx, cy + h * 0.12);
    ctx.lineTo(x + w - 2, y + 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawUrgentBoltIcon(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.fillStyle = color;
    const s = size * 0.45;
    ctx.beginPath();
    ctx.moveTo(cx + s * 0.15, cy - s);
    ctx.lineTo(cx - s * 0.65, cy + s * 0.08);
    ctx.lineTo(cx - s * 0.04, cy + s * 0.08);
    ctx.lineTo(cx - s * 0.22, cy + s);
    ctx.lineTo(cx + s * 0.65, cy - s * 0.1);
    ctx.lineTo(cx + s * 0.05, cy - s * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBahtCoinIcon(ctx, cx, cy, size, ringColor, textColor) {
    ctx.save();
    const r = size * 0.44;
    ctx.fillStyle = ringColor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = textColor;
    ctx.font = `800 ${Math.round(r * 1.25)}px ${FONT_BODY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("฿", cx, cy + r * 0.06);
    ctx.restore();
  }

  function drawDotGridDecor(ctx, x, y, cols, rows, gap, dotR, color) {
    ctx.save();
    ctx.fillStyle = color;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        ctx.arc(x + c * gap, y + r * gap, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawUrgentPill(ctx, text, x, y, fontSize, padX, padY, bgColor, textColor) {
    ctx.save();
    ctx.font = `700 ${fontSize}px ${FONT_BODY}`;
    const iconS = fontSize * 0.92;
    const textW = ctx.measureText(text).width;
    const pillW = padX * 2 + iconS + 4 + textW;
    const pillH = fontSize + padY * 2;

    // Vibrant gradient with subtle glow shadow
    const grad = ctx.createLinearGradient(x, y, x + pillW, y + pillH);
    grad.addColorStop(0, "#EF233C");
    grad.addColorStop(1, bgColor || "#B4242E");

    ctx.shadowColor = "rgba(220, 38, 38, 0.32)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    fillRoundRect(ctx, x, y, pillW, pillH, pillH / 2, grad);
    ctx.shadowColor = "transparent";

    drawUrgentBoltIcon(ctx, x + padX + iconS * 0.42, y + pillH / 2, iconS, "#FDE047");

    ctx.fillStyle = textColor || "#FFFFFF";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX + iconS + 3, y + pillH / 2 + fontSize * 0.03);
    ctx.restore();

    return { width: pillW, height: pillH };
  }

  function drawSalaryBadge(ctx, text, x, y, w, h, fontSize, minFontSize, bgColor, textColor, isVibrant) {
    ctx.save();
    const r = Math.min(8, h * 0.22);
    if (isVibrant) {
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, "#D9262E");
      grad.addColorStop(1, "#9B1319");
      ctx.shadowColor = "rgba(180, 36, 46, 0.24)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
      fillRoundRect(ctx, x, y, w, h, r, grad);
      ctx.shadowColor = "transparent";
      // Subtle warm gold top shimmer highlight
      fillRoundRect(ctx, x + 1, y, w - 2, Math.max(2, h * 0.07), { tl: r, tr: r, br: 0, bl: 0 }, "rgba(251, 191, 36, 0.65)");
    } else {
      fillRoundRect(ctx, x, y, w, h, r, bgColor);
    }

    const coinS = Math.round(Math.min(h * 0.66, fontSize * 1.15));
    const hasCoinRoom = w > coinS + 90;
    if (hasCoinRoom) {
      ctx.font = `700 ${fontSize}px ${FONT_BODY}`;
      const textW = Math.min(w - coinS - 22, ctx.measureText(text).width);
      const totalW = coinS + 7 + textW;
      const startX = x + (w - totalW) / 2;
      drawBahtCoinIcon(
        ctx,
        startX + coinS * 0.5,
        y + h / 2,
        coinS,
        isVibrant ? "rgba(253, 224, 71, 0.95)" : rgba(textColor, 0.14),
        isVibrant ? "#9B1319" : textColor
      );
      drawFittedSingleLine(
        ctx,
        text,
        startX + coinS + 7,
        y + h / 2 + 1,
        w - (startX + coinS + 7 - x) - 10,
        fontSize,
        minFontSize,
        700,
        FONT_BODY,
        textColor,
        "left"
      );
    } else {
      drawFittedSingleLine(ctx, text, x + w / 2, y + h / 2 + 1, w - 14, fontSize, minFontSize, 700, FONT_BODY, textColor, "center");
    }
    ctx.restore();
  }

  function drawBedIcon(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.fillStyle = color;
    const w = size * 0.88;
    const h = size * 0.56;
    const x = cx - w / 2;
    const y = cy - h / 2;
    // Left headboard & legs
    ctx.fillRect(x, y, w * 0.12, h);
    ctx.fillRect(x + w * 0.88, y + h * 0.35, w * 0.12, h * 0.65);
    // Mattress bar
    ctx.fillRect(x, y + h * 0.45, w, h * 0.24);
    // Pillow
    ctx.beginPath();
    ctx.arc(x + w * 0.28, y + h * 0.28, h * 0.18, 0, Math.PI * 2);
    ctx.fill();
    // Blanket hump
    roundRectPath(ctx, x + w * 0.42, y + h * 0.16, w * 0.46, h * 0.3, h * 0.12);
    ctx.fill();
    ctx.restore();
  }

  function drawRightArrow(ctx, x1, y, x2, color, headSize) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(3, headSize * 0.36);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2 - headSize * 0.65, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y);
    ctx.lineTo(x2 - headSize, y - headSize * 0.62);
    ctx.lineTo(x2 - headSize, y + headSize * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ---------- Organic Dry-Brush Slanted Banner (Signature Campaign Graphic) ---------- */
  function drawBrushBanner(ctx, x, y, w, h, colorA, colorB, text, fontSize, angleRad = -0.055) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angleRad);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, colorA);
    grad.addColorStop(1, colorB);

    ctx.shadowColor = "rgba(15, 23, 42, 0.22)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = grad;

    // Main organic brush body with slightly uneven artistic top/bottom & tapered bristle ends
    ctx.beginPath();
    ctx.moveTo(14, 4);
    ctx.lineTo(w * 0.35, 0);
    ctx.lineTo(w * 0.72, 2);
    ctx.lineTo(w - 16, 0);
    ctx.lineTo(w + 6, h * 0.14);
    ctx.lineTo(w - 10, h * 0.28);
    ctx.lineTo(w + 14, h * 0.44);
    ctx.lineTo(w - 8, h * 0.62);
    ctx.lineTo(w + 8, h * 0.8);
    ctx.lineTo(w - 18, h - 2);
    ctx.lineTo(w * 0.6, h);
    ctx.lineTo(w * 0.24, h - 3);
    ctx.lineTo(10, h);
    ctx.lineTo(-10, h * 0.84);
    ctx.lineTo(6, h * 0.68);
    ctx.lineTo(-14, h * 0.5);
    ctx.lineTo(4, h * 0.32);
    ctx.lineTo(-8, h * 0.16);
    ctx.closePath();
    ctx.fill();

    // Extra subtle bristle streaks on left & right edges for genuine brush texture
    ctx.shadowColor = "transparent";
    ctx.fillRect(-18, h * 0.22, 22, Math.max(3, h * 0.06));
    ctx.fillRect(-12, h * 0.74, 18, Math.max(3, h * 0.055));
    ctx.fillRect(w - 4, h * 0.16, 20, Math.max(3, h * 0.06));
    ctx.fillRect(w - 8, h * 0.66, 22, Math.max(3, h * 0.055));

    // Bold crisp white text centered inside brush stroke
    drawFittedSingleLine(
      ctx,
      text,
      w / 2,
      h / 2 + 1,
      w - 34,
      fontSize,
      Math.round(fontSize * 0.56),
      800,
      FONT_DISPLAY,
      "#FFFFFF",
      "center"
    );

    ctx.restore();
  }

  function drawChatIcon(ctx, cx, cy, size, color) {
    ctx.save();
    const w = size * 0.84;
    const h = size * 0.66;
    const x = cx - w / 2;
    const y = cy - h / 2 - size * 0.04;
    ctx.fillStyle = color;
    roundRectPath(ctx, x, y, w, h, h * 0.34);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.18, y + h - 1);
    ctx.lineTo(cx - w * 0.28, y + h + size * 0.16);
    ctx.lineTo(cx + w * 0.05, y + h - 1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ---------- Thai-Aware Text Wrapping ---------- */
  function segmentThaiText(text) {
    if (!text) return [];
    if (thaiSegmenter) {
      const tokens = [];
      for (const part of thaiSegmenter.segment(text)) {
        tokens.push(part.segment);
      }
      return tokens;
    }
    return text.split(/(\s+)/);
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    if (ctx.measureText(raw).width <= maxWidth) return [raw];

    const tokens = segmentThaiText(raw);
    const lines = [];
    let current = "";

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      const test = current + token;
      if (ctx.measureText(test).width <= maxWidth || current === "") {
        current = test;
      } else {
        lines.push(current.trim());
        current = token.trimStart();
        if (maxLines && lines.length >= maxLines) break;
      }
    }

    if (current.trim() && (!maxLines || lines.length < maxLines)) {
      lines.push(current.trim());
    }

    if (maxLines && lines.length === maxLines) {
      const joined = lines.join("");
      if (joined.replace(/\s+/g, "").length < raw.replace(/\s+/g, "").length) {
        let last = lines[maxLines - 1];
        while (last.length > 1 && ctx.measureText(last + "…").width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines[maxLines - 1] = last.trimEnd() + "…";
      }
    }

    return lines;
  }

  function drawFittedSingleLine(ctx, text, x, y, maxWidth, baseSize, minSize, weight, family, color, align = "left") {
    let size = baseSize;
    ctx.save();
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;

    while (size > minSize) {
      ctx.font = `${weight} ${size}px ${family}`;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    ctx.font = `${weight} ${size}px ${family}`;
    let out = text;
    if (ctx.measureText(out).width > maxWidth) {
      while (out.length > 1 && ctx.measureText(out + "…").width > maxWidth) {
        out = out.slice(0, -1);
      }
      out += "…";
    }
    ctx.fillText(out, x, y);
    ctx.restore();
    return size;
  }

  function drawPill(ctx, text, x, y, fontSize, padX, padY, bgColor, textColor, borderColor, weight = 700, radiusOverride = null) {
    ctx.save();
    ctx.font = `${weight} ${fontSize}px ${FONT_BODY}`;
    const textW = ctx.measureText(text).width;
    const pillW = textW + padX * 2;
    const pillH = fontSize + padY * 2;
    const r = radiusOverride !== null ? radiusOverride : pillH / 2;

    fillRoundRect(ctx, x, y, pillW, pillH, r, bgColor);
    if (borderColor) {
      strokeRoundRect(ctx, x, y, pillW, pillH, r, borderColor, Math.max(1.5, fontSize * 0.08));
    }

    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + pillW / 2, y + pillH / 2 + fontSize * 0.03);
    ctx.restore();

    return { width: pillW, height: pillH };
  }

  /* ---------- Official ZAAB ELI Theme Tokens ---------- */
  function buildThemeTokens(state) {
    const primary = state.brand.primaryColor || BRAND.red500;
    const pair = state.brand.accentColor || BRAND.blue900;
    const themeId = state.brand.theme || "zaab-red";

    // Theme 2: น้ำเงินเอกสาร / ปริ้น A4 (DocHeader style — crisp white, ink-saving)
    if (themeId === "zaab-blue" || themeId === "clean") {
      return {
        id: "zaab-blue",
        bg: BRAND.warmWhite,
        headerStyle: "zaab-blue",
        headerTitle: pair, // blue-900 (#103F6B)
        headerSub: BRAND.inkMuted,
        kickerBg: BRAND.red700, // red-700 (#B4242E) with white text (6.5:1)
        kickerText: "#FFFFFF",
        cardBg: "#FFFFFF",
        cardBorder: BRAND.warmMist,
        cardShadow: "rgba(45, 45, 47, 0.06)",
        cardBar: BRAND.blue700,
        titleText: BRAND.warmCharcoal,
        metaText: BRAND.inkMuted,
        salaryBg: BRAND.blue100, // #BED9E2
        salaryText: BRAND.blue900, // #103F6B (7.3:1)
        urgentBg: BRAND.red700, // #B4242E (6.5:1 with white)
        urgentText: "#FFFFFF",
        typeBg: BRAND.greyPanel,
        typeText: BRAND.warmCharcoal,
        benefitsBg: "#F7FAFB",
        benefitsBorder: BRAND.blue100,
        benefitsTitle: pair,
        benefitsText: BRAND.warmCharcoal,
        footerBg: BRAND.greyPanel,
        footerBorder: pair,
        footerTitle: BRAND.warmCharcoal,
        footerSub: BRAND.inkMuted,
        footerAccent: BRAND.red700,
        primary,
        pair,
      };
    }

    // Theme 3: ถ่านเข้ม ID Book (charcoal-cover #39393B / warm-charcoal #2D2D2F)
    if (themeId === "zaab-charcoal" || themeId === "dark") {
      return {
        id: "zaab-charcoal",
        bg: BRAND.warmCharcoal, // #2D2D2F
        headerStyle: "zaab-charcoal",
        headerTitle: "#FFFFFF",
        headerSub: "#E0E2E1",
        kickerBg: BRAND.red700, // #B4242E white text 6.5:1
        kickerText: "#FFFFFF",
        cardBg: BRAND.charcoalCover, // #39393B
        cardBorder: "#4A4A4D",
        cardShadow: "rgba(0, 0, 0, 0.28)",
        cardBar: primary,
        titleText: "#F3F3F2",
        metaText: "#D5CFC9",
        salaryBg: BRAND.blue900, // #103F6B
        salaryText: BRAND.blue100, // #BED9E2 (high contrast)
        urgentBg: BRAND.red700,
        urgentText: "#FFFFFF",
        typeBg: "#242426",
        typeText: "#E0E2E1",
        benefitsBg: "#242426",
        benefitsBorder: "#4A4A4D",
        benefitsTitle: BRAND.red100,
        benefitsText: "#F3F3F2",
        footerBg: "#242426",
        footerBorder: primary,
        footerTitle: "#FFFFFF",
        footerSub: "#D5CFC9",
        footerAccent: BRAND.blue100,
        primary,
        pair,
      };
    }

    // Default Theme 1: แดงแซ่บอีลี่ (ZAAB ELI Signature Red + Navy Blue Pair)
    return {
      id: "zaab-red",
      bg: "#FAF9F7", // Subtle warm paper-white from ID Book
      headerStyle: "zaab-red",
      headerTitle: "#FFFFFF",
      headerSub: "#FDECEC",
      kickerBg: BRAND.blue900, // #103F6B navy pill on red header
      kickerText: "#FFFFFF",
      cardBg: "#FFFFFF",
      cardBorder: BRAND.warmMist,
      cardShadow: "rgba(45, 45, 47, 0.08)",
      cardBar: primary, // #DB4E3A
      titleText: BRAND.warmCharcoal, // #2D2D2F
      metaText: BRAND.inkMuted, // #6B6560
      salaryBg: BRAND.blue100, // #BED9E2 (ID Book blue-100)
      salaryText: BRAND.blue900, // #103F6B (7.3:1 contrast)
      urgentBg: BRAND.red700, // #B4242E (6.5:1 contrast with white)
      urgentText: "#FFFFFF",
      typeBg: BRAND.greyPanel,
      typeText: BRAND.warmCharcoal,
      benefitsBg: "#FFFFFF",
      benefitsBorder: BRAND.warmMist,
      benefitsTitle: BRAND.red700, // brand-ink
      benefitsText: BRAND.warmCharcoal,
      footerBg: pair, // blue-900 (#103F6B) signature red+blue pairing
      footerBorder: primary,
      footerTitle: "#FFFFFF",
      footerSub: BRAND.blue100,
      footerAccent: BRAND.red100,
      primary,
      pair,
    };
  }

  /* ---------- Image Helpers ---------- */
  function drawImageContain(ctx, img, x, y, w, h, alignX = 0.5, alignY = 0.5) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return { x, y, w: 0, h: 0 };
    const ratio = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * ratio;
    const dh = img.naturalHeight * ratio;
    const dx = x + (w - dw) * alignX;
    const dy = y + (h - dh) * alignY;
    ctx.drawImage(img, dx, dy, dw, dh);
    return { x: dx, y: dy, w: dw, h: dh };
  }

  function drawImageCover(ctx, img, x, y, w, h, focusX = 0.5, focusY = 0.5) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const ratio = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * ratio;
    const dh = img.naturalHeight * ratio;
    const dx = x + (w - dw) * focusX;
    const dy = y + (h - dh) * focusY;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  }

  /* ---------- Full Thai Date (per DESIGN.md: "10 ธันวาคม 2569") ---------- */
  function getThaiTodayLabel() {
    const months = [
      "มกราคม",
      "กุมภาพันธ์",
      "มีนาคม",
      "เมษายน",
      "พฤษภาคม",
      "มิถุนายน",
      "กรกฎาคม",
      "สิงหาคม",
      "กันยายน",
      "ตุลาคม",
      "พฤศจิกายน",
      "ธันวาคม",
    ];
    const now = new Date();
    const d = now.getDate();
    const m = months[now.getMonth()];
    const y = now.getFullYear() + 543;
    return `อัปเดต ${d} ${m} ${y}`;
  }

  function pickBenefitCols(count) {
    if (count <= 3) return Math.max(1, count);
    if (count <= 6 || count === 9) return 3;
    if (count <= 16) return 4;
    return 5;
  }

  /* ---------- Main Render Function ---------- */
  function renderPoster(canvas, state, assets = {}, options = {}) {
    const fmt = FORMATS[options.format || state.format] || FORMATS.fb45;
    const scale = options.scale || 1;
    const W = fmt.width;
    const H = fmt.height;

    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const U = W / 1080;
    const isSquare = fmt.id === "fb11";
    const isStory = fmt.id === "story";
    const isA4 = fmt.id === "a4";

    // Dedicated Campaign / Grand Opening Brush-Stroke Theme ("zaab-campaign")
    if (state.brand.theme === "zaab-campaign") {
      renderCampaignPoster(ctx, W, H, U, state, assets, fmt);
      ctx.restore();
      return;
    }

    // ALL other 4 themes now share the upgraded Pro Agency Editorial Engine with distinct luxury palettes & dimensional frames!
    renderAgencyPoster(ctx, W, H, U, state, assets, fmt);
    ctx.restore();
    return;

    const tokens = buildThemeTokens(state);

    const padX = Math.round(50 * U);
    const contentW = W - padX * 2;

    // 1. Base Canvas
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle ZAAB ELI ID Book decorative edge pattern (never overlapping text)
    if (state.brand.showPattern !== false) {
      drawBrandPatternDecor(ctx, W, H, U, tokens);
    }

    // 2. Section Heights
    const headerH = Math.round(
      isSquare ? H * 0.24 : isStory ? H * 0.21 : isA4 ? H * 0.21 : H * 0.225
    );
    const footerH = Math.round(
      isSquare ? H * 0.165 : isStory ? H * 0.135 : isA4 ? H * 0.145 : H * 0.155
    );

    const benefitsList = (state.content.benefitsText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const showBenefits = Boolean(state.content.showBenefits) && benefitsList.length > 0;
    const benCols = pickBenefitCols(benefitsList.length);
    const benRows = Math.ceil(benefitsList.length / benCols);
    const benRowStep = benRows <= 2 ? (isSquare ? 34 : 38) : benRows === 3 ? (isSquare ? 30 : 34) : (isSquare ? 24 : 28);
    const benefitsH = showBenefits
      ? Math.min(Math.round(H * 0.26), Math.round((54 + benRows * benRowStep) * U))
      : 0;

    const sectionGap = Math.round((isSquare ? 16 : 22) * U);

    // 3. Draw Header
    drawHeader(ctx, W, headerH, padX, contentW, U, state, tokens, assets, isSquare);

    // 4. Draw Footer
    const footerY = H - footerH;
    drawFooter(ctx, W, footerY, footerH, padX, contentW, U, state, tokens, assets);

    // 5. Draw Benefits Strip
    let bodyBottom = footerY - sectionGap;
    if (showBenefits) {
      const benefitsY = footerY - sectionGap - benefitsH;
      drawBenefitsStrip(ctx, padX, benefitsY, contentW, benefitsH, U, benefitsList, tokens);
      bodyBottom = benefitsY - sectionGap;
    }

    // 6. Draw Jobs Area
    const bodyTop = headerH + sectionGap;
    const bodyH = Math.max(200 * U, bodyBottom - bodyTop);

    if (state.mode === "single") {
      const targetJob =
        state.jobs.find((j) => j.id === state.spotlightJobId) ||
        state.jobs.find((j) => j.active) ||
        state.jobs[0] ||
        null;
      drawSingleSpotlight(ctx, padX, bodyTop, contentW, bodyH, U, targetJob, tokens);
    } else {
      const activeJobs = state.jobs.filter((j) => j.active);
      drawMultiJobBoard(ctx, padX, bodyTop, contentW, bodyH, U, activeJobs, tokens, fmt.id);
    }

    ctx.restore();
  }

  /* ---------- ID Book Subtle Pattern Decoration (Edge-only, Urban Chic) ---------- */
  function drawBrandPatternDecor(ctx, W, H, U, tokens) {
    ctx.save();
    // Subtle chili + dot strip along left/right outer margin outside card safe zone
    const alpha = tokens.id === "zaab-blue" ? 0.08 : tokens.id === "zaab-charcoal" ? 0.1 : 0.07;
    ctx.globalAlpha = alpha;
    const step = 110 * U;
    const colors = [BRAND.red500, BRAND.crabBlue, BRAND.lime];
    for (let y = H * 0.28, idx = 0; y < H * 0.8; y += step, idx++) {
      drawChiliMark(ctx, 18 * U, y, 22 * U, colors[idx % 3], BRAND.mint, -0.35);
      drawChiliMark(ctx, W - 18 * U, y + 40 * U, 22 * U, colors[(idx + 1) % 3], BRAND.mint, 0.35);
    }
    ctx.restore();
  }

  /* ---------- Header Section (Urban Chic Flat Geometry per ID Book) ---------- */
  function drawHeader(ctx, W, headerH, padX, contentW, U, state, tokens, assets, isSquare) {
    ctx.save();

    const showHeroPhoto = state.brand.showHero !== false && Boolean(assets.heroImg);

    if (tokens.headerStyle === "zaab-red") {
      // Derive rich dark shade dynamically from user's chosen primary color so swapping Blue/Red blends seamlessly
      const deepPrimary = mixColor(tokens.primary, "#000000", 0.36);
      const baseLeft = mixColor(tokens.primary, "#000000", 0.16);
      const grad = ctx.createLinearGradient(0, 0, W, headerH);
      grad.addColorStop(0, baseLeft);
      grad.addColorStop(1, deepPrimary);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, headerH);

      if (showHeroPhoto) {
        // Editorial split fade using derived primary shade (never clashes if user swaps primary to blue)
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, headerH);
        ctx.clip();
        drawImageCover(ctx, assets.heroImg, W * 0.36, 0, W * 0.64, headerH, 0.42, 0.44);

        const fadeGrad = ctx.createLinearGradient(W * 0.34, 0, W, 0);
        fadeGrad.addColorStop(0, baseLeft);
        fadeGrad.addColorStop(0.28, rgba(tokens.primary, 0.9));
        fadeGrad.addColorStop(0.62, rgba(tokens.primary, 0.42));
        fadeGrad.addColorStop(1, rgba(tokens.primary, 0.2));
        ctx.fillStyle = fadeGrad;
        ctx.fillRect(0, 0, W, headerH);
        ctx.restore();
      }

      // Top signature brand stripe (red-500) + bottom crisp accent border (blue-900)
      ctx.fillStyle = tokens.primary;
      ctx.fillRect(0, 0, W, 10 * U);
      ctx.fillStyle = tokens.pair;
      ctx.fillRect(0, headerH - 8 * U, W, 8 * U);

      // Subtle ID Book Chili Pattern when hero photo is off
      if (state.brand.showPattern !== false && !showHeroPhoto) {
        ctx.save();
        ctx.globalAlpha = 0.16;
        drawChiliMark(ctx, W - 82 * U, headerH * 0.62, 115 * U, "#FFFFFF", BRAND.mint, -0.25);
        ctx.globalAlpha = 0.11;
        drawChiliMark(ctx, W - 172 * U, headerH * 0.72, 68 * U, BRAND.red100, BRAND.lime, 0.4);
        ctx.restore();
      }
    } else if (tokens.headerStyle === "zaab-blue") {
      // Official DocHeader inspired: white background, red-500 top bar, blue-900 3pt bottom rule
      ctx.fillStyle = tokens.primary;
      ctx.fillRect(0, 0, W, 12 * U);

      if (showHeroPhoto) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(W * 0.46, 12 * U, W * 0.54, headerH - 18 * U);
        ctx.clip();
        drawImageCover(ctx, assets.heroImg, W * 0.46, 12 * U, W * 0.54, headerH - 18 * U, 0.42, 0.44);

        const whiteFade = ctx.createLinearGradient(W * 0.46, 0, W, 0);
        whiteFade.addColorStop(0, "#FFFFFF");
        whiteFade.addColorStop(0.42, "rgba(255, 255, 255, 0.92)");
        whiteFade.addColorStop(0.76, "rgba(255, 255, 255, 0.34)");
        whiteFade.addColorStop(1, "rgba(255, 255, 255, 0.16)");
        ctx.fillStyle = whiteFade;
        ctx.fillRect(W * 0.46, 12 * U, W * 0.54, headerH - 18 * U);
        ctx.restore();
      }

      // Crisp 3pt (6px @ 1080) blue-900 underline
      ctx.fillStyle = tokens.pair;
      ctx.fillRect(padX, headerH - 6 * U, contentW, 6 * U);

      if (state.brand.showPattern !== false && !showHeroPhoto) {
        ctx.save();
        ctx.globalAlpha = 0.12;
        drawChiliMark(ctx, W - 78 * U, headerH * 0.62, 92 * U, BRAND.red500, BRAND.lime, -0.22);
        ctx.restore();
      }
    } else if (tokens.headerStyle === "zaab-charcoal") {
      // ID Book Cover Charcoal (#39393B / #2D2D2F) with red-500 top bar
      ctx.fillStyle = BRAND.charcoalCover;
      ctx.fillRect(0, 0, W, headerH);

      if (showHeroPhoto) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, headerH);
        ctx.clip();
        drawImageCover(ctx, assets.heroImg, W * 0.36, 0, W * 0.64, headerH, 0.42, 0.44);

        const darkFade = ctx.createLinearGradient(W * 0.34, 0, W, 0);
        darkFade.addColorStop(0, BRAND.charcoalCover);
        darkFade.addColorStop(0.28, "rgba(45, 45, 47, 0.92)");
        darkFade.addColorStop(0.62, "rgba(45, 45, 47, 0.45)");
        darkFade.addColorStop(1, "rgba(45, 45, 47, 0.22)");
        ctx.fillStyle = darkFade;
        ctx.fillRect(0, 0, W, headerH);
        ctx.restore();
      }

      ctx.fillStyle = tokens.primary;
      ctx.fillRect(0, 0, W, 10 * U);

      // Subtle bottom divider with red/blue brand accents
      ctx.fillStyle = "#4A4A4D";
      ctx.fillRect(0, headerH - 3 * U, W, 3 * U);
      ctx.fillStyle = tokens.primary;
      ctx.fillRect(padX, headerH - 4 * U, 180 * U, 4 * U);

      if (state.brand.showPattern !== false && !showHeroPhoto) {
        ctx.save();
        ctx.globalAlpha = 0.18;
        drawChiliMark(ctx, W - 82 * U, headerH * 0.62, 110 * U, BRAND.red500, BRAND.lime, -0.25);
        ctx.globalAlpha = 0.12;
        drawChiliMark(ctx, W - 170 * U, headerH * 0.72, 62 * U, BRAND.crabBlue, BRAND.mint, 0.35);
        ctx.restore();
      }
    }

    // Top Identity Row (Logo Box on Left, Full Thai Date on Right)
    const topRowY = Math.round((tokens.headerStyle === "zaab-blue" ? 20 : 18) * U);
    const logoBoxH = Math.round((isSquare ? 78 : 90) * U);
    let leftCursorX = padX;

    if (assets.logoImg) {
      const iw = assets.logoImg.naturalWidth || assets.logoImg.width;
      const ih = assets.logoImg.naturalHeight || assets.logoImg.height;
      const maxLogoW = Math.round(290 * U);
      const maxLogoH = logoBoxH - 8 * U;
      const ratio = Math.min(maxLogoW / iw, maxLogoH / ih);
      const lw = iw * ratio;
      const lh = ih * ratio;

      // Per ID Book: crisp flat white box (radius-none) on dark backgrounds
      if (state.brand.logoPill && tokens.headerStyle !== "zaab-blue") {
        const pillPadX = 12 * U;
        const pillPadY = 6 * U;
        const boxW = lw + pillPadX * 2;
        const boxH = lh + pillPadY * 2;
        const boxY = topRowY + (logoBoxH - boxH) / 2;
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(leftCursorX, boxY, boxW, boxH);
        ctx.drawImage(assets.logoImg, leftCursorX + pillPadX, boxY + pillPadY, lw, lh);
        leftCursorX += boxW + 16 * U;
      } else {
        ctx.drawImage(assets.logoImg, leftCursorX, topRowY + (logoBoxH - lh) / 2, lw, lh);
        leftCursorX += lw + 16 * U;
      }
    } else {
      // Built-in clean ZAAB ELI emblem box (white flat box + chili mark + wordmark)
      const boxW = Math.round(176 * U);
      const boxH = Math.round(46 * U);
      const boxY = topRowY + (logoBoxH - boxH) / 2;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(leftCursorX, boxY, boxW, boxH);
      if (tokens.headerStyle === "zaab-blue") {
        ctx.strokeStyle = BRAND.warmMist;
        ctx.lineWidth = 1.5 * U;
        ctx.strokeRect(leftCursorX, boxY, boxW, boxH);
      }
      drawChiliMark(ctx, leftCursorX + 26 * U, boxY + boxH / 2, 28 * U, BRAND.red500, BRAND.lime, 0);
      ctx.font = `700 ${Math.round(20 * U)}px ${FONT_EN}`;
      ctx.fillStyle = BRAND.blue900;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("ZAAB ELI", leftCursorX + 46 * U, boxY + boxH / 2 + 1 * U);
      leftCursorX += boxW + 16 * U;
    }

    // Org Name text
    const orgName = (state.brand.orgName || "").trim();
    if (orgName) {
      const orgColor = tokens.headerStyle === "zaab-blue" ? BRAND.warmCharcoal : "#FFFFFF";
      ctx.font = `600 ${Math.round(22 * U)}px ${FONT_BODY}`;
      ctx.fillStyle = orgColor;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(orgName, leftCursorX, topRowY + logoBoxH / 2);
    }

    // Right Full Thai Date Pill (solid high-contrast pill so it stays crisp over storefront photo)
    if (state.content.showDate) {
      const dateLabel = (state.content.dateText || "").trim() || getThaiTodayLabel();
      const dateBg =
        tokens.headerStyle === "zaab-blue"
          ? BRAND.blue900
          : tokens.headerStyle === "zaab-charcoal"
          ? "#242426"
          : BRAND.blue900;
      const dateColor = "#FFFFFF";
      const dFont = Math.round(17 * U);
      ctx.font = `600 ${dFont}px ${FONT_BODY}`;
      const dw = ctx.measureText(dateLabel).width + 28 * U;
      const dh = dFont + 16 * U;
      drawPill(
        ctx,
        dateLabel,
        W - padX - dw,
        topRowY + (logoBoxH - dh) / 2,
        dFont,
        14 * U,
        8 * U,
        dateBg,
        dateColor,
        "rgba(255,255,255,0.28)",
        600,
        4 * U
      );
    }

    // Headline Stack
    const headlineAreaTop = topRowY + logoBoxH + (isSquare ? 10 : 16) * U;
    const headlineAreaBottom = headerH - (isSquare ? 16 : 20) * U;
    const availH = headlineAreaBottom - headlineAreaTop;

    const kicker = (state.content.kicker || "").trim();
    const headline = (state.content.headline || "เปิดรับสมัครงาน").trim();
    const subheadline = (state.content.subheadline || "").trim();

    let curY = headlineAreaTop;

    if (kicker) {
      const kSize = Math.round((isSquare ? 18 : 20) * U);
      drawPill(
        ctx,
        kicker,
        padX,
        curY,
        kSize,
        16 * U,
        6 * U,
        tokens.kickerBg,
        tokens.kickerText,
        null,
        700,
        4 * U
      );
      curY += kSize + 18 * U;
    }

    const textMaxW = showHeroPhoto ? contentW * 0.62 : contentW - (state.brand.showPattern !== false ? 80 * U : 0);
    const headlineMaxSize = Math.round((isSquare ? 60 : 70) * U);
    const headlineCenterY = curY + (subheadline ? availH * 0.34 : availH * 0.44);
    const usedHeadlineSize = drawFittedSingleLine(
      ctx,
      headline,
      padX,
      headlineCenterY,
      textMaxW,
      headlineMaxSize,
      Math.round(36 * U),
      700,
      FONT_DISPLAY,
      tokens.headerTitle,
      "left"
    );

    if (subheadline) {
      const subY = headlineCenterY + usedHeadlineSize * 0.6 + 8 * U;
      drawFittedSingleLine(
        ctx,
        subheadline,
        padX,
        Math.min(subY, headlineAreaBottom - 8 * U),
        showHeroPhoto ? contentW * 0.66 : contentW - (state.brand.showPattern !== false ? 60 * U : 0),
        Math.round((isSquare ? 21 : 24) * U),
        Math.round(16 * U),
        500,
        FONT_BODY,
        tokens.headerSub,
        "left"
      );
    }

    ctx.restore();
  }

  /* ---------- Multi-Job Board (Auto-Adapting: 1 = Spotlight, 2 = Rich Dual, 3+ = Auto Grid) ---------- */
  function drawMultiJobBoard(ctx, x, y, w, h, U, jobs, tokens, formatId) {
    const count = jobs.length;

    if (count === 0) {
      ctx.save();
      fillRoundRect(ctx, x, y, w, h, 8 * U, tokens.cardBg);
      strokeRoundRect(ctx, x, y, w, h, 8 * U, tokens.cardBorder, 1.5 * U);
      ctx.fillStyle = tokens.metaText;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${Math.round(30 * U)}px ${FONT_DISPLAY}`;
      ctx.fillText("ยังไม่ได้เลือกตำแหน่งงาน", x + w / 2, y + h / 2 - 18 * U);
      ctx.font = `500 ${Math.round(21 * U)}px ${FONT_BODY}`;
      ctx.fillText("ติ๊กเลือกตำแหน่งที่ต้องการประกาศจากแถบด้านซ้าย", x + w / 2, y + h / 2 + 24 * U);
      ctx.restore();
      return;
    }

    // Smart Auto-Spotlight: when only 1 position is selected, fill canvas with Hero Spotlight layout!
    if (count === 1) {
      drawSingleSpotlight(ctx, x, y, w, h, U, jobs[0], tokens);
      return;
    }

    // Smart Rich Dual Layout: when 2 positions are selected on taller formats, use rich feature cards
    if (count === 2 && h >= 520 * U) {
      const gapY = Math.round(22 * U);
      const cardH = Math.min(Math.round(420 * U), Math.floor((h - gapY) / 2));
      const totalH = cardH * 2 + gapY;
      const startY = y + Math.max(0, Math.floor((h - totalH) / 2));
      drawRichDualCard(ctx, x, startY, w, cardH, U, jobs[0], tokens);
      drawRichDualCard(ctx, x, startY + cardH + gapY, w, cardH, U, jobs[1], tokens);
      return;
    }

    const useTwoCols =
      (formatId === "fb11" && count >= 4) ||
      (formatId !== "fb11" && formatId !== "story" && count >= 5) ||
      (formatId === "story" && count >= 7);

    const cols = useTwoCols ? 2 : 1;
    const rows = Math.ceil(count / cols);
    const gapX = Math.round(16 * U);
    const gapY = Math.round((rows >= 6 ? 11 : rows >= 4 ? 14 : 18) * U);

    const maxCardH = Math.round((cols === 1 ? (count === 3 ? 215 : 178) : 190) * U);
    const computedCardH = Math.floor((h - gapY * (rows - 1)) / rows);
    const cardH = Math.min(maxCardH, computedCardH);

    const totalGridH = cardH * rows + gapY * (rows - 1);
    const startY = y + Math.max(0, Math.floor((h - totalGridH) / 2));

    for (let i = 0; i < count; i++) {
      const job = jobs[i];
      const row = Math.floor(i / cols);
      const col = i % cols;

      const isLastSolo = cols === 2 && i === count - 1 && count % 2 === 1;
      const cardW = isLastSolo ? w : Math.floor((w - gapX * (cols - 1)) / cols);
      const cardX = x + (isLastSolo ? 0 : col * (cardW + gapX));
      const cardY = startY + row * (cardH + gapY);

      if (cols === 1 || isLastSolo) {
        drawWideJobCard(ctx, cardX, cardY, cardW, cardH, U, job, tokens);
      } else {
        drawGridJobCard(ctx, cardX, cardY, cardW, cardH, U, job, tokens);
      }
    }
  }

  // Rich Feature Card for 2-Position Posters (prevents empty whitespace on A4 / 4:5 / Story)
  function drawRichDualCard(ctx, x, y, w, h, U, job, tokens) {
    drawCardShell(ctx, x, y, w, h, U, job.urgent, tokens);

    const padL = 32 * U;
    const padR = 26 * U;
    const padT = 22 * U;
    const padB = 20 * U;
    const innerX = x + padL;
    const innerW = w - padL - padR;
    let curY = y + padT;

    // Row 1: Badges + Quota
    let bx = innerX;
    const bFont = Math.round(17 * U);
    if (job.urgent) {
      const b = drawPill(ctx, "รับด่วน", bx, curY, bFont, 13 * U, 5 * U, tokens.urgentBg, tokens.urgentText, null, 700);
      bx += b.width + 8 * U;
    }
    if ((job.type || "").trim()) {
      const b = drawPill(ctx, job.type.trim(), bx, curY, bFont, 12 * U, 5 * U, tokens.typeBg, tokens.typeText, null, 600);
      bx += b.width + 8 * U;
    }
    if ((job.quota || "").trim()) {
      drawPill(ctx, `รับ ${job.quota.trim()}`, bx, curY, bFont, 12 * U, 5 * U, tokens.salaryBg, tokens.salaryText, null, 700);
    }

    // Salary Pill pinned top-right
    const hasSalary = Boolean((job.salary || "").trim());
    let salW = 0;
    if (hasSalary) {
      const salFont = Math.round(23 * U);
      ctx.save();
      ctx.font = `700 ${salFont}px ${FONT_BODY}`;
      salW = Math.min(innerW * 0.42, Math.max(190 * U, ctx.measureText(job.salary.trim()).width + 32 * U));
      ctx.restore();
      const salH = Math.round(46 * U);
      const salX = innerX + innerW - salW;
      fillRoundRect(ctx, salX, curY, salW, salH, 4 * U, tokens.salaryBg);
      drawFittedSingleLine(
        ctx,
        job.salary.trim(),
        salX + salW / 2,
        curY + salH / 2 + 1 * U,
        salW - 18 * U,
        salFont,
        Math.round(15 * U),
        700,
        FONT_BODY,
        tokens.salaryText,
        "center"
      );
    }

    curY += 44 * U;

    // Row 2: Large Job Title
    const titleSize = Math.round(36 * U);
    drawFittedSingleLine(
      ctx,
      job.title || "ไม่ระบุตำแหน่ง",
      innerX,
      curY + titleSize * 0.45,
      hasSalary ? innerW - salW - 18 * U : innerW,
      titleSize,
      Math.round(22 * U),
      700,
      FONT_DISPLAY,
      tokens.titleText,
      "left"
    );
    curY += titleSize + 14 * U;

    // Row 3: Branch line
    if ((job.branch || "").trim()) {
      const iconS = Math.round(21 * U);
      drawPinIcon(ctx, innerX + iconS * 0.4, curY + 12 * U, iconS, BRAND.red500);
      drawFittedSingleLine(
        ctx,
        `สาขา: ${job.branch.trim()}`,
        innerX + iconS + 8 * U,
        curY + 12 * U,
        innerW - iconS - 10 * U,
        Math.round(21 * U),
        Math.round(15 * U),
        600,
        FONT_BODY,
        tokens.metaText,
        "left"
      );
      curY += 34 * U;
    }

    // Row 4: Key details / requirements bullets filling remaining card cleanly
    const maxBottom = y + h - padB;
    const reqItems = (job.requirements || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (reqItems.length > 0 && maxBottom - curY > 36 * U) {
      ctx.save();
      ctx.strokeStyle = tokens.cardBorder;
      ctx.lineWidth = 1.2 * U;
      ctx.beginPath();
      ctx.moveTo(innerX, curY);
      ctx.lineTo(innerX + innerW, curY);
      ctx.stroke();
      ctx.restore();
      curY += 14 * U;

      const reqFont = Math.round(18 * U);
      const lineH = Math.round(reqFont * 1.48);
      ctx.save();
      ctx.font = `500 ${reqFont}px ${FONT_BODY}`;
      ctx.fillStyle = tokens.titleText;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";

      for (let i = 0; i < reqItems.length; i++) {
        if (curY + lineH > maxBottom) break;
        const lines = wrapText(ctx, reqItems[i], innerW - 26 * U, 2);
        drawCheckCircleIcon(
          ctx,
          innerX + 9 * U,
          curY + reqFont * 0.58,
          17 * U,
          tokens.id === "zaab-charcoal" ? BRAND.blue900 : BRAND.blue100,
          tokens.id === "zaab-charcoal" ? BRAND.blue100 : BRAND.blue900
        );
        lines.forEach((ln, lIdx) => {
          if (curY + lIdx * lineH + reqFont <= maxBottom) {
            ctx.fillText(ln, innerX + 24 * U, curY + lIdx * lineH);
          }
        });
        curY += lines.length * lineH + 6 * U;
      }
      ctx.restore();
    }
  }

  // Dimensional elevated card shell with crisp border & accent bar
  function drawCardShell(ctx, x, y, w, h, U, isUrgent, tokens) {
    const r = Math.round((tokens.id === "zaab-agency" ? 14 : 10) * U);
    ctx.save();
    ctx.shadowColor = tokens.id === "zaab-agency" ? "rgba(16, 63, 107, 0.13)" : tokens.cardShadow;
    ctx.shadowBlur = (tokens.id === "zaab-agency" ? 20 : 12) * U;
    ctx.shadowOffsetY = (tokens.id === "zaab-agency" ? 6 : 4) * U;
    fillRoundRect(ctx, x, y, w, h, r, tokens.cardBg);
    ctx.restore();

    strokeRoundRect(
      ctx,
      x,
      y,
      w,
      h,
      r,
      isUrgent ? rgba(BRAND.red700, 0.45) : tokens.cardBorder,
      isUrgent ? 1.8 * U : 1.4 * U
    );

    // Crisp left vertical gradient accent bar
    const barW = Math.round(9 * U);
    const barGrad = ctx.createLinearGradient(x, y, x, y + h);
    if (isUrgent) {
      barGrad.addColorStop(0, "#EF233C");
      barGrad.addColorStop(1, BRAND.red900);
    } else {
      barGrad.addColorStop(0, tokens.cardBar);
      barGrad.addColorStop(1, mixColor(tokens.cardBar, "#000000", 0.25));
    }
    fillRoundRect(ctx, x, y, barW, h, { tl: r, tr: 0, br: 0, bl: r }, barGrad);
  }

  // 1-Column Horizontal Job Card
  function drawWideJobCard(ctx, x, y, w, h, U, job, tokens) {
    drawCardShell(ctx, x, y, w, h, U, job.urgent, tokens);

    const compact = h < 110 * U;
    const innerX = x + 26 * U;
    const innerRight = x + w - 22 * U;
    const hasSalary = Boolean((job.salary || "").trim());

    let rightColW = 0;
    if (hasSalary) {
      const salFont = Math.round((compact ? 22 : 25) * U);
      ctx.save();
      ctx.font = `700 ${salFont}px ${FONT_BODY}`;
      const measured = ctx.measureText(job.salary.trim()).width + 32 * U;
      rightColW = Math.min(w * 0.38, Math.max(170 * U, measured));
      ctx.restore();

      const salH = Math.round((compact ? 42 : 48) * U);
      const salX = innerRight - rightColW;
      const hasQuota = Boolean((job.quota || "").trim());
      const salY = hasQuota ? y + h * 0.5 - salH * 0.68 : y + (h - salH) / 2;

      drawSalaryBadge(
        ctx,
        job.salary.trim(),
        salX,
        salY,
        rightColW,
        salH,
        salFont,
        Math.round(15 * U),
        tokens.salaryBg,
        tokens.salaryText,
        tokens.id === "zaab-agency"
      );

      if (hasQuota) {
        drawFittedSingleLine(
          ctx,
          `รับ ${job.quota.trim()}`,
          salX + rightColW / 2,
          salY + salH + 16 * U,
          rightColW,
          Math.round((compact ? 17 : 19) * U),
          Math.round(14 * U),
          600,
          FONT_BODY,
          tokens.metaText,
          "center"
        );
      }
    } else if ((job.quota || "").trim()) {
      rightColW = 130 * U;
      drawFittedSingleLine(
        ctx,
        `รับ ${job.quota.trim()}`,
        innerRight,
        y + h / 2,
        rightColW,
        Math.round(20 * U),
        Math.round(15 * U),
        700,
        FONT_BODY,
        BRAND.red700,
        "right"
      );
    }

    const leftMaxW = innerRight - innerX - (rightColW ? rightColW + 20 * U : 0);
    const hasBranch = Boolean((job.branch || "").trim());
    const titleY = hasBranch ? y + h * 0.36 : y + h * 0.5;

    let badgeOffset = 0;
    const badgeFont = Math.round((compact ? 15 : 17) * U);
    if (job.urgent) {
      const b = drawUrgentPill(
        ctx,
        "รับด่วน",
        innerX,
        titleY - (badgeFont + 10 * U) / 2,
        badgeFont,
        11 * U,
        5 * U,
        tokens.urgentBg,
        tokens.urgentText
      );
      badgeOffset += b.width + 10 * U;
    }

    const titleBase = Math.round((compact ? 26 : 30) * U);
    drawFittedSingleLine(
      ctx,
      job.title || "ไม่ระบุชื่อตำแหน่ง",
      innerX + badgeOffset,
      titleY,
      Math.max(120 * U, leftMaxW - badgeOffset),
      titleBase,
      Math.round(19 * U),
      700,
      FONT_DISPLAY,
      tokens.titleText,
      "left"
    );

    if (hasBranch || (job.type || "").trim()) {
      const metaY = y + h * 0.7;
      let mx = innerX;
      if (hasBranch) {
        const iconSize = Math.round((compact ? 19 : 21) * U);
        drawPinIcon(ctx, mx + iconSize * 0.4, metaY, iconSize, BRAND.red500);
        mx += iconSize + 6 * U;

        const branchFont = Math.round((compact ? 19 : 22) * U);
        const typeW = (job.type || "").trim() ? 140 * U : 0;
        drawFittedSingleLine(
          ctx,
          `สาขา: ${job.branch.trim()}`,
          mx,
          metaY,
          Math.max(100 * U, leftMaxW - (mx - innerX) - typeW),
          branchFont,
          Math.round(15 * U),
          500,
          FONT_BODY,
          tokens.metaText,
          "left"
        );

        ctx.save();
        ctx.font = `500 ${branchFont}px ${FONT_BODY}`;
        mx += Math.min(leftMaxW - (mx - innerX) - typeW, ctx.measureText(`สาขา: ${job.branch.trim()}`).width) + 12 * U;
        ctx.restore();
      }

      if ((job.type || "").trim() && mx + 70 * U < innerX + leftMaxW) {
        const tFont = Math.round((compact ? 14 : 16) * U);
        drawPill(
          ctx,
          job.type.trim(),
          mx,
          metaY - (tFont + 8 * U) / 2,
          tFont,
          10 * U,
          4 * U,
          tokens.typeBg,
          tokens.typeText,
          null,
          600
        );
      }
    }
  }

  // 2-Column Grid Job Card (Proportional zero-overlap bands)
  function drawGridJobCard(ctx, x, y, w, h, U, job, tokens) {
    drawCardShell(ctx, x, y, w, h, U, job.urgent, tokens);

    const padL = 22 * U;
    const padR = 16 * U;
    const compact = h < 138 * U;
    const padT = Math.round((compact ? 10 : 14) * U);
    const padB = Math.round((compact ? 10 : 14) * U);
    const innerX = x + padL;
    const innerW = w - padL - padR;
    const innerTop = y + padT;
    const innerH = Math.max(60 * U, h - padT - padB);

    const hasSalary = Boolean((job.salary || "").trim());
    const hasBranch = Boolean((job.branch || "").trim());
    const hasBadgeRow = job.urgent || (job.type || "").trim() || (job.quota || "").trim();

    if (!compact) {
      let curY = innerTop;

      if (hasBadgeRow) {
        const bFont = Math.round(Math.min(15 * U, innerH * 0.11));
        const pillPadY = Math.max(3 * U, bFont * 0.24);
        const pillH = bFont + pillPadY * 2;
        let bx = innerX;

        if (job.urgent) {
          const b = drawUrgentPill(ctx, "รับด่วน", bx, curY, bFont, 9 * U, pillPadY, tokens.urgentBg, tokens.urgentText);
          bx += b.width + 7 * U;
        }
        if ((job.type || "").trim()) {
          const b = drawPill(ctx, job.type.trim(), bx, curY, bFont, 9 * U, pillPadY, tokens.typeBg, tokens.typeText, null, 600);
          bx += b.width + 7 * U;
        }
        if ((job.quota || "").trim() && bx + 65 * U < innerX + innerW) {
          const qText = `รับ ${job.quota.trim()}`;
          ctx.save();
          ctx.font = `700 ${bFont}px ${FONT_BODY}`;
          const qw = ctx.measureText(qText).width + 16 * U;
          ctx.restore();
          drawPill(
            ctx,
            qText,
            innerX + innerW - qw,
            curY,
            bFont,
            8 * U,
            pillPadY,
            tokens.id === "zaab-charcoal" ? "rgba(190,217,226,0.14)" : rgba(BRAND.blue900, 0.08),
            tokens.id === "zaab-charcoal" ? BRAND.blue100 : BRAND.blue900,
            null,
            700
          );
        }
        curY += pillH + Math.max(6 * U, innerH * 0.05);
      }

      const salH = hasSalary ? Math.round(Math.min(39 * U, Math.max(28 * U, innerH * 0.25))) : 0;
      const salY = innerTop + innerH - salH;

      if (hasSalary) {
        const salFont = Math.round(Math.min(20 * U, salH * 0.56));
        drawSalaryBadge(
          ctx,
          job.salary.trim(),
          innerX,
          salY,
          innerW,
          salH,
          salFont,
          Math.round(13 * U),
          tokens.salaryBg,
          tokens.salaryText,
          tokens.id === "zaab-agency"
        );
      }

      const middleBottom = hasSalary ? salY - Math.max(8 * U, innerH * 0.06) : innerTop + innerH;
      const middleH = Math.max(28 * U, middleBottom - curY);

      if (hasBranch) {
        const titleCenterY = curY + middleH * 0.34;
        const branchCenterY = curY + middleH * 0.78;
        const titleSize = Math.round(Math.min(26 * U, middleH * 0.4));
        const branchSize = Math.round(Math.min(18 * U, middleH * 0.28));

        drawFittedSingleLine(
          ctx,
          job.title || "ไม่ระบุตำแหน่ง",
          innerX,
          titleCenterY,
          innerW,
          titleSize,
          Math.round(16 * U),
          700,
          FONT_DISPLAY,
          tokens.titleText,
          "left"
        );

        const iconSize = Math.round(branchSize * 0.95);
        drawPinIcon(ctx, innerX + iconSize * 0.4, branchCenterY, iconSize, BRAND.red500);
        drawFittedSingleLine(
          ctx,
          job.branch.trim(),
          innerX + iconSize + 6 * U,
          branchCenterY,
          innerW - iconSize - 6 * U,
          branchSize,
          Math.round(13 * U),
          500,
          FONT_BODY,
          tokens.metaText,
          "left"
        );
      } else {
        drawFittedSingleLine(
          ctx,
          job.title || "ไม่ระบุตำแหน่ง",
          innerX,
          curY + middleH * 0.5,
          innerW,
          Math.round(Math.min(26 * U, middleH * 0.5)),
          Math.round(16 * U),
          700,
          FONT_DISPLAY,
          tokens.titleText,
          "left"
        );
      }
    } else {
      // Compact 3-band layout (zero overlap even for 7–12 jobs on 1:1)
      const salH = hasSalary ? Math.round(Math.min(30 * U, Math.max(22 * U, innerH * 0.28))) : 0;
      const salY = innerTop + innerH - salH;

      if (hasSalary) {
        const salFont = Math.round(Math.min(17 * U, salH * 0.58));
        drawSalaryBadge(
          ctx,
          job.salary.trim(),
          innerX,
          salY,
          innerW,
          salH,
          salFont,
          Math.round(12 * U),
          tokens.salaryBg,
          tokens.salaryText,
          tokens.id === "zaab-agency"
        );
      }

      const upperH = Math.max(36 * U, (hasSalary ? salY - 7 * U : innerTop + innerH) - innerTop);
      const titleCenterY = hasBranch ? innerTop + upperH * 0.3 : innerTop + upperH * 0.5;

      let titleX = innerX;
      let titleW = innerW;
      if (job.urgent) {
        const bFont = Math.round(Math.min(13 * U, upperH * 0.24));
        const bH = bFont + 6 * U;
        const b = drawUrgentPill(ctx, "ด่วน", innerX, titleCenterY - bH / 2, bFont, 7 * U, 3 * U, tokens.urgentBg, tokens.urgentText);
        titleX += b.width + 7 * U;
        titleW -= b.width + 7 * U;
      }

      drawFittedSingleLine(
        ctx,
        job.title || "ไม่ระบุตำแหน่ง",
        titleX,
        titleCenterY,
        Math.max(80 * U, titleW),
        Math.round(Math.min(22 * U, upperH * 0.36)),
        Math.round(14 * U),
        700,
        FONT_DISPLAY,
        tokens.titleText,
        "left"
      );

      if (hasBranch) {
        const branchCenterY = innerTop + upperH * 0.76;
        const branchFont = Math.round(Math.min(16 * U, upperH * 0.26));
        const iconSize = Math.round(branchFont * 0.95);
        drawPinIcon(ctx, innerX + iconSize * 0.4, branchCenterY, iconSize, BRAND.red500);
        drawFittedSingleLine(
          ctx,
          job.branch.trim(),
          innerX + iconSize + 5 * U,
          branchCenterY,
          innerW - iconSize - 5 * U,
          branchFont,
          Math.round(12 * U),
          500,
          FONT_BODY,
          tokens.metaText,
          "left"
        );
      }
    }
  }

  /* ---------- Single-Position Spotlight Mode ---------- */
  function drawSingleSpotlight(ctx, x, y, w, h, U, job, tokens) {
    const r = Math.round(8 * U);
    ctx.save();
    ctx.shadowColor = tokens.cardShadow;
    ctx.shadowBlur = 8 * U;
    ctx.shadowOffsetY = 3 * U;
    fillRoundRect(ctx, x, y, w, h, r, tokens.cardBg);
    ctx.restore();

    strokeRoundRect(ctx, x, y, w, h, r, tokens.cardBorder, 1.5 * U);

    // Top brand accent strip
    fillRoundRect(ctx, x, y, w, 10 * U, { tl: r, tr: r, br: 0, bl: 0 }, job && job.urgent ? BRAND.red700 : tokens.primary);

    if (!job) {
      ctx.save();
      ctx.fillStyle = tokens.metaText;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${Math.round(28 * U)}px ${FONT_DISPLAY}`;
      ctx.fillText("ยังไม่มีตำแหน่งในคลัง", x + w / 2, y + h / 2);
      ctx.restore();
      return;
    }

    const pad = Math.round(36 * U);
    const innerX = x + pad;
    const innerW = w - pad * 2;
    let curY = y + 34 * U;

    // Badges Row
    let bx = innerX;
    const bFont = Math.round(19 * U);
    if (job.urgent) {
      const b = drawPill(ctx, "รับสมัครด่วน", bx, curY, bFont, 15 * U, 6 * U, tokens.urgentBg, tokens.urgentText, null, 700);
      bx += b.width + 10 * U;
    }
    if ((job.type || "").trim()) {
      const b = drawPill(ctx, job.type.trim(), bx, curY, bFont, 14 * U, 6 * U, tokens.typeBg, tokens.typeText, null, 600);
      bx += b.width + 10 * U;
    }
    if ((job.quota || "").trim()) {
      drawPill(
        ctx,
        `รับ ${job.quota.trim()}`,
        bx,
        curY,
        bFont,
        14 * U,
        6 * U,
        tokens.salaryBg,
        tokens.salaryText,
        null,
        700
      );
    }

    curY += bFont + 32 * U;

    ctx.save();
    ctx.font = `600 ${Math.round(20 * U)}px ${FONT_BODY}`;
    ctx.fillStyle = tokens.metaText;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("ตำแหน่งที่เปิดรับสมัคร", innerX, curY);
    ctx.restore();
    curY += 32 * U;

    const titleFontSize = Math.round(50 * U);
    ctx.save();
    ctx.font = `700 ${titleFontSize}px ${FONT_DISPLAY}`;
    const titleLines = wrapText(ctx, job.title || "ไม่ระบุตำแหน่ง", innerW, 2);
    ctx.fillStyle = tokens.titleText;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, innerX, curY + idx * (titleFontSize * 1.2));
    });
    ctx.restore();
    curY += titleLines.length * (titleFontSize * 1.2) + 22 * U;

    // Two Highlight Info Boxes: Branch + Salary
    const boxGap = 16 * U;
    const boxW = (innerW - boxGap) / 2;
    const boxH = Math.round(96 * U);

    // Branch Box
    fillRoundRect(ctx, innerX, curY, boxW, boxH, 6 * U, tokens.id === "zaab-charcoal" ? "#242426" : BRAND.greyPanel);
    strokeRoundRect(ctx, innerX, curY, boxW, boxH, 6 * U, tokens.cardBorder, 1.5 * U);
    drawPinIcon(ctx, innerX + 24 * U, curY + 29 * U, 21 * U, BRAND.red500);
    ctx.save();
    ctx.font = `600 ${Math.round(18 * U)}px ${FONT_BODY}`;
    ctx.fillStyle = tokens.metaText;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("สาขาที่ปฏิบัติงาน", innerX + 40 * U, curY + 29 * U);
    ctx.restore();
    drawFittedSingleLine(
      ctx,
      (job.branch || "ตามที่บริษัทกำหนด").trim(),
      innerX + 20 * U,
      curY + 65 * U,
      boxW - 40 * U,
      Math.round(24 * U),
      Math.round(16 * U),
      700,
      FONT_BODY,
      tokens.titleText,
      "left"
    );

    // Salary Box
    const salBoxX = innerX + boxW + boxGap;
    fillRoundRect(ctx, salBoxX, curY, boxW, boxH, 6 * U, tokens.salaryBg);
    ctx.save();
    ctx.font = `600 ${Math.round(18 * U)}px ${FONT_BODY}`;
    ctx.fillStyle = tokens.salaryText;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("รายได้ / ค่าตอบแทน", salBoxX + 20 * U, curY + 29 * U);
    ctx.restore();
    drawFittedSingleLine(
      ctx,
      (job.salary || "ตามโครงสร้างบริษัท").trim(),
      salBoxX + 20 * U,
      curY + 65 * U,
      boxW - 40 * U,
      Math.round(26 * U),
      Math.round(16 * U),
      700,
      FONT_BODY,
      tokens.salaryText,
      "left"
    );

    curY += boxH + 24 * U;

    // Divider
    ctx.save();
    ctx.strokeStyle = tokens.cardBorder;
    ctx.lineWidth = 1.5 * U;
    ctx.beginPath();
    ctx.moveTo(innerX, curY);
    ctx.lineTo(innerX + innerW, curY);
    ctx.stroke();
    ctx.restore();
    curY += 20 * U;

    const reqItems = (job.requirements || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const displayReqs =
      reqItems.length > 0
        ? reqItems
        : [
            "ยินดีต้อนรับทั้งผู้มีประสบการณ์และผู้เริ่มต้นใหม่ มีสอนงานให้",
            "รักงานบริการ ยิ้มแย้มแจ่มใส ทำงานร่วมกับทีมได้",
            "สามารถทำงานเป็นกะและวันหยุดเสาร์-อาทิตย์ได้",
          ];

    ctx.save();
    ctx.font = `700 ${Math.round(22 * U)}px ${FONT_DISPLAY}`;
    ctx.fillStyle = tokens.id === "zaab-charcoal" ? BRAND.red100 : BRAND.blue900;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("คุณสมบัติและรายละเอียดงาน", innerX, curY);
    ctx.restore();
    curY += 36 * U;

    const maxBottom = y + h - 26 * U;
    const availReqH = maxBottom - curY;
    const reqFontSize = Math.round((availReqH < 180 * U ? 20 : availReqH > 320 * U ? 25 : 22) * U);
    const lineH = Math.round(reqFontSize * 1.5); // Generous Thai line-height per DESIGN.md

    ctx.save();
    ctx.font = `500 ${reqFontSize}px ${FONT_BODY}`;
    ctx.fillStyle = tokens.titleText;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    for (let i = 0; i < displayReqs.length; i++) {
      if (curY + lineH > maxBottom) break;
      const lines = wrapText(ctx, displayReqs[i], innerW - 36 * U, 4);
      drawCheckCircleIcon(
        ctx,
        innerX + 11 * U,
        curY + reqFontSize * 0.62,
        22 * U,
        tokens.id === "zaab-charcoal" ? BRAND.blue900 : BRAND.blue100,
        tokens.id === "zaab-charcoal" ? BRAND.blue100 : BRAND.blue900
      );

      lines.forEach((line, lIdx) => {
        if (curY + lIdx * lineH + reqFontSize <= maxBottom) {
          ctx.fillText(line, innerX + 34 * U, curY + lIdx * lineH);
        }
      });
      curY += lines.length * lineH + 14 * U;
    }
    ctx.restore();
  }

  /* ---------- Benefits Strip (Unlimited dynamic rows) ---------- */
  function drawBenefitsStrip(ctx, x, y, w, h, U, benefits, tokens) {
    const r = Math.round(8 * U);
    fillRoundRect(ctx, x, y, w, h, r, tokens.benefitsBg);
    strokeRoundRect(ctx, x, y, w, h, r, tokens.benefitsBorder, 1.5 * U);

    const padX = 20 * U;
    const padY = 10 * U;
    const titleY = y + padY + 12 * U;

    ctx.save();
    ctx.font = `700 ${Math.round(18 * U)}px ${FONT_DISPLAY}`;
    ctx.fillStyle = tokens.benefitsTitle;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("สวัสดิการพนักงาน", x + padX, titleY);
    ctx.restore();

    const cols = pickBenefitCols(benefits.length);
    const rows = Math.ceil(benefits.length / cols);
    const gridTop = titleY + 18 * U;
    const gridH = Math.max(24 * U, y + h - padY - gridTop);
    const rowH = gridH / rows;
    const colW = (w - padX * 2) / cols;

    const iconS = Math.round(Math.min(19 * U, rowH * 0.62));
    const fontS = Math.round(Math.min(cols >= 4 ? 16 * U : 18 * U, rowH * 0.6));

    for (let i = 0; i < benefits.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const bx = x + padX + col * colW;
      const by = gridTop + row * rowH + rowH / 2;

      drawCheckCircleIcon(
        ctx,
        bx + iconS * 0.5,
        by,
        iconS,
        tokens.id === "zaab-charcoal" ? BRAND.blue900 : BRAND.blue700,
        "#FFFFFF"
      );

      drawFittedSingleLine(
        ctx,
        benefits[i],
        bx + iconS + 7 * U,
        by,
        colW - iconS - 14 * U,
        fontS,
        Math.round(11 * U),
        600,
        FONT_BODY,
        tokens.benefitsText,
        "left"
      );
    }
  }

  /* ---------- Contact Footer with Locked Official QR Code ---------- */
  function drawFooter(ctx, W, y, h, padX, contentW, U, state, tokens, assets) {
    ctx.save();
    ctx.fillStyle = tokens.footerBg;
    ctx.fillRect(0, y, W, h);

    if (tokens.footerBorder && tokens.footerBorder !== "transparent") {
      ctx.fillStyle = tokens.footerBorder;
      ctx.fillRect(0, y, W, 5 * U);
    }

    // QR Code Card on Right (clean white flat-ish card with generous bottom padding)
    const qrCardH = Math.min(h - 24 * U, 178 * U);
    const qrLabelBand = Math.round(32 * U);
    const qrPadTop = Math.round(9 * U);
    const qrBoxSize = Math.max(60 * U, Math.round(qrCardH - qrPadTop - qrLabelBand));
    const qrCardW = Math.round(qrBoxSize + 22 * U);
    const qrCardX = W - padX - qrCardW;
    const qrCardY = y + (h - qrCardH) / 2;

    fillRoundRect(ctx, qrCardX, qrCardY, qrCardW, qrCardH, 6 * U, "#FFFFFF");
    strokeRoundRect(ctx, qrCardX, qrCardY, qrCardW, qrCardH, 6 * U, BRAND.warmMist, 1.5 * U);

    const qrImgX = qrCardX + 11 * U;
    const qrImgY = qrCardY + qrPadTop;

    if (assets.qrImg) {
      drawImageContain(ctx, assets.qrImg, qrImgX, qrImgY, qrBoxSize, qrBoxSize);
    } else {
      drawPlaceholderQr(ctx, qrImgX, qrImgY, qrBoxSize, BRAND.blue900);
    }

    drawFittedSingleLine(
      ctx,
      (state.content.qrLabel || "สแกนสมัครงาน").trim(),
      qrCardX + qrCardW / 2,
      qrImgY + qrBoxSize + qrLabelBand * 0.5,
      qrCardW - 14 * U,
      Math.round(14 * U),
      Math.round(11 * U),
      700,
      FONT_BODY,
      BRAND.warmCharcoal,
      "center"
    );

    // Contact Details on Left
    const leftW = qrCardX - padX - 24 * U;
    const phone = (state.content.phone || "").trim();
    const lineId = (state.content.line || "").trim();
    const note = (state.content.email || "").trim()
      ? `${state.content.email.trim()}${state.content.contactNote ? "  ·  " + state.content.contactNote.trim() : ""}`
      : (state.content.contactNote || "").trim();

    const centerY = y + h / 2;

    ctx.font = `700 ${Math.round(19 * U)}px ${FONT_DISPLAY}`;
    ctx.fillStyle = tokens.footerAccent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("สนใจสมัครงาน / สอบถามฝ่ายบุคคล", padX, centerY - 46 * U);

    let cx = padX;
    const contactRowY = centerY - 6 * U;

    if (phone) {
      const iconS = Math.round(25 * U);
      drawPhoneIcon(ctx, cx + iconS * 0.45, contactRowY, iconS, tokens.footerAccent);
      cx += iconS + 8 * U;
      const maxPhoneW = lineId ? leftW * 0.54 : leftW - iconS - 10 * U;
      const usedSize = drawFittedSingleLine(
        ctx,
        phone,
        cx,
        contactRowY,
        maxPhoneW,
        Math.round(28 * U),
        Math.round(18 * U),
        700,
        FONT_BODY,
        tokens.footerTitle,
        "left"
      );
      ctx.font = `700 ${usedSize}px ${FONT_BODY}`;
      cx += Math.min(maxPhoneW, ctx.measureText(phone).width) + 22 * U;
    }

    if (lineId) {
      const iconS = Math.round(25 * U);
      const remainingW = padX + leftW - cx;
      if (remainingW > 130 * U) {
        drawChatIcon(ctx, cx + iconS * 0.45, contactRowY, iconS, "#2E7D4F");
        cx += iconS + 8 * U;
        drawFittedSingleLine(
          ctx,
          `LINE: ${lineId}`,
          cx,
          contactRowY,
          padX + leftW - cx,
          Math.round(26 * U),
          Math.round(17 * U),
          700,
          FONT_BODY,
          tokens.footerTitle,
          "left"
        );
      }
    }

    if (note) {
      drawFittedSingleLine(
        ctx,
        note,
        padX,
        centerY + 38 * U,
        leftW,
        Math.round(18 * U),
        Math.round(14 * U),
        500,
        FONT_BODY,
        tokens.footerSub,
        "left"
      );
    }

    ctx.restore();
  }

  /* ==========================================================================
     PRO AGENCY EDITORIAL ENGINE — 4 Luxury Colorways with Dimensional Frames:
     - zaab-agency   : Warm Ivory + Crimson + Royal Navy (Original Approved!)
     - zaab-red      : Champagne Ivory + Deep Crimson + Burnished Gold + Double Gold Frame
     - zaab-blue     : Crisp Alabaster White (A4 Ink-Saving) + Royal Navy + Sapphire + Executive Corner Frame
     - zaab-charcoal : Obsidian Dark + Glass-Bevel Slate Cards + Crimson + Metallic Gold Frame
     ========================================================================== */
  function buildAgencyPalette(state) {
    const themeId = state.brand.theme || "zaab-agency";
    const userPrimary = state.brand.primaryColor || "#C41E24";
    const userPair = state.brand.accentColor || "#103F6B";

    if (themeId === "zaab-red") {
      return {
        id: "zaab-red",
        isDark: false,
        bgTop: "#FDF8F4",
        bgMid: "#F8EEE6",
        bgBot: "#EFE1D5",
        fadeHex: "#F8EEE6",
        orb1: rgba("#B4242E", 0.08),
        orb2: rgba("#D97706", 0.08),
        trim1: "#8B1218",
        trim2: "#F59E0B",
        trim3: "#C41E24",
        frameOuter: rgba("#B4242E", 0.24),
        frameInner: rgba("#D97706", 0.36),
        frameStyle: "double",
        primary: "#A61118",
        secondary: "#5C0D12",
        gold: "#D97706",
        titleColor: "#6B0F15",
        subtitleColor: "#B45309",
        pillBg: "#EFE2D4",
        pillText: "#3B1517",
        cardBg: "#FFFFFF",
        cardBorder: "rgba(180, 36, 46, 0.2)",
        cardInnerBevel: "rgba(245, 158, 11, 0.28)",
        cardShadow: "rgba(92, 13, 18, 0.14)",
        ink: "#1F1717",
        muted: "#645350",
        infoIconBg: "rgba(166, 17, 24, 0.09)",
        infoIconColor: "#9B1319",
        salGradA: "#D97706",
        salGradB: "#9A3412",
        salTopTrim: "#FDE047",
        leftCardHeadA: "#B91C1C",
        leftCardHeadB: "#7E1319",
        rightCardHeadA: "#6B1D1D",
        rightCardHeadB: "#3D0A0E",
        benefitTabA: "#9B1319",
        benefitTabB: "#5C0D12",
        benefitBadgeBg: "#FEF3C7",
        benefitIconColor: "#B4242E",
        footerGradA: "#7E1319",
        footerGradB: "#42080C",
        footerLight: false,
        footerText: "#FFFFFF",
        footerSub: "#FDE68A",
        ctaGradA: "#F59E0B",
        ctaGradB: "#B45309",
        ctaText: "#FFFFFF",
        ctaBorder: "rgba(254, 240, 138, 0.7)",
        qrBorder: "#7E1319",
        qrInnerRim: "rgba(245, 158, 11, 0.6)",
      };
    }

    if (themeId === "zaab-blue") {
      return {
        id: "zaab-blue",
        isDark: false,
        bgTop: "#FFFFFF",
        bgMid: "#F8FBFD",
        bgBot: "#EEF4F9",
        fadeHex: "#F8FBFD",
        orb1: rgba("#155793", 0.055),
        orb2: rgba("#3D82C5", 0.065),
        trim1: "#103F6B",
        trim2: "#3D82C5",
        trim3: "#C41E24",
        frameOuter: rgba("#103F6B", 0.22),
        frameInner: rgba("#3D82C5", 0.28),
        frameStyle: "corners",
        primary: "#155793",
        secondary: "#103F6B",
        gold: "#3D82C5",
        titleColor: "#103F6B",
        subtitleColor: "#1D60AE",
        pillBg: "#E3EFF7",
        pillText: "#103F6B",
        cardBg: "#FFFFFF",
        cardBorder: "rgba(16, 63, 107, 0.18)",
        cardInnerBevel: "rgba(61, 130, 197, 0.22)",
        cardShadow: "rgba(16, 63, 107, 0.11)",
        ink: "#16202A",
        muted: "#526375",
        infoIconBg: "#E6F1F8",
        infoIconColor: "#103F6B",
        salGradA: "#155793",
        salGradB: "#0B2C4D",
        salTopTrim: "#7DD3FC",
        leftCardHeadA: "#103F6B",
        leftCardHeadB: "#0A2A48",
        rightCardHeadA: "#1D60AE",
        rightCardHeadB: "#12427A",
        benefitTabA: "#103F6B",
        benefitTabB: "#0B2C4D",
        benefitBadgeBg: "#E3EFF7",
        benefitIconColor: "#155793",
        footerGradA: "#EDF4F9",
        footerGradB: "#E2ECF4",
        footerLight: true,
        footerText: "#103F6B",
        footerSub: "#475569",
        ctaGradA: "#155793",
        ctaGradB: "#0D3559",
        ctaText: "#FFFFFF",
        ctaBorder: "rgba(125, 211, 252, 0.6)",
        qrBorder: "#103F6B",
        qrInnerRim: "rgba(61, 130, 197, 0.45)",
      };
    }

    if (themeId === "zaab-charcoal") {
      return {
        id: "zaab-charcoal",
        isDark: true,
        bgTop: "#20222A",
        bgMid: "#181A20",
        bgBot: "#111217",
        fadeHex: "#181A20",
        orb1: rgba("#DB4E3A", 0.16),
        orb2: rgba("#F59E0B", 0.11),
        trim1: "#DB4E3A",
        trim2: "#F59E0B",
        trim3: "#FDE047",
        frameOuter: "rgba(245, 158, 11, 0.36)",
        frameInner: "rgba(255, 255, 255, 0.1)",
        frameStyle: "double",
        primary: "#DB4E3A",
        secondary: "#F59E0B",
        gold: "#FBBF24",
        titleColor: "#FFFFFF",
        subtitleColor: "#FBBF24",
        pillBg: "rgba(255, 255, 255, 0.1)",
        pillText: "#F3F4F6",
        cardBg: "#252832",
        cardBorder: "rgba(245, 158, 11, 0.28)",
        cardInnerBevel: "rgba(255, 255, 255, 0.12)",
        cardShadow: "rgba(0, 0, 0, 0.45)",
        ink: "#F3F4F6",
        muted: "#CBD5E1",
        infoIconBg: "rgba(251, 191, 36, 0.14)",
        infoIconColor: "#FBBF24",
        salGradA: "#D9262E",
        salGradB: "#8B1117",
        salTopTrim: "#FDE047",
        leftCardHeadA: "#2E3546",
        leftCardHeadB: "#1C212C",
        rightCardHeadA: "#C41E24",
        rightCardHeadB: "#7E1319",
        benefitTabA: "#D97706",
        benefitTabB: "#92400E",
        benefitBadgeBg: "rgba(219, 78, 58, 0.2)",
        benefitIconColor: "#FCA5A5",
        footerGradA: "#111217",
        footerGradB: "#090A0D",
        footerLight: false,
        footerText: "#FFFFFF",
        footerSub: "#D1D5DB",
        ctaGradA: "#EF233C",
        ctaGradB: "#A61118",
        ctaText: "#FFFFFF",
        ctaBorder: "rgba(253, 224, 71, 0.65)",
        qrBorder: "#F59E0B",
        qrInnerRim: "rgba(255, 255, 255, 0.4)",
      };
    }

    // Default approved: zaab-agency (Warm Ivory + Crimson + Navy)
    const NAVY = userPair && userPair !== "#DB4E3A" && userPair !== "#C41E24" ? userPair : BRAND.blue900;
    const CRIMSON = userPrimary && userPrimary !== "#103F6B" ? userPrimary : "#C41E24";
    return {
      id: "zaab-agency",
      isDark: false,
      bgTop: "#FDFBF7",
      bgMid: "#F7F3EC",
      bgBot: "#EFE7D9",
      fadeHex: "#F7F3EC",
      orb1: rgba(CRIMSON, 0.065),
      orb2: rgba(NAVY, 0.065),
      trim1: CRIMSON,
      trim2: "#F59E0B",
      trim3: NAVY,
      frameOuter: rgba(NAVY, 0.14),
      frameInner: rgba("#F59E0B", 0.24),
      frameStyle: "subtle",
      primary: CRIMSON,
      secondary: NAVY,
      gold: "#F59E0B",
      titleColor: NAVY,
      subtitleColor: CRIMSON,
      pillBg: "#EBE4D8",
      pillText: "#1F2937",
      cardBg: "#FFFFFF",
      cardBorder: "rgba(16, 63, 107, 0.14)",
      cardInnerBevel: "rgba(255, 255, 255, 0.9)",
      cardShadow: "rgba(16, 63, 107, 0.13)",
      ink: "#1F2937",
      muted: "#57534E",
      infoIconBg: rgba(NAVY, 0.09),
      infoIconColor: NAVY,
      salGradA: "#D9262E",
      salGradB: "#9B1319",
      salTopTrim: "#FBBF24",
      leftCardHeadA: "#155793",
      leftCardHeadB: "#0B2B4B",
      rightCardHeadA: "#D62828",
      rightCardHeadB: "#96141A",
      benefitTabA: "#155793",
      benefitTabB: NAVY,
      benefitBadgeBg: "#FDECEC",
      benefitIconColor: CRIMSON,
      footerGradA: "#144A7E",
      footerGradB: "#0B2B4B",
      footerLight: false,
      footerText: "#FFFFFF",
      footerSub: BRAND.blue100,
      ctaGradA: "#EF233C",
      ctaGradB: "#A61118",
      ctaText: "#FFFFFF",
      ctaBorder: "rgba(253, 224, 71, 0.55)",
      qrBorder: NAVY,
      qrInnerRim: "rgba(245, 158, 11, 0.45)",
    };
  }

  function drawDimensionalCardFrame(ctx, x, y, w, h, r, pal, U) {
    // Deep ambient drop shadow + crisp outer border + subtle inner bevel highlight for true 3D agency polish
    ctx.save();
    ctx.shadowColor = pal.cardShadow;
    ctx.shadowBlur = 22 * U;
    ctx.shadowOffsetY = 7 * U;
    fillRoundRect(ctx, x, y, w, h, r, pal.cardBg);
    ctx.restore();

    strokeRoundRect(ctx, x, y, w, h, r, pal.cardBorder, 1.6 * U);
    strokeRoundRect(ctx, x + 2 * U, y + 2 * U, w - 4 * U, h - 4 * U, Math.max(4, r - 2 * U), pal.cardInnerBevel, 1 * U);
  }

  function drawPosterArchitecturalFrame(ctx, W, H, footerY, U, pal) {
    if (pal.frameStyle === "subtle") return;
    ctx.save();
    const m = Math.round(16 * U);
    const frameH = footerY - m - 10 * U;
    if (pal.frameStyle === "double") {
      strokeRoundRect(ctx, m, m + 4 * U, W - m * 2, frameH, 12 * U, pal.frameOuter, 1.6 * U);
      strokeRoundRect(ctx, m + 5 * U, m + 9 * U, W - (m + 5 * U) * 2, frameH - 10 * U, 9 * U, pal.frameInner, 1 * U);
    } else if (pal.frameStyle === "corners") {
      // Crisp executive L-corner brackets around upper & lower body margins
      const len = Math.round(34 * U);
      ctx.strokeStyle = pal.frameOuter;
      ctx.lineWidth = 2.6 * U;
      ctx.lineCap = "square";
      const topY = m + 4 * U;
      const botY = footerY - 12 * U;
      // Top-left & Top-right
      ctx.beginPath();
      ctx.moveTo(m, topY + len);
      ctx.lineTo(m, topY);
      ctx.lineTo(m + len, topY);
      ctx.moveTo(W - m - len, topY);
      ctx.lineTo(W - m, topY);
      ctx.lineTo(W - m, topY + len);
      // Bottom-left & Bottom-right above footer
      ctx.moveTo(m, botY - len);
      ctx.lineTo(m, botY);
      ctx.lineTo(m + len, botY);
      ctx.moveTo(W - m - len, botY);
      ctx.lineTo(W - m, botY);
      ctx.lineTo(W - m, botY - len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderAgencyPoster(ctx, W, H, U, state, assets, fmt) {
    const isSquare = fmt.id === "fb11";
    const isStory = fmt.id === "story";
    const isA4 = fmt.id === "a4";

    const pal = buildAgencyPalette(state);
    const IVORY = pal.fadeHex;
    const NAVY = pal.secondary;
    const CRIMSON = pal.primary;
    const INK = pal.ink;
    const MUTED = pal.muted;

    const padX = Math.round(48 * U);
    const contentW = W - padX * 2;

    // 1. Layered Paper / Obsidian Base + Soft Ambient Depth Lighting + Subtle Graphic Dot Accents
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, pal.bgTop);
    bgGrad.addColorStop(0.55, pal.bgMid);
    bgGrad.addColorStop(1, pal.bgBot);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle ambient color washes
    ctx.save();
    const orb1 = ctx.createRadialGradient(W * 0.08, H * 0.48, 10, W * 0.08, H * 0.48, W * 0.48);
    orb1.addColorStop(0, pal.orb1);
    orb1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, W, H);

    const orb2 = ctx.createRadialGradient(W * 0.94, H * 0.72, 10, W * 0.94, H * 0.72, W * 0.44);
    orb2.addColorStop(0, pal.orb2);
    orb2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, W, H);

    // Compute hero header height up front so decorative margin patterns align cleanly
    const headerH = Math.round(
      isSquare ? H * 0.295 : isStory ? H * 0.25 : isA4 ? H * 0.285 : H * 0.305
    );

    if (state.brand.showPattern !== false) {
      drawDotGridDecor(ctx, 18 * U, headerH + 34 * U, 2, 7, 14 * U, 2.2 * U, rgba(CRIMSON, pal.isDark ? 0.28 : 0.16));
      drawDotGridDecor(ctx, W - 34 * U, headerH + 68 * U, 2, 7, 14 * U, 2.2 * U, rgba(pal.gold, pal.isDark ? 0.28 : 0.2));
    }
    ctx.restore();

    // Top thin 3-tone brand trim bar
    ctx.fillStyle = pal.trim1;
    ctx.fillRect(0, 0, W * 0.6, 8 * U);
    ctx.fillStyle = pal.trim2;
    ctx.fillRect(W * 0.6, 0, W * 0.14, 8 * U);
    ctx.fillStyle = pal.trim3;
    ctx.fillRect(W * 0.74, 0, W * 0.26, 8 * U);

    // Determine single vs multi view
    const activeJobs = state.jobs.filter((j) => j.active);
    const isSingleView = state.mode === "single" || activeJobs.length === 1;
    const singleJob =
      state.mode === "single"
        ? state.jobs.find((j) => j.id === state.spotlightJobId) || activeJobs[0] || state.jobs[0] || null
        : activeJobs[0] || null;

    // 2. Remaining Section Heights
    const footerH = Math.round(
      isSquare ? H * 0.135 : isStory ? H * 0.112 : isA4 ? H * 0.118 : H * 0.128
    );

    const benefitsList = (state.content.benefitsText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const showBenefits = Boolean(state.content.showBenefits) && benefitsList.length > 0;
    const benefitsCols = pickBenefitCols(benefitsList.length);
    const benefitsRows = Math.ceil(benefitsList.length / Math.max(1, benefitsCols));
    const idealRowH =
      benefitsRows === 1
        ? isSquare
          ? 60
          : 68
        : benefitsRows === 2
        ? isSquare
          ? 48
          : 54
        : benefitsRows === 3
        ? isSquare
          ? 42
          : 48
        : isSquare
        ? 34
        : 40;
    const benefitsCardH = showBenefits
      ? Math.min(Math.round(H * 0.27), Math.round((benefitsRows * idealRowH + 26) * U))
      : 0;
    const benefitsTabH = showBenefits ? Math.round(28 * U) : 0;

    // 3. Draw Hero Header with Softly Faded Storefront / Chef Photo
    const showHero = state.brand.showHero !== false && Boolean(assets.heroImg);
    if (showHero) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 8 * U, W, headerH + 12 * U);
      ctx.clip();
      drawImageCover(ctx, assets.heroImg, W * 0.34, 8 * U, W * 0.66, headerH + 12 * U, 0.5, 0.4);

      // Smooth horizontal fade matching current palette background (ivory, alabaster white, or obsidian dark!)
      const hFade = ctx.createLinearGradient(W * 0.32, 0, W * 0.8, 0);
      hFade.addColorStop(0, IVORY);
      hFade.addColorStop(0.28, rgba(IVORY, 0.96));
      hFade.addColorStop(0.64, rgba(IVORY, pal.isDark ? 0.52 : 0.34));
      hFade.addColorStop(1, rgba(IVORY, pal.isDark ? 0.18 : 0));
      ctx.fillStyle = hFade;
      ctx.fillRect(0, 8 * U, W, headerH + 12 * U);

      // Gentle bottom melt into canvas
      const vFade = ctx.createLinearGradient(0, headerH - 48 * U, 0, headerH + 20 * U);
      vFade.addColorStop(0, rgba(IVORY, 0));
      vFade.addColorStop(0.84, IVORY);
      vFade.addColorStop(1, IVORY);
      ctx.fillStyle = vFade;
      ctx.fillRect(0, headerH - 48 * U, W, 68 * U);
      ctx.restore();
    }

    // Logo top-left (large & commanding; adds sleek white plate ONLY in dark theme if logoPill is checked)
    const logoTop = Math.round(24 * U);
    const maxLogoH = Math.round((isSquare ? 96 : 116) * U);
    let heroCurY = logoTop;

    if (assets.logoImg) {
      const iw = assets.logoImg.naturalWidth || assets.logoImg.width;
      const ih = assets.logoImg.naturalHeight || assets.logoImg.height;
      const maxLogoW = Math.round((isSquare ? 300 : 340) * U);
      const ratio = Math.min(maxLogoW / iw, maxLogoH / ih);
      const lw = iw * ratio;
      const lh = ih * ratio;
      if (pal.isDark && state.brand.logoPill) {
        const px = 14 * U;
        const py = 8 * U;
        fillRoundRect(ctx, padX, logoTop, lw + px * 2, lh + py * 2, 10 * U, "#FFFFFF");
        ctx.drawImage(assets.logoImg, padX + px, logoTop + py, lw, lh);
        heroCurY = logoTop + lh + py * 2 + Math.round(10 * U);
      } else {
        ctx.drawImage(assets.logoImg, padX, logoTop, lw, lh);
        heroCurY = logoTop + lh + Math.round((isSquare ? 10 : 12) * U);
      }
    } else {
      ctx.save();
      const chiliS = Math.round((isSquare ? 46 : 54) * U);
      const wordSize = Math.round((isSquare ? 46 : 54) * U);
      ctx.font = `700 ${Math.round((isSquare ? 16 : 18) * U)}px ${FONT_EN}`;
      ctx.fillStyle = pal.isDark ? "#FBBF24" : BRAND.red500;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("ZAAB ELI", padX, logoTop + 2 * U);
      drawChiliMark(ctx, padX + 114 * U, logoTop + 14 * U, chiliS, BRAND.red500, BRAND.lime, -0.15);

      ctx.font = `800 ${wordSize}px ${FONT_DISPLAY}`;
      ctx.textBaseline = "top";
      const wordY = logoTop + Math.round((isSquare ? 22 : 26) * U);
      ctx.fillStyle = pal.isDark ? "#FF6B57" : BRAND.red500;
      ctx.fillText("แซ่บ", padX, wordY);
      const wZaab = ctx.measureText("แซ่บ").width;
      ctx.fillStyle = pal.isDark ? "#7DD3FC" : BRAND.blue500;
      ctx.fillText("อีลี่", padX + wZaab, wordY);
      ctx.restore();
      heroCurY = logoTop + Math.round((isSquare ? 84 : 98) * U);
    }

    // Optional Full Thai Date pill top-right
    if (state.content.showDate) {
      const dateLabel = (state.content.dateText || "").trim() || getThaiTodayLabel();
      const dFont = Math.round(16 * U);
      ctx.save();
      ctx.font = `600 ${dFont}px ${FONT_BODY}`;
      const dw = ctx.measureText(dateLabel).width + 26 * U;
      ctx.restore();
      drawPill(
        ctx,
        dateLabel,
        W - padX - dw,
        logoTop + 6 * U,
        dFont,
        13 * U,
        6 * U,
        pal.isDark ? "rgba(255,255,255,0.14)" : rgba(pal.secondary, 0.9),
        "#FFFFFF",
        pal.isDark ? "rgba(251,191,36,0.45)" : "rgba(255,255,255,0.35)",
        600
      );
    }

    // Slanted Ribbon flush to left edge — vibrant gradient + gold trim + drop shadow
    const ribbonText = isSingleView
      ? singleJob && singleJob.urgent
        ? "รับสมัครด่วน!"
        : "เปิดรับสมัครงาน"
      : (state.content.kicker || "รับสมัครด่วน!").split("·")[0].trim() || "รับสมัครด่วน!";
    const ribbonFont = Math.round((isSquare ? 22 : 25) * U);
    const isUrgentRibbon = !(isSingleView && singleJob && !singleJob.urgent);
    ctx.save();
    ctx.font = `700 ${ribbonFont}px ${FONT_DISPLAY}`;
    const ribbonTextW = ctx.measureText(ribbonText).width;
    const boltSpace = isUrgentRibbon ? Math.round(28 * U) : 0;
    const ribbonW = Math.min(W * 0.58, padX + boltSpace + ribbonTextW + 52 * U);
    const ribbonH = Math.round((isSquare ? 38 : 44) * U);
    const slant = Math.round(15 * U);

    const ribGrad = ctx.createLinearGradient(0, heroCurY, ribbonW, heroCurY + ribbonH);
    if (pal.id === "zaab-blue" && !isUrgentRibbon) {
      ribGrad.addColorStop(0, "#155793");
      ribGrad.addColorStop(1, "#0B2C4D");
    } else if (isUrgentRibbon) {
      ribGrad.addColorStop(0, "#E61E2A");
      ribGrad.addColorStop(1, "#9B1218");
    } else {
      ribGrad.addColorStop(0, pal.leftCardHeadA);
      ribGrad.addColorStop(1, pal.leftCardHeadB);
    }

    ctx.shadowColor = isUrgentRibbon ? "rgba(196, 30, 36, 0.34)" : "rgba(16, 63, 107, 0.28)";
    ctx.shadowBlur = 14 * U;
    ctx.shadowOffsetY = 4 * U;
    ctx.fillStyle = ribGrad;
    ctx.beginPath();
    ctx.moveTo(0, heroCurY);
    ctx.lineTo(ribbonW, heroCurY);
    ctx.lineTo(ribbonW - slant, heroCurY + ribbonH);
    ctx.lineTo(0, heroCurY + ribbonH);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";

    if (isUrgentRibbon) {
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.moveTo(0, heroCurY + ribbonH - 3.5 * U);
      ctx.lineTo(ribbonW - slant + 1.5 * U, heroCurY + ribbonH - 3.5 * U);
      ctx.lineTo(ribbonW - slant, heroCurY + ribbonH);
      ctx.lineTo(0, heroCurY + ribbonH);
      ctx.closePath();
      ctx.fill();
      drawUrgentBoltIcon(ctx, padX + 10 * U, heroCurY + ribbonH / 2, 22 * U, "#FDE047");
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(ribbonText, padX + boltSpace, heroCurY + ribbonH / 2 + 1 * U);
    ctx.restore();

    heroCurY += ribbonH + Math.round((isSquare ? 10 : 12) * U);

    // Hero Big Title + Subtitle + Pill
    const heroTextMaxW = showHero ? Math.round(W * 0.56) : contentW;

    if (isSingleView && singleJob) {
      const titleFont = Math.round((isSquare ? 42 : 50) * U);
      ctx.save();
      ctx.font = `800 ${titleFont}px ${FONT_DISPLAY}`;
      const titleLines = wrapText(ctx, singleJob.title || "เปิดรับสมัครงาน", heroTextMaxW, 2);
      ctx.fillStyle = pal.titleColor;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      if (pal.isDark) {
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = 10 * U;
      }
      titleLines.forEach((ln, idx) => {
        ctx.fillText(ln, padX, heroCurY + idx * (titleFont * 1.15));
      });
      ctx.restore();
      heroCurY += titleLines.length * (titleFont * 1.15) + 6 * U;

      const subText = (singleJob.subtitle || "").trim();
      if (subText) {
        drawFittedSingleLine(
          ctx,
          subText,
          padX,
          heroCurY + 14 * U,
          heroTextMaxW,
          Math.round((isSquare ? 23 : 27) * U),
          Math.round(16 * U),
          700,
          FONT_DISPLAY,
          pal.subtitleColor,
          "left"
        );
        heroCurY += Math.round((isSquare ? 32 : 38) * U);
      }

      const tagParts = ["ธุรกิจร้านอาหาร แซ่บอีลี่"];
      if ((singleJob.quota || "").trim()) tagParts.push(`รับ ${singleJob.quota.trim()}`);
      const pillLabel = tagParts.join("   |   ");
      if (heroCurY + 34 * U < headerH) {
        drawPill(
          ctx,
          pillLabel,
          padX,
          heroCurY + 4 * U,
          Math.round((isSquare ? 17 : 19) * U),
          16 * U,
          6 * U,
          pal.pillBg,
          pal.pillText,
          pal.isDark ? "rgba(255,255,255,0.16)" : null,
          600,
          8 * U
        );
      }
    } else {
      const mainHead = (state.content.headline || "เปิดรับสมัครงาน").trim();
      const headSize = Math.round((isSquare ? 52 : 62) * U);
      drawFittedSingleLine(
        ctx,
        mainHead,
        padX,
        heroCurY + headSize * 0.48,
        heroTextMaxW,
        headSize,
        Math.round(34 * U),
        800,
        FONT_DISPLAY,
        pal.titleColor,
        "left"
      );
      heroCurY += headSize + 8 * U;

      if ((state.content.subheadline || "").trim()) {
        drawFittedSingleLine(
          ctx,
          state.content.subheadline.trim(),
          padX,
          heroCurY + 14 * U,
          heroTextMaxW + 40 * U,
          Math.round((isSquare ? 20 : 23) * U),
          Math.round(15 * U),
          600,
          FONT_BODY,
          pal.subtitleColor,
          "left"
        );
        heroCurY += 34 * U;
      }

      if (heroCurY + 32 * U < headerH) {
        drawPill(
          ctx,
          `แซ่บอีลี่   |   เปิดรับ ${activeJobs.length} ตำแหน่ง`,
          padX,
          heroCurY + 4 * U,
          Math.round(18 * U),
          16 * U,
          6 * U,
          pal.pillBg,
          pal.pillText,
          pal.isDark ? "rgba(255,255,255,0.16)" : null,
          600,
          8 * U
        );
      }
    }

    // 4. Footer Coordinates & Architectural Outer Frame
    const footerY = H - footerH;
    drawPosterArchitecturalFrame(ctx, W, H, footerY, U, pal);

    const footerOverlapTop = Math.round(28 * U);
    let bodyBottom = footerY - footerOverlapTop - Math.round(12 * U);

    // 5. Benefits Section
    if (showBenefits) {
      const benefitsCardY = bodyBottom - benefitsCardH;
      drawAgencyBenefitsCard(ctx, padX, benefitsCardY, contentW, benefitsCardH, U, benefitsList, benefitsCols, pal);
      bodyBottom = benefitsCardY - benefitsTabH - Math.round(14 * U);
    }

    // 6. Body (Single-Job 4-Col + 2-Col Detail Cards OR Multi-Job Dimensional Grid)
    const bodyTop = headerH - Math.round(4 * U);
    const bodyH = Math.max(220 * U, bodyBottom - bodyTop);

    if (isSingleView && singleJob) {
      drawAgencySingleBody(ctx, padX, bodyTop, contentW, bodyH, U, singleJob, pal, isSquare);
    } else {
      const multiTokens = {
        id: "zaab-agency",
        bg: pal.bgMid,
        cardBg: pal.cardBg,
        cardBorder: pal.cardBorder,
        cardShadow: pal.cardShadow,
        cardBar: pal.leftCardHeadA,
        titleText: pal.isDark ? "#FFFFFF" : pal.titleColor,
        metaText: pal.muted,
        salaryBg: pal.salGradA,
        salaryText: "#FFFFFF",
        urgentBg: "#C41E24",
        urgentText: "#FFFFFF",
        typeBg: pal.pillBg,
        typeText: pal.pillText,
        primary: pal.primary,
        pair: pal.secondary,
      };
      drawMultiJobBoard(ctx, padX, bodyTop + 10 * U, contentW, bodyH - 10 * U, U, activeJobs, multiTokens, fmt.id);
    }

    // 7. Signature Footer ("สมัครเลย →" + Overlapping Double-Rimmed QR Card)
    drawAgencyFooter(ctx, W, footerY, footerH, padX, contentW, U, state, assets, pal);
  }

  /* ---------- Agency Single-Job Body: 4-Col Info Bar + 2-Col Duties / Qualifications ---------- */
  function drawAgencySingleBody(ctx, x, y, w, h, U, job, pal, isSquare) {
    const barH = Math.round((isSquare ? 104 : 118) * U);
    const barR = Math.round(16 * U);

    drawDimensionalCardFrame(ctx, x, y, w, barH, barR, pal, U);

    const salColW = Math.round(w * 0.27);
    const whiteColW = Math.floor((w - salColW) / 3);

    // Right Highlight Salary Block with Rich Palette Gradient + Top Shimmer
    const salGrad = ctx.createLinearGradient(x + w - salColW, y, x + w, y + barH);
    salGrad.addColorStop(0, pal.salGradA);
    salGrad.addColorStop(1, pal.salGradB);
    fillRoundRect(ctx, x + w - salColW, y, salColW, barH, { tl: 0, tr: barR, br: barR, bl: 0 }, salGrad);
    fillRoundRect(ctx, x + w - salColW, y, salColW, 4 * U, { tl: 0, tr: barR, br: 0, bl: 0 }, pal.salTopTrim);

    // Vertical hairline dividers
    ctx.save();
    ctx.strokeStyle = pal.isDark ? "rgba(255,255,255,0.12)" : "#E5E7EB";
    ctx.lineWidth = 1.5 * U;
    [1, 2].forEach((c) => {
      const lx = x + whiteColW * c;
      ctx.beginPath();
      ctx.moveTo(lx, y + 18 * U);
      ctx.lineTo(lx, y + barH - 18 * U);
      ctx.stroke();
    });
    ctx.restore();

    const iconY = y + Math.round(barH * 0.31);
    const iconS = Math.round((isSquare ? 26 : 29) * U);
    const badgeR = Math.round((isSquare ? 22 : 25) * U);
    const colFont = Math.round((isSquare ? 16 : 18) * U);

    const drawInfoCol = (colIdx, iconFn, text) => {
      const cx = x + whiteColW * colIdx + whiteColW / 2;
      ctx.save();
      ctx.fillStyle = pal.infoIconBg;
      ctx.beginPath();
      ctx.arc(cx, iconY, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      iconFn(ctx, cx, iconY, iconS, pal.infoIconColor);

      ctx.save();
      ctx.font = `600 ${colFont}px ${FONT_BODY}`;
      const lines = wrapText(ctx, text, whiteColW - 22 * U, 2);
      ctx.fillStyle = pal.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const lineH = colFont * 1.26;
      const startY = y + barH * 0.57 + (lines.length === 1 ? lineH * 0.16 : 0);
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, cx, startY + idx * lineH);
      });
      ctx.restore();
    };

    drawInfoCol(0, drawPinIcon, (job.branch || "กรุงเทพฯ และปริมณฑล").trim());
    drawInfoCol(1, drawCalendarIcon, (job.schedule || "ทำงาน 6 วัน หยุด 1 วัน").trim());
    drawInfoCol(2, drawBriefcaseIcon, (job.type || "พนักงานประจำ").trim());

    // Col 4: Highlight Salary Callout
    const salCx = x + w - salColW / 2;
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    ctx.beginPath();
    ctx.arc(salCx, y + barH * 0.29, badgeR * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCoinsIcon(ctx, salCx, y + barH * 0.29, iconS, "#FDE047");
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = `600 ${Math.round((isSquare ? 15 : 17) * U)}px ${FONT_BODY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("รายได้", salCx, y + barH * 0.58);
    ctx.restore();

    drawFittedSingleLine(
      ctx,
      (job.salary || "ตามตกลง").trim(),
      salCx,
      y + barH * 0.81,
      salColW - 18 * U,
      Math.round((isSquare ? 23 : 27) * U),
      Math.round(14 * U),
      800,
      FONT_DISPLAY,
      "#FFFFFF",
      "center"
    );

    // B. 2-Column Split Detail Cards ("หน้าที่หลัก" Left | "คุณสมบัติ" Right)
    const cardsGap = Math.round(20 * U);
    const cardsY = y + barH + Math.round((isSquare ? 16 : 22) * U);
    const cardsH = Math.max(180 * U, y + h - cardsY);
    const halfW = Math.floor((w - cardsGap) / 2);

    const dutiesList = (job.duties || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const reqsList = (job.requirements || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const leftBullets =
      dutiesList.length > 0
        ? dutiesList
        : [
            `ปฏิบัติงานตำแหน่ง ${job.title || "ที่เปิดรับ"} ตามมาตรฐานร้านแซ่บอีลี่`,
            "ดูแลคุณภาพอาหาร การบริการ และความสะอาดเรียบร้อย",
            "ทำงานร่วมกับทีมงานสาขาเพื่อสร้างความประทับใจให้ลูกค้า",
          ];

    const rightBullets =
      reqsList.length > 0
        ? reqsList
        : [
            "อายุ 18 - 40 ปี บุคลิกภาพดี ยิ้มแย้ม รักงานบริการ",
            "ไม่จำเป็นต้องมีประสบการณ์ มีพี่เลี้ยงสอนงานให้",
            "สามารถทำงานเป็นกะและวันหยุดเสาร์-อาทิตย์ได้",
          ];

    drawAgencyDetailCard(ctx, x, cardsY, halfW, cardsH, U, "หน้าที่หลัก", leftBullets, pal.leftCardHeadA, pal.leftCardHeadB, pal, isSquare);
    drawAgencyDetailCard(ctx, x + halfW + cardsGap, cardsY, halfW, cardsH, U, "คุณสมบัติ", rightBullets, pal.rightCardHeadA, pal.rightCardHeadB, pal, isSquare);
  }

  function drawAgencyDetailCard(ctx, x, y, w, h, U, heading, bullets, headA, headB, pal, isSquare) {
    const r = Math.round(16 * U);
    const headH = Math.round((isSquare ? 46 : 52) * U);

    drawDimensionalCardFrame(ctx, x, y, w, h, r, pal, U);

    // Rich gradient top header bar + subtle bottom gold/accent hairline
    const headGrad = ctx.createLinearGradient(x, y, x + w, y + headH);
    headGrad.addColorStop(0, headA);
    headGrad.addColorStop(1, headB);
    fillRoundRect(ctx, x, y, w, headH, { tl: r, tr: r, br: 0, bl: 0 }, headGrad);
    ctx.fillStyle = rgba(pal.gold, 0.55);
    ctx.fillRect(x, y + headH - 2.5 * U, w, 2.5 * U);

    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round((isSquare ? 22 : 25) * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(heading, x + w / 2, y + headH / 2 + 1 * U);
    ctx.restore();

    const padX = Math.round(22 * U);
    const padY = Math.round(20 * U);
    const availH = h - headH - padY * 2;
    const spacious = availH > 340 * U && bullets.length <= 4;
    const baseFont = Math.round((availH < 170 * U ? 16 : spacious ? 22 : availH > 300 * U ? 20 : 19) * U);
    const lineH = Math.round(baseFont * 1.42);
    const bulletGap = Math.round((spacious ? 20 : availH > 300 * U ? 14 : 10) * U);
    const textW = w - padX * 2 - 30 * U;
    const maxBottom = y + h - padY;

    let curY = y + headH + padY;

    ctx.save();
    ctx.font = `500 ${baseFont}px ${FONT_BODY}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    for (let i = 0; i < bullets.length; i++) {
      if (curY + lineH > maxBottom) break;
      const lines = wrapText(ctx, bullets[i], textW, 4);
      const checkBg = pal.isDark ? pal.gold : headA;
      const checkFg = pal.isDark ? "#181A20" : "#FFFFFF";
      drawCheckCircleIcon(ctx, x + padX + 9 * U, curY + baseFont * 0.56, 21 * U, checkBg, checkFg);
      lines.forEach((ln, lIdx) => {
        if (curY + lIdx * lineH + baseFont <= maxBottom) {
          ctx.fillText(ln, x + padX + 28 * U, curY + lIdx * lineH);
        }
      });
      curY += lines.length * lineH + bulletGap;
    }
    ctx.restore();
  }

  /* ---------- Agency Floating-Tab Benefits Card ---------- */
  function drawAgencyBenefitsCard(ctx, x, y, w, h, U, benefits, cols, pal) {
    const r = Math.round(16 * U);
    const tabH = Math.round(40 * U);
    const tabW = Math.round(176 * U);
    const tabY = y - tabH + 8 * U;

    drawDimensionalCardFrame(ctx, x, y, w, h, r, pal, U);

    const tabGrad = ctx.createLinearGradient(x, tabY, x + tabW, tabY + tabH);
    tabGrad.addColorStop(0, pal.benefitTabA);
    tabGrad.addColorStop(1, pal.benefitTabB);
    fillRoundRect(ctx, x, tabY, tabW, tabH, { tl: 14 * U, tr: 14 * U, br: 14 * U, bl: 0 }, tabGrad);
    ctx.save();
    ctx.fillStyle = "#FBBF24";
    ctx.beginPath();
    ctx.arc(x + 24 * U, tabY + tabH / 2, 4.5 * U, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(21 * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("สวัสดิการ", x + tabW / 2 + 8 * U, tabY + tabH / 2);
    ctx.restore();

    const padX = Math.round(20 * U);
    const padY = Math.round(12 * U);
    const rows = Math.ceil(benefits.length / Math.max(1, cols));
    const colW = (w - padX * 2) / Math.max(1, cols);
    const rowH = Math.max(22 * U, (h - padY * 2) / Math.max(1, rows));
    const badgeD = Math.round(Math.min((rows === 1 ? 38 : 34) * U, rowH * 0.78));
    const iconS = Math.round(badgeD * 0.64);
    const fontS = Math.round(Math.min((cols >= 5 ? 14 : cols >= 4 ? 15.5 : 18) * U, rowH * 0.42));
    const allowTwoLines = rowH >= 42 * U;

    for (let i = 0; i < benefits.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const bx = x + padX + col * colW;
      const by = y + padY + row * rowH + rowH / 2;

      ctx.save();
      ctx.fillStyle = pal.benefitBadgeBg;
      ctx.beginPath();
      ctx.arc(bx + badgeD * 0.5, by, badgeD * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      drawBenefitIcon(ctx, i, bx + badgeD * 0.5, by, iconS, pal.benefitIconColor);

      const textX = bx + badgeD + 9 * U;
      const textMaxW = Math.max(40 * U, colW - badgeD - 16 * U);

      if (allowTwoLines) {
        ctx.save();
        ctx.font = `600 ${fontS}px ${FONT_BODY}`;
        const lines = wrapText(ctx, benefits[i], textMaxW, 2);
        ctx.fillStyle = pal.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        const lh = fontS * 1.24;
        const startY = lines.length === 1 ? by : by - lh * 0.5;
        lines.forEach((ln, lIdx) => {
          ctx.fillText(ln, textX, startY + lIdx * lh);
        });
        ctx.restore();
      } else {
        drawFittedSingleLine(
          ctx,
          benefits[i],
          textX,
          by,
          textMaxW,
          Math.max(Math.round(12 * U), fontS),
          Math.round(10 * U),
          600,
          FONT_BODY,
          pal.ink,
          "left"
        );
      }
    }
  }

  /* ---------- Agency Signature Footer ("สมัครเลย →" Gradient CTA Pill + Overlapping QR Card) ---------- */
  function drawAgencyFooter(ctx, W, y, h, padX, contentW, U, state, assets, pal) {
    ctx.save();
    const fGrad = ctx.createLinearGradient(0, y, W, y + h);
    fGrad.addColorStop(0, pal.footerGradA);
    fGrad.addColorStop(1, pal.footerGradB);
    ctx.fillStyle = fGrad;
    ctx.fillRect(0, y, W, h);

    // Top accent trim across footer
    ctx.fillStyle = pal.trim1;
    ctx.fillRect(0, y, W * 0.72, 4 * U);
    ctx.fillStyle = pal.trim2;
    ctx.fillRect(W * 0.72, y, W * 0.28, 4 * U);

    // Floating Gradient "สมัครเลย →" CTA pill with realistic shadow
    const pillH = Math.round(48 * U);
    const pillW = Math.round(230 * U);
    const pillY = y - Math.round(pillH * 0.52);
    const ctaGrad = ctx.createLinearGradient(padX, pillY, padX + pillW, pillY + pillH);
    ctaGrad.addColorStop(0, pal.ctaGradA);
    ctaGrad.addColorStop(1, pal.ctaGradB);

    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.34)";
    ctx.shadowBlur = 16 * U;
    ctx.shadowOffsetY = 5 * U;
    fillRoundRect(ctx, padX, pillY, pillW, pillH, pillH / 2, ctaGrad);
    ctx.restore();
    strokeRoundRect(ctx, padX, pillY, pillW, pillH, pillH / 2, pal.ctaBorder, 1.5 * U);

    ctx.fillStyle = pal.ctaText;
    ctx.font = `700 ${Math.round(24 * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("สมัครเลย  →", padX + pillW / 2 + 2 * U, pillY + pillH / 2 + 1 * U);

    // Overlapping White QR Code Card on Right with elevated shadow & crisp double-ring frame
    const qrRise = Math.round(28 * U);
    const qrCardSize = Math.min(Math.round(h + qrRise - 16 * U), Math.round(178 * U));
    const qrCardX = W - padX - qrCardSize;
    const qrCardY = y - qrRise;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = 20 * U;
    ctx.shadowOffsetY = 6 * U;
    fillRoundRect(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize, 14 * U, "#FFFFFF");
    ctx.restore();
    strokeRoundRect(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize, 14 * U, pal.qrBorder, 3 * U);
    strokeRoundRect(ctx, qrCardX + 3.5 * U, qrCardY + 3.5 * U, qrCardSize - 7 * U, qrCardSize - 7 * U, 11 * U, pal.qrInnerRim, 1.3 * U);

    const qrPad = Math.round(11 * U);
    if (assets.qrImg) {
      drawImageContain(ctx, assets.qrImg, qrCardX + qrPad, qrCardY + qrPad, qrCardSize - qrPad * 2, qrCardSize - qrPad * 2);
    } else {
      drawPlaceholderQr(ctx, qrCardX + qrPad, qrCardY + qrPad, qrCardSize - qrPad * 2, pal.qrBorder);
    }

    // Contact Details on Left inside footer
    const leftMaxW = qrCardX - padX - 24 * U;
    const subY = y + Math.round(38 * U);
    ctx.fillStyle = pal.footerSub;
    ctx.font = `500 ${Math.round(17 * U)}px ${FONT_BODY}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("สแกน QR Code หรือ Add LINE", padX, subY);

    const phone = (state.content.phone || "").trim();
    const lineId = (state.content.line || "").trim();
    const note = (state.content.email || "").trim()
      ? `${state.content.email.trim()}${state.content.contactNote ? "  ·  " + state.content.contactNote.trim() : ""}`
      : (state.content.contactNote || "").trim();

    const rowY = y + Math.round(h * 0.56);
    let cx = padX;

    if (phone) {
      const cR = Math.round(18 * U);
      ctx.fillStyle = pal.footerLight ? pal.secondary : "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx + cR, rowY, cR, 0, Math.PI * 2);
      ctx.fill();
      drawPhoneIcon(ctx, cx + cR, rowY, Math.round(21 * U), pal.footerLight ? "#FFFFFF" : pal.secondary);
      cx += cR * 2 + 10 * U;

      const maxPW = lineId ? leftMaxW * 0.5 : leftMaxW - cR * 2 - 12 * U;
      const used = drawFittedSingleLine(
        ctx,
        phone,
        cx,
        rowY,
        maxPW,
        Math.round(24 * U),
        Math.round(16 * U),
        700,
        FONT_BODY,
        pal.footerText,
        "left"
      );
      ctx.font = `700 ${used}px ${FONT_BODY}`;
      cx += Math.min(maxPW, ctx.measureText(phone).width) + 22 * U;
    }

    if (lineId && padX + leftMaxW - cx > 130 * U) {
      const cR = Math.round(18 * U);
      ctx.fillStyle = "#06C755";
      ctx.beginPath();
      ctx.arc(cx + cR, rowY, cR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `800 ${Math.round(11 * U)}px ${FONT_EN}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LINE", cx + cR, rowY + 0.5 * U);
      cx += cR * 2 + 10 * U;

      drawFittedSingleLine(
        ctx,
        lineId,
        cx,
        rowY,
        padX + leftMaxW - cx,
        Math.round(23 * U),
        Math.round(15 * U),
        700,
        FONT_BODY,
        pal.footerText,
        "left"
      );
    }

    if (note) {
      const noteY = y + Math.round(h * 0.84);
      const isEmail = note.includes("@");
      if (isEmail) {
        drawMailIcon(ctx, padX + 12 * U, noteY, 20 * U, pal.footerSub);
        drawFittedSingleLine(
          ctx,
          note,
          padX + 28 * U,
          noteY,
          leftMaxW - 28 * U,
          Math.round(16 * U),
          Math.round(13 * U),
          500,
          FONT_BODY,
          pal.footerSub,
          "left"
        );
      } else {
        drawFittedSingleLine(
          ctx,
          note,
          padX,
          noteY,
          leftMaxW,
          Math.round(16 * U),
          Math.round(13 * U),
          500,
          FONT_BODY,
          pal.footerSub,
          "left"
        );
      }
    }

    ctx.restore();
  }

  /* ==========================================================================
     GRAND OPENING / CAMPAIGN BRUSH-STROKE POSTER ("zaab-campaign")
     Matches ZAAB ELI Grand Opening Reference Poster:
     - Slanted Red & Navy organic dry-brush headline banners + cream date tag
     - Dramatic Chef Wok action photo seamlessly faded on right
     - Split Job Checklist (Left) + Bold Crimson-Outlined Salary Card (Right)
     - Navy-header Special Highlight Card with yellow featured line & 3 photo steps
     - Centered Navy tab Benefits Card with bold crimson rounded-square icon tiles
     - Clean light footer with "สมัครเลย", 3 icon contact columns & locked LINE QR
     ========================================================================== */
  function renderCampaignPoster(ctx, W, H, U, state, assets, fmt) {
    const isSquare = fmt.id === "fb11";
    const isStory = fmt.id === "story";
    const isA4 = fmt.id === "a4";

    const IVORY = "#FAF7F1";
    const CRIMSON = state.brand.primaryColor && state.brand.primaryColor !== "#103F6B" ? state.brand.primaryColor : "#C41E24";
    const NAVY = state.brand.accentColor && state.brand.accentColor !== "#C41E24" ? state.brand.accentColor : "#103F6B";
    const INK = "#1C1917";
    const MUTED = "#57534E";

    const camp = state.campaign || {};
    const padX = Math.round(44 * U);
    const contentW = W - padX * 2;

    // 1. Warm Ivory Paper Canvas
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#FCF9F4");
    bgGrad.addColorStop(0.75, IVORY);
    bgGrad.addColorStop(1, "#F3ECE0");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Section Heights
    const headerH = Math.round(
      isSquare ? H * 0.28 : isStory ? H * 0.23 : isA4 ? H * 0.26 : H * 0.285
    );
    const footerH = Math.round(
      isSquare ? H * 0.13 : isStory ? H * 0.105 : isA4 ? H * 0.112 : H * 0.122
    );

    const benefitsList = (state.content.benefitsText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const showBenefits = Boolean(state.content.showBenefits) && benefitsList.length > 0;
    const benCols = benefitsList.length <= 4 ? Math.max(1, benefitsList.length) : benefitsList.length <= 7 ? benefitsList.length : 5;
    const benRows = Math.ceil(benefitsList.length / Math.max(1, benCols));
    const benefitsH = showBenefits
      ? Math.min(Math.round(H * 0.22), Math.round((benRows === 1 ? (isSquare ? 114 : 132) : isSquare ? 172 : 196) * U))
      : 0;

    const showHighlight = camp.showHighlight !== false;
    const highlightH = showHighlight
      ? Math.round((isSquare ? 196 : isStory ? 290 : isA4 ? 278 : 234) * U)
      : 0;

    // 3. Draw Hero Header with Dramatic Chef Wok Photo on Right
    const heroPhoto = assets.heroImg;
    const showHero = state.brand.showHero !== false && Boolean(heroPhoto);
    if (showHero) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, headerH + 14 * U);
      ctx.clip();
      drawImageCover(ctx, heroPhoto, W * 0.32, 0, W * 0.68, headerH + 14 * U, 0.72, 0.35);

      // Soft ivory fade on left so logo & brush strokes pop vividly
      const hFade = ctx.createLinearGradient(W * 0.3, 0, W * 0.66, 0);
      hFade.addColorStop(0, IVORY);
      hFade.addColorStop(0.28, rgba(IVORY, 0.94));
      hFade.addColorStop(0.7, rgba(IVORY, 0.22));
      hFade.addColorStop(1, "rgba(250, 247, 241, 0)");
      ctx.fillStyle = hFade;
      ctx.fillRect(0, 0, W, headerH + 14 * U);

      // Crisp clean bottom melt into ivory
      const vFade = ctx.createLinearGradient(0, headerH - 34 * U, 0, headerH + 14 * U);
      vFade.addColorStop(0, "rgba(250, 247, 241, 0)");
      vFade.addColorStop(0.86, IVORY);
      vFade.addColorStop(1, IVORY);
      ctx.fillStyle = vFade;
      ctx.fillRect(0, headerH - 34 * U, W, 48 * U);
      ctx.restore();
    }

    // Logo Top-Left
    const logoTop = Math.round(16 * U);
    const maxLogoH = Math.round((isSquare ? 80 : 94) * U);
    let brushStartY = logoTop + maxLogoH + 6 * U;

    if (assets.logoImg) {
      const iw = assets.logoImg.naturalWidth || assets.logoImg.width;
      const ih = assets.logoImg.naturalHeight || assets.logoImg.height;
      const ratio = Math.min((270 * U) / iw, maxLogoH / ih);
      const lw = iw * ratio;
      const lh = ih * ratio;
      ctx.drawImage(assets.logoImg, padX, logoTop, lw, lh);
      brushStartY = logoTop + lh + 10 * U;
    } else {
      ctx.save();
      ctx.font = `700 ${Math.round(16 * U)}px ${FONT_EN}`;
      ctx.fillStyle = BRAND.red500;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("ZAAB ELI", padX, logoTop + 2 * U);
      drawChiliMark(ctx, padX + 104 * U, logoTop + 14 * U, 44 * U, BRAND.red500, BRAND.lime, -0.15);
      ctx.font = `800 ${Math.round((isSquare ? 42 : 48) * U)}px ${FONT_DISPLAY}`;
      ctx.fillStyle = BRAND.red500;
      ctx.fillText("แซ่บ", padX, logoTop + 24 * U);
      const wZ = ctx.measureText("แซ่บ").width;
      ctx.fillStyle = BRAND.blue500;
      ctx.fillText("อีลี่", padX + wZ, logoTop + 24 * U);
      ctx.restore();
      brushStartY = logoTop + Math.round((isSquare ? 78 : 88) * U);
    }

    // Slanted Red & Navy Dry-Brush Headline Banners
    const line1 = (camp.line1 || "เปิดสาขาใหม่").trim();
    const line2 = (camp.line2 || "เซ็นทรัลภูเก็ต").trim();
    const openDate = (camp.openingDate || "เปิดช่วงเดือน มีนาคม 2570").trim();

    const b1H = Math.round((isSquare ? 64 : 78) * U);
    const b1W = Math.round((isSquare ? 460 : 510) * U);
    drawBrushBanner(ctx, padX + 8 * U, brushStartY + 12 * U, b1W, b1H, "#D92128", "#A01118", line1, Math.round((isSquare ? 44 : 54) * U), -0.055);

    const b2H = Math.round((isSquare ? 62 : 76) * U);
    const b2W = Math.round((isSquare ? 450 : 500) * U);
    const b2Y = brushStartY + b1H + Math.round((isSquare ? 6 : 8) * U);
    drawBrushBanner(ctx, padX + 86 * U, b2Y, b2W, b2H, "#144A7E", "#0C2D50", line2, Math.round((isSquare ? 42 : 52) * U), -0.055);

    // Slanted Cream Opening Date Pill
    if (openDate) {
      ctx.save();
      const dFont = Math.round((isSquare ? 18 : 22) * U);
      ctx.font = `700 ${dFont}px ${FONT_BODY}`;
      const dw = Math.min(440 * U, ctx.measureText(openDate).width + 44 * U);
      const dh = Math.round((isSquare ? 34 : 40) * U);
      ctx.translate(padX + 180 * U, b2Y + b2H + 4 * U);
      ctx.rotate(-0.055);
      ctx.shadowColor = "rgba(15, 23, 42, 0.14)";
      ctx.shadowBlur = 10 * U;
      ctx.shadowOffsetY = 3 * U;
      fillRoundRect(ctx, 0, 0, dw, dh, 8 * U, "#FFFDF9");
      ctx.shadowColor = "transparent";
      strokeRoundRect(ctx, 0, 0, dw, dh, 8 * U, "#E5DDD0", 1.5 * U);
      drawFittedSingleLine(ctx, openDate, dw / 2, dh / 2 + 1 * U, dw - 24 * U, dFont, Math.round(13 * U), 700, FONT_BODY, INK, "center");
      ctx.restore();
    }

    // 4. Calculate Bottom-Up Section Anchors (Footer -> Benefits -> Highlight -> JobList+Salary)
    const footerY = H - footerH;
    const gap = Math.round((isSquare ? 14 : 20) * U);

    let cursorBottom = footerY - Math.round(18 * U);
    if (showBenefits) {
      const benY = cursorBottom - benefitsH;
      drawCampaignBenefitsCard(ctx, padX, benY, contentW, benefitsH, U, benefitsList, benCols, NAVY, CRIMSON, INK);
      cursorBottom = benY - Math.round((isSquare ? 22 : 28) * U);
    }

    if (showHighlight) {
      const hlY = cursorBottom - highlightH;
      drawCampaignHighlightCard(ctx, padX, hlY, contentW, highlightH, U, camp, assets, NAVY, CRIMSON, INK, isSquare);
      cursorBottom = hlY - gap;
    }

    // 5. Middle-Top Split: Job Checklist (Left) + Big Crimson-Bordered Salary Box (Right)
    const splitTop = headerH + Math.round((isSquare ? 8 : 16) * U);
    const splitH = Math.max(165 * U, cursorBottom - splitTop);
    const activeJobs = state.jobs.filter((j) => j.active);
    drawCampaignJobsAndSalary(ctx, padX, splitTop, contentW, splitH, U, activeJobs, camp, NAVY, CRIMSON, INK, isSquare);

    // 6. Clean Light Editorial Footer ("สมัครเลย" + 3 Contact Icon Columns + Floating Official LINE QR)
    drawCampaignFooter(ctx, W, footerY, footerH, padX, contentW, U, state, assets, NAVY, CRIMSON, INK, MUTED);
  }

  function drawCampaignJobsAndSalary(ctx, x, y, w, h, U, jobs, camp, NAVY, CRIMSON, INK, isSquare) {
    const leftW = Math.round(w * 0.53);
    const divX = x + leftW + Math.round(18 * U);
    const rightX = divX + Math.round(22 * U);
    const rightW = x + w - rightX;

    // Vertical hairline divider
    ctx.save();
    ctx.strokeStyle = "#D6CEC2";
    ctx.lineWidth = 1.5 * U;
    ctx.beginPath();
    ctx.moveTo(divX, y + 6 * U);
    ctx.lineTo(divX, y + h - 6 * U);
    ctx.stroke();
    ctx.restore();

    // Left: Slanted Crimson Ribbon "รับสมัครด่วน!" + Crisp Checklist
    const ribH = Math.round((isSquare ? 36 : 42) * U);
    const ribW = Math.round(240 * U);
    ctx.save();
    ctx.shadowColor = "rgba(196, 30, 36, 0.28)";
    ctx.shadowBlur = 10 * U;
    ctx.shadowOffsetY = 3 * U;
    ctx.fillStyle = CRIMSON;
    ctx.beginPath();
    ctx.moveTo(x + 10 * U, y);
    ctx.lineTo(x + ribW, y);
    ctx.lineTo(x + ribW - 14 * U, y + ribH);
    ctx.lineTo(x, y + ribH);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round((isSquare ? 21 : 24) * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("รับสมัครด่วน!", x + ribW / 2, y + ribH / 2 + 1 * U);
    ctx.restore();

    const listTop = y + ribH + Math.round((isSquare ? 12 : 16) * U);
    const listH = Math.max(80 * U, y + h - listTop);

    if (jobs.length === 0) {
      ctx.save();
      ctx.fillStyle = "#78716C";
      ctx.font = `600 ${Math.round(20 * U)}px ${FONT_BODY}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("ติ๊กเลือกตำแหน่งทางซ้ายเพื่อแสดงในรายการนี้", x + 8 * U, listTop + listH / 2);
      ctx.restore();
    } else {
      const displayJobs = jobs.slice(0, 8);
      const rowH = Math.min(Math.round(46 * U), listH / displayJobs.length);
      const startY = listTop + Math.max(0, (listH - rowH * displayJobs.length) / 2);
      const fontSize = Math.round(Math.min((isSquare ? 22 : 25) * U, rowH * 0.62));
      const iconS = Math.round(Math.min(24 * U, rowH * 0.62));
      const quotaColW = Math.round(135 * U);

      displayJobs.forEach((job, idx) => {
        const cy = startY + idx * rowH + rowH / 2;
        drawCheckCircleIcon(ctx, x + 14 * U, cy, iconS, NAVY, "#FFFFFF");

        drawFittedSingleLine(
          ctx,
          job.title || "ตำแหน่งงาน",
          x + 34 * U,
          cy + 1 * U,
          leftW - 34 * U - quotaColW - 10 * U,
          fontSize,
          Math.round(14 * U),
          700,
          FONT_DISPLAY,
          INK,
          "left"
        );

        const qLabel = (job.quota || "หลายอัตรา").trim();
        drawFittedSingleLine(
          ctx,
          qLabel,
          x + leftW,
          cy + 1 * U,
          quotaColW,
          Math.round(fontSize * 0.94),
          Math.round(13 * U),
          700,
          FONT_BODY,
          INK,
          "right"
        );
      });
    }

    // Right: Crisp White Crimson-Outlined Salary Highlight Card
    const cardPadY = Math.round(6 * U);
    const cardY = y + cardPadY;
    const cardH = Math.max(140 * U, h - cardPadY * 2);
    const r = Math.round(18 * U);

    ctx.save();
    ctx.shadowColor = "rgba(196, 30, 36, 0.14)";
    ctx.shadowBlur = 20 * U;
    ctx.shadowOffsetY = 6 * U;
    fillRoundRect(ctx, rightX, cardY, rightW, cardH, r, "#FFFFFF");
    ctx.restore();
    strokeRoundRect(ctx, rightX, cardY, rightW, cardH, r, rgba(CRIMSON, 0.45), 2.5 * U);

    const rCx = rightX + rightW / 2;
    const salIconS = Math.round(Math.min(54 * U, cardH * 0.28));
    drawCoinsIcon(ctx, rCx, cardY + cardH * 0.21, salIconS, CRIMSON);

    drawFittedSingleLine(
      ctx,
      "รายได้รวม (ตามตำแหน่งงาน)",
      rCx,
      cardY + cardH * 0.43,
      rightW - 24 * U,
      Math.round((isSquare ? 18 : 21) * U),
      Math.round(14 * U),
      700,
      FONT_BODY,
      INK,
      "center"
    );

    const salNum = (camp.salaryRange || "17,000 - 28,000").trim();
    drawFittedSingleLine(
      ctx,
      salNum,
      rCx,
      cardY + cardH * 0.65,
      rightW - 22 * U,
      Math.round((isSquare ? 42 : 50) * U),
      Math.round(24 * U),
      800,
      FONT_DISPLAY,
      CRIMSON,
      "center"
    );

    const salUnit = (camp.salaryUnit || "บาท/เดือน").trim();
    drawFittedSingleLine(
      ctx,
      salUnit,
      rCx,
      cardY + cardH * 0.85,
      rightW - 24 * U,
      Math.round((isSquare ? 19 : 22) * U),
      Math.round(14 * U),
      700,
      FONT_BODY,
      INK,
      "center"
    );
  }

  function drawCampaignHighlightCard(ctx, x, y, w, h, U, camp, assets, NAVY, CRIMSON, INK, isSquare) {
    const r = Math.round(16 * U);
    const headH = Math.round((isSquare ? 44 : 52) * U);

    ctx.save();
    ctx.shadowColor = "rgba(16, 63, 107, 0.12)";
    ctx.shadowBlur = 18 * U;
    ctx.shadowOffsetY = 5 * U;
    fillRoundRect(ctx, x, y, w, h, r, "#FFFFFF");
    ctx.restore();

    // Deep Navy Header Bar
    const hGrad = ctx.createLinearGradient(x, y, x + w, y + headH);
    hGrad.addColorStop(0, "#103F6B");
    hGrad.addColorStop(1, "#164E83");
    fillRoundRect(ctx, x, y, w, headH, { tl: r, tr: r, br: 0, bl: 0 }, hGrad);

    const titleText = (camp.highlightTitle || "สมัครจาก ภูเก็ต").trim();
    const titleFont = Math.round((isSquare ? 24 : 28) * U);
    ctx.save();
    ctx.font = `700 ${titleFont}px ${FONT_DISPLAY}`;
    const tw = ctx.measureText(titleText).width;
    const pinS = Math.round(28 * U);
    const startX = x + (w - (pinS + 10 * U + tw)) / 2;
    drawPinIcon(ctx, startX + pinS * 0.45, y + headH / 2, pinS, "#EF4444");
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(titleText, startX + pinS + 8 * U, y + headH / 2 + 1 * U);
    ctx.restore();

    // Body: Left Bullets (43%) | Right 3-Step Visual Journey (55%)
    const padX = Math.round(22 * U);
    const padY = Math.round((isSquare ? 12 : 16) * U);
    const bodyY = y + headH + padY;
    const bodyH = Math.max(80 * U, h - headH - padY * 2);
    const leftW = Math.round((w - padX * 2) * 0.43);
    const rightX = x + padX + leftW + Math.round(18 * U);
    const rightW = x + w - padX - rightX;

    // Left Bullets (lines starting with * get warm yellow highlight strip!)
    const bullets = (camp.highlightBullets || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5);

    if (bullets.length > 0) {
      const rowH = bodyH / bullets.length;
      const bFont = Math.round(Math.min((isSquare ? 18 : 21) * U, rowH * 0.56));

      bullets.forEach((rawLine, idx) => {
        const isFeatured = rawLine.startsWith("*") || rawLine.startsWith("⭐");
        const cleanText = rawLine.replace(/^[*⭐]\s*/, "").trim();
        const cy = bodyY + idx * rowH + rowH / 2;

        if (isFeatured) {
          const stripH = Math.min(rowH - 4 * U, bFont + 16 * U);
          fillRoundRect(ctx, x + padX - 8 * U, cy - stripH / 2, leftW + 12 * U, stripH, 8 * U, "#FEF3C7");
          drawBedIcon(ctx, x + padX + 12 * U, cy, Math.round(24 * U), CRIMSON);
        } else {
          drawCheckCircleIcon(ctx, x + padX + 12 * U, cy, Math.round(22 * U), CRIMSON, "#FFFFFF");
        }

        drawFittedSingleLine(
          ctx,
          cleanText,
          x + padX + 32 * U,
          cy + 1 * U,
          leftW - 34 * U,
          bFont,
          Math.round(13 * U),
          isFeatured ? 700 : 600,
          FONT_BODY,
          INK,
          "left"
        );
      });
    }

    // Right: 3 Rounded Photo Step Cards connected by Crimson Arrows + Navy Bottom Pills
    const stepImgs = [assets.step1Img, assets.step2Img, assets.step3Img];
    const stepLabels = [
      (camp.step1Label || "อยู่ที่ภูเก็ต").trim(),
      (camp.step2Label || "ฝึกงานที่กรุงเทพฯ").trim(),
      (camp.step3Label || "เริ่มงานที่ภูเก็ต").trim(),
    ];

    const arrowGap = Math.round(24 * U);
    const cardW = Math.floor((rightW - arrowGap * 2) / 3);
    const pillH = Math.round((isSquare ? 26 : 30) * U);
    const photoH = Math.min(Math.round(cardW * 0.92), Math.max(70 * U, bodyH - pillH * 0.55));
    const photoY = bodyY + Math.max(0, (bodyH - (photoH + pillH * 0.35)) / 2);

    for (let i = 0; i < 3; i++) {
      const cx = rightX + i * (cardW + arrowGap);
      const pr = Math.round(12 * U);

      ctx.save();
      roundRectPath(ctx, cx, photoY, cardW, photoH, pr);
      ctx.clip();
      if (stepImgs[i]) {
        drawImageCover(ctx, stepImgs[i], cx, photoY, cardW, photoH, 0.5, 0.5);
      } else {
        ctx.fillStyle = "#E5E7EB";
        ctx.fillRect(cx, photoY, cardW, photoH);
      }
      ctx.restore();
      strokeRoundRect(ctx, cx, photoY, cardW, photoH, pr, "#E5E7EB", 1.5 * U);

      // Floating Deep Navy Pill overlapping bottom center of photo
      const pW = Math.round(cardW * 0.92);
      const pX = cx + (cardW - pW) / 2;
      const pY = photoY + photoH - pillH * 0.58;
      fillRoundRect(ctx, pX, pY, pW, pillH, pillH / 2, NAVY);
      drawFittedSingleLine(
        ctx,
        stepLabels[i],
        pX + pW / 2,
        pY + pillH / 2 + 1 * U,
        pW - 14 * U,
        Math.round((isSquare ? 13.5 : 15) * U),
        Math.round(10 * U),
        700,
        FONT_BODY,
        "#FFFFFF",
        "center"
      );

      // Crimson arrow to next step
      if (i < 2) {
        drawRightArrow(ctx, cx + cardW + 3 * U, photoY + photoH * 0.45, cx + cardW + arrowGap - 3 * U, CRIMSON, Math.round(11 * U));
      }
    }
  }

  function drawCampaignBenefitsCard(ctx, x, y, w, h, U, benefits, cols, NAVY, CRIMSON, INK) {
    const r = Math.round(16 * U);
    ctx.save();
    ctx.shadowColor = "rgba(16, 63, 107, 0.1)";
    ctx.shadowBlur = 16 * U;
    ctx.shadowOffsetY = 5 * U;
    fillRoundRect(ctx, x, y, w, h, r, "#FFFFFF");
    ctx.restore();

    // Centered Slanted Navy Trapezoid Tab ("สวัสดิการ")
    const tabW = Math.round(196 * U);
    const tabH = Math.round(38 * U);
    const tabX = x + (w - tabW) / 2;
    const tabY = y - tabH + 8 * U;
    ctx.save();
    ctx.fillStyle = NAVY;
    ctx.beginPath();
    ctx.moveTo(tabX + 14 * U, tabY);
    ctx.lineTo(tabX + tabW, tabY);
    ctx.lineTo(tabX + tabW - 14 * U, tabY + tabH);
    ctx.lineTo(tabX, tabY + tabH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(22 * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("สวัสดิการ", x + w / 2, tabY + tabH / 2 + 1 * U);
    ctx.restore();

    // Grid of Bold Rounded Crimson Square Icon Tiles + Centered Labels
    const padX = Math.round(18 * U);
    const padTop = Math.round(18 * U);
    const padBot = Math.round(10 * U);
    const rows = Math.ceil(benefits.length / Math.max(1, cols));
    const colW = (w - padX * 2) / Math.max(1, cols);
    const rowH = Math.max(46 * U, (h - padTop - padBot) / Math.max(1, rows));
    const tileS = Math.round(Math.min((rows === 1 ? 52 : 40) * U, rowH * 0.48, colW * 0.56));
    const fontS = Math.round(Math.min((cols >= 7 ? 13.5 : cols >= 5 ? 15 : 16.5) * U, rowH * 0.22));

    for (let i = 0; i < benefits.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cellCx = x + padX + col * colW + colW / 2;
      const cellTop = y + padTop + row * rowH;

      // Crimson rounded square icon tile
      const tileX = cellCx - tileS / 2;
      const tileY = cellTop + Math.round(2 * U);
      const tGrad = ctx.createLinearGradient(tileX, tileY, tileX + tileS, tileY + tileS);
      tGrad.addColorStop(0, "#D9262E");
      tGrad.addColorStop(1, "#A61118");
      fillRoundRect(ctx, tileX, tileY, tileS, tileS, Math.round(tileS * 0.22), tGrad);
      drawBenefitIcon(ctx, i, cellCx, tileY + tileS / 2, Math.round(tileS * 0.62), "#FFFFFF");

      // Centered 1-2 line label underneath
      ctx.save();
      ctx.font = `600 ${fontS}px ${FONT_BODY}`;
      const lines = wrapText(ctx, benefits[i], colW - 10 * U, 2);
      ctx.fillStyle = INK;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const lh = fontS * 1.22;
      const labelY = tileY + tileS + Math.round(7 * U);
      lines.forEach((ln, lIdx) => {
        ctx.fillText(ln, cellCx, labelY + lIdx * lh);
      });
      ctx.restore();
    }
  }

  function drawCampaignFooter(ctx, W, y, h, padX, contentW, U, state, assets, NAVY, CRIMSON, INK, MUTED) {
    ctx.save();

    // Clean white bottom contact strip
    const stripH = Math.round(h * 0.54);
    const stripY = y + h - stripH;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, stripY, W, stripH);
    ctx.strokeStyle = "#E5DFD5";
    ctx.lineWidth = 1.5 * U;
    ctx.beginPath();
    ctx.moveTo(0, stripY);
    ctx.lineTo(W, stripY);
    ctx.stroke();

    // Floating White QR Card on Right (spanning across top of white strip cleanly!)
    const qrSize = Math.min(Math.round(h + 14 * U), Math.round(162 * U));
    const qrX = W - padX - qrSize;
    const qrY = y + h - qrSize - Math.round(10 * U);

    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.16)";
    ctx.shadowBlur = 16 * U;
    ctx.shadowOffsetY = 4 * U;
    fillRoundRect(ctx, qrX, qrY, qrSize, qrSize, 14 * U, "#FFFFFF");
    ctx.restore();
    strokeRoundRect(ctx, qrX, qrY, qrSize, qrSize, 14 * U, "#E5DFD5", 1.5 * U);

    const qrPad = Math.round(10 * U);
    if (assets.qrImg) {
      drawImageContain(ctx, assets.qrImg, qrX + qrPad, qrY + qrPad, qrSize - qrPad * 2, qrSize - qrPad * 2);
    } else {
      drawPlaceholderQr(ctx, qrX + qrPad, qrY + qrPad, qrSize - qrPad * 2, NAVY);
    }

    // Top-Left Above White Strip: Crimson Pill "สมัครเลย" + "สแกน QR Code หรือ Add LINE"
    const ctaH = Math.round(38 * U);
    const ctaW = Math.round(168 * U);
    const ctaY = stripY - ctaH - Math.round(28 * U);
    fillRoundRect(ctx, padX, ctaY, ctaW, ctaH, ctaH / 2, CRIMSON);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(21 * U)}px ${FONT_DISPLAY}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("สมัครเลย", padX + ctaW / 2, ctaY + ctaH / 2 + 1 * U);

    ctx.fillStyle = MUTED;
    ctx.font = `600 ${Math.round(15 * U)}px ${FONT_BODY}`;
    ctx.textAlign = "left";
    ctx.fillText("สแกน QR Code หรือ Add LINE", padX + 4 * U, stripY - Math.round(12 * U));

    // Inside White Strip: 3 Crisp Icon-Tile Contact Columns (LINE | Email | Phone)
    const availW = qrX - padX - Math.round(20 * U);
    const rowCy = stripY + stripH / 2;
    const tileS = Math.round(38 * U);

    const lineId = (state.content.line || "@ZAABELIHR").trim();
    const email = (state.content.email || "recruit.zaabeli@gmail.com").trim();
    const phone = (state.content.phone || "095-950-9113").trim();

    const col1W = Math.round(availW * 0.28);
    const col2W = Math.round(availW * 0.4);
    const col3W = availW - col1W - col2W;

    // Col 1: Green LINE square + @ZAABELIHR
    fillRoundRect(ctx, padX, rowCy - tileS / 2, tileS, tileS, 9 * U, "#06C755");
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 ${Math.round(12 * U)}px ${FONT_EN}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LINE", padX + tileS / 2, rowCy + 1 * U);
    drawFittedSingleLine(ctx, lineId, padX + tileS + 10 * U, rowCy, col1W - tileS - 14 * U, Math.round(18 * U), Math.round(13 * U), 700, FONT_BODY, INK, "left");

    // Col 2: Red Mail square + ส่ง Resume ได้ที่ + email
    const c2X = padX + col1W;
    fillRoundRect(ctx, c2X, rowCy - tileS / 2, tileS, tileS, 9 * U, CRIMSON);
    drawMailIcon(ctx, c2X + tileS / 2, rowCy, Math.round(24 * U), "#FFFFFF");
    drawFittedSingleLine(ctx, "ส่ง Resume ได้ที่", c2X + tileS + 10 * U, rowCy - 10 * U, col2W - tileS - 14 * U, Math.round(13 * U), Math.round(11 * U), 500, FONT_BODY, MUTED, "left");
    drawFittedSingleLine(ctx, email, c2X + tileS + 10 * U, rowCy + 10 * U, col2W - tileS - 14 * U, Math.round(16 * U), Math.round(11.5 * U), 700, FONT_BODY, INK, "left");

    // Col 3: Blue Phone square + สอบถามเพิ่มเติม + phone
    const c3X = c2X + col2W;
    fillRoundRect(ctx, c3X, rowCy - tileS / 2, tileS, tileS, 9 * U, NAVY);
    drawPhoneIcon(ctx, c3X + tileS / 2, rowCy, Math.round(22 * U), "#FFFFFF");
    drawFittedSingleLine(ctx, "สอบถามเพิ่มเติม", c3X + tileS + 10 * U, rowCy - 10 * U, col3W - tileS - 10 * U, Math.round(13 * U), Math.round(11 * U), 500, FONT_BODY, MUTED, "left");
    drawFittedSingleLine(ctx, phone, c3X + tileS + 10 * U, rowCy + 10 * U, col3W - tileS - 10 * U, Math.round(17 * U), Math.round(12 * U), 700, FONT_BODY, INK, "left");

    ctx.restore();
  }

  function drawPlaceholderQr(ctx, x, y, size, color) {
    ctx.save();
    fillRoundRect(ctx, x, y, size, size, 4, "#F8FAFC");
    strokeRoundRect(ctx, x, y, size, size, 4, BRAND.warmMist, 1.5);
    ctx.fillStyle = color;
    ctx.font = `700 ${Math.round(size * 0.16)}px ${FONT_EN}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("QR", x + size / 2, y + size / 2);
    ctx.restore();
  }

  global.PosterEngine = {
    FORMATS,
    BRAND,
    renderPoster,
    getThaiTodayLabel,
  };
})(window);
