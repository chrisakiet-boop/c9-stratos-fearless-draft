// Real-time 60fps 5v5 Summoner's Rift Combat Simulator with Official Riot Map (map11.png),
// Detailed TOP / JGL / MID / BOT / RIVER / BARON / DRAGON / TURRETS Overlay,
// Real Champion Portraits, Play/Pause, 1x / 2x / 4x Fast-Forward & Live Kill Feed.
import { portraitUrl } from "./champions.js";

const RIFT_MAP_URL = "https://ddragon.leagueoflegends.com/cdn/16.23.1/img/map/map11.png";
const riftImg = new Image();
riftImg.crossOrigin = "anonymous";
riftImg.src = RIFT_MAP_URL;

const imgCache = new Map();
function getPortraitImg(ddKey) {
  if (!imgCache.has(ddKey)) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = portraitUrl(ddKey);
    imgCache.set(ddKey, img);
  }
  return imgCache.get(ddKey);
}

// Normalized (0..1) lane spawn coordinates on Summoner's Rift (Blue = bottom-left, Red = top-right)
const LANE_SPAWNS = {
  blue: {
    TOP: [0.16, 0.24],
    JGL: [0.30, 0.42],
    MID: [0.36, 0.62],
    BOT: [0.64, 0.84],
    SUP: [0.58, 0.88],
  },
  red: {
    TOP: [0.34, 0.13],
    JGL: [0.56, 0.34],
    MID: [0.62, 0.38],
    BOT: [0.85, 0.66],
    SUP: [0.88, 0.58],
  },
};

const TURRETS = {
  blue: [
    [0.10, 0.38], [0.11, 0.62], // Top T1, T2
    [0.37, 0.62], [0.27, 0.72], // Mid T1, T2
    [0.64, 0.90], [0.38, 0.90], // Bot T1, T2
  ],
  red: [
    [0.36, 0.10], [0.62, 0.10], // Top T1, T2
    [0.63, 0.38], [0.73, 0.28], // Mid T1, T2
    [0.90, 0.62], [0.89, 0.38], // Bot T1, T2
  ],
};

export class CombatSimulator {
  constructor(canvas, els) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.els = els;
    this.W = canvas.width;
    this.H = canvas.height;
    this.playing = true;
    this.speed = 1;
    this.clock = 0;
    this.maxDuration = 28;
    this.units = [];
    this.projectiles = [];
    this.effects = [];
    this.killFeed = [];
    this.lastTs = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  loadTeams(blueChamps, redChamps) {
    this.clock = 0;
    this.projectiles = [];
    this.effects = [];
    this.killFeed = [];
    const fallbackRoles = ["TOP", "JGL", "MID", "BOT", "SUP"];
    const mkUnit = (c, side, i) => {
      const roleKey = LANE_SPAWNS[side][c.role] ? c.role : fallbackRoles[i % 5];
      const [nx, ny] = LANE_SPAWNS[side][roleKey];
      const maxHp = Math.round(1600 + c.defense * 22);
      return {
        champ: c,
        roleKey,
        side,
        x: nx * this.W,
        y: ny * this.H,
        hp: maxHp,
        maxHp,
        atk: Math.round(95 + c.offense * 1.45),
        arm: c.defense,
        range: c.dmg === "TANK" ? 68 : (c.role === "BOT" || c.role === "MID" ? 175 : 105),
        cd: 0.4 + Math.random() * 0.7,
        ultCd: 3.8 + i * 0.85,
        alive: true,
        dmgDealt: 0,
        flash: 0,
      };
    };
    this.units = [
      ...blueChamps.map((c, i) => mkUnit(c, "blue", i)),
      ...redChamps.map((c, i) => mkUnit(c, "red", i)),
    ];
    this.updateHUD();
  }

  setSpeed(s) { this.speed = s; }

  togglePlay() {
    this.playing = !this.playing;
    return this.playing;
  }

