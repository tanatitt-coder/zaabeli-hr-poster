/* ==========================================================================
   ZAAB ELI HR Poster Studio — Application Controller
   Built to ZAAB ELI Design System (ID Book 13-02-2025)
   - Locked Official LINE Recruitment QR Code (window.ZAABELI_OFFICIAL_QR)
   - Default Storefront Hero Photo (window.ZAABELI_DEFAULT_HERO)
   - UI Light/Dark Mode (data-theme)
   - Offline-safe localStorage persistence, PNG/JPG export, 300-DPI A4 print
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "zaabeli_hr_poster_studio_v2";
  const LEGACY_KEY = "zaabeli_hr_poster_studio_v1";

  const DEFAULT_STATE = {
    uiTheme: "light", // light | dark
    format: "fb45", // fb45 | fb11 | a4 | story
    mode: "multi", // multi | single
    spotlightJobId: "job-1",
    brand: {
      orgName: "แซ่บอีลี่ · บริษัท อีซิลี่ จำกัด",
      theme: "zaab-red", // zaab-red | zaab-blue | zaab-charcoal
      primaryColor: "#DB4E3A", // Official ID Book red-500
      accentColor: "#103F6B", // Official ID Book blue-900
      logoDataUrl: "",
      logoPill: true,
      showPattern: true,
      showHero: true,
      heroDataUrl: "", // Empty = uses official storefront photo (window.ZAABELI_DEFAULT_HERO)
    },
    content: {
      kicker: "รับสมัครด่วนหลายอัตรา · ร่วมทีมแซ่บ",
      headline: "เปิดรับสมัครงาน",
      subheadline: "มาร่วมเป็นส่วนหนึ่งของครอบครัว แซ่บอีลี่ เติบโตไปด้วยกัน",
      showDate: true,
      dateText: "",
      showBenefits: true,
      benefitsText: [
        "เงินเดือนประจำ + Service Charge",
        "อาหารพนักงานฟรีทุกมื้อ",
        "ทิปรวมและเบี้ยขยันรายเดือน",
        "ประกันสังคมและตรวจสุขภาพ",
        "ยูนิฟอร์มฟรี ไม่มีค่ามัดจำ",
        "ปรับเงินเดือนและโบนัสประจำปี",
      ].join("\n"),
      phone: "08X-XXX-XXXX (ฝ่ายบุคคล)",
      line: "@zaabelihr",
      contactNote: "สัมภาษณ์รู้ผลทันที · ติดต่อ จันทร์-เสาร์ เวลา 09:00 - 18:00 น.",
      qrLabel: "สแกนสมัครงาน",
    },
    branches: [
      "ทองหล่อ",
      "เซ็นทรัลเวิลด์",
      "สยามพารากอน",
      "เมกาบางนา",
      "เอ็มควอเทียร์",
      "เซ็นทรัลลาดพร้าว",
      "สำนักงานใหญ่",
      "ทุกสาขา",
    ],
    jobs: [
      {
        id: "job-1",
        title: "พนักงานบริการ / เสิร์ฟ",
        branch: "ทองหล่อ / เซ็นทรัลเวิลด์",
        salary: "15,000 - 18,000 บาท",
        quota: "4 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        requirements:
          "อายุ 18 - 40 ปี บุคลิกภาพดี ยิ้มแย้ม รักงานบริการ\nไม่จำเป็นต้องมีประสบการณ์ มีพี่เลี้ยงสอนงานให้\nสามารถทำงานเป็นกะและวันหยุดเสาร์-อาทิตย์ได้",
      },
      {
        id: "job-2",
        title: "ผู้ช่วยกุ๊ก / ครัวอีสาน",
        branch: "เมกาบางนา / สยามพารากอน",
        salary: "16,000 - 20,000 บาท",
        quota: "3 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        requirements:
          "มีใจรักในการทำอาหาร ขยัน และรักษาความสะอาด\nหากมีประสบการณ์ครัวไทย-อีสานจะพิจารณาเป็นพิเศษ\nพร้อมเริ่มงานได้ทันทีจะรับพิจารณาเป็นพิเศษ",
      },
      {
        id: "job-3",
        title: "พนักงานแคชเชียร์",
        branch: "เซ็นทรัลเวิลด์",
        salary: "15,500 - 17,500 บาท",
        quota: "2 อัตรา",
        type: "พนักงานประจำ",
        urgent: false,
        active: true,
        requirements:
          "วุฒิ ม.6 / ปวช. ขึ้นไป ใช้คอมพิวเตอร์และระบบคิดเงินหน้าร้านได้\nมีความละเอียดรอบคอบ ซื่อสัตย์ และสื่อสารชัดเจน",
      },
      {
        id: "job-4",
        title: "ผู้ช่วยผู้จัดการสาขา",
        branch: "ทองหล่อ",
        salary: "22,000 - 28,000 บาท",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        requirements:
          "มีประสบการณ์บริหารร้านอาหารอย่างน้อย 1-2 ปี\nสามารถดูแลพนักงาน คุมมาตรฐานอาหารและบริการได้ดี\nมีภาวะผู้นำและแก้ไขปัญหาเฉพาะหน้าได้",
      },
      {
        id: "job-5",
        title: "พนักงานพาร์ทไทม์ (เสาร์-อาทิตย์)",
        branch: "ทุกสาขา",
        salary: "ชั่วโมงละ 65 - 75 บาท",
        quota: "หลายอัตรา",
        type: "พาร์ทไทม์",
        urgent: false,
        active: true,
        requirements:
          "นักศึกษาหรือบุคคลทั่วไป อายุ 18 ปีขึ้นไป\nเลือกวันและเวลาทำงานได้ มีอาหารพนักงานฟรี",
      },
      {
        id: "job-6",
        title: "พนักงานล้างจาน / ดูแลความสะอาด",
        branch: "เอ็มควอเทียร์",
        salary: "14,000 - 15,500 บาท",
        quota: "2 อัตรา",
        type: "พนักงานประจำ",
        urgent: false,
        active: false,
        requirements:
          "ขยัน อดทน รักความสะอาด ไม่จำกัดวุฒิการศึกษา\nสามารถทำงานเป็นกะได้",
      },
    ],
  };

  let restoredFromV1 = false;
  let state = loadState();
  const loadedAssets = {
    logoImg: null,
    qrImg: null,
    heroImg: null,
  };

  let renderRaf = null;
  let toastTimer = null;

  /* ---------- DOM References ---------- */
  const el = {
    canvas: document.getElementById("poster-canvas"),
    printImage: document.getElementById("print-image"),
    activeCountPill: document.getElementById("active-count-pill"),
    previewBadge: document.getElementById("preview-badge"),
    previewStatus: document.getElementById("preview-status"),
    modeHint: document.getElementById("mode-hint"),
    singleModePicker: document.getElementById("single-mode-picker"),
    spotlightSelect: document.getElementById("spotlight-select"),
    jobList: document.getElementById("job-list"),
    jobSearch: document.getElementById("job-search"),
    branchDatalist: document.getElementById("branch-datalist"),

    // Quick add
    qaForm: document.getElementById("quick-add-form"),
    qaTitle: document.getElementById("qa-title"),
    qaBranch: document.getElementById("qa-branch"),
    qaSalary: document.getElementById("qa-salary"),
    qaQuota: document.getElementById("qa-quota"),
    qaType: document.getElementById("qa-type"),
    qaUrgent: document.getElementById("qa-urgent"),

    // Content fields
    inpKicker: document.getElementById("inp-kicker"),
    inpHeadline: document.getElementById("inp-headline"),
    inpSubheadline: document.getElementById("inp-subheadline"),
    chkShowDate: document.getElementById("chk-show-date"),
    inpDateText: document.getElementById("inp-date-text"),
    chkShowBenefits: document.getElementById("chk-show-benefits"),
    inpBenefits: document.getElementById("inp-benefits"),
    inpPhone: document.getElementById("inp-phone"),
    inpLine: document.getElementById("inp-line"),
    inpContactNote: document.getElementById("inp-contact-note"),
    inpQrLabel: document.getElementById("inp-qr-label"),

    // Brand fields
    inpOrgName: document.getElementById("inp-org-name"),
    inpPrimaryColor: document.getElementById("inp-primary-color"),
    inpPrimaryHex: document.getElementById("inp-primary-hex"),
    inpAccentColor: document.getElementById("inp-accent-color"),
    inpAccentHex: document.getElementById("inp-accent-hex"),
    chkBrandPattern: document.getElementById("chk-brand-pattern"),
    chkShowHero: document.getElementById("chk-show-hero"),
    fileLogo: document.getElementById("file-logo"),
    btnRemoveLogo: document.getElementById("btn-remove-logo"),
    chkLogoPill: document.getElementById("chk-logo-pill"),
    fileHero: document.getElementById("file-hero"),
    btnRemoveHero: document.getElementById("btn-remove-hero"),

    // Backup
    inpBranches: document.getElementById("inp-branches"),
    btnExportJson: document.getElementById("btn-export-json"),
    fileImportJson: document.getElementById("file-import-json"),
    btnResetDemo: document.getElementById("btn-reset-demo"),

    // Top Actions
    btnToggleUiTheme: document.getElementById("btn-toggle-ui-theme"),
    btnDownloadPng: document.getElementById("btn-download-png"),
    btnDownloadJpg: document.getElementById("btn-download-jpg"),
    btnPrintA4: document.getElementById("btn-print-a4"),
    btnCopyCaption: document.getElementById("btn-copy-caption"),

    // Edit Modal
    editModal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-job-form"),
    editId: document.getElementById("edit-id"),
    editTitle: document.getElementById("edit-title"),
    editBranch: document.getElementById("edit-branch"),
    editSalary: document.getElementById("edit-salary"),
    editQuota: document.getElementById("edit-quota"),
    editType: document.getElementById("edit-type"),
    editUrgent: document.getElementById("edit-urgent"),
    editReqs: document.getElementById("edit-reqs"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    btnCancelModal: document.getElementById("btn-cancel-modal"),

    toast: document.getElementById("toast"),
  };

  /* ---------- Persistence ---------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeV1IntoState(baseState, legacy) {
    if (!legacy || typeof legacy !== "object") return baseState;
    const merged = deepClone(baseState);
    if (Array.isArray(legacy.jobs) && legacy.jobs.length > 0) {
      merged.jobs = legacy.jobs;
    }
    if (Array.isArray(legacy.branches) && legacy.branches.length > 0) {
      merged.branches = legacy.branches;
    }
    if (legacy.format) merged.format = legacy.format;
    if (legacy.mode) merged.mode = legacy.mode;
    if (legacy.spotlightJobId) merged.spotlightJobId = legacy.spotlightJobId;
    if (legacy.content && typeof legacy.content === "object") {
      merged.content = { ...merged.content, ...legacy.content };
    }
    if (legacy.brand && typeof legacy.brand === "object") {
      if (legacy.brand.logoDataUrl) merged.brand.logoDataUrl = legacy.brand.logoDataUrl;
      if (legacy.brand.orgName) merged.brand.orgName = legacy.brand.orgName;
      if (typeof legacy.brand.logoPill === "boolean") merged.brand.logoPill = legacy.brand.logoPill;
    }
    merged._migratedV1Full = true;
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const legacyRaw = localStorage.getItem(LEGACY_KEY);

      if (raw) {
        const parsed = JSON.parse(raw);
        let current = {
          ...deepClone(DEFAULT_STATE),
          ...parsed,
          brand: { ...DEFAULT_STATE.brand, ...(parsed.brand || {}) },
          content: { ...DEFAULT_STATE.content, ...(parsed.content || {}) },
          branches: Array.isArray(parsed.branches) ? parsed.branches : deepClone(DEFAULT_STATE.branches),
          jobs: Array.isArray(parsed.jobs) ? parsed.jobs : deepClone(DEFAULT_STATE.jobs),
        };

        // Recover full v1 user edits if v2 was initialized before full migration was added
        if (legacyRaw && !parsed._migratedV1Full) {
          current = mergeV1IntoState(current, JSON.parse(legacyRaw));
          restoredFromV1 = true;
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
          } catch (_) {}
        }
        return current;
      }

      if (legacyRaw) {
        const migrated = mergeV1IntoState(DEFAULT_STATE, JSON.parse(legacyRaw));
        restoredFromV1 = true;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        } catch (_) {}
        return migrated;
      }

      return deepClone(DEFAULT_STATE);
    } catch (_) {
      return deepClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Storage save warning:", err);
      showToast("พื้นที่จัดเก็บในเบราว์เซอร์เต็ม กรุณาใช้ไฟล์โลโก้หรือภาพขนาดเล็กลง");
    }
  }

  /* ---------- Notice / Toast ---------- */
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 3000);
  }

  /* ---------- Image Loading & Compression ---------- */
  function loadImageFromDataUrl(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function syncAssetsFromState() {
    // Official QR Code is permanently locked to window.ZAABELI_OFFICIAL_QR
    const officialQrUrl = window.ZAABELI_OFFICIAL_QR || "";
    const heroSourceUrl = state.brand.heroDataUrl || window.ZAABELI_DEFAULT_HERO || "";

    const [logoImg, qrImg, heroImg] = await Promise.all([
      loadImageFromDataUrl(state.brand.logoDataUrl),
      loadImageFromDataUrl(officialQrUrl),
      loadImageFromDataUrl(heroSourceUrl),
    ]);

    loadedAssets.logoImg = logoImg;
    loadedAssets.qrImg = qrImg;
    loadedAssets.heroImg = heroImg;

    el.btnRemoveLogo.classList.toggle("hidden", !state.brand.logoDataUrl);
    el.btnRemoveHero.classList.toggle("hidden", !state.brand.heroDataUrl);
    scheduleRender();
  }

  function compressImageFile(file, maxDim, preserveAlpha) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("ไฟล์รูปภาพไม่ถูกต้อง"));
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const off = document.createElement("canvas");
          off.width = w;
          off.height = h;
          const octx = off.getContext("2d");
          octx.drawImage(img, 0, 0, w, h);
          const mime = preserveAlpha ? "image/png" : "image/jpeg";
          const dataUrl = preserveAlpha ? off.toDataURL(mime) : off.toDataURL(mime, 0.85);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Canvas Render Scheduling ---------- */
  function scheduleRender() {
    if (renderRaf) cancelAnimationFrame(renderRaf);
    renderRaf = requestAnimationFrame(() => {
      renderRaf = null;
      PosterEngine.renderPoster(el.canvas, state, loadedAssets, {
        format: state.format,
        scale: 1,
      });
      updatePreviewMeta();
    });
  }

  function updatePreviewMeta() {
    const fmt = PosterEngine.FORMATS[state.format] || PosterEngine.FORMATS.fb45;
    const outW = fmt.width * fmt.exportScale;
    const outH = fmt.height * fmt.exportScale;
    el.previewBadge.textContent = `${fmt.label} · ${outW} × ${outH} px`;

    const activeCount = state.jobs.filter((j) => j.active).length;
    el.activeCountPill.textContent = String(activeCount);

    if (state.mode === "single") {
      const spot =
        state.jobs.find((j) => j.id === state.spotlightJobId) ||
        state.jobs.find((j) => j.active) ||
        state.jobs[0];
      el.previewStatus.textContent = spot ? `โหมดแยกตำแหน่งเดี่ยว: ${spot.title}` : "ยังไม่มีตำแหน่ง";
    } else {
      el.previewStatus.textContent = `กำลังแสดง ${activeCount} ตำแหน่ง (จากคลัง ${state.jobs.length})`;
    }
  }

  /* ---------- UI Sync ---------- */
  function applyUiTheme() {
    document.documentElement.setAttribute("data-theme", state.uiTheme === "dark" ? "dark" : "light");
  }

  function syncFormInputs() {
    applyUiTheme();

    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.format === state.format);
    });

    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });

    const isSingle = state.mode === "single";
    el.singleModePicker.classList.toggle("hidden", !isSingle);
    el.modeHint.textContent = isSingle ? "เน้นรายละเอียด 1 ตำแหน่งเต็มแผ่น" : "แสดงทุกตำแหน่งที่ติ๊กเลือก";

    // Content fields
    el.inpKicker.value = state.content.kicker || "";
    el.inpHeadline.value = state.content.headline || "";
    el.inpSubheadline.value = state.content.subheadline || "";
    el.chkShowDate.checked = Boolean(state.content.showDate);
    el.inpDateText.value = state.content.dateText || "";
    el.chkShowBenefits.checked = Boolean(state.content.showBenefits);
    el.inpBenefits.value = state.content.benefitsText || "";
    el.inpPhone.value = state.content.phone || "";
    el.inpLine.value = state.content.line || "";
    el.inpContactNote.value = state.content.contactNote || "";
    el.inpQrLabel.value = state.content.qrLabel || "";

    // Brand fields
    el.inpOrgName.value = state.brand.orgName || "";
    el.inpPrimaryColor.value = state.brand.primaryColor || "#DB4E3A";
    el.inpPrimaryHex.value = (state.brand.primaryColor || "#DB4E3A").toUpperCase();
    el.inpAccentColor.value = state.brand.accentColor || "#103F6B";
    el.inpAccentHex.value = (state.brand.accentColor || "#103F6B").toUpperCase();
    el.chkLogoPill.checked = Boolean(state.brand.logoPill);
    el.chkBrandPattern.checked = state.brand.showPattern !== false;
    el.chkShowHero.checked = state.brand.showHero !== false;

    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === state.brand.theme);
    });

    el.inpBranches.value = (state.branches || []).join("\n");
    renderBranchDatalist();
    renderSpotlightDropdown();
    renderJobList();
  }

  function renderBranchDatalist() {
    el.branchDatalist.innerHTML = "";
    const unique = Array.from(new Set((state.branches || []).map((b) => b.trim()).filter(Boolean)));
    unique.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      el.branchDatalist.appendChild(opt);
    });
  }

  function renderSpotlightDropdown() {
    el.spotlightSelect.innerHTML = "";
    if (state.jobs.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "— ยังไม่มีตำแหน่งในคลัง —";
      el.spotlightSelect.appendChild(opt);
      return;
    }

    const exists = state.jobs.some((j) => j.id === state.spotlightJobId);
    if (!exists) {
      state.spotlightJobId = (state.jobs.find((j) => j.active) || state.jobs[0]).id;
    }

    state.jobs.forEach((job) => {
      const opt = document.createElement("option");
      opt.value = job.id;
      const prefix = job.urgent ? "[รับด่วน] " : "";
      const branch = job.branch ? ` (${job.branch})` : "";
      opt.textContent = `${prefix}${job.title}${branch}`;
      opt.selected = job.id === state.spotlightJobId;
      el.spotlightSelect.appendChild(opt);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderJobList() {
    const query = (el.jobSearch.value || "").trim().toLowerCase();
    const filtered = state.jobs.filter((job) => {
      if (!query) return true;
      return (
        (job.title || "").toLowerCase().includes(query) ||
        (job.branch || "").toLowerCase().includes(query) ||
        (job.salary || "").toLowerCase().includes(query)
      );
    });

    if (filtered.length === 0) {
      el.jobList.innerHTML = `<div class="empty-list">${
        state.jobs.length === 0
          ? "ยังไม่มีตำแหน่งในคลัง เพิ่มตำแหน่งใหม่ด้านบนได้เลย"
          : "ไม่พบตำแหน่งที่ค้นหา"
      }</div>`;
      return;
    }

    el.jobList.innerHTML = filtered
      .map((job) => {
        const isSpot = state.mode === "single" && job.id === state.spotlightJobId;
        const idx = state.jobs.findIndex((j) => j.id === job.id);
        return `
          <div class="job-item ${job.active ? "active" : ""} ${isSpot ? "spotlight-selected" : ""}" data-id="${escapeHtml(job.id)}">
            <input
              type="checkbox"
              class="job-toggle"
              data-action="toggle"
              ${job.active ? "checked" : ""}
              title="ติ๊กเพื่อแสดงหรือซ่อนตำแหน่งนี้บนภาพ"
            />
            <div class="job-body" data-action="select-or-edit">
              <div class="job-title-row">
                <span class="job-title">${escapeHtml(job.title)}</span>
                ${job.urgent ? `<span class="badge-urgent">รับด่วน</span>` : ""}
                ${job.type ? `<span class="badge-type">${escapeHtml(job.type)}</span>` : ""}
              </div>
              <div class="job-meta">
                ${job.branch ? `<span>สาขา: ${escapeHtml(job.branch)}</span>` : ""}
                ${job.salary ? `<span class="job-salary">${escapeHtml(job.salary)}</span>` : ""}
                ${job.quota ? `<span>รับ ${escapeHtml(job.quota)}</span>` : ""}
              </div>
            </div>
            <div class="job-actions">
              <button class="icon-btn urgent-toggle-btn ${job.urgent ? "is-urgent" : ""}" data-action="urgent" type="button" title="สลับป้ายรับด่วน">ด่วน</button>
              <button class="icon-btn" data-action="up" type="button" title="เลื่อนขึ้น" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="icon-btn" data-action="down" type="button" title="เลื่อนลง" ${idx === state.jobs.length - 1 ? "disabled" : ""}>↓</button>
              <button class="icon-btn" data-action="edit" type="button" title="แก้ไขรายละเอียด">แก้</button>
              <button class="icon-btn danger" data-action="delete" type="button" title="ลบออกจากคลัง">ลบ</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ---------- Job Actions ---------- */
  function addJobFromQuickForm(e) {
    e.preventDefault();
    const title = el.qaTitle.value.trim();
    if (!title) return;

    const branch = el.qaBranch.value.trim();
    const newJob = {
      id: "job-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      title,
      branch,
      salary: el.qaSalary.value.trim(),
      quota: el.qaQuota.value.trim(),
      type: el.qaType.value,
      urgent: el.qaUrgent.checked,
      active: true,
      requirements: "",
    };

    state.jobs.unshift(newJob);
    state.spotlightJobId = newJob.id;

    if (branch && !state.branches.includes(branch)) {
      state.branches.push(branch);
      el.inpBranches.value = state.branches.join("\n");
      renderBranchDatalist();
    }

    el.qaForm.reset();
    el.qaTitle.focus();

    saveState();
    renderSpotlightDropdown();
    renderJobList();
    scheduleRender();
    showToast(`เพิ่มตำแหน่ง "${title}" เรียบร้อยแล้ว`);
  }

  function openEditModal(jobId) {
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return;
    el.editId.value = job.id;
    el.editTitle.value = job.title || "";
    el.editBranch.value = job.branch || "";
    el.editSalary.value = job.salary || "";
    el.editQuota.value = job.quota || "";
    el.editType.value = job.type || "";
    el.editUrgent.checked = Boolean(job.urgent);
    el.editReqs.value = job.requirements || "";
    el.editModal.classList.remove("hidden");
    el.editTitle.focus();
  }

  function closeEditModal() {
    el.editModal.classList.add("hidden");
  }

  function saveEditModal(e) {
    e.preventDefault();
    const id = el.editId.value;
    const job = state.jobs.find((j) => j.id === id);
    if (!job) return;

    job.title = el.editTitle.value.trim() || job.title;
    job.branch = el.editBranch.value.trim();
    job.salary = el.editSalary.value.trim();
    job.quota = el.editQuota.value.trim();
    job.type = el.editType.value;
    job.urgent = el.editUrgent.checked;
    job.requirements = el.editReqs.value.trim();

    closeEditModal();
    saveState();
    renderSpotlightDropdown();
    renderJobList();
    scheduleRender();
    showToast("บันทึกการแก้ไขตำแหน่งเรียบร้อยแล้ว");
  }

  /* ---------- Exports: PNG, JPG, A4 Print, FB Caption ---------- */
  function buildFilename(ext, formatId) {
    const fmt = PosterEngine.FORMATS[formatId] || PosterEngine.FORMATS.fb45;
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const modeTag = state.mode === "single" ? "Single" : "Jobs";
    return `ZaabEli_Hiring_${yyyy}-${mm}-${dd}_${modeTag}_${fmt.fileSuffix}.${ext}`;
  }

  function exportImage(mime, ext) {
    const fmt = PosterEngine.FORMATS[state.format] || PosterEngine.FORMATS.fb45;
    const offscreen = document.createElement("canvas");
    PosterEngine.renderPoster(offscreen, state, loadedAssets, {
      format: state.format,
      scale: fmt.exportScale,
    });

    const dataUrl = mime === "image/jpeg" ? offscreen.toDataURL(mime, 0.94) : offscreen.toDataURL(mime);
    const link = document.createElement("a");
    link.download = buildFilename(ext, state.format);
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`ดาวน์โหลดไฟล์ ${ext.toUpperCase()} เรียบร้อยแล้ว`);
  }

  function printA4() {
    showToast("กำลังเตรียมภาพขนาด A4 ความละเอียด 300 DPI สำหรับพิมพ์");
    const offscreen = document.createElement("canvas");
    PosterEngine.renderPoster(offscreen, state, loadedAssets, {
      format: "a4",
      scale: PosterEngine.FORMATS.a4.exportScale,
    });
    const dataUrl = offscreen.toDataURL("image/png");
    el.printImage.onload = () => {
      setTimeout(() => {
        window.print();
      }, 120);
    };
    el.printImage.src = dataUrl;
  }

  function buildFacebookCaption() {
    const org = state.brand.orgName || "แซ่บอีลี่ (ZAAB ELI)";
    const headline = state.content.headline || "เปิดรับสมัครงาน";
    const sub = state.content.subheadline || "";
    const benefits = (state.content.benefitsText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const lines = [];
    lines.push(`${headline} — ${org}`);
    if (sub) lines.push(sub);
    lines.push("");

    if (state.mode === "single") {
      const job =
        state.jobs.find((j) => j.id === state.spotlightJobId) ||
        state.jobs.find((j) => j.active) ||
        state.jobs[0];
      if (job) {
        lines.push(`${job.urgent ? "[รับด่วน] " : ""}ตำแหน่ง: ${job.title}`);
        if (job.branch) lines.push(`สาขา: ${job.branch}`);
        if (job.salary) lines.push(`รายได้: ${job.salary}`);
        if (job.quota) lines.push(`จำนวนที่รับ: ${job.quota}`);
        if (job.type) lines.push(`ประเภท: ${job.type}`);
        const reqs = (job.requirements || "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        if (reqs.length) {
          lines.push("");
          lines.push("คุณสมบัติ:");
          reqs.forEach((r) => lines.push(`- ${r}`));
        }
      }
    } else {
      const activeJobs = state.jobs.filter((j) => j.active);
      lines.push("ตำแหน่งที่เปิดรับสมัครล่าสุด:");
      activeJobs.forEach((job) => {
        const urgentTag = job.urgent ? "[รับด่วน] " : "- ";
        const parts = [job.title];
        if (job.branch) parts.push(`สาขา ${job.branch}`);
        if (job.salary) parts.push(`รายได้ ${job.salary}`);
        if (job.quota) parts.push(`(${job.quota})`);
        lines.push(`${urgentTag}${parts.join(" | ")}`);
      });
    }

    if (state.content.showBenefits && benefits.length) {
      lines.push("");
      lines.push("สวัสดิการพนักงาน:");
      benefits.forEach((b) => lines.push(`- ${b}`));
    }

    lines.push("");
    lines.push("สนใจสมัครงาน / สอบถามฝ่ายบุคคล:");
    if (state.content.phone) lines.push(`โทร: ${state.content.phone}`);
    if (state.content.line) lines.push(`LINE: ${state.content.line} (หรือสแกน QR Code ในภาพ)`);
    if (state.content.contactNote) lines.push(state.content.contactNote);
    lines.push("");
    lines.push("#แซ่บอีลี่ #ZAABELI #สมัครงาน #หางาน #รับสมัครงาน");

    return lines.join("\n");
  }

  async function copyFacebookCaption() {
    const caption = buildFacebookCaption();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(caption);
      } else {
        throw new Error("Fallback copy");
      }
      showToast("คัดลอกข้อความโพสต์ Facebook เรียบร้อยแล้ว");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = caption;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("คัดลอกข้อความโพสต์ Facebook เรียบร้อยแล้ว");
    }
  }

  /* ---------- Backup JSON Import/Export ---------- */
  function exportJsonBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().slice(0, 10);
    link.download = `ZaabEli_HR_Poster_Preset_${today}.json`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("ส่งออกไฟล์ตั้งค่า (.json) เรียบร้อยแล้ว");
  }

  function importJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.jobs)) {
          throw new Error("Invalid format");
        }
        state = {
          ...deepClone(DEFAULT_STATE),
          ...parsed,
          brand: { ...DEFAULT_STATE.brand, ...(parsed.brand || {}) },
          content: { ...DEFAULT_STATE.content, ...(parsed.content || {}) },
        };
        // Never allow imported files to replace locked official QR
        delete state.brand.qrDataUrl;
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
        showToast("นำเข้าไฟล์ตั้งค่าและคลังตำแหน่งเรียบร้อยแล้ว");
      } catch (_) {
        showToast("ไฟล์ตั้งค่าไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่ส่งออกจากระบบนี้");
      }
    };
    reader.readAsText(file);
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // UI Light/Dark Mode Toggle
    el.btnToggleUiTheme.addEventListener("click", () => {
      state.uiTheme = state.uiTheme === "dark" ? "light" : "dark";
      saveState();
      applyUiTheme();
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b.dataset.tab === tab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `tab-${tab}`);
        });
      });
    });

    // Format Switcher
    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.format = btn.dataset.format;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    // Mode Switcher
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    el.spotlightSelect.addEventListener("change", () => {
      state.spotlightJobId = el.spotlightSelect.value;
      saveState();
      renderJobList();
      scheduleRender();
    });

    // Quick Add
    el.qaForm.addEventListener("submit", addJobFromQuickForm);

    // Search & Bulk buttons
    el.jobSearch.addEventListener("input", renderJobList);

    document.getElementById("btn-select-all").addEventListener("click", () => {
      state.jobs.forEach((j) => (j.active = true));
      saveState();
      renderJobList();
      scheduleRender();
    });

    document.getElementById("btn-select-urgent").addEventListener("click", () => {
      state.jobs.forEach((j) => (j.active = Boolean(j.urgent)));
      saveState();
      renderJobList();
      scheduleRender();
    });

    document.getElementById("btn-clear-all").addEventListener("click", () => {
      state.jobs.forEach((j) => (j.active = false));
      saveState();
      renderJobList();
      scheduleRender();
    });

    // Job list delegation
    el.jobList.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const item = target.closest(".job-item");
      if (!item) return;
      const id = item.dataset.id;
      const idx = state.jobs.findIndex((j) => j.id === id);
      if (idx === -1) return;

      const action = target.dataset.action;

      if (action === "toggle") {
        state.jobs[idx].active = target.checked;
        saveState();
        renderJobList();
        scheduleRender();
      } else if (action === "urgent") {
        state.jobs[idx].urgent = !state.jobs[idx].urgent;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "up" && idx > 0) {
        const tmp = state.jobs[idx - 1];
        state.jobs[idx - 1] = state.jobs[idx];
        state.jobs[idx] = tmp;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "down" && idx < state.jobs.length - 1) {
        const tmp = state.jobs[idx + 1];
        state.jobs[idx + 1] = state.jobs[idx];
        state.jobs[idx] = tmp;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "edit") {
        openEditModal(id);
      } else if (action === "select-or-edit") {
        if (state.mode === "single") {
          state.spotlightJobId = id;
          saveState();
          renderSpotlightDropdown();
          renderJobList();
          scheduleRender();
        } else {
          openEditModal(id);
        }
      } else if (action === "delete") {
        const removed = state.jobs[idx].title;
        state.jobs.splice(idx, 1);
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
        showToast(`ลบตำแหน่ง "${removed}" เรียบร้อยแล้ว`);
      }
    });

    // Live Content inputs
    const bindContentInput = (node, key, isCheckbox = false) => {
      node.addEventListener(isCheckbox ? "change" : "input", () => {
        state.content[key] = isCheckbox ? node.checked : node.value;
        saveState();
        scheduleRender();
      });
    };
    bindContentInput(el.inpKicker, "kicker");
    bindContentInput(el.inpHeadline, "headline");
    bindContentInput(el.inpSubheadline, "subheadline");
    bindContentInput(el.chkShowDate, "showDate", true);
    bindContentInput(el.inpDateText, "dateText");
    bindContentInput(el.chkShowBenefits, "showBenefits", true);
    bindContentInput(el.inpBenefits, "benefitsText");
    bindContentInput(el.inpPhone, "phone");
    bindContentInput(el.inpLine, "line");
    bindContentInput(el.inpContactNote, "contactNote");
    bindContentInput(el.inpQrLabel, "qrLabel");

    // Brand Theme & Colors
    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.brand.theme = btn.dataset.theme;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    document.querySelectorAll(".palette-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.brand.primaryColor = dot.dataset.primary;
        state.brand.accentColor = dot.dataset.accent;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    const updateColor = (field, value) => {
      if (!/^#[0-9A-Fa-f]{6}$/.test(value)) return;
      state.brand[field] = value;
      saveState();
      syncFormInputs();
      scheduleRender();
    };

    el.inpPrimaryColor.addEventListener("input", () => updateColor("primaryColor", el.inpPrimaryColor.value));
    el.inpPrimaryHex.addEventListener("input", () => updateColor("primaryColor", el.inpPrimaryHex.value.trim()));
    el.inpAccentColor.addEventListener("input", () => updateColor("accentColor", el.inpAccentColor.value));
    el.inpAccentHex.addEventListener("input", () => updateColor("accentColor", el.inpAccentHex.value.trim()));

    el.inpOrgName.addEventListener("input", () => {
      state.brand.orgName = el.inpOrgName.value;
      saveState();
      scheduleRender();
    });

    el.chkLogoPill.addEventListener("change", () => {
      state.brand.logoPill = el.chkLogoPill.checked;
      saveState();
      scheduleRender();
    });

    el.chkBrandPattern.addEventListener("change", () => {
      state.brand.showPattern = el.chkBrandPattern.checked;
      saveState();
      scheduleRender();
    });

    el.chkShowHero.addEventListener("change", () => {
      state.brand.showHero = el.chkShowHero.checked;
      saveState();
      scheduleRender();
    });

    // Logo Upload
    el.fileLogo.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.brand.logoDataUrl = await compressImageFile(file, 700, true);
        saveState();
        await syncAssetsFromState();
        showToast("อัปโหลดโลโก้เรียบร้อยแล้ว");
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    el.btnRemoveLogo.addEventListener("click", async () => {
      state.brand.logoDataUrl = "";
      saveState();
      await syncAssetsFromState();
      showToast("กลับไปใช้ตราสัญลักษณ์เริ่มต้นแล้ว");
    });

    // Hero Storefront Photo Override / Restore Default
    el.fileHero.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.brand.heroDataUrl = await compressImageFile(file, 1400, false);
        state.brand.showHero = true;
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
        showToast("อัปเดตภาพหน้าร้านเรียบร้อยแล้ว");
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    el.btnRemoveHero.addEventListener("click", async () => {
      state.brand.heroDataUrl = "";
      saveState();
      await syncAssetsFromState();
      showToast("กลับไปใช้ภาพหน้าร้าน แซ่บอีลี่ เริ่มต้นแล้ว");
    });

    // Branches list
    el.inpBranches.addEventListener("input", () => {
      state.branches = el.inpBranches.value
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      saveState();
      renderBranchDatalist();
    });

    // Backup & Reset
    el.btnExportJson.addEventListener("click", exportJsonBackup);
    el.fileImportJson.addEventListener("change", (e) => {
      importJsonBackup(e.target.files[0]);
      e.target.value = "";
    });

    el.btnResetDemo.addEventListener("click", async () => {
      if (!confirm("ยืนยันการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นของ แซ่บอีลี่?")) return;
      state = deepClone(DEFAULT_STATE);
      saveState();
      syncFormInputs();
      await syncAssetsFromState();
      showToast("รีเซ็ตข้อมูลกลับเป็นค่าเริ่มต้นแล้ว");
    });

    // Top Exports
    el.btnDownloadPng.addEventListener("click", () => exportImage("image/png", "png"));
    el.btnDownloadJpg.addEventListener("click", () => exportImage("image/jpeg", "jpg"));
    el.btnPrintA4.addEventListener("click", printA4);
    el.btnCopyCaption.addEventListener("click", copyFacebookCaption);

    // Edit Modal
    el.editForm.addEventListener("submit", saveEditModal);
    el.btnCloseModal.addEventListener("click", closeEditModal);
    el.btnCancelModal.addEventListener("click", closeEditModal);
    el.editModal.addEventListener("click", (e) => {
      if (e.target === el.editModal) closeEditModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.editModal.classList.contains("hidden")) {
        closeEditModal();
      }
    });
  }

  /* ---------- Init ---------- */
  async function init() {
    bindEvents();
    syncFormInputs();
    await syncAssetsFromState();

    if (restoredFromV1) {
      showToast("กู้คืนข้อมูลตำแหน่งและข้อความที่แก้ไขไว้กลับมาเรียบร้อยแล้ว");
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        scheduleRender();
      });
    }
  }

  init();
})();
