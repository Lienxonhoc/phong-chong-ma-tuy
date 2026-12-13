/**
 * ============================================================================
 * BỐC THĂM HỌC SINH BẰNG CỬ CHỈ TAY - NỀN THIÊN HÀ HUBBLE/JWST (boc-tham.js)
 * ============================================================================
 * Công nghệ:
 *  - MediaPipe Hands (CDN jsDelivr) nhận diện 21 điểm khớp bàn tay qua webcam ẩn
 *  - Canvas 2D tối ưu >= 30–60 FPS với 2.600+ ngôi sao, tinh vân Hubble/JWST,
 *    thiên hà xoắn ốc (lõi vàng sáng, rìa xanh lam, dải bụi tối) và hiệu ứng nổ sao.
 *
 * 5 trạng thái:
 *  1. IDLE_DRIFT      (Không có tay): Sao bay theo hướng ngẫu nhiên, cứ 2.8–3.2 giây
 *                     đổi sang hướng mới lệch >= 60 độ, chuyển mượt trong 0.7 giây.
 *  2. HAND_POINTING   (Có tay): Sao bay theo hướng ngón trỏ đang chỉ.
 *  3. FIST_GALAXY     (Nắm tay lại): Sao tụ lại thành thiên hà xoắn ốc xoay chậm.
 *  4. OPEN_HAND_DRAW  (Xòe đủ 5 ngón): Bốc thăm ngẫu nhiên học sinh, nổ sao lấp lánh,
 *                     hiện tên/ảnh lớn giữa màn hình. Phải nắm tay hoặc rời khung hình
 *                     rồi xòe lại mới bốc lượt mới.
 *  5. Điều khiển phụ trợ: Camera ẩn, Chế độ gỡ lỗi, Chế độ Tên / Chế độ Ảnh,
 *                     Space/nút bấm dự phòng khi không có camera.
 */

