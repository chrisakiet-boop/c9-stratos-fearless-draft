// Official Riot Data Dragon 16.23.1 Pro Meta Champion Pool (40 Champions)
export const DDRAGON_VER = "16.23.1";

export function portraitUrl(ddKey) {
  return `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/champion/${ddKey}.png`;
}

export const CHAMPIONS = [
  // TOP (8)
  { id: "ksante",   ddKey: "KSante",   name: "K'Sante",   role: "TOP", dmg: "TANK", early: 6, mid: 8, late: 8, engage: 8, offense: 68, defense: 96, tag: "Frontline Anchor" },
  { id: "rumble",   ddKey: "Rumble",   name: "Rumble",    role: "TOP", dmg: "AP",   early: 9, mid: 9, late: 7, engage: 7, offense: 94, defense: 58, tag: "Objective Zoning" },
  { id: "ambessa",  ddKey: "Ambessa",  name: "Ambessa",   role: "TOP", dmg: "AD",   early: 7, mid: 9, late: 8, engage: 9, offense: 89, defense: 76, tag: "Backline Dive" },
  { id: "gnar",     ddKey: "Gnar",     name: "Gnar",      role: "TOP", dmg: "AD",   early: 7, mid: 9, late: 8, engage: 9, offense: 80, defense: 84, tag: "Teamfight Anchor" },
  { id: "jax",      ddKey: "Jax",      name: "Jax",       role: "TOP", dmg: "AD",   early: 6, mid: 8, late: 10, engage: 7, offense: 92, defense: 78, tag: "Side-Lane Carry" },
  { id: "renekton", ddKey: "Renekton", name: "Renekton",  role: "TOP", dmg: "AD",   early: 10, mid: 8, late: 5, engage: 7, offense: 82, defense: 82, tag: "Grub Skirmish" },
  { id: "aurora",   ddKey: "Aurora",   name: "Aurora",    role: "TOP", dmg: "AP",   early: 8, mid: 9, late: 8, engage: 8, offense: 91, defense: 55, tag: "Flex AP Trap" },
  { id: "ornn",     ddKey: "Ornn",     name: "Ornn",      role: "TOP", dmg: "TANK", early: 6, mid: 8, late: 10, engage: 10, offense: 62, defense: 98, tag: "Item Scaling" },

  // JUNGLE (8)
  { id: "vi",       ddKey: "Vi",       name: "Vi",        role: "JGL", dmg: "AD",   early: 8, mid: 9, late: 7, engage: 10, offense: 81, defense: 80, tag: "Point-Click Lock" },
  { id: "sejuani",  ddKey: "Sejuani",  name: "Sejuani",   role: "JGL", dmg: "TANK", early: 7, mid: 9, late: 8, engage: 9, offense: 60, defense: 95, tag: "Melee Synergy" },
  { id: "viego",    ddKey: "Viego",    name: "Viego",     role: "JGL", dmg: "AD",   early: 7, mid: 9, late: 9, engage: 6, offense: 93, defense: 68, tag: "C9 Blaber Signature" },
  { id: "xinzhao",  ddKey: "XinZhao",  name: "Xin Zhao",  role: "JGL", dmg: "AD",   early: 9, mid: 8, late: 6, engage: 8, offense: 80, defense: 83, tag: "Early River Control" },
  { id: "maokai",   ddKey: "Maokai",   name: "Maokai",    role: "JGL", dmg: "TANK", early: 7, mid: 9, late: 9, engage: 9, offense: 58, defense: 94, tag: "Vision & Baron" },
  { id: "zyra",     ddKey: "Zyra",     name: "Zyra",      role: "JGL", dmg: "AP",   early: 9, mid: 8, late: 7, engage: 6, offense: 90, defense: 48, tag: "Fast 3:10 Clear" },
  { id: "nocturne", ddKey: "Nocturne", name: "Nocturne",  role: "JGL", dmg: "AD",   early: 7, mid: 9, late: 6, engage: 9, offense: 85, defense: 72, tag: "Global Pick" },
  { id: "nidalee",  ddKey: "Nidalee",  name: "Nidalee",   role: "JGL", dmg: "AP",   early: 10, mid: 8, late: 5, engage: 3, offense: 92, defense: 45, tag: "Tempo Invade" },

  // MID (8)
  { id: "azir",     ddKey: "Azir",     name: "Azir",      role: "MID", dmg: "AP",   early: 6, mid: 8, late: 10, engage: 8, offense: 95, defense: 56, tag: "Hyper Carry" },
  { id: "orianna",  ddKey: "Orianna",  name: "Orianna",   role: "MID", dmg: "AP",   early: 7, mid: 9, late: 9, engage: 8, offense: 91, defense: 62, tag: "Ball Delivery" },
  { id: "ahri",     ddKey: "Ahri",     name: "Ahri",      role: "MID", dmg: "AP",   early: 8, mid: 9, late: 7, engage: 8, offense: 86, defense: 60, tag: "Pick & Mobility" },
  { id: "taliyah",  ddKey: "Taliyah",  name: "Taliyah",   role: "MID", dmg: "AP",   early: 7, mid: 9, late: 8, engage: 7, offense: 88, defense: 58, tag: "Anti-Dash Wall" },
  { id: "yone",     ddKey: "Yone",     name: "Yone",      role: "MID", dmg: "AD",   early: 6, mid: 9, late: 10, engage: 9, offense: 96, defense: 66, tag: "AD Side Threat" },
  { id: "sylas",    ddKey: "Sylas",    name: "Sylas",     role: "MID", dmg: "AP",   early: 7, mid: 9, late: 8, engage: 8, offense: 89, defense: 74, tag: "Ult Counterpick" },
  { id: "tristana", ddKey: "Tristana", name: "Tristana",  role: "MID", dmg: "AD",   early: 8, mid: 9, late: 9, engage: 5, offense: 93, defense: 52, tag: "Turret Plates" },
  { id: "hwei",     ddKey: "Hwei",     name: "Hwei",      role: "MID", dmg: "AP",   early: 8, mid: 9, late: 8, engage: 6, offense: 92, defense: 50, tag: "Siege & Control" },

  // BOT (8)
  { id: "kaisa",    ddKey: "Kaisa",    name: "Kai'Sa",    role: "BOT", dmg: "AD",   early: 6, mid: 9, late: 10, engage: 7, offense: 96, defense: 54, tag: "Dive Follow-up" },
  { id: "varus",    ddKey: "Varus",    name: "Varus",     role: "BOT", dmg: "AD",   early: 9, mid: 8, late: 7, engage: 8, offense: 91, defense: 48, tag: "Lane Priority" },
  { id: "xayah",    ddKey: "Xayah",    name: "Xayah",     role: "BOT", dmg: "AD",   early: 7, mid: 8, late: 9, engage: 5, offense: 90, defense: 66, tag: "Anti-Dive Safety" },
  { id: "ezreal",   ddKey: "Ezreal",   name: "Ezreal",    role: "BOT", dmg: "AD",   early: 8, mid: 9, late: 7, engage: 4, offense: 87, defense: 62, tag: "Weak-Side Safe" },
  { id: "jinx",     ddKey: "Jinx",     name: "Jinx",      role: "BOT", dmg: "AD",   early: 5, mid: 8, late: 10, engage: 4, offense: 97, defense: 44, tag: "Reset Hypercarry" },
  { id: "ashe",     ddKey: "Ashe",     name: "Ashe",      role: "BOT", dmg: "AD",   early: 9, mid: 8, late: 7, engage: 9, offense: 84, defense: 52, tag: "Arrow Pick" },
  { id: "kalista",  ddKey: "Kalista",  name: "Kalista",   role: "BOT", dmg: "AD",   early: 10, mid: 8, late: 5, engage: 8, offense: 88, defense: 55, tag: "Dragon Control" },
  { id: "ziggs",    ddKey: "Ziggs",    name: "Ziggs",     role: "BOT", dmg: "AP",   early: 8, mid: 9, late: 8, engage: 4, offense: 91, defense: 46, tag: "AP Bot Flex" },

  // SUPPORT (8)
  { id: "rell",     ddKey: "Rell",     name: "Rell",      role: "SUP", dmg: "TANK", early: 8, mid: 9, late: 8, engage: 10, offense: 54, defense: 96, tag: "Wombo Engage" },
  { id: "nautilus", ddKey: "Nautilus", name: "Nautilus",  role: "SUP", dmg: "TANK", early: 9, mid: 8, late: 7, engage: 10, offense: 56, defense: 92, tag: "Pick & Hook" },
  { id: "rakan",    ddKey: "Rakan",    name: "Rakan",     role: "SUP", dmg: "TANK", early: 7, mid: 9, late: 9, engage: 10, offense: 58, defense: 86, tag: "Xayah / Mobility" },
  { id: "renata",   ddKey: "Renata",   name: "Renata",    role: "SUP", dmg: "AP",   early: 7, mid: 9, late: 9, engage: 7, offense: 64, defense: 84, tag: "Anti-Dive Counter" },
  { id: "alistar",  ddKey: "Alistar",  name: "Alistar",   role: "SUP", dmg: "TANK", early: 7, mid: 9, late: 8, engage: 9, offense: 50, defense: 97, tag: "Tower Dive Tank" },
  { id: "braum",    ddKey: "Braum",    name: "Braum",     role: "SUP", dmg: "TANK", early: 7, mid: 8, late: 8, engage: 6, offense: 48, defense: 98, tag: "Peel Shield" },
  { id: "poppy",    ddKey: "Poppy",    name: "Poppy",     role: "SUP", dmg: "TANK", early: 9, mid: 8, late: 7, engage: 8, offense: 62, defense: 93, tag: "Anti-Dash Flex" },
  { id: "lulu",     ddKey: "Lulu",     name: "Lulu",      role: "SUP", dmg: "AP",   early: 8, mid: 8, late: 9, engage: 3, offense: 60, defense: 82, tag: "Hypercarry Enchanter" },
];

