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

  const FONT_DISPLAY = '"Anuphan", "IBM Plex Sans Thai", "Sukhumvit Set", sans-serif';
  const FONT_BODY = '"IBM Plex Sans Thai", "Anuphan", "Sukhumvit Set", sans-serif';
  const FONT_EN = '"Montserrat", "IBM Plex Sans Thai", sans-serif';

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
      .filter(Boolean)
      .slice(0, 6);
    const showBenefits = Boolean(state.content.showBenefits) && benefitsList.length > 0;
    const benefitsH = showBenefits
      ? Math.round((benefitsList.length <= 3 ? (isSquare ? 82 : 90) : (isSquare ? 106 : 122)) * U)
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
    const topRowY = Math.round((tokens.headerStyle === "zaab-blue" ? 28 : 24) * U);
    const logoBoxH = Math.round((isSquare ? 58 : 66) * U);
    let leftCursorX = padX;

    if (assets.logoImg) {
      const maxLogoW = Math.round(215 * U);
      const maxLogoH = logoBoxH - 10 * U;
      const ratio = Math.min(maxLogoW / assets.logoImg.naturalWidth, maxLogoH / assets.logoImg.naturalHeight);
      const lw = assets.logoImg.naturalWidth * ratio;
      const lh = assets.logoImg.naturalHeight * ratio;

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

  // Flat urban-chic card shell (radius-md 8px per DESIGN.md)
  function drawCardShell(ctx, x, y, w, h, U, isUrgent, tokens) {
    const r = Math.round(8 * U);
    ctx.save();
    ctx.shadowColor = tokens.cardShadow;
    ctx.shadowBlur = 4 * U;
    ctx.shadowOffsetY = 2 * U;
    fillRoundRect(ctx, x, y, w, h, r, tokens.cardBg);
    ctx.restore();

    strokeRoundRect(
      ctx,
      x,
      y,
      w,
      h,
      r,
      isUrgent ? rgba(BRAND.red700, 0.55) : tokens.cardBorder,
      isUrgent ? 2 * U : 1.5 * U
    );

    // Crisp left accent bar
    const barW = Math.round(8 * U);
    fillRoundRect(
      ctx,
      x,
      y,
      barW,
      h,
      { tl: r, tr: 0, br: 0, bl: r },
      isUrgent ? BRAND.red700 : tokens.cardBar
    );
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

      const salH = Math.round((compact ? 40 : 46) * U);
      const salX = innerRight - rightColW;
      const hasQuota = Boolean((job.quota || "").trim());
      const salY = hasQuota ? y + h * 0.5 - salH * 0.68 : y + (h - salH) / 2;

      fillRoundRect(ctx, salX, salY, rightColW, salH, 4 * U, tokens.salaryBg);
      drawFittedSingleLine(
        ctx,
        job.salary.trim(),
        salX + rightColW / 2,
        salY + salH / 2 + 1 * U,
        rightColW - 18 * U,
        salFont,
        Math.round(16 * U),
        700,
        FONT_BODY,
        tokens.salaryText,
        "center"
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
      const b = drawPill(
        ctx,
        "รับด่วน",
        innerX,
        titleY - (badgeFont + 10 * U) / 2,
        badgeFont,
        12 * U,
        5 * U,
        tokens.urgentBg,
        tokens.urgentText,
        null,
        700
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
          const b = drawPill(ctx, "รับด่วน", bx, curY, bFont, 10 * U, pillPadY, tokens.urgentBg, tokens.urgentText, null, 700);
          bx += b.width + 7 * U;
        }
        if ((job.type || "").trim()) {
          const b = drawPill(ctx, job.type.trim(), bx, curY, bFont, 9 * U, pillPadY, tokens.typeBg, tokens.typeText, null, 600);
          bx += b.width + 7 * U;
        }
        if ((job.quota || "").trim() && bx + 65 * U < innerX + innerW) {
          ctx.save();
          ctx.font = `600 ${bFont}px ${FONT_BODY}`;
          ctx.fillStyle = tokens.metaText;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(`รับ ${job.quota.trim()}`, innerX + innerW, curY + pillH / 2);
          ctx.restore();
        }
        curY += pillH + Math.max(6 * U, innerH * 0.05);
      }

      const salH = hasSalary ? Math.round(Math.min(36 * U, Math.max(26 * U, innerH * 0.24))) : 0;
      const salY = innerTop + innerH - salH;

      if (hasSalary) {
        const salFont = Math.round(Math.min(20 * U, salH * 0.58));
        fillRoundRect(ctx, innerX, salY, innerW, salH, 4 * U, tokens.salaryBg);
        drawFittedSingleLine(
          ctx,
          job.salary.trim(),
          innerX + innerW / 2,
          salY + salH / 2 + 1 * U,
          innerW - 14 * U,
          salFont,
          Math.round(13 * U),
          700,
          FONT_BODY,
          tokens.salaryText,
          "center"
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
        const salFont = Math.round(Math.min(17 * U, salH * 0.6));
        fillRoundRect(ctx, innerX, salY, innerW, salH, 4 * U, tokens.salaryBg);
        drawFittedSingleLine(
          ctx,
          job.salary.trim(),
          innerX + innerW / 2,
          salY + salH / 2 + 1 * U,
          innerW - 12 * U,
          salFont,
          Math.round(12 * U),
          700,
          FONT_BODY,
          tokens.salaryText,
          "center"
        );
      }

      const upperH = Math.max(36 * U, (hasSalary ? salY - 7 * U : innerTop + innerH) - innerTop);
      const titleCenterY = hasBranch ? innerTop + upperH * 0.3 : innerTop + upperH * 0.5;

      let titleX = innerX;
      let titleW = innerW;
      if (job.urgent) {
        const bFont = Math.round(Math.min(13 * U, upperH * 0.24));
        const bH = bFont + 6 * U;
        const b = drawPill(ctx, "ด่วน", innerX, titleCenterY - bH / 2, bFont, 8 * U, 3 * U, tokens.urgentBg, tokens.urgentText, null, 700);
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

  /* ---------- Benefits Strip ---------- */
  function drawBenefitsStrip(ctx, x, y, w, h, U, benefits, tokens) {
    const r = Math.round(8 * U);
    fillRoundRect(ctx, x, y, w, h, r, tokens.benefitsBg);
    strokeRoundRect(ctx, x, y, w, h, r, tokens.benefitsBorder, 1.5 * U);

    const padX = 22 * U;
    const padY = 12 * U;
    const titleY = y + padY + 12 * U;

    ctx.save();
    ctx.font = `700 ${Math.round(19 * U)}px ${FONT_DISPLAY}`;
    ctx.fillStyle = tokens.benefitsTitle;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("สวัสดิการพนักงาน", x + padX, titleY);
    ctx.restore();

    const cols = benefits.length <= 3 ? benefits.length : 3;
    const rows = Math.ceil(benefits.length / cols);
    const gridTop = titleY + 20 * U;
    const gridH = y + h - padY - gridTop;
    const rowH = gridH / rows;
    const colW = (w - padX * 2) / cols;

    for (let i = 0; i < benefits.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const bx = x + padX + col * colW;
      const by = gridTop + row * rowH + rowH / 2;

      drawCheckCircleIcon(
        ctx,
        bx + 10 * U,
        by,
        19 * U,
        tokens.id === "zaab-charcoal" ? BRAND.blue900 : BRAND.blue700,
        "#FFFFFF"
      );

      drawFittedSingleLine(
        ctx,
        benefits[i],
        bx + 26 * U,
        by,
        colW - 34 * U,
        Math.round(18 * U),
        Math.round(14 * U),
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
    const note = (state.content.contactNote || "").trim();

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
