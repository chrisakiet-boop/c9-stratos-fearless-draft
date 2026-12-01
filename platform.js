// V3 Pro Esports Platform Layer for Cloud9 StratOS
// Multi-language i18n (EN/VI/KR/JP/CN), Pro Auth & Coach Profile Drawer, Cinematic Splash Banner, Notifications, Saved Drafts
import { translateFullDOM } from "./i18n-dom.js";
import { ACADEMY_DATA } from "./academy-i18n.js";

const GAME_THEMES = {
  1: { cls: "theme-g1", name: "HEXTECH CYAN RIFT", splash: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg" },
  2: { cls: "theme-g2", name: "INFERNAL CRIMSON RIFT", splash: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg" },
  3: { cls: "theme-g3", name: "VOID VIOLET RIFT", splash: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kaisa_0.jpg" },
  4: { cls: "theme-g4", name: "CHEMTECH EMERALD RIFT", splash: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Viego_0.jpg" },
  5: { cls: "theme-g5", name: "WORLDS GOLDEN RIFT (GAME 5)", splash: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Azir_0.jpg" },
};

function applyGameTheme(gameNum) {
  const th = GAME_THEMES[gameNum] || GAME_THEMES[1];
  document.body.classList.remove("theme-g1", "theme-g2", "theme-g3", "theme-g4", "theme-g5");
  document.body.classList.add(th.cls);
  const bg = document.getElementById("hero-bg");
  if (bg) bg.style.backgroundImage = `url('${th.splash}')`;
  const eye = document.querySelector(".hero-eyebrow");
  if (eye) eye.textContent = `GAME ${gameNum} · ${th.name} · PATCH 16.23.1`;
}

const I18N = {
  en: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS HACKATHON 2026",
    tickerPatch: "PATCH 16.23.1 · FEARLESS Bo5 ENGINE",
    switchApp: "🚀 Switch to Sky Pulse Arena",
    brandSub: "Pro LoL Fearless Draft · Win Probability · Live 5v5 Combat Sim",
    swapBtn: "⇄ Swap Sides",
    exportBtn: "⬇ Export",
    resetBtn: "↻ Reset",
    saveDraftBtn: "💾 Save Draft",
    signInBtn: "Sign In",
    heroEyebrow: "OFFICIAL PRO COACHING SUITE · PATCH 16.23.1",
    heroTitle: "CLOUD9 STRATOS · <span>FEARLESS Bo5</span> COMMAND",
    heroDesc: "Simulate pro League of Legends Fearless Draft series with real Riot champion portraits, live Win Probability, Offense/Defense telemetry, and a 60fps 5v5 teamfight engine.",
    heroCtaCombat: "🔥 Launch 5v5 Combat Sim",
    heroCtaAuto: "⚡ AI Pick / Ban",
    heroCtaSave: "💾 Save to Coach Profile",
    hideBanner: "Hide Banner",
    modeDraft: "⚔ Fearless Draft",
    modeCombat: "🔥 Live 5v5 Combat Sim",
    modeMacro: "🗺 Macro Map",
    modeCoach: "🎓 Coaching & Synergy",
    coachTitle: "🎓 AI Coaching Mentor & Synergy Training Mode",
    coachSub: "Step-by-step team composition guidance, pro champion combos, and lane-by-lane training checklist.",
    aiCoachTitle: "✦ AI COACH DRAFT ENGINE",
    searchPlaceholder: "Search champion...",
    compCardTitle: "Offense · Defense · Power Curve",
    undoBtn: "← Undo",
    autoStepBtn: "⚡ AI Pick / Ban",
    lockNextBtn: "Lock Game & Next →",
    notifTitle: "Esports Alerts & Patch Feed",
    notifClear: "Mark all read",
    authTitle: "Cloud9 StratOS Pro Account",
    tabSignIn: "Sign In",
    tabSignUp: "Create Account",
    submitSignIn: "Enter Pro Studio →",
    footerCopy: "Cloud9 StratOS · Built with JetBrains WebStorm & Riot Data Dragon 16.23.1",
  },
  vi: {
    tickerLive: "TRỰC TIẾP · GIẢI CLOUD9 × JETBRAINS 2026",
    tickerPatch: "BẢN 16.23.1 · HỆ THỐNG CẤM CHỌN FEARLESS Bo5",
    switchApp: "🚀 Sang Game Sky Pulse Arena",
    brandSub: "Cấm Chọn Fearless Bo5 · Tỉ Lệ Thắng · Mô Phỏng Giao Tranh 5v5",
    swapBtn: "⇄ Đổi Đội",
    exportBtn: "⬇ Xuất JSON",
    resetBtn: "↻ Làm Mới",
    saveDraftBtn: "💾 Lưu Đội Hình",
    signInBtn: "Đăng Nhập",
    heroEyebrow: "TRUNG TÂM HUẤN LUYỆN ESPORTS · BẢN 16.23.1",
    heroTitle: "CLOUD9 STRATOS · <span>CHIẾN THUẬT Bo5</span> & COMBAT 5v5",
    heroDesc: "Mô phỏng cấm chọn Fearless Draft chuẩn giải đấu với ảnh tướng thật từ Riot, tính trực tiếp tỉ lệ thắng, chỉ số Công/Thủ và đấu trường giao tranh 5v5 có tua nhanh thời gian.",
    heroCtaCombat: "🔥 Vào Sàn Đấu 5v5 Ngay",
    heroCtaAuto: "⚡ AI Tự Chọn / Cấm",
    heroCtaSave: "💾 Lưu Vào Hồ Sơ HLV",
    hideBanner: "Ẩn Banner",
    modeDraft: "⚔ Cấm Chọn Fearless",
    modeCombat: "🔥 Đấu Trường 5v5 Thật",
    modeMacro: "🗺 Bản Đồ Chiến Thuật",
    modeCoach: "🎓 Huấn Luyện & Lời Khuyên",
    coachTitle: "🎓 Chế Độ Huấn Luyện & Gợi Ý Kết Hợp Đội Hình",
    coachSub: "Hướng dẫn cấm chọn từng bước, bộ đôi kết hợp chuẩn giải đấu và giáo án 5 đường cho người cần huấn luyện.",
    aiCoachTitle: "✦ AI HLV PHÂN TÍCH ĐỘI HÌNH",
    searchPlaceholder: "Tìm tên tướng...",
    compCardTitle: "Tỉ Lệ Công · Phòng Thủ · Sức Mạnh",
    undoBtn: "← Hoàn Tác",
    autoStepBtn: "⚡ AI Chọn / Cấm",
    lockNextBtn: "Khóa Ván & Ván Tiếp →",
    notifTitle: "Thông Báo Giải Đấu & Bản Vá",
    notifClear: "Đã đọc tất cả",
    authTitle: "Tài Khoản Huấn Luyện Cloud9",
    tabSignIn: "Đăng Nhập",
    tabSignUp: "Đăng Ký Mới",
    submitSignIn: "Vào Phòng Chiến Thuật →",
    footerCopy: "Cloud9 StratOS · Phát triển bằng JetBrains WebStorm & Riot Data Dragon 16.23.1",
  },
  kr: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS 해커톤 2026",
    tickerPatch: "패치 16.23.1 · 피어리스 Bo5 밴픽 엔진",
    switchApp: "🚀 Sky Pulse 아레나 이동",
    brandSub: "프로 LoL 피어리스 드래프트 · 승률 분석 · 실시간 5v5 한타 시뮬레이터",
    swapBtn: "⇄ 진영 교체",
    exportBtn: "⬇ 내보내기",
    resetBtn: "↻ 초기화",
    saveDraftBtn: "💾 밴픽 저장",
    signInBtn: "로그인",
    heroEyebrow: "공식 프로 코칭 스위트 · 패치 16.23.1",
    heroTitle: "CLOUD9 STRATOS · <span>피어리스 Bo5</span> 스튜디오",
    heroDesc: "Riot 공식 챔피언 포트레이트, 실시간 승률·공격/방어 지표, 60fps 5v5 한타 시뮬레이션으로 프로 Bo5 피어리스 드래프트를 완성하세요.",
    heroCtaCombat: "🔥 5v5 한타 시뮬레이션",
    heroCtaAuto: "⚡ AI 자동 밴픽",
    heroCtaSave: "💾 코치 프로필에 저장",
    hideBanner: "배너 숨기기",
    modeDraft: "⚔ 피어리스 드래프트",
    modeCombat: "🔥 실시간 5v5 한타",
    modeMacro: "🗺 매크로 전략판",
    modeCoach: "🎓 트레이닝 아카데미",
    coachTitle: "🎓 Cloud9 트레이닝 아카데미 · 인터랙티브 코칭 허브",
    coachSub: "아래 모듈을 클릭해 단계별 강의, 콤보 실행 훈련, 실시간 퀴즈를 시작하세요.",
    aiCoachTitle: "✦ AI 코치 드래프트 엔진",
    searchPlaceholder: "챔피언 검색...",
    compCardTitle: "공격력 · 방어력 · 파워 커브",
    undoBtn: "← 되돌리기",
    autoStepBtn: "⚡ AI 밴픽",
    lockNextBtn: "세트 확정 및 다음 →",
    notifTitle: "이스포츠 알림 및 패치 피드",
    notifClear: "모두 읽음",
    authTitle: "Cloud9 StratOS 프로 계정",
    tabSignIn: "로그인",
    tabSignUp: "회원가입",
    submitSignIn: "프로 스튜디오 입장 →",
    footerCopy: "Cloud9 StratOS · JetBrains WebStorm & Riot Data Dragon 16.23.1 기반",
  },
  jp: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS ハッカソン 2026",
    tickerPatch: "パッチ 16.23.1 · フィアレスBo5 ドラフト",
    switchApp: "🚀 Sky Pulse アリーナへ",
    brandSub: "プロLoL フィアレスドラフト · 勝率予測 · リアルタイム5v5集団戦",
    swapBtn: "⇄ サイド入替",
    exportBtn: "⬇ 書出し",
    resetBtn: "↻ リセット",
    saveDraftBtn: "💾 ドラフト保存",
    signInBtn: "ログイン",
    heroEyebrow: "プロコーチングスイート · パッチ 16.23.1",
    heroTitle: "CLOUD9 STRATOS · <span>フィアレスBo5</span> 司令室",
    heroDesc: "Riot公式チャンピオン画像、リアルタイム勝率・攻防指数、60fpsの5v5集団戦シミュレーターでプロレベルのBo5ドラフトを分析。",
    heroCtaCombat: "🔥 5v5集団戦を開始",
    heroCtaAuto: "⚡ AI ピック/バン",
    heroCtaSave: "💾 プロフィールに保存",
    hideBanner: "バナー非表示",
    modeDraft: "⚔ フィアレスドラフト",
    modeCombat: "🔥 5v5集団戦シム",
    modeMacro: "🗺 マクロ戦術マップ",
    modeCoach: "🎓 トレーニング学院",
    coachTitle: "🎓 Cloud9 トレーニング学院 · コーチングハブ",
    coachSub: "下のモジュールをクリックして段階別レッスン、コンボ訓練、実践クイズを開きます。",
    aiCoachTitle: "✦ AIコーチ ドラフトエンジン",
    searchPlaceholder: "チャンピオン検索...",
    compCardTitle: "攻撃力 · 防御力 · パワーカーブ",
    undoBtn: "← 戻る",
    autoStepBtn: "⚡ AI ピック/バン",
    lockNextBtn: "試合確定 → 次戦",
    notifTitle: "Esports アラート & パッチ情報",
    notifClear: "すべて既読",
    authTitle: "Cloud9 StratOS プロアカウント",
    tabSignIn: "ログイン",
    tabSignUp: "アカウント作成",
    submitSignIn: "スタジオに入る →",
    footerCopy: "Cloud9 StratOS · JetBrains WebStorm & Riot Data Dragon 16.23.1",
  },
  cn: {
    tickerLive: "直播 · CLOUD9 × JETBRAINS 黑客松 2026",
    tickerPatch: "版本 16.23.1 · 全局BP Bo5 引擎",
    switchApp: "🚀 切换 Sky Pulse 竞技场",
    brandSub: "职业LoL全局BP · 实时胜率预测 · 5v5团战模拟器",
    swapBtn: "⇄ 交换蓝红方",
    exportBtn: "⬇ 导出数据",
    resetBtn: "↻ 重置",
    saveDraftBtn: "💾 保存阵容",
    signInBtn: "登录账号",
    heroEyebrow: "职业教练战术中心 · 版本 16.23.1",
    heroTitle: "CLOUD9 STRATOS · <span>全局BP Bo5</span> 指挥台",
    heroDesc: "集成拳头官方英雄头像、实时胜率与攻防指数分析，以及60帧5v5团战快进模拟器，打造职业级电竞战术工作台。",
    heroCtaCombat: "🔥 启动5v5团战模拟",
    heroCtaAuto: "⚡ AI 自动禁选",
    heroCtaSave: "💾 保存到教练档案",
    hideBanner: "隐藏横幅",
    modeDraft: "⚔ 全局BP 禁选",
    modeCombat: "🔥 5v5 实时团战",
    modeMacro: "🗺 宏观战术图",
    modeCoach: "🎓 教练训练营",
    coachTitle: "🎓 Cloud9 电竞训练营 · 交互式战术教学中心",
    coachSub: "点击下方任意模块，展开分步教学、职业英雄连招演练与实时测验。",
    aiCoachTitle: "✦ AI 教练禁选引擎",
    searchPlaceholder: "搜索英雄...",
    compCardTitle: "进攻指数 · 防守指数 · 强势期",
    undoBtn: "← 撤销",
    autoStepBtn: "⚡ AI 禁选",
    lockNextBtn: "锁定本局 → 下一局",
    notifTitle: "赛事快讯与版本提醒",
    notifClear: "全部已读",
    authTitle: "Cloud9 StratOS 职业账号",
    tabSignIn: "登录",
    tabSignUp: "注册新账号",
    submitSignIn: "进入战术室 →",
    footerCopy: "Cloud9 StratOS · 由 JetBrains WebStorm 与 Riot Data Dragon 16.23.1 驱动",
  },
};

const STORAGE_USER = "c9_stratos_user_v3";
const STORAGE_SAVED = "c9_stratos_saved_drafts_v3";
const STORAGE_LANG = "c9_stratos_lang_v3";

function showToast(msg) {
  const el = document.getElementById("pro-toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
}

function getUser() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USER) || "null"); } catch { return null; }
}
function setUser(u) {
  if (u) localStorage.setItem(STORAGE_USER, JSON.stringify(u));
  else localStorage.removeItem(STORAGE_USER);
}
function getSavedDrafts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_SAVED) || "[]"); } catch { return []; }
}