export const DRAFT_ORDER = [
  { side: "blue", type: "ban", idx: 0, label: "BLUE (CLOUD9) — BAN 1" },
  { side: "red",  type: "ban", idx: 0, label: "RED (OPPONENT) — BAN 1" },
  { side: "blue", type: "ban", idx: 1, label: "BLUE (CLOUD9) — BAN 2" },
  { side: "red",  type: "ban", idx: 1, label: "RED (OPPONENT) — BAN 2" },
  { side: "blue", type: "ban", idx: 2, label: "BLUE (CLOUD9) — BAN 3" },
  { side: "red",  type: "ban", idx: 2, label: "RED (OPPONENT) — BAN 3" },
  { side: "blue", type: "pick", idx: 0, label: "BLUE (CLOUD9) — PICK B1" },
  { side: "red",  type: "pick", idx: 0, label: "RED (OPPONENT) — PICK R1" },
  { side: "red",  type: "pick", idx: 1, label: "RED (OPPONENT) — PICK R2" },
  { side: "blue", type: "pick", idx: 1, label: "BLUE (CLOUD9) — PICK B2" },
  { side: "blue", type: "pick", idx: 2, label: "BLUE (CLOUD9) — PICK B3" },
  { side: "red",  type: "pick", idx: 2, label: "RED (OPPONENT) — PICK R3" },
  { side: "red",  type: "ban", idx: 3, label: "RED (OPPONENT) — BAN 4" },
  { side: "blue", type: "ban", idx: 3, label: "BLUE (CLOUD9) — BAN 4" },
  { side: "red",  type: "ban", idx: 4, label: "RED (OPPONENT) — BAN 5" },
  { side: "blue", type: "ban", idx: 4, label: "BLUE (CLOUD9) — BAN 5" },
  { side: "red",  type: "pick", idx: 3, label: "RED (OPPONENT) — PICK R4" },
  { side: "blue", type: "pick", idx: 3, label: "BLUE (CLOUD9) — PICK B4" },
  { side: "blue", type: "pick", idx: 4, label: "BLUE (CLOUD9) — PICK B5" },
  { side: "red",  type: "pick", idx: 4, label: "RED (OPPONENT) — PICK R5 (COUNTER)" },
];