(function () {
  'use strict';

  // ==================== CÁC PHẦN TỬ GIAO DIỆN ====================
  const stageEl = document.getElementById('galaxyStage');
  const canvas = document.getElementById('galaxyCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const hiddenVideo = document.getElementById('hiddenVideo');

  const statusDot = document.getElementById('statusDot');
  const stateLabel = document.getElementById('stateLabel');
  const remainingBadge = document.getElementById('remainingBadge');

  const cameraBanner = document.getElementById('cameraBanner');
  const cameraBannerText = document.getElementById('cameraBannerText');
  const closeBannerBtn = document.getElementById('closeBannerBtn');

  const winnerOverlay = document.getElementById('winnerOverlay');
  const winnerPhotoWrap = document.getElementById('winnerPhotoWrap');
  const winnerPhoto = document.getElementById('winnerPhoto');
  const winnerName = document.getElementById('winnerName');
  const winnerSub = document.getElementById('winnerSub');

  const debugPanel = document.getElementById('debugPanel');
  const debugCanvas = document.getElementById('debugCanvas');
  const debugCtx = debugCanvas.getContext('2d');
  const debugInfo = document.getElementById('debugInfo');

  const settingsDrawer = document.getElementById('settingsDrawer');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const toggleDebugBtn = document.getElementById('toggleDebugBtn');
  const manualDrawBtn = document.getElementById('manualDrawBtn');
  const fullscreenStageBtn = document.getElementById('fullscreenStageBtn');
  const retryCameraBtn = document.getElementById('retryCameraBtn');

  const modeNameBtn = document.getElementById('modeNameBtn');
  const modePhotoBtn = document.getElementById('modePhotoBtn');
  const nameModeBox = document.getElementById('nameModeBox');
  const photoModeBox = document.getElementById('photoModeBox');
  const studentNamesInput = document.getElementById('studentNamesInput');
  const saveNamesBtn = document.getElementById('saveNamesBtn');
  const importTextFile = document.getElementById('importTextFile');
  const importPhotoFiles = document.getElementById('importPhotoFiles');
  const photoCountText = document.getElementById('photoCountText');
  const photoPreviewGrid = document.getElementById('photoPreviewGrid');
  const noRepeatCheckbox = document.getElementById('noRepeatCheckbox');
  const drawerStats = document.getElementById('drawerStats');
  const resetRoundBtn = document.getElementById('resetRoundBtn');

  // ==================== LƯU TRỮ DANH SÁCH HỌC SINH ====================
  const STORAGE_KEY = 'vcd_boc_tham_settings_v1';
  const DEFAULT_NAMES = [
    'Nguyễn Minh Anh',
    'Trần Bảo Khang',
    'Lê Hoàng Nam',
    'Phạm Thảo Vy',
    'Huỳnh Gia Huy',
    'Võ Ngọc Hân',
    'Đặng Quốc Bảo',
    'Bùi Phương Linh',
    'Đỗ Tuấn Kiệt',
    'Ngô Khánh Ngân',
  ];

  let appMode = 'name'; // 'name' hoặc 'photo'
  let nameList = [...DEFAULT_NAMES];
  let photoList = []; // [{ id, name, url }] - chỉ lưu trong phiên làm việc
  let noRepeat = true;
  let calledIds = new Set(); // lưu tên (mode name) hoặc id ảnh (mode photo) đã gọi

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.mode === 'photo' || saved.mode === 'name') appMode = saved.mode;
        if (Array.isArray(saved.nameList) && saved.nameList.length) nameList = saved.nameList;
        if (typeof saved.noRepeat === 'boolean') noRepeat = saved.noRepeat;
        if (Array.isArray(saved.calledNames)) calledIds = new Set(saved.calledNames);
      }
    } catch (err) {
      console.warn('Không đọc được cài đặt bốc thăm:', err);
    }
    studentNamesInput.value = nameList.join('\n');
    noRepeatCheckbox.checked = noRepeat;
    applyModeUI();
    updateRemainingUI();
  }

  function saveSettings() {
    try {
      const payload = {
        mode: appMode,
        nameList,
        noRepeat,
        calledNames: appMode === 'name' ? Array.from(calledIds) : [],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('Không lưu được cài đặt bốc thăm:', err);
    }
  }

  function getActiveStudents() {
    if (appMode === 'photo') {
      return photoList.map((p) => ({ id: p.id, name: p.name, photoUrl: p.url }));
    }
    return nameList.map((name, i) => ({ id: `${i}::${name}`, name, photoUrl: null }));
  }

  function updateRemainingUI() {
    const all = getActiveStudents();
    const available = noRepeat ? all.filter((s) => !calledIds.has(s.id)) : all;
    remainingBadge.textContent = `Còn lại: ${available.length}/${all.length}`;
    drawerStats.textContent = `Chế độ hiện tại: ${appMode === 'name' ? 'Tên' : 'Ảnh'} · Tổng ${all.length} học sinh · Đã gọi ${all.length - available.length}.`;
  }

  function applyModeUI() {
    modeNameBtn.classList.toggle('active', appMode === 'name');
    modePhotoBtn.classList.toggle('active', appMode === 'photo');
    nameModeBox.style.display = appMode === 'name' ? 'block' : 'none';
    photoModeBox.style.display = appMode === 'photo' ? 'block' : 'none';
    updateRemainingUI();
  }

  function fileNameToStudentName(fileName) {
    const base = fileName.replace(/\.[^.]+$/, '');
    const cleaned = base.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleaned) return base;
    return cleaned
      .split(' ')
      .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
      .join(' ');
  }

  // ==================== TRẠNG THÁI 5 CHẾ ĐỘ CỬ CHỈ ====================
  const STATES = {
    IDLE_DRIFT: 'IDLE_DRIFT',
    HAND_POINTING: 'HAND_POINTING',
    FIST_GALAXY: 'FIST_GALAXY',
    OPEN_HAND_DRAW: 'OPEN_HAND_DRAW',
  };

  const STATE_LABELS_VN = {
    IDLE_DRIFT: 'Không có tay (Sao bay tự do)',
    HAND_POINTING: 'Có tay — Sao bay theo ngón trỏ',
    FIST_GALAXY: 'Nắm tay — Thiên hà xoắn ốc',
    OPEN_HAND_DRAW: 'Xòe 5 ngón — Bốc thăm học sinh!',
  };

  let currentState = STATES.IDLE_DRIFT;
  let debugMode = false;
  let cameraReady = false;
  let manualOverrideState = null; // dùng khi giáo viên bấm nút mô phỏng trong chế độ gỡ lỗi

  // Chống bốc liên tục: chỉ cho bốc lại sau khi nắm tay hoặc rời khung hình
  let canDrawNew = true;
  let openHandStableFrames = 0;
  let lastWinnerShownAt = 0;
  let winnerHideTimeout = null;

  // Dữ liệu cử chỉ hiện tại từ MediaPipe
  let lastLandmarks = null;
  let detectedFingerCount = 0;
  let indexPointAngle = 0;

  // ==================== THIÊN HÀ & 2.600 NGÔI SAO (CANVAS 2D) ====================
  let width = 1280;
  let height = 720;
  let dpr = 1;

  // Offscreen canvas cho tinh vân nền + sprite sao (tối ưu tốc độ khung hình)
  const nebulaCanvas = document.createElement('canvas');
  const nebulaCtx = nebulaCanvas.getContext('2d');
  const starSprites = [];

  const STAR_COUNT = 2600;
  const stars = [];
  const bursts = []; // Hạt nổ sao & lấp lánh khi xòe 5 ngón bốc thăm

  // Điều khiển hướng bay mượt cho trạng thái 1 (IDLE_DRIFT)
  let driftStartAngle = Math.random() * Math.PI * 2;
  let driftTargetAngle = driftStartAngle;
  let driftCurrentAngle = driftStartAngle;
  let driftTransitionStartMs = 0;
  const DRIFT_TRANSITION_MS = 700; // chuyển hướng mượt trong 0.7 giây
  let nextDriftChangeMs = performance.now() + 2800 + Math.random() * 400; // 2.8 đến 3.2 giây

  // Vector vận tốc dòng sao hiện tại
  let flowVx = Math.cos(driftCurrentAngle) * 58;
  let flowVy = Math.sin(driftCurrentAngle) * 58;

  // Tham số thiên hà xoắn ốc (trạng thái 3 - FIST_GALAXY)
  let galaxyMorph = 0; // 0 = tự do, 1 = tụ hoàn toàn thành thiên hà xoắn ốc
  let galaxyRotation = 0;

  // Đo FPS thực tế cho chế độ gỡ lỗi
  let fps = 60;
  let fpsFrames = 0;
  let fpsLastCheck = performance.now();

  /**
   * Tạo sẵn 4 ảnh sprite sao phát sáng nhỏ (trắng, xanh nhạt, vàng nhạt, tím nhạt)
   */
  function buildStarSprites() {
    starSprites.length = 0;
    const palettes = [
      { core: '#ffffff', mid: 'rgba(255,255,255,0.6)', outer: 'rgba(255,255,255,0)' },
      { core: '#e6f3ff', mid: 'rgba(147,197,253,0.65)', outer: 'rgba(59,130,246,0)' },
      { core: '#fffbeb', mid: 'rgba(253,224,71,0.65)', outer: 'rgba(245,158,11,0)' },
      { core: '#f5f3ff', mid: 'rgba(196,181,253,0.55)', outer: 'rgba(139,92,246,0)' },
    ];

    palettes.forEach((pal) => {
      const c = document.createElement('canvas');
      c.width = 24;
      c.height = 24;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(12, 12, 0.5, 12, 12, 12);
      grad.addColorStop(0, pal.core);
      grad.addColorStop(0.28, pal.mid);
      grad.addColorStop(1, pal.outer);
      g.fillStyle = grad;
      g.fillRect(0, 0, 24, 24);
      starSprites.push(c);
    });
  }

  /**
   * Vẽ nền tinh vân mờ phong cách kính viễn vọng Hubble / JWST một lần mỗi khi đổi kích thước màn hình
   */
  function renderNebulaBackdrop() {
    nebulaCanvas.width = width;
    nebulaCanvas.height = height;
    nebulaCtx.fillStyle = '#02030a';
    nebulaCtx.fillRect(0, 0, width, height);

    const clouds = [
      { x: 0.22, y: 0.30, r: 0.42, c1: 'rgba(56, 189, 248, 0.10)', c2: 'rgba(30, 58, 138, 0.04)' },
      { x: 0.78, y: 0.28, r: 0.40, c1: 'rgba(168, 85, 247, 0.11)', c2: 'rgba(88, 28, 135, 0.04)' },
      { x: 0.64, y: 0.76, r: 0.44, c1: 'rgba(244, 114, 182, 0.08)', c2: 'rgba(15, 23, 42, 0.0)' },
      { x: 0.28, y: 0.78, r: 0.38, c1: 'rgba(20, 184, 166, 0.08)', c2: 'rgba(15, 23, 42, 0.0)' },
      { x: 0.50, y: 0.50, r: 0.34, c1: 'rgba(251, 191, 36, 0.05)', c2: 'rgba(2, 6, 23, 0.0)' },
    ];

    const maxDim = Math.max(width, height);
    clouds.forEach((cl) => {
      const cx = cl.x * width;
      const cy = cl.y * height;
      const rad = cl.r * maxDim;
      const grad = nebulaCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, cl.c1);
      grad.addColorStop(0.55, cl.c2);
      grad.addColorStop(1, 'rgba(2, 3, 10, 0)');
      nebulaCtx.fillStyle = grad;
      nebulaCtx.fillRect(0, 0, width, height);
    });
  }

  /**
   * Khởi tạo 2.600 ngôi sao kèm vị trí mục tiêu trong thiên hà xoắn ốc Hubble/JWST
   */
  function initStars() {
    stars.length = 0;
    const armCount = 3; // 3 nhánh xoắn ốc rõ nét

    for (let i = 0; i < STAR_COUNT; i++) {
      const layer = Math.random(); // độ sâu 0..1 (sao gần bay nhanh hơn)
      const isCore = i < STAR_COUNT * 0.24;
      const isHalo = i >= STAR_COUNT * 0.88;

      let galRadius;
      let galBaseAngle;
      let galColorIdx;

      if (isCore) {
        // Lõi thiên hà màu vàng sáng rực
        galRadius = Math.pow(Math.random(), 1.9) * 0.26;
        galBaseAngle = Math.random() * Math.PI * 2;
        galColorIdx = Math.random() < 0.72 ? 2 : 0; // vàng nhạt & trắng ấm
      } else if (isHalo) {
        // Quầng sao mờ bao quanh thiên hà
        galRadius = 0.28 + Math.random() * 0.72;
        galBaseAngle = Math.random() * Math.PI * 2;
        galColorIdx = Math.random() < 0.6 ? 1 : 3;
      } else {
        // Các nhánh xoắn ốc xanh lam - trắng đặc trưng ảnh Hubble
        const arm = i % armCount;
        const t = Math.pow(Math.random(), 0.78); // 0..1 dọc theo nhánh xoắn
        galRadius = 0.10 + t * 0.86;
        const spiralTwist = t * 4.9;
        const scatter = (Math.random() - 0.5) * (0.28 + t * 0.34);
        galBaseAngle = (arm * Math.PI * 2) / armCount + spiralTwist + scatter;
        galColorIdx = t < 0.22 ? 2 : (Math.random() < 0.68 ? 1 : 0);
      }

      // Màu tự nhiên của sao khi bay tự do
      const randColor = Math.random();
      const baseColorIdx = randColor < 0.45 ? 0 : randColor < 0.75 ? 1 : randColor < 0.93 ? 2 : 3;

      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.65 + Math.pow(Math.random(), 3) * 3.1,
        depth: 0.35 + layer * 1.15,
        alpha: 0.35 + Math.random() * 0.65,
        twinkleSpeed: 1.2 + Math.random() * 3.0,
        twinklePhase: Math.random() * Math.PI * 2,
        baseColorIdx,
        galColorIdx,
        galRadius,
        galBaseAngle,
        galSpinRate: 0.32 / (0.25 + galRadius), // sao gần lõi quay nhanh hơn chút
        isCore,
      });
    }
  }

  function resizeCanvas() {
    const rect = stageEl.getBoundingClientRect();
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(320, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    renderNebulaBackdrop();
    if (!stars.length) initStars();
  }

  /**
   * Tạo hiệu ứng nổ sao & lấp lánh rực rỡ giữa màn hình khi bốc thăm thành công
   */
  function triggerStarburst() {
    const cx = width * 0.5;
    const cy = height * 0.5;
    const colors = ['#ffffff', '#fde68a', '#38bdf8', '#c084fc', '#fbbf24', '#5eead4'];

    for (let i = 0; i < 180; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 110 + Math.random() * 520;
      bursts.push({
        x: cx + (Math.random() - 0.5) * 30,
        y: cy + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 4.5,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.45 + Math.random() * 0.65,
        sparkle: Math.random() * Math.PI * 2,
      });
    }
  }

  /**
   * Chọn hướng ngẫu nhiên mới lệch ÍT NHẤT 60 độ (>= PI/3) so với hướng hiện tại
   */
  function pickNextDriftAngle(nowMs) {
    driftStartAngle = driftCurrentAngle;
    const minDelta = Math.PI / 3; // 60 độ
    const extraDelta = Math.random() * (Math.PI - minDelta); // từ 60° đến 180°
    const sign = Math.random() < 0.5 ? 1 : -1;
    driftTargetAngle = driftStartAngle + sign * (minDelta + extraDelta);
    driftTransitionStartMs = nowMs;
    nextDriftChangeMs = nowMs + 2800 + Math.random() * 400; // 2.8 đến 3.2 giây
  }

  /**
   * Hàm chuyển mượt smoothstep (0..1)
   */
  function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  /**
   * Vẽ quầng sáng, lõi vàng và dải bụi tối của thiên hà xoắn ốc (trạng thái Nắm tay)
   */
  function drawGalaxyGlowAndDust(cx, cy, maxR, opacity) {
    if (opacity <= 0.02) return;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, 0.66); // Góc nghiêng 3D đẹp mắt kiểu ảnh Hubble
    ctx.rotate(galaxyRotation * 0.45);

    // 1. Quầng sáng xanh lam mờ bao quanh đĩa thiên hà
    const haloGrad = ctx.createRadialGradient(0, 0, maxR * 0.08, 0, 0, maxR * 1.08);
    haloGrad.addColorStop(0, `rgba(254, 240, 138, ${0.42 * opacity})`);
    haloGrad.addColorStop(0.22, `rgba(251, 191, 36, ${0.22 * opacity})`);
    haloGrad.addColorStop(0.55, `rgba(56, 189, 248, ${0.14 * opacity})`);
    haloGrad.addColorStop(0.82, `rgba(99, 102, 241, ${0.07 * opacity})`);
    haloGrad.addColorStop(1, 'rgba(2, 3, 10, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(0, 0, maxR * 1.08, 0, Math.PI * 2);
    ctx.fill();

    // 2. Dải bụi tối dọc theo mép trong của 3 nhánh xoắn ốc
    ctx.lineCap = 'round';
    for (let arm = 0; arm < 3; arm++) {
      ctx.beginPath();
      const base = (arm * Math.PI * 2) / 3 - 0.16;
      for (let s = 0; s <= 28; s++) {
        const t = s / 28;
        const r = maxR * (0.14 + t * 0.72);
        const a = base + t * 4.7;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(3, 5, 16, ${0.38 * opacity})`;
      ctx.lineWidth = Math.max(6, maxR * 0.055);
      ctx.stroke();
    }

    // 3. Lõi thiên hà vàng sáng rực
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR * 0.25);
    coreGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * opacity})`);
    coreGrad.addColorStop(0.28, `rgba(254, 240, 138, ${0.75 * opacity})`);
    coreGrad.addColorStop(0.65, `rgba(245, 158, 11, ${0.28 * opacity})`);
    coreGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, maxR * 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Vòng lặp hoạt họa chính (mục tiêu >= 30–60 FPS)
   */
  let prevFrameMs = performance.now();
  function animate(nowMs) {
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - prevFrameMs) / 1000));
    prevFrameMs = nowMs;

    // Tính FPS
    fpsFrames += 1;
    if (nowMs - fpsLastCheck >= 500) {
      fps = Math.round((fpsFrames * 1000) / (nowMs - fpsLastCheck));
      fpsFrames = 0;
      fpsLastCheck = nowMs;
    }

    const activeState = manualOverrideState || currentState;

    // 1. Vẽ nền tinh vân đen sâu
    ctx.drawImage(nebulaCanvas, 0, 0, width, height);

    // 2. Cập nhật hướng bay của sao theo trạng thái
    if (activeState === STATES.IDLE_DRIFT) {
      if (nowMs >= nextDriftChangeMs) {
        pickNextDriftAngle(nowMs);
      }
      const elapsed = nowMs - driftTransitionStartMs;
      const t = smoothstep(elapsed / DRIFT_TRANSITION_MS);
      driftCurrentAngle = driftStartAngle + (driftTargetAngle - driftStartAngle) * t;
      const targetVx = Math.cos(driftCurrentAngle) * 68;
      const targetVy = Math.sin(driftCurrentAngle) * 68;
      flowVx += (targetVx - flowVx) * Math.min(1, dt * 6);
      flowVy += (targetVy - flowVy) * Math.min(1, dt * 6);
    } else if (activeState === STATES.HAND_POINTING) {
      const targetVx = Math.cos(indexPointAngle) * 240;
      const targetVy = Math.sin(indexPointAngle) * 240;
      flowVx += (targetVx - flowVx) * Math.min(1, dt * 8);
      flowVy += (targetVy - flowVy) * Math.min(1, dt * 8);
    } else if (activeState === STATES.OPEN_HAND_DRAW) {
      // Sau khi nổ sao, sao giãn nhẹ ra ngoài
      flowVx *= 0.96;
      flowVy *= 0.96;
    }

    // 3. Mức độ tụ thành thiên hà xoắn ốc (1 khi nắm tay, 0 ở các trạng thái khác)
    const targetMorph = activeState === STATES.FIST_GALAXY ? 1 : 0;
    galaxyMorph += (targetMorph - galaxyMorph) * Math.min(1, dt * 3.4);
    galaxyRotation += dt * (0.26 + galaxyMorph * 0.22);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const maxGalaxyR = Math.min(width, height) * 0.44;

    // Vẽ quầng sáng, lõi vàng và dải bụi tối khi đang tụ thành thiên hà
    drawGalaxyGlowAndDust(cx, cy, maxGalaxyR, galaxyMorph);

    // 4. Cập nhật và vẽ từng ngôi sao
    const timeSec = nowMs * 0.001;
    const tiltY = 0.66;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];

      if (galaxyMorph > 0.015) {
        // Tính tọa độ mục tiêu trên thiên hà xoắn ốc đang xoay chậm
        const angle = s.galBaseAngle + galaxyRotation * s.galSpinRate;
        const r = s.galRadius * maxGalaxyR;
        const tx = cx + Math.cos(angle) * r;
        const ty = cy + Math.sin(angle) * r * tiltY;

        const pull = Math.min(1, dt * (2.5 + galaxyMorph * 5.2));
        s.x += (tx - s.x) * pull;
        s.y += (ty - s.y) * pull;
      }

      if (galaxyMorph < 0.92) {
        const freeWeight = 1 - galaxyMorph;
        s.x += flowVx * s.depth * dt * freeWeight;
        s.y += flowVy * s.depth * dt * freeWeight;

        // Cuộn vòng vô hạn qua mép màn hình
        if (s.x < -10) s.x += width + 20;
        else if (s.x > width + 10) s.x -= width + 20;
        if (s.y < -10) s.y += height + 20;
        else if (s.y > height + 10) s.y -= height + 20;
      }

      const twinkle = 0.72 + 0.28 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
      const alpha = s.alpha * twinkle;
      const spriteIdx = galaxyMorph > 0.4 ? s.galColorIdx : s.baseColorIdx;

      ctx.globalAlpha = alpha;
      if (s.size > 1.55) {
        const drawSize = s.size * (s.isCore && galaxyMorph > 0.4 ? 3.8 : 3.2);
        ctx.drawImage(starSprites[spriteIdx], s.x - drawSize * 0.5, s.y - drawSize * 0.5, drawSize, drawSize);
      } else {
        ctx.fillStyle =
          spriteIdx === 0 ? '#ffffff' :
          spriteIdx === 1 ? '#bfdbfe' :
          spriteIdx === 2 ? '#fef08a' : '#e9d5ff';
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }
    }

    // 5. Vẽ hiệu ứng hạt nổ sao & lấp lánh (khi bốc thăm học sinh)
    for (let i = bursts.length - 1; i >= 0; i--) {
      const p = bursts[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.965;
      p.vy *= 0.965;
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      const glitter = 0.55 + 0.45 * Math.sin(timeSec * 22 + p.sparkle);
      ctx.globalAlpha = Math.max(0, p.life * glitter);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.4 + p.life * 0.8), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    updateDebugOverlay(activeState);
    requestAnimationFrame(animate);
  }

  // ==================== BỐC THĂM HỌC SINH ====================
  function showCameraBanner(htmlMsg) {
    cameraBannerText.innerHTML = htmlMsg;
    cameraBanner.style.display = 'block';
  }

  function hideWinnerOverlay() {
    winnerOverlay.classList.remove('visible');
  }

  /**
   * Thực hiện bốc thăm ngẫu nhiên 1 học sinh và hiện hiệu ứng nổ sao
   */
  function drawRandomStudent() {
    const all = getActiveStudents();
    if (!all.length) {
      winnerPhotoWrap.style.display = 'none';
      winnerName.textContent =
        appMode === 'photo'
          ? 'Chưa có ảnh học sinh!'
          : 'Danh sách học sinh trống!';
      winnerSub.textContent = 'Hãy bấm nút "Danh sách học sinh" ở góc trên để thêm danh sách.';
      winnerOverlay.classList.add('visible');
      return;
    }

    let pool = noRepeat ? all.filter((s) => !calledIds.has(s.id)) : all;
    if (!pool.length) {
      winnerPhotoWrap.style.display = 'none';
      winnerName.textContent = '🎉 Đã gọi hết cả lớp!';
      winnerSub.textContent = 'Mở "Danh sách học sinh" → bấm "Đặt lại lượt" để bắt đầu vòng mới.';
      winnerOverlay.classList.add('visible');
      triggerStarburst();
      return;
    }

    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (noRepeat) {
      calledIds.add(picked.id);
      saveSettings();
    }
    updateRemainingUI();

    // Hiện ảnh nếu ở chế độ Ảnh và học sinh có ảnh; ngược lại chỉ hiện tên
    if (appMode === 'photo' && picked.photoUrl) {
      winnerPhoto.src = picked.photoUrl;
      winnerPhotoWrap.style.display = 'block';
    } else {
      winnerPhotoWrap.style.display = 'none';
      winnerPhoto.src = '';
    }

    winnerName.textContent = picked.name;
    winnerSub.textContent = cameraReady
      ? 'Nắm tay lại hoặc đưa tay ra khỏi khung hình rồi xòe 5 ngón để bốc lượt mới'
      : 'Bấm phím Space hoặc nút "Bốc thăm" để chọn học sinh tiếp theo';

    winnerOverlay.classList.add('visible');
    triggerStarburst();
    lastWinnerShownAt = performance.now();

    if (winnerHideTimeout) clearTimeout(winnerHideTimeout);
  }

  function updateStateHUD(state) {
    stateLabel.textContent = `Trạng thái: ${STATE_LABELS_VN[state] || state}`;
    statusDot.className = 'status-dot';
    if (state === STATES.FIST_GALAXY) statusDot.classList.add('fist');
    else if (state === STATES.OPEN_HAND_DRAW) statusDot.classList.add('draw');
    else if (state === STATES.HAND_POINTING) statusDot.classList.add('point');
  }

  // ==================== NHẬN DIỆN CỬ CHỈ TAY (MEDIAPIPE HANDS) ====================
  function dist2D(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
  }

  /**
   * Đếm số ngón tay đang duỗi thẳng dựa trên 21 điểm khớp bàn tay
   */
  function countExtendedFingers(lm) {
    let count = 0;
    const wrist = lm[0];

    // 4 ngón: Trỏ (8-6-5), Giữa (12-10-9), Áp út (16-14-13), Út (20-18-17)
    const fingers = [
      [8, 6, 5],
      [12, 10, 9],
      [16, 14, 13],
      [20, 18, 17],
    ];

    fingers.forEach(([tip, pip, mcp]) => {
      const tipToWrist = dist2D(lm[tip], wrist);
      const pipToWrist = dist2D(lm[pip], wrist);
      const tipToMcp = dist2D(lm[tip], lm[mcp]);
      const pipToMcp = dist2D(lm[pip], lm[mcp]);
      if (tipToWrist > pipToWrist * 1.07 && tipToMcp > pipToMcp * 1.08) {
        count += 1;
      }
    });

    // Ngón cái (tip 4, ip 3, mcp 2) so sánh khoảng cách tới khớp út (17) và khớp trỏ (5)
    const thumbTipToPinky = dist2D(lm[4], lm[17]);
    const thumbIpToPinky = dist2D(lm[3], lm[17]);
    const thumbTipToIndex = dist2D(lm[4], lm[5]);
    const palmWidth = dist2D(lm[5], lm[17]);
    if (thumbTipToPinky > thumbIpToPinky * 1.05 && thumbTipToIndex > palmWidth * 0.45) {
      count += 1;
    }

    return count;
  }

  /**
   * Xử lý kết quả nhận diện bàn tay từ MediaPipe Hands mỗi khung hình
   */
  function onHandsResults(results) {
    if (manualOverrideState) return; // Đang dùng nút mô phỏng trong chế độ gỡ lỗi

    const hasHand = results.multiHandLandmarks && results.multiHandLandmarks.length > 0;

    if (!hasHand) {
      lastLandmarks = null;
      detectedFingerCount = 0;
      openHandStableFrames = 0;
      // Rời khỏi khung hình -> cho phép bốc lượt mới khi đưa tay vào xòe 5 ngón
      canDrawNew = true;
      currentState = STATES.IDLE_DRIFT;
      updateStateHUD(currentState);
      return;
    }

    const lm = results.multiHandLandmarks[0];
    lastLandmarks = lm;
    detectedFingerCount = countExtendedFingers(lm);

    // Tính hướng ngón trỏ đang chỉ (lật ngang trục X vì webcam bị gương)
    const dx = -(lm[8].x - lm[5].x);
    const dy = lm[8].y - lm[5].y;
    if (Math.hypot(dx, dy) > 0.02) {
      indexPointAngle = Math.atan2(dy, dx);
    }

    if (detectedFingerCount === 0) {
      // Trạng thái 3: Nắm tay lại -> thiên hà xoắn ốc & cho phép bốc lượt mới
      openHandStableFrames = 0;
      canDrawNew = true;
      currentState = STATES.FIST_GALAXY;
      // Ẩn kết quả cũ sau khi nắm tay để chuẩn bị lượt mới
      if (performance.now() - lastWinnerShownAt > 1200) {
        hideWinnerOverlay();
      }
    } else if (detectedFingerCount === 5) {
      // Trạng thái 4: Xòe đủ 5 ngón tay -> bốc thăm ngẫu nhiên 1 học sinh
      currentState = STATES.OPEN_HAND_DRAW;
      openHandStableFrames += 1;
      if (canDrawNew && openHandStableFrames >= 3) {
        canDrawNew = false;
        drawRandomStudent();
      }
    } else {
      // Trạng thái 2: Có tay -> sao bay theo hướng ngón trỏ
      openHandStableFrames = 0;
      currentState = STATES.HAND_POINTING;
    }

    updateStateHUD(currentState);
  }

  // Các đường nối khớp xương bàn tay để vẽ trong Chế độ gỡ lỗi
  const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17],
  ];

  function updateDebugOverlay(activeState) {
    if (!debugMode) return;

    const w = debugCanvas.width;
    const h = debugCanvas.height;
    debugCtx.clearRect(0, 0, w, h);

    if (cameraReady && hiddenVideo.readyState >= 2) {
      // Vẽ khung camera nhỏ lật gương trong khung gỡ lỗi
      debugCtx.save();
      debugCtx.translate(w, 0);
      debugCtx.scale(-1, 1);
      debugCtx.drawImage(hiddenVideo, 0, 0, w, h);
      debugCtx.restore();
    } else {
      debugCtx.fillStyle = '#0f172a';
      debugCtx.fillRect(0, 0, w, h);
      debugCtx.fillStyle = '#94a3b8';
      debugCtx.font = '13px sans-serif';
      debugCtx.textAlign = 'center';
      debugCtx.fillText('Camera chưa hoạt động', w / 2, h / 2);
    }

    // Vẽ các khớp bàn tay nếu phát hiện được
    if (lastLandmarks) {
      debugCtx.strokeStyle = '#38bdf8';
      debugCtx.lineWidth = 2;
      HAND_CONNECTIONS.forEach(([a, b]) => {
        const p1 = lastLandmarks[a];
        const p2 = lastLandmarks[b];
        debugCtx.beginPath();
        debugCtx.moveTo((1 - p1.x) * w, p1.y * h);
        debugCtx.lineTo((1 - p2.x) * w, p2.y * h);
        debugCtx.stroke();
      });

      debugCtx.fillStyle = '#fbbf24';
      lastLandmarks.forEach((pt) => {
        debugCtx.beginPath();
        debugCtx.arc((1 - pt.x) * w, pt.y * h, 3.2, 0, Math.PI * 2);
        debugCtx.fill();
      });
    }

    debugInfo.innerHTML =
      `<strong>Trạng thái:</strong> ${escapeHtml(STATE_LABELS_VN[activeState] || activeState)}<br>` +
      `<strong>Số ngón:</strong> ${detectedFingerCount} · <strong>Sẵn sàng bốc:</strong> ${canDrawNew ? 'Có' : 'Chờ nắm/rời tay'} · <strong>FPS:</strong> ${fps}`;
  }

  /**
   * Khởi động webcam ẩn và kết nối với MediaPipe Hands
   */
  let handsInstance = null;
  let cameraStream = null;
  let processingFrame = false;

  async function startCameraAndHands() {
    cameraBanner.style.display = 'none';

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCameraBanner(
        '<strong>Trình duyệt không hỗ trợ hoặc chưa bật camera:</strong> ' +
        'Hãy mở trang bằng HTTPS (GitHub Pages) hoặc localhost trên Chrome/Edge mới nhất. ' +
        'Bạn vẫn có thể bốc thăm ngay bằng nút <strong>"Bốc thăm"</strong> hoặc nhấn phím <strong>Space</strong>!'
      );
      return;
    }

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: false,
      });

      hiddenVideo.srcObject = cameraStream;
      await hiddenVideo.play();
      cameraReady = true;

      if (typeof window.Hands !== 'function') {
        showCameraBanner(
          '<strong>Chưa tải được thư viện MediaPipe Hands từ mạng:</strong> ' +
          'Kiểm tra kết nối Internet để dùng cử chỉ tay. Bạn vẫn có thể bốc thăm bằng nút bấm hoặc phím <strong>Space</strong>.'
        );
        return;
      }

      if (!handsInstance) {
        handsInstance = new window.Hands({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });
        handsInstance.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.65,
          minTrackingConfidence: 0.55,
        });
        handsInstance.onResults(onHandsResults);
      }

      // Gửi khung hình camera vào MediaPipe Hands (nhịp mượt, không nghẽn CPU)
      const pumpCameraFrame = async () => {
        if (!cameraReady) return;
        if (!processingFrame && hiddenVideo.readyState >= 2) {
          processingFrame = true;
          try {
            await handsInstance.send({ image: hiddenVideo });
          } catch (err) {
            console.warn('Lỗi nhận diện khung hình tay:', err);
          } finally {
            processingFrame = false;
          }
        }
        requestAnimationFrame(pumpCameraFrame);
      };
      requestAnimationFrame(pumpCameraFrame);
    } catch (err) {
      cameraReady = false;
      let guide = '';
      if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
        guide =
          '<strong>Bạn chưa cấp quyền sử dụng Camera.</strong> ' +
          'Để dùng cử chỉ tay: bấm biểu tượng <strong>ổ khóa / máy quay</strong> trên thanh địa chỉ trình duyệt → chọn <strong>Cho phép (Allow)</strong> cho Camera → rồi tải lại trang. ';
      } else if (err && err.name === 'NotFoundError') {
        guide = '<strong>Không tìm thấy webcam trên thiết bị này.</strong> ';
      } else {
        guide = `<strong>Không thể mở camera (${escapeHtml(err.message || err.name)}).</strong> `;
      }
      showCameraBanner(
        guide + 'Bạn vẫn có thể bốc thăm bình thường bằng nút <strong>"✨ Bốc thăm"</strong> hoặc nhấn phím <strong>Space</strong>!'
      );
    }
  }

  // ==================== SỰ KIỆN GIAO DIỆN ====================
  openSettingsBtn.addEventListener('click', () => settingsDrawer.classList.add('open'));
  closeSettingsBtn.addEventListener('click', () => settingsDrawer.classList.remove('open'));
  closeBannerBtn.addEventListener('click', () => { cameraBanner.style.display = 'none'; });

  toggleDebugBtn.addEventListener('click', () => {
    debugMode = !debugMode;
    debugPanel.classList.toggle('open', debugMode);
    toggleDebugBtn.classList.toggle('active', debugMode);
    if (!debugMode) {
      manualOverrideState = null;
    }
  });

  // Nút mô phỏng nhanh 4 trạng thái trong khung gỡ lỗi (hữu ích khi kiểm thử không có camera)
  debugPanel.querySelectorAll('[data-sim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sim = btn.getAttribute('data-sim');
      manualOverrideState = sim;
      if (sim === STATES.IDLE_DRIFT) {
        canDrawNew = true;
        detectedFingerCount = 0;
        hideWinnerOverlay();
      } else if (sim === STATES.HAND_POINTING) {
        detectedFingerCount = 1;
        indexPointAngle = (indexPointAngle + 0.9) % (Math.PI * 2);
        hideWinnerOverlay();
      } else if (sim === STATES.FIST_GALAXY) {
        canDrawNew = true;
        detectedFingerCount = 0;
        hideWinnerOverlay();
      } else if (sim === STATES.OPEN_HAND_DRAW) {
        detectedFingerCount = 5;
        if (canDrawNew) {
          canDrawNew = false;
          drawRandomStudent();
        }
      }
      updateStateHUD(sim);
    });
  });

  manualDrawBtn.addEventListener('click', () => {
    drawRandomStudent();
  });

  fullscreenStageBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
  });

  // Phím Space để bốc thăm dự phòng (không kích hoạt khi đang gõ trong ô nhập tên)
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      drawRandomStudent();
    } else if (e.code === 'Escape') {
      hideWinnerOverlay();
      settingsDrawer.classList.remove('open');
    }
  });

  modeNameBtn.addEventListener('click', () => {
    appMode = 'name';
    applyModeUI();
    saveSettings();
  });

  modePhotoBtn.addEventListener('click', () => {
    appMode = 'photo';
    applyModeUI();
    saveSettings();
  });

  saveNamesBtn.addEventListener('click', () => {
    const lines = studentNamesInput.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    nameList = lines;
    calledIds.clear();
    saveSettings();
    updateRemainingUI();
    saveNamesBtn.textContent = '✓ Đã lưu!';
    setTimeout(() => { saveNamesBtn.textContent = '💾 Lưu danh sách'; }, 1400);
  });

  // Tải lên file .txt hoặc .csv cho Chế độ Tên
  importTextFile.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').replace(/^\uFEFF/, '');
      const names = text
        .split(/\r?\n/)
        .map((line) => line.split(',')[0].replace(/^["']|["']$/g, '').trim())
        .filter(Boolean);
      if (names.length) {
        nameList = names;
        studentNamesInput.value = names.join('\n');
        calledIds.clear();
        saveSettings();
        updateRemainingUI();
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  });

  // Chọn nhiều file ảnh cho Chế độ Ảnh (chỉ giữ trong phiên, không gửi đi đâu)
  importPhotoFiles.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Giải phóng URL ảnh cũ trước khi nạp bộ mới
    photoList.forEach((p) => URL.revokeObjectURL(p.url));
    photoList = files.map((file, idx) => ({
      id: `photo_${idx}_${file.name}`,
      name: fileNameToStudentName(file.name),
      url: URL.createObjectURL(file),
    }));

    calledIds.clear();
    photoCountText.textContent = `Đã nạp ${photoList.length} ảnh học sinh (chỉ lưu tạm trên máy).`;
    photoPreviewGrid.innerHTML = photoList
      .map(
        (p) => `
        <div class="photo-chip">
          <img src="${p.url}" alt="${escapeHtml(p.name)}">
          <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(p.name)}</div>
        </div>
      `
      )
      .join('');

    appMode = 'photo';
    applyModeUI();
  });

  noRepeatCheckbox.addEventListener('change', () => {
    noRepeat = noRepeatCheckbox.checked;
    saveSettings();
    updateRemainingUI();
  });

  resetRoundBtn.addEventListener('click', () => {
    calledIds.clear();
    canDrawNew = true;
    hideWinnerOverlay();
    saveSettings();
    updateRemainingUI();
  });

  retryCameraBtn.addEventListener('click', () => {
    manualOverrideState = null;
    startCameraAndHands();
  });

  // ==================== KHỞI CHẠY ====================
  window.addEventListener('resize', resizeCanvas);
  buildStarSprites();
  resizeCanvas();
  loadSettings();
  updateStateHUD(STATES.IDLE_DRIFT);
  requestAnimationFrame(animate);
  startCameraAndHands();
})();