function applyLang(lang) {
  const t = I18N[lang] || I18N.en;
  localStorage.setItem(STORAGE_LANG, lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) {
      if (key === "heroTitle") el.innerHTML = t[key];
      else el.textContent = t[key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key]) el.placeholder = t[key];
  });
  renderAuthButton();
  if (typeof window.__renderAcademy === "function") window.__renderAcademy();
  translateFullDOM(lang);
}

function renderAuthButton() {
  const btn = document.getElementById("btn-auth-open");
  if (!btn) return;
  const user = getUser();
  const lang = localStorage.getItem(STORAGE_LANG) || "en";
  const t = I18N[lang] || I18N.en;
  if (user) {
    const initials = (user.name || "C9").slice(0, 2).toUpperCase();
    btn.innerHTML = `<span class="auth-avatar">${initials}</span><span>${user.name}</span>`;
  } else {
    btn.innerHTML = `👤 <span>${t.signInBtn}</span>`;
  }
}

function renderProfileDrawer() {
  const user = getUser();
  if (!user) return;
  document.getElementById("pd-avatar").textContent = (user.name || "C9").slice(0, 2).toUpperCase();
  document.getElementById("pd-name").textContent = user.name;
  document.getElementById("pd-role").textContent = `${user.role} · ${user.provider} · VERIFIED`;
  const drafts = getSavedDrafts();
  document.getElementById("pd-stat-drafts").textContent = String(drafts.length);

  const list = document.getElementById("pd-saved-list");
  if (!drafts.length) {
    list.innerHTML = `<div class="saved-item"><div><strong>No saved drafts yet</strong><span>Click "Save Draft" to store your Bo5 strategy.</span></div></div>`;
  } else {
    list.innerHTML = drafts.map((d, idx) => `
      <div class="saved-item">
        <div>
          <strong>${d.title}</strong>
          <span>${d.summary} · ${d.time}</span>
        </div>
        <button class="btn-sm" data-del-draft="${idx}" type="button">✕</button>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-draft]").forEach((b) => {
      b.addEventListener("click", () => {
        const arr = getSavedDrafts();
        arr.splice(Number(b.dataset.delDraft), 1);
        localStorage.setItem(STORAGE_SAVED, JSON.stringify(arr));
        renderProfileDrawer();
      });
    });
  }
}

function saveCurrentDraft() {
  const user = getUser();
  if (!user) {
    document.getElementById("auth-modal").hidden = false;
    showToast("Sign in to save drafts to your Coach Profile!");
    return;
  }
  const wpBlue = document.getElementById("wp-blue-label")?.textContent || "BLUE 50%";
  const wpRed = document.getElementById("wp-red-label")?.textContent || "RED 50%";
  const drafts = getSavedDrafts();
  drafts.unshift({
    title: `Bo5 Snapshot #${drafts.length + 1}`,
    summary: `${wpBlue} vs ${wpRed}`,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  localStorage.setItem(STORAGE_SAVED, JSON.stringify(drafts.slice(0, 12)));
  showToast("💾 Draft saved to Coach Profile!");
  renderProfileDrawer();
}

function initPlatform() {
  // 1. Elemental Rift Theme per Game (G1..G5) — direct click binding + event sync
  applyGameTheme(1);
  document.querySelectorAll(".g-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const g = Number(btn.dataset.game) || 1;
      applyGameTheme(g);
      showToast(`✦ Switched to Game ${g} · ${(GAME_THEMES[g] || GAME_THEMES[1]).name}`);
    });
  });

  // 2. Language selector
  const langSelect = document.getElementById("lang-select");
  const savedLang = localStorage.getItem(STORAGE_LANG) || "en";
  if (langSelect) {
    langSelect.value = savedLang;
    langSelect.addEventListener("change", () => {
      applyLang(langSelect.value);
      showToast(`🌐 Language switched to ${langSelect.options[langSelect.selectedIndex].text}`);
    });
  }
  applyLang(savedLang);

  // 3. Notifications popover
  const notifBtn = document.getElementById("btn-notif");
  const notifPop = document.getElementById("notif-popover");
  const notifBadge = document.getElementById("notif-badge");
  notifBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifPop.hidden = !notifPop.hidden;
  });
  document.getElementById("btn-notif-clear")?.addEventListener("click", () => {
    if (notifBadge) notifBadge.hidden = true;
    notifPop.hidden = true;
    showToast("✓ All esports alerts marked as read");
  });
  document.addEventListener("click", (e) => {
    if (notifPop && !notifPop.hidden && !notifPop.contains(e.target) && e.target !== notifBtn) {
      notifPop.hidden = true;
    }
  });

  // 4. Hero banner actions
  document.getElementById("hero-close")?.addEventListener("click", () => {
    document.getElementById("hero-banner")?.classList.add("collapsed");
  });
  document.getElementById("hero-cta-combat")?.addEventListener("click", () => {
    document.querySelector('.mode-btn[data-view="combat"]')?.click();
    document.getElementById("view-combat")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("hero-cta-auto")?.addEventListener("click", () => {
    document.getElementById("btn-auto-step")?.click();
  });
  document.getElementById("hero-cta-save")?.addEventListener("click", saveCurrentDraft);
  document.getElementById("btn-save-draft")?.addEventListener("click", saveCurrentDraft);

  // 5. Auth modal & Profile drawer
  const authModal = document.getElementById("auth-modal");
  const drawer = document.getElementById("profile-drawer-backdrop");
  document.getElementById("btn-auth-open")?.addEventListener("click", () => {
    if (getUser()) {
      renderProfileDrawer();
      drawer.hidden = false;
    } else {
      authModal.hidden = false;
    }
  });
  document.getElementById("pm-close")?.addEventListener("click", () => { authModal.hidden = true; });
  authModal?.addEventListener("click", (e) => { if (e.target === authModal) authModal.hidden = true; });

  document.querySelectorAll(".pm-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pm-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  document.querySelectorAll(".sso-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.sso;
      const user = {
        name: provider === "Riot ID" ? "C9_CHRIS#KR1" : provider === "JetBrains" ? "CHRIS_JB" : "C9_CHRIS",
        role: "Head Coach",
        provider,
      };
      setUser(user);
      authModal.hidden = true;
      renderAuthButton();
      showToast(`✓ Signed in as ${user.name} via ${provider}`);
    });
  });

  document.getElementById("pm-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("auth-name")?.value || "C9_CHRIS").trim();
    const role = document.getElementById("auth-role")?.value || "Head Coach";
    setUser({ name, role, provider: "Cloud9 ID" });
    authModal.hidden = true;
    renderAuthButton();
    showToast(`✓ Welcome back, ${name} (${role})`);
  });

  document.getElementById("pd-close")?.addEventListener("click", () => { drawer.hidden = true; });
  drawer?.addEventListener("click", (e) => { if (e.target === drawer) drawer.hidden = true; });
  document.getElementById("pd-logout")?.addEventListener("click", () => {
    setUser(null);
    drawer.hidden = true;
    renderAuthButton();
    showToast("Signed out of Cloud9 StratOS");
  });

  document.getElementById("footer-jb-btn")?.addEventListener("click", () => {
    showToast("⚡ Built with JetBrains WebStorm + Live Reload + Riot Data Dragon 16.23.1");
  });

  // 6. Interactive Training Academy (Clickable Sub-Modules, Accordions, Live Quiz, Combo Lab, 5-Lane Drills, XP)
  const DD_BASE = "https://ddragon.leagueoflegends.com/cdn/16.23.1/img/champion/";
  const STORAGE_XP = "c9_stratos_academy_xp_v4";
  let academyXp = Number(localStorage.getItem(STORAGE_XP) || "40");
  let activeMod = "draft";
  let activeLane = "TOP";
  let lastDraftStats = { blueWin: 50, activeGame: 1 };

  const addXp = (pts, reason) => {
    academyXp = Math.min(400, academyXp + pts);
    localStorage.setItem(STORAGE_XP, String(academyXp));
    updateXpHud();
    showToast(`🎓 +${pts} XP · ${reason}`);
  };

  const updateXpHud = () => {
    const fill = document.getElementById("xp-fill");
    const val = document.getElementById("xp-val-label");
    const rank = document.getElementById("xp-rank-label");
    if (fill) fill.style.width = `${Math.max(8, Math.round((academyXp / 400) * 100))}%`;
    if (val) val.textContent = `${academyXp} / 400 XP`;
    if (rank) {
      rank.textContent = academyXp >= 320 ? "RANK: CHALLENGER COACH" : academyXp >= 180 ? "RANK: LCS ANALYST" : "RANK: ROOKIE ANALYST";
    }
  };

  const SYNERGY_COMBOS = [
    {
      a: "Vi", b: "Ahri", title: "Vi + Ahri · Hard Pick Dive", tag: "96% SYNERGY",
      steps: [
        "Step 1 (Setup): Push Mid wave first and sweep River bush so enemy ADC/Mid has no vision.",
        "Step 2 (Engage): Vi locks target with R (Cease and Desist) — unstoppable knock-up.",
        "Step 3 (Follow-up): Ahri immediately casts E (Charm) + W + Q during knock-up for guaranteed 1-shot.",
      ],
    },
    {
      a: "Rell", b: "Kaisa", title: "Rell + Kai'Sa · Bot All-In", tag: "95% SYNERGY",
      steps: [
        "Step 1 (Wave): Hit Level 2 first on 2nd wave melee minions and step forward.",
        "Step 2 (Engage): Rell uses Flash + W (Crash Down) + R (Magnet Storm) to stack 2+ enemies.",
        "Step 3 (Burst): Kai'Sa immediately R (Killer Instinct) onto stacked Plasma marks + isolated Q.",
      ],
    },
    {
      a: "Ornn", b: "Azir", title: "Ornn + Azir · Late Teamfight", tag: "94% SYNERGY",
      steps: [
        "Step 1 (Chokepoint): Force fights in Baron or Dragon River corridor after 22:00.",
        "Step 2 (Zone): Ornn casts R (Call of the Forge God) through the narrow river choke.",
        "Step 3 (Finish): Azir follows with Shurima Shuffle (E → Q → R) to wall-pin carries.",
      ],
    },
    {
      a: "Sejuani", b: "Yone", title: "Sejuani + Yone · Melee CC Chain", tag: "92% SYNERGY",
      steps: [
        "Step 1 (Passive): Yone's melee autos rapidly stack Sejuani's Permafrost (E) to 4 stacks.",
        "Step 2 (Lockdown): Sejuani triggers E stun → Yone casts R (Fate Sealed) on immobile target.",
        "Step 3 (Reset): Sejuani saves R (Glacial Prison) to peel or catch flashing enemies.",
      ],
    },
  ];

  const LANE_DRILLS = {
    TOP: [
      { t: "01:30–03:00", txt: "Execute 3-wave crash into enemy tower, then cheater recall for Refillable/Long Sword." },
      { t: "05:30", txt: "Push Top wave before 6:00 so you arrive FIRST at Voidgrubs pit with Jungler." },
      { t: "14:00+", txt: "Match opposite side lane of next major objective (Bot when Baron is up) with Teleport ready." },
    ],
    JGL: [
      { t: "01:15", txt: "Drop ward on enemy Raptors/River to track opponent's starting camp and warn laners." },
      { t: "03:25", txt: "Finish full 6-camp clear before 3:30 Scuttle Crab spawn; ping Mid/Top for priority." },
      { t: "18:30", txt: "Hold Smite + Control Ward 60s before Dragon/Baron; never show opposite side when pit is up." },
    ],
    MID: [
      { t: "02:45", txt: "Lean toward the side where your Jungler is pathing to avoid enemy 3:15 gank." },
      { t: "05:40", txt: "Hard shove cannon wave so you control River entry for Voidgrubs or Dragon." },
      { t: "20:00+", txt: "Clear Mid wave first before every Baron fight so enemies must face-check fog of war." },
    ],
    BOT: [
      { t: "01:45", txt: "Contest Level 2 push (first wave + 3 melee minions of 2nd wave) to control lane bushes." },
      { t: "14:00", txt: "Swap to Mid Lane after outer turret plates fall so Support can roam both rivers freely." },
      { t: "Teamfight", txt: "Stay at max attack range behind your Frontline; hit the closest safe threat first." },
    ],
    SUP: [
      { t: "05:20", txt: "Recall early and path straight toward Top River to establish vision for 6:00 Voidgrubs." },
      { t: "19:00", txt: "Place a 3-ward triangle inside enemy Jungle 60 seconds before Baron spawns." },
      { t: "Teamfight", txt: "Choose 1 job: either lock down enemy carry OR peel assassins off your ADC — never hesitate." },
    ],
  };

  function bindAccordions(container, copy) {
    container.querySelectorAll(".step-acc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = btn.nextElementSibling;
        const open = !body.hidden;
        body.hidden = open;
        const arr = btn.querySelector(".acc-arrow");
        if (arr) arr.textContent = open ? copy.open : copy.collapse;
      });
    });
  }

  function renderAcademyModule() {
    const stage = document.getElementById("mod-detail-stage");
    if (!stage) return;
    document.querySelectorAll("#academy-modules .mod-card").forEach((c) => {
      c.classList.toggle("active", c.dataset.mod === activeMod);
    });

    const curLang = localStorage.getItem(STORAGE_LANG) || "en";
    const C = ACADEMY_DATA[curLang] || ACADEMY_DATA.en;
    const blueWin = lastDraftStats.blueWin ?? 50;
    const gNum = lastDraftStats.activeGame ?? 1;

    if (activeMod === "draft") {
      stage.innerHTML = `
        <div class="md-head">
          <h4>${C.m1Head(gNum, blueWin)}</h4>
          <span>${C.m1Sub}</span>
        </div>
        <div class="step-cards">
          ${C.steps.map((st, i) => `
            <div class="step-accordion">
              <button class="step-acc-btn" type="button">
                <span>${st.title}</span>
                <span class="acc-arrow">${i === 0 ? C.collapse : C.open}</span>
              </button>
              <div class="step-acc-body" ${i === 0 ? "" : "hidden"}>
                <p>${st.p}</p>
                <ul>${st.li.map((item) => `<li>${item}</li>`).join("")}</ul>
                ${i === 0 ? `<button class="btn-sm primary" id="btn-drill-goto-draft" type="button">${C.btnDraft}</button>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="drill-box">
          <strong>${C.quizQ}</strong>
          <div class="drill-opts">
            <button class="drill-opt-btn" data-ans="wrong" type="button">${C.quizOpts[0]}</button>
            <button class="drill-opt-btn" data-ans="correct" type="button">${C.quizOpts[1]}</button>
            <button class="drill-opt-btn" data-ans="wrong" type="button">${C.quizOpts[2]}</button>
          </div>
          <div id="drill-feedback" class="drill-feedback"></div>
        </div>
      `;
      bindAccordions(stage, C);
      stage.querySelector("#btn-drill-goto-draft")?.addEventListener("click", () => {
        document.querySelector('.mode-btn[data-view="draft"]')?.click();
      });
      stage.querySelectorAll(".drill-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ok = btn.dataset.ans === "correct";
          btn.classList.add(ok ? "correct" : "wrong");
          const fb = stage.querySelector("#drill-feedback");
          if (ok) { fb.textContent = C.quizOk; addXp(60, "Draft Quiz"); }
          else { fb.textContent = C.quizNo; }
        });
      });
    } else if (activeMod === "synergy") {
      stage.innerHTML = `
        <div class="md-head">
          <h4>${C.m2Head}</h4>
          <span>${C.m2Sub}</span>
        </div>
        <div class="step-cards">
          ${C.combos.map((s, idx) => `
            <div class="step-accordion">
              <button class="step-acc-btn" type="button">
                <span style="display:flex;align-items:center;gap:10px;">
                  <span class="syn-avatars">
                    <img src="${DD_BASE}${s.a}.png" alt="${s.a}" />
                    <img src="${DD_BASE}${s.b}.png" alt="${s.b}" />
                  </span>
                  <span><strong>${s.title}</strong></span>
                </span>
                <span class="syn-badge">${s.tag}</span>
                <span class="acc-arrow">${idx === 0 ? C.collapse : C.open}</span>
              </button>
              <div class="step-acc-body" ${idx === 0 ? "" : "hidden"}>
                <ul>${s.steps.map((st) => `<li>${st}</li>`).join("")}</ul>
                <button class="btn-sm primary combo-practice-btn" data-cname="${s.title}" type="button">${C.btnPracticed}</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      bindAccordions(stage, C);
      stage.querySelectorAll(".combo-practice-btn").forEach((b) => {
        b.addEventListener("click", () => {
          b.textContent = C.btnDone;
          b.disabled = true;
          addXp(50, b.dataset.cname);
        });
      });
    } else if (activeMod === "lanes") {
      const drills = C.lanes[activeLane] || C.lanes.TOP;
      stage.innerHTML = `
        <div class="md-head">
          <h4>${C.m3Head}</h4>
          <span>${C.m3Sub}</span>
        </div>
        <div class="lane-pills-row">
          ${["TOP", "JGL", "MID", "BOT", "SUP"].map((r) => `
            <button class="lane-tab-btn ${r === activeLane ? "active" : ""}" data-lrole="${r}" type="button">${r}</button>
          `).join("")}
        </div>
        <div class="step-cards">
          ${drills.map((d) => `
            <label class="check-item">
              <input type="checkbox" class="lane-chk" />
              <div><strong>[${d.t}]</strong><span>${d.txt}</span></div>
            </label>
          `).join("")}
        </div>
      `;
      stage.querySelectorAll(".lane-tab-btn").forEach((b) => {
        b.addEventListener("click", () => {
          activeLane = b.dataset.lrole;
          renderAcademyModule();
        });
      });
      stage.querySelectorAll(".lane-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
          if (chk.checked) addXp(25, `${activeLane} Drill`);
        });
      });
    } else {
      stage.innerHTML = `
        <div class="md-head">
          <h4>${C.m4Head}</h4>
          <span>${C.m4Sub}</span>
        </div>
        <div class="step-cards">
          <div class="step-accordion">
            <button class="step-acc-btn" type="button">
              <span>${C.fA}</span>
              <span class="acc-arrow">${C.collapse}</span>
            </button>
            <div class="step-acc-body"><p>${C.fAP}</p></div>
          </div>
          <div class="step-accordion">
            <button class="step-acc-btn" type="button">
              <span>${C.fB}</span>
              <span class="acc-arrow">${C.open}</span>
            </button>
            <div class="step-acc-body" hidden><p>${C.fBP}</p></div>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-sm primary" id="btn-launch-sim-train" type="button">${C.btnSim}</button>
          <button class="btn-sm gold" id="btn-launch-macro-train" type="button">${C.btnMacro}</button>
        </div>
      `;
      bindAccordions(stage, C);
      stage.querySelector("#btn-launch-sim-train")?.addEventListener("click", () => {
        addXp(40, "5v5 Sim Training");
        document.querySelector('.mode-btn[data-view="combat"]')?.click();
      });
      stage.querySelector("#btn-launch-macro-train")?.addEventListener("click", () => {
        document.querySelector('.mode-btn[data-view="macro"]')?.click();
      });
    }
  }
  window.__renderAcademy = renderAcademyModule;

  document.querySelectorAll("#academy-modules .mod-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeMod = card.dataset.mod || "draft";
      renderAcademyModule();
    });
  });

  window.addEventListener("stratos:updated", (e) => {
    if (e.detail) {
      lastDraftStats = e.detail;
      if (e.detail.activeGame) applyGameTheme(e.detail.activeGame);
    }
    if (activeMod === "draft") renderAcademyModule();
    translateFullDOM(localStorage.getItem(STORAGE_LANG) || "en");
  });
  // Keep dynamic DOM changes translated automatically
  let i18nObsTimer = 0;
  new MutationObserver(() => {
    clearTimeout(i18nObsTimer);
    i18nObsTimer = setTimeout(() => {
      const curLang = localStorage.getItem(STORAGE_LANG) || "en";
      if (curLang !== "en") translateFullDOM(curLang);
    }, 60);
  }).observe(document.body, { childList: true, subtree: true });
  updateXpHud();
  renderAcademyModule();
}

initPlatform();
