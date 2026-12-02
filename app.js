import { CHAMPIONS, DRAFT_ORDER, portraitUrl } from "./champions.js";
import { CombatSimulator } from "./combat-sim.js";

const byId = Object.fromEntries(CHAMPIONS.map((c) => [c.id, c]));

function makeEmptyGame() {
  return {
    blueBans: [null, null, null, null, null],
    redBans: [null, null, null, null, null],
    bluePicks: [null, null, null, null, null],
    redPicks: [null, null, null, null, null],
    step: 0,
    history: [],
  };
}

const state = {
  activeGame: 1,
  swapped: false,
  games: { 1: makeEmptyGame(), 2: makeEmptyGame(), 3: makeEmptyGame(), 4: makeEmptyGame(), 5: makeEmptyGame() },
  roleFilter: "ALL",
  search: "",
  macroLayer: "lv1",
  pins: [],
};

const combatSim = new CombatSimulator(document.getElementById("combat-canvas"), {
  clock: document.getElementById("combat-clock"),
  scrubber: document.getElementById("combat-scrubber"),
  combatStatus: document.getElementById("combat-status"),
  killFeed: document.getElementById("kill-feed"),
});

function seedDemoOpening() {
  const preset = ["rumble", "vi", "azir", "kalista", "ksante", "sejuani", "viego", "orianna", "rell"];
  for (const id of preset) applyAction(id, false);
}

function getFearlessLockedSet(gameNum) {
  const locked = new Set();
  for (let g = 1; g < gameNum; g++) {
    for (const id of state.games[g].bluePicks) if (id) locked.add(id);
    for (const id of state.games[g].redPicks) if (id) locked.add(id);
  }
  return locked;
}

function getCurrentUsedSet(game) {
  const used = new Set();
  for (const id of [...game.blueBans, ...game.redBans, ...game.bluePicks, ...game.redPicks]) {
    if (id) used.add(id);
  }
  return used;
}

function applyAction(champId, rerender = true) {
  const g = state.games[state.activeGame];
  if (g.step >= DRAFT_ORDER.length) return;
  const locked = getFearlessLockedSet(state.activeGame);
  const used = getCurrentUsedSet(g);
  if (locked.has(champId) || used.has(champId)) return;

  const slot = DRAFT_ORDER[g.step];
  const arr = slot.side === "blue"
    ? (slot.type === "ban" ? g.blueBans : g.bluePicks)
    : (slot.type === "ban" ? g.redBans : g.redPicks);
  arr[slot.idx] = champId;
  g.history.push({ step: g.step, champId });
  g.step += 1;
  if (rerender) renderAll();
}

function undoStep() {
  const g = state.games[state.activeGame];
  if (!g.history.length) return;
  const last = g.history.pop();
  const slot = DRAFT_ORDER[last.step];
  const arr = slot.side === "blue"
    ? (slot.type === "ban" ? g.blueBans : g.bluePicks)
    : (slot.type === "ban" ? g.redBans : g.redPicks);
  arr[slot.idx] = null;
  g.step = last.step;
  renderAll();
}

function computeCompStats(pickIds) {
  const champs = pickIds.filter(Boolean).map((id) => byId[id]);
  if (!champs.length) return { offense: 0, defense: 0, early: 0, mid: 0, late: 0, engage: 0, power: 50 };
  const avg = (k, mult = 1) => Math.round((champs.reduce((a, c) => a + c[k], 0) / champs.length) * mult);
  const offense = avg("offense", 1);
  const defense = avg("defense", 1);
  const early = avg("early", 10);
  const mid = avg("mid", 10);
  const late = avg("late", 10);
  const engage = avg("engage", 10);
  const hasAP = champs.some((c) => c.dmg === "AP") ? 4 : 0;
  const hasAD = champs.some((c) => c.dmg === "AD") ? 4 : 0;
  const hasTank = champs.some((c) => c.dmg === "TANK") ? 4 : 0;
  const power = (offense * 0.32 + defense * 0.28 + engage * 0.2 + late * 0.2) + hasAP + hasAD + hasTank;
  return { offense, defense, early, mid, late, engage, power };
}