  step(dt) {
    if (!this.playing || !this.units.length) return;
    const simDt = dt * this.speed;
    const blueAlive = this.units.filter((u) => u.side === "blue" && u.alive);
    const redAlive = this.units.filter((u) => u.side === "red" && u.alive);

    if (blueAlive.length === 0 || redAlive.length === 0 || this.clock >= this.maxDuration) {
      this.playing = false;
      this.updateHUD();
      return;
    }

    this.clock = Math.min(this.maxDuration, this.clock + simDt);

    for (const u of this.units) {
      if (!u.alive) continue;
      if (u.flash > 0) u.flash = Math.max(0, u.flash - simDt * 5);
      const enemies = u.side === "blue" ? redAlive : blueAlive;
      if (!enemies.length) continue;

      let target = enemies[0];
      let bestDist = Infinity;
      for (const e of enemies) {
        const d = Math.hypot(e.x - u.x, e.y - u.y);
        if (d < bestDist) { bestDist = d; target = e; }
      }

      // First 2.5s: rotate from lanes toward Baron / Mid River objective
      if (this.clock < 2.5 && bestDist > u.range * 1.15) {
        const objX = this.W * 0.48;
        const objY = this.H * 0.46;
        const odx = objX - u.x;
        const ody = objY - u.y;
        const od = Math.max(1, Math.hypot(odx, ody));
        const spd = 85 + u.champ.engage * 3.5;
        u.x += (odx / od) * spd * simDt;
        u.y += (ody / od) * spd * simDt;
      } else if (bestDist > u.range) {
        const dx = (target.x - u.x) / bestDist;
        const dy = (target.y - u.y) / bestDist;
        const spd = 76 + u.champ.engage * 4;
        u.x += dx * spd * simDt;
        u.y += dy * spd * simDt;
      } else {
        u.cd -= simDt;
        u.ultCd -= simDt;
        if (u.ultCd <= 0) {
          u.ultCd = 8.5;
          const ultDmg = Math.round(u.atk * 1.9 * (100 / (100 + target.arm * 0.45)));
          this.effects.push({ x: target.x, y: target.y, r: 16, maxR: 76, color: u.side === "blue" ? "#00C8FF" : "#FF3358", life: 0.65, label: `${u.champ.name} ULT!` });
          this.applyDamage(u, target, ultDmg);
        } else if (u.cd <= 0) {
          u.cd = 0.82 + Math.random() * 0.35;
          const dmg = Math.round(u.atk * (100 / (100 + target.arm * 0.5)));
          this.projectiles.push({
            x: u.x, y: u.y, tx: target.x, ty: target.y,
            target, attacker: u, dmg,
            color: u.side === "blue" ? "#38BDF8" : "#FB7185",
            life: 0.26,
          });
        }
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= simDt;
      p.x += (p.tx - p.x) * Math.min(1, simDt * 12);
      p.y += (p.ty - p.y) * Math.min(1, simDt * 12);
      if (p.life <= 0) {
        if (p.target.alive) this.applyDamage(p.attacker, p.target, p.dmg);
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life -= simDt;
      fx.r += (fx.maxR - fx.r) * Math.min(1, simDt * 7);
      if (fx.life <= 0) this.effects.splice(i, 1);
    }

    this.updateHUD();
  }

  applyDamage(attacker, target, dmg) {
    target.hp = Math.max(0, target.hp - dmg);
    target.flash = 1;
    attacker.dmgDealt += dmg;
    this.effects.push({ x: target.x, y: target.y - 24, r: 0, maxR: 0, color: "#FDE047", life: 0.55, label: `-${dmg}` });
    if (target.hp <= 0 && target.alive) {
      target.alive = false;
      this.killFeed.unshift({
        time: `${this.clock.toFixed(1)}s`,
        killer: attacker.champ.name,
        victim: target.champ.name,
        side: attacker.side,
      });
      if (this.killFeed.length > 6) this.killFeed.pop();
    }
  }

  updateHUD() {
    if (this.els.clock) this.els.clock.textContent = `00:${String(Math.floor(this.clock)).padStart(2, "0")}.${Math.floor((this.clock % 1) * 10)}`;
    if (this.els.scrubber) this.els.scrubber.value = String(Math.round((this.clock / this.maxDuration) * 100));
    const blueHp = this.units.filter((u) => u.side === "blue").reduce((a, u) => a + u.hp, 0);
    const redHp = this.units.filter((u) => u.side === "red").reduce((a, u) => a + u.hp, 0);
    const tot = Math.max(1, blueHp + redHp);
    const bluePct = Math.round((blueHp / tot) * 100);
    if (this.els.combatStatus) {
      const bAlive = this.units.filter((u) => u.side === "blue" && u.alive).length;
      const rAlive = this.units.filter((u) => u.side === "red" && u.alive).length;
      this.els.combatStatus.textContent = `SUMMONER'S RIFT · BLUE ${bAlive}/5 (${bluePct}% HP)  vs  RED ${rAlive}/5 (${100 - bluePct}% HP)`;
    }
    if (this.els.killFeed) {
      this.els.killFeed.innerHTML = this.killFeed.length
        ? this.killFeed.map((k) => `<div class="kf-item ${k.side}"><span>${k.time}</span> <strong>${k.killer}</strong> eliminated <em>${k.victim}</em></div>`).join("")
        : `<div class="kf-empty">Champions rotating from TOP / JGL / MID / BOT toward River Objective...</div>`;
    }
  }

  drawMapOverlay(ctx, W, H) {
    // 1. Official Riot Summoner's Rift Map Background
    ctx.fillStyle = "#060e1c";
    ctx.fillRect(0, 0, W, H);
    if (riftImg.complete && riftImg.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.drawImage(riftImg, 0, 0, W, H);
      ctx.restore();
    }
    // Dark cyber tactical tint
    ctx.fillStyle = "rgba(4, 12, 26, 0.36)";
    ctx.fillRect(0, 0, W, H);

    // 2. Glowing Lane Paths (TOP, MID, BOT) + RIVER
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // TOP LANE path
    ctx.strokeStyle = "rgba(0, 200, 255, 0.42)";
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.moveTo(W * 0.11, H * 0.82);
    ctx.lineTo(W * 0.09, H * 0.14);
    ctx.lineTo(W * 0.82, H * 0.10);
    ctx.stroke();

    // MID LANE path
    ctx.strokeStyle = "rgba(245, 185, 66, 0.46)";
    ctx.beginPath();
    ctx.moveTo(W * 0.14, H * 0.86);
    ctx.lineTo(W * 0.86, H * 0.14);
    ctx.stroke();

    // BOT LANE path
    ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
    ctx.beginPath();
    ctx.moveTo(W * 0.18, H * 0.90);
    ctx.lineTo(W * 0.91, H * 0.88);
    ctx.lineTo(W * 0.90, H * 0.18);
    ctx.stroke();

    // RIVER corridor
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(14, 165, 233, 0.28)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(W * 0.24, H * 0.24);
    ctx.lineTo(W * 0.76, H * 0.76);
    ctx.stroke();
    ctx.restore();

    // 3. Baron Pit & Dragon Pit markers
    const drawPit = (nx, ny, label, color) => {
      const px = nx * W, py = ny * H;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = "rgba(5, 10, 20, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = "900 9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(label, px, py + 3);
      ctx.restore();
    };
    drawPit(0.34, 0.30, "BARON", "#c084fc");
    drawPit(0.66, 0.70, "DRAGON", "#fb923c");

    // 4. Blue & Red Nexus + Turrets
    const drawNexus = (nx, ny, label, color) => {
      const px = nx * W, py = ny * H;
      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "900 9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(label, px, py + 24);
      ctx.restore();
    };
    drawNexus(0.08, 0.90, "BLUE BASE", "#00c8ff");
    drawNexus(0.92, 0.10, "RED BASE", "#ff3358");

    for (const [tx, ty] of TURRETS.blue) {
      ctx.fillStyle = "#00c8ff";
      ctx.fillRect(tx * W - 4, ty * H - 4, 8, 8);
    }
    for (const [tx, ty] of TURRETS.red) {
      ctx.fillStyle = "#ff3358";
      ctx.fillRect(tx * W - 4, ty * H - 4, 8, 8);
    }

    // 5. Crisp Cyber Lane Badges (TOP / MID / BOT / JUNGLE / RIVER)
    const drawBadge = (nx, ny, text, color) => {
      const px = nx * W, py = ny * H;
      ctx.save();
      ctx.font = "800 10px 'JetBrains Mono', monospace";
      const tw = ctx.measureText(text).width + 14;
      ctx.fillStyle = "rgba(4, 10, 22, 0.86)";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(px - tw / 2, py - 9, tw, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.fillText(text, px, py + 3.5);
      ctx.restore();
    };
    drawBadge(0.14, 0.11, "TOP LANE", "#38bdf8");
    drawBadge(0.50, 0.50, "MID LANE", "#f5b942");
    drawBadge(0.84, 0.89, "BOT LANE", "#38bdf8");
    drawBadge(0.24, 0.54, "BLUE JGL", "#60a5fa");
    drawBadge(0.76, 0.44, "RED JGL", "#fb7185");
  }

  draw() {
    const ctx = this.ctx;
    const W = this.W;
    const H = this.H;

    this.drawMapOverlay(ctx, W, H);

    // Effects (AOE Ults & Damage Numbers)
    for (const fx of this.effects) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, fx.life * 1.4);
      if (fx.maxR > 0) {
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(fx.x, fx.y, fx.r, 0, Math.PI * 2); ctx.stroke();
      }
      if (fx.label) {
        ctx.fillStyle = fx.color;
        ctx.font = "900 12px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(fx.label, fx.x, fx.y - 6);
      }
      ctx.restore();
    }

    // Projectiles
    for (const p of this.projectiles) {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Champion Units with Real Riot Portraits + Role Badge + HP Bars
    for (const u of this.units) {
      ctx.save();
      if (!u.alive) ctx.globalAlpha = 0.25;
      const r = 21;
      const borderColor = u.side === "blue" ? "#00C8FF" : "#FF3358";

      ctx.save();
      ctx.beginPath(); ctx.arc(u.x, u.y, r, 0, Math.PI * 2); ctx.clip();
      const img = getPortraitImg(u.champ.ddKey);
      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, u.x - r, u.y - r, r * 2, r * 2);
      } else {
        ctx.fillStyle = u.side === "blue" ? "#0B3B66" : "#661224";
        ctx.fillRect(u.x - r, u.y - r, r * 2, r * 2);
      }
      if (u.flash > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${u.flash * 0.55})`;
        ctx.fillRect(u.x - r, u.y - r, r * 2, r * 2);
      }
      ctx.restore();

      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(u.x, u.y, r, 0, Math.PI * 2); ctx.stroke();

      // HP Bar
      const bw = 48, bh = 5;
      const bx = u.x - bw / 2, by = u.y - r - 10;
      ctx.fillStyle = "rgba(0,0,0,0.82)";
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      ctx.fillStyle = u.side === "blue" ? "#00C8FF" : "#FF3358";
      ctx.fillRect(bx, by, bw * (u.hp / u.maxHp), bh);

      // Name + Role tag
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "800 10px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${u.champ.name} (${u.roleKey})`, u.x, u.y + r + 13);
      ctx.restore();
    }
  }

  loop(ts) {
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    this.step(dt);
    this.draw();
    requestAnimationFrame(this.loop);
  }
}