function scoreRecommendations() {
  const g = state.games[state.activeGame];
  if (g.step >= DRAFT_ORDER.length) return [];
  const slot = DRAFT_ORDER[g.step];
  const locked = getFearlessLockedSet(state.activeGame);
  const used = getCurrentUsedSet(g);
  const myPicks = (slot.side === "blue" ? g.bluePicks : g.redPicks).filter(Boolean).map((id) => byId[id]);
  const myRoles = new Set(myPicks.map((c) => c.role));
  const hasAP = myPicks.some((c) => c.dmg === "AP");
  const hasAD = myPicks.some((c) => c.dmg === "AD");
  const hasEngage = myPicks.some((c) => c.engage >= 8);

  return CHAMPIONS.filter((c) => !locked.has(c.id) && !used.has(c.id)).map((c) => {
    let score = (c.offense + c.defense) * 0.35 + c.engage * 2.2;
    let reason = c.tag;
    if (slot.type === "pick") {
      if (!myRoles.has(c.role)) score += 16;
      else score -= 24;
      if (!hasAP && c.dmg === "AP") { score += 12; reason = "Balances AP damage"; }
      if (!hasAD && c.dmg === "AD") { score += 10; reason = "Adds AD carry threat"; }
      if (!hasEngage && c.engage >= 9) { score += 14; reason = "Primary teamfight engage"; }
    } else if (c.early >= 9 || c.engage >= 9) {
      score += 10; reason = "High-priority meta deny";
    }
    return { champ: c, score: Math.min(99, Math.round(score)), reason };
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}

function renderTeam(side) {
  const g = state.games[state.activeGame];
  const slot = DRAFT_ORDER[g.step] || null;
  const bans = side === "blue" ? g.blueBans : g.redBans;
  const picks = side === "blue" ? g.bluePicks : g.redPicks;

  document.getElementById(`${side}-bans`).innerHTML = bans.map((id, i) => {
    const isActive = slot && slot.side === side && slot.type === "ban" && slot.idx === i;
    if (!id) return `<div class="ban-slot ${isActive ? "active" : ""}">B${i + 1}</div>`;
    const c = byId[id];
    return `<div class="ban-slot filled ${isActive ? "active" : ""}" title="Banned: ${c.name}"><img src="${portraitUrl(c.ddKey)}" alt="${c.name}" /></div>`;
  }).join("");

  document.getElementById(`${side}-picks`).innerHTML = picks.map((id, i) => {
    const isActive = slot && slot.side === side && slot.type === "pick" && slot.idx === i;
    const activeCls = isActive ? (side === "blue" ? "active" : "red-active") : "";
    if (!id) {
      return `<div class="pick-slot ${activeCls}"><div class="pick-info"><div class="pick-avatar"></div><div class="pick-left"><strong>${side === "blue" ? "B" : "R"}${i + 1} · Open Slot</strong><span>${isActive ? "Selecting now..." : "Waiting"}</span></div></div></div>`;
    }
    const c = byId[id];
    return `
      <div class="pick-slot ${activeCls}">
        <div class="pick-info">
          <img class="pick-avatar" src="${portraitUrl(c.ddKey)}" alt="${c.name}" />
          <div class="pick-left"><strong>${c.name}</strong><span>${c.role} · ATK ${c.offense} · DEF ${c.defense}</span></div>
        </div>
        <span class="dmg-pill ${c.dmg}">${c.dmg}</span>
      </div>`;
  }).join("");

  const st = computeCompStats(picks);
  const rows = [
    ["Offense ATK", st.offense, "off"],
    ["Defense DEF", st.defense, "def"],
    ["Early 0-15m", st.early, ""],
    ["Late 25m+", st.late, ""],
    ["Engage CC", st.engage, ""],
  ];
  document.getElementById(`${side}-telemetry`).innerHTML = rows.map(([lbl, val, cls]) => `
    <div class="t-row">
      <span>${lbl}</span>
      <div class="t-track"><div class="t-fill ${cls}" style="width:${val}%"></div></div>
      <span>${val}</span>
    </div>
  `).join("");
  return st;
}

function renderPool() {
  const g = state.games[state.activeGame];
  const locked = getFearlessLockedSet(state.activeGame);
  const used = getCurrentUsedSet(g);
  const q = state.search.trim().toLowerCase();

  const items = CHAMPIONS.filter((c) => {
    if (state.roleFilter !== "ALL" && c.role !== state.roleFilter) return false;
    if (q && !c.name.toLowerCase().includes(q) && !c.tag.toLowerCase().includes(q)) return false;
    return true;
  });

  const grid = document.getElementById("champ-grid");
  grid.innerHTML = items.map((c) => {
    const isLock = locked.has(c.id);
    const isUsed = used.has(c.id);
    return `
      <button type="button" class="champ-card ${isLock ? "fearless-locked" : ""}" data-champ="${c.id}" ${isLock || isUsed || g.step >= 20 ? "disabled" : ""}>
        <div class="champ-img-wrap">
          <img src="${portraitUrl(c.ddKey)}" alt="${c.name}" loading="lazy" />
          <span class="champ-role-tag">${c.role}</span>
        </div>
        <div class="champ-name">${c.name}</div>
        <div class="champ-meta">ATK ${c.offense} · DEF ${c.defense}</div>
        ${isLock ? `<span class="lock-tag">🔒 FEARLESS</span>` : (isUsed ? `<span class="lock-tag">IN GAME</span>` : "")}
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-champ]").forEach((btn) => {
    btn.addEventListener("click", () => applyAction(btn.dataset.champ));
  });

  const recs = scoreRecommendations();
  const recBox = document.getElementById("ai-recs");
  recBox.innerHTML = recs.length
    ? recs.map((r) => `
        <button type="button" class="rec-btn" data-rec="${r.champ.id}">
          <img src="${portraitUrl(r.champ.ddKey)}" alt="${r.champ.name}" />
          <div>
            <strong>${r.champ.name} <span class="rec-score">${r.score}%</span></strong>
            <span>${r.champ.role} · ${r.reason}</span>
          </div>
        </button>
      `).join("")
    : `<div style="font-size:12px;color:#94A3B8;">Draft complete! Switch to <strong>🔥 Live 5v5 Combat Sim</strong> to watch the teamfight or click <strong>Lock Game &amp; Next</strong>.</div>`;

  recBox.querySelectorAll("[data-rec]").forEach((btn) => {
    btn.addEventListener("click", () => applyAction(btn.dataset.rec));
  });

  const jglLeft = CHAMPIONS.filter((c) => c.role === "JGL" && !locked.has(c.id) && !used.has(c.id)).length;
  const alertEl = document.getElementById("pool-alert");
  if (jglLeft <= 4) {
    alertEl.className = "pool-alert warn";
    alertEl.textContent = `⚠ Fearless Pinch: Only ${jglLeft} Junglers Left`;
  } else {
    alertEl.className = "pool-alert";
    alertEl.textContent = `${CHAMPIONS.length - locked.size} Champions Legal`;
  }
}

function launchCombatFromDraft() {
  const g = state.games[state.activeGame];
  const fillFive = (picks, fallbackRoleOrder) => {
    const res = picks.filter(Boolean).map((id) => byId[id]);
    const usedIds = new Set([...g.bluePicks, ...g.redPicks].filter(Boolean));
    for (const r of fallbackRoleOrder) {
      if (res.length >= 5) break;
      const cand = CHAMPIONS.find((c) => c.role === r && !usedIds.has(c.id) && !res.some((x) => x.id === c.id));
      if (cand) { res.push(cand); usedIds.add(cand.id); }
    }
    return res.slice(0, 5);
  };
  const blue5 = fillFive(g.bluePicks, ["TOP", "JGL", "MID", "BOT", "SUP"]);
  const red5 = fillFive(g.redPicks, ["TOP", "JGL", "MID", "BOT", "SUP"]);
  combatSim.loadTeams(blue5, red5);
  combatSim.playing = true;
  document.getElementById("btn-combat-play").textContent = "⏸ Pause";
}

const MACRO_LAYERS = {
  lv1: {
    title: "Level 1 Vision & Invade Timing (0:00–1:30)",
    bullets: ["5-point defense secures River & Raptor ward at 1:15.", "Track enemy Jungle start to warn Bot of 3:15 gank.", "Click anywhere on the Rift to place Coach Pins."],
    overlays: `<circle cx="230" cy="245" r="16" fill="rgba(0,200,255,0.28)" stroke="#00C8FF" stroke-width="2.5"/><text x="230" y="249" fill="#E0F2FE" font-size="10" font-weight="800" text-anchor="middle">W1</text><circle cx="375" cy="355" r="16" fill="rgba(0,200,255,0.28)" stroke="#00C8FF" stroke-width="2.5"/><text x="375" y="359" fill="#E0F2FE" font-size="10" font-weight="800" text-anchor="middle">W2</text>`,
  },
  jungle: {
    title: "3:30 Full Clear & Scuttle Tempo",
    bullets: ["Blue Jungle Red → Raptors → Blue → Top Scuttle (3:28).", "Cross-map Top dive if enemy Jungler shows Bot.", "Mid lane priority secures first River rotation."],
    overlays: `<path d="M 290 435 L 365 480 L 285 375 L 185 305 L 165 240 L 210 190" fill="none" stroke="#00C8FF" stroke-width="4" stroke-linecap="round"/><path d="M 310 165 L 235 120 L 315 225 L 415 295 L 435 360 L 390 410" fill="none" stroke="#FF3358" stroke-width="3.5" stroke-dasharray="8 5"/>`,
  },
  grubs: {
    title: "6:00 Voidgrubs vs First Dragon Trade",
    bullets: ["Prioritize 3/3 Voidgrubs with Top/Mid push (+24% plate gold).", "Support roams Top River at 5:35 while ADC freezes Bot.", "Trade First Dragon cleanly if enemy commits 4 Bot."],
    overlays: `<circle cx="205" cy="185" r="34" fill="rgba(168,85,247,0.3)" stroke="#C084FC" stroke-width="3"/><text x="205" y="189" fill="#F3E8FF" font-size="11" font-weight="900" text-anchor="middle">VOIDGRUBS</text><circle cx="395" cy="415" r="34" fill="rgba(245,185,66,0.28)" stroke="#F5B942" stroke-width="3"/><text x="395" y="419" fill="#FEF3C7" font-size="11" font-weight="900" text-anchor="middle">DRAGON</text>`,
  },
  baron: {
    title: "20:00 Baron / Atakhan Vision Chokepoint",
    bullets: ["3-ward triangle across Red Top Jungle 60s before Baron.", "Force Mid wave crash so enemy must face-check unwarded River.", "Hold TP flank ward behind Baron Pit."],
    overlays: `<circle cx="205" cy="185" r="42" fill="rgba(0,200,255,0.28)" stroke="#00C8FF" stroke-width="3.5"/><text x="205" y="189" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">BARON PIT</text><circle cx="285" cy="130" r="10" fill="#10B981"/><circle cx="330" cy="200" r="10" fill="#10B981"/><circle cx="250" cy="255" r="10" fill="#10B981"/>`,
  },
};

function renderMacroMap() {
  const layer = MACRO_LAYERS[state.macroLayer];
  const svg = document.getElementById("rift-svg");
  const pinMarkup = state.pins.map((p, i) => `<g><circle cx="${p.x}" cy="${p.y}" r="11" fill="#F5B942" stroke="#fff" stroke-width="2"/><text x="${p.x}" y="${p.y + 4}" fill="#050A14" font-size="10" font-weight="900" text-anchor="middle">${i + 1}</text></g>`).join("");
  svg.innerHTML = `<rect x="20" y="20" width="560" height="560" rx="22" fill="#081628" stroke="rgba(255,255,255,0.12)" stroke-width="2"/><path d="M 40 560 L 40 40 L 560 40" fill="none" stroke="rgba(148,163,184,0.24)" stroke-width="26" stroke-linecap="round"/><path d="M 40 560 L 560 560 L 560 40" fill="none" stroke="rgba(148,163,184,0.24)" stroke-width="26" stroke-linecap="round"/><line x1="50" y1="550" x2="550" y2="50" stroke="rgba(148,163,184,0.22)" stroke-width="24"/><line x1="90" y1="90" x2="510" y2="510" stroke="rgba(0,200,255,0.2)" stroke-width="34" stroke-linecap="round"/><circle cx="65" cy="535" r="24" fill="#00C8FF"/><text x="65" y="539" fill="#041222" font-size="11" font-weight="900" text-anchor="middle">BLUE</text><circle cx="535" cy="65" r="24" fill="#FF3358"/><text x="535" y="69" fill="#fff" font-size="11" font-weight="900" text-anchor="middle">RED</text>${layer.overlays}${pinMarkup}`;
  document.getElementById("macro-notes").innerHTML = `<h4>${layer.title}</h4><ul>${layer.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
}

function renderAll() {
  const g = state.games[state.activeGame];
  const locked = getFearlessLockedSet(state.activeGame);
  document.getElementById("fearless-count").textContent = `${locked.size} LOCKED`;
  document.getElementById("blue-team-name").textContent = state.swapped ? "BLUE · OPPONENT" : "BLUE · CLOUD9";
  document.getElementById("red-team-name").textContent = state.swapped ? "RED · CLOUD9" : "RED · OPPONENT";

  const slot = DRAFT_ORDER[g.step];
  document.getElementById("step-label").textContent = slot
    ? `GAME ${state.activeGame} · STEP ${g.step + 1}/20 · ${slot.label}`
    : `GAME ${state.activeGame} COMPLETE — LAUNCH 5v5 COMBAT SIM OR ADVANCE`;

  document.querySelectorAll(".g-tab").forEach((b) => b.classList.toggle("active", Number(b.dataset.game) === state.activeGame));
  const blueSt = renderTeam("blue");
  const redSt = renderTeam("red");

  const diff = blueSt.power - redSt.power;
  const blueWin = Math.max(25, Math.min(75, Math.round(50 + diff * 0.65)));
  const redWin = 100 - blueWin;
  document.getElementById("wp-blue-fill").style.width = `${blueWin}%`;
  document.getElementById("wp-red-fill").style.width = `${redWin}%`;
  document.getElementById("wp-blue-label").textContent = `${state.swapped ? "OPPONENT" : "CLOUD9"} BLUE · ${blueWin}% WIN`;
  document.getElementById("wp-red-label").textContent = `${state.swapped ? "CLOUD9" : "OPPONENT"} RED · ${redWin}% WIN`;

  renderPool();
  renderMacroMap();
  window.dispatchEvent(new CustomEvent("stratos:updated", { detail: { blueSt, redSt, blueWin, activeGame: state.activeGame } }));
}

// Listeners + URL Hash Deep-Linking (#draft, #combat, #macro, #coach)
const VALID_VIEWS = new Set(["draft", "combat", "macro", "coach"]);
function setCenterView(v, updateHash = true) {
  if (!VALID_VIEWS.has(v)) v = "draft";
  document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
  document.getElementById("view-draft").hidden = v !== "draft";
  document.getElementById("view-combat").hidden = v !== "combat";
  document.getElementById("view-macro").hidden = v !== "macro";
  const coachEl = document.getElementById("view-coach");
  if (coachEl) coachEl.hidden = v !== "coach";
  if (updateHash && location.hash !== `#${v}`) history.replaceState(null, "", `#${v}`);
  if (v === "combat") launchCombatFromDraft();
}
document.querySelectorAll(".g-tab").forEach((btn) => btn.addEventListener("click", () => { state.activeGame = Number(btn.dataset.game); renderAll(); }));
document.querySelectorAll(".mode-btn").forEach((btn) => btn.addEventListener("click", () => setCenterView(btn.dataset.view)));
window.addEventListener("hashchange", () => { const h = location.hash.replace(/^#/, ""); if (VALID_VIEWS.has(h)) setCenterView(h, false); });
const _initV = location.hash.replace(/^#/, "");
if (VALID_VIEWS.has(_initV)) setTimeout(() => setCenterView(_initV, false), 50);
document.querySelectorAll(".r-pill").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll(".r-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  state.roleFilter = btn.dataset.role;
  renderPool();
}));
document.getElementById("champ-search").addEventListener("input", (e) => { state.search = e.target.value; renderPool(); });
document.getElementById("btn-undo").addEventListener("click", undoStep);
document.getElementById("btn-auto-step").addEventListener("click", () => { const r = scoreRecommendations(); if (r.length) applyAction(r[0].champ.id); });
document.getElementById("btn-lock-next").addEventListener("click", () => {
  const g = state.games[state.activeGame];
  while (g.step < DRAFT_ORDER.length) { const r = scoreRecommendations(); if (!r.length) break; applyAction(r[0].champ.id, false); }
  if (state.activeGame < 5) state.activeGame += 1;
  renderAll();
});
document.getElementById("btn-swap").addEventListener("click", () => { state.swapped = !state.swapped; renderAll(); });
document.getElementById("btn-reset").addEventListener("click", () => {
  state.activeGame = 1;
  state.games = { 1: makeEmptyGame(), 2: makeEmptyGame(), 3: makeEmptyGame(), 4: makeEmptyGame(), 5: makeEmptyGame() };
  state.pins = [];
  renderAll();
});
document.getElementById("btn-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), series: state.games }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Cloud9_StratOS_Fearless_Bo5_Briefing.json";
  a.click();
});
document.getElementById("btn-combat-play").addEventListener("click", (e) => {
  const playing = combatSim.togglePlay();
  e.currentTarget.textContent = playing ? "⏸ Pause" : "▶ Play";
});
document.getElementById("btn-combat-restart").addEventListener("click", launchCombatFromDraft);
document.querySelectorAll(".spd-btn").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll(".spd-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  combatSim.setSpeed(Number(btn.dataset.spd));
}));
document.querySelectorAll(".m-pill").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll(".m-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  state.macroLayer = btn.dataset.layer;
  renderMacroMap();
}));
document.getElementById("rift-svg").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  state.pins.push({ x: Math.round(((e.clientX - rect.left) / rect.width) * 600), y: Math.round(((e.clientY - rect.top) / rect.height) * 600) });
  renderMacroMap();
});
document.getElementById("btn-clear-pins").addEventListener("click", () => { state.pins = []; renderMacroMap(); });

seedDemoOpening();
renderAll();
