(() => {
  "use strict";

  /* =====================================================================
   Monke Reset — version web (sans blocker), en français
   Données en localStorage. Sauvegarde optionnelle dans un dépôt GitHub.
   ===================================================================== */

  const DAY = 864e5,
    HOUR = 36e5,
    MIN = 6e4;
  const KEY = "monkeReset.v1";
  const GH_KEY = "monkeReset.gh";
  const APP_NAME = "Jean";
  const START_DEFAULT = "2026-11-23T21:00"; // début du compteur de Greg
  const INK = "#1c1410",
    SKIN = "#f2bb92";

  /* ----------------------------- rangs ------------------------------- */
  const FURS = {
    brown: ["#cf8a55", "#a8602f", "#7b411f"],
    dark: ["#7a7a88", "#454552", "#26262e"],
    ice: ["#d4efff", "#82c4f2", "#4a8fc8"],
    fire: ["#ffbf5a", "#ee6a2c", "#b8381a"],
    cosmic: ["#d3b4ff", "#8f5fdc", "#5a3aa0"],
    gold: ["#ffe9a0", "#f4b92f", "#c1841a"],
    white: ["#ffffff", "#eef2f7", "#bcc6d4"],
  };
  const RANKS = [
    {
      d: 0,
      name: "Bébé Jean",
      tag: "Tout juste sorti de la jungle",
      m: 0,
      s: 0.86,
      diaper: 1,
      banana: 1,
      scene: "city",
    },
    {
      d: 1,
      name: "Petit Jean",
      tag: "Tes premières 24 heures",
      m: 0,
      s: 0.9,
      scene: "city",
    },
    {
      d: 3,
      name: "Éclaireur",
      tag: "Les yeux sur l’objectif",
      m: 1,
      s: 0.92,
      hat: "band",
      scene: "jungle",
    },
    {
      d: 5,
      name: "Casquette Jean",
      tag: "Cinq jours, tranquille",
      m: 1,
      s: 0.94,
      hat: "cap",
      scene: "jungle",
    },
    {
      d: 7,
      name: "Jean Cool",
      tag: "Une semaine entière",
      m: 1,
      s: 0.96,
      hat: "shades",
      scene: "jungle",
    },
    {
      d: 10,
      name: "Soulève-Roche",
      tag: "Dix jours, tu t’endurcis",
      m: 2,
      s: 0.96,
      hat: "band",
      scene: "jungle",
    },
    {
      d: 14,
      name: "Jean de Salle",
      tag: "Deux semaines de discipline",
      m: 3,
      s: 1,
      scene: "jungle",
    },
    {
      d: 21,
      name: "Jean Ninja",
      tag: "Silencieux et déterminé",
      m: 2,
      s: 0.98,
      hat: "ninja",
      fur: "dark",
      scene: "jungle",
    },
    {
      d: 30,
      name: "Jean Pirate",
      tag: "Un mois, cap sur le trésor",
      m: 2,
      s: 1,
      hat: "pirate",
      scene: "sunset",
    },
    {
      d: 45,
      name: "Astronaute",
      tag: "Tu vises les étoiles",
      m: 2,
      s: 1,
      hat: "astro",
      scene: "sunset",
    },
    {
      d: 60,
      name: "Super Jean",
      tag: "Cape débloquée",
      m: 3,
      s: 1,
      cape: 1,
      scene: "sunset",
    },
    {
      d: 90,
      name: "Jean Viking",
      tag: "Trois mois de légende",
      m: 3,
      s: 1,
      hat: "viking",
      scene: "sunset",
    },
    {
      d: 120,
      name: "Jean Mage",
      tag: "Le contrôle est ta magie",
      m: 3,
      s: 1,
      hat: "wizard",
      cape: 1,
      capeC: "#6a3fc2",
      emblem: 0,
      scene: "sunset",
    },
    {
      d: 180,
      name: "Dos Argenté",
      tag: "Six mois de force tranquille",
      m: 4,
      s: 1,
      cape: 1,
      silver: 1,
      scene: "sunset",
    },
    {
      d: 240,
      name: "Jean de Glace",
      tag: "Rien ne te fait fondre",
      m: 4,
      s: 1,
      fur: "ice",
      hat: "band",
      scene: "sunset",
    },
    {
      d: 300,
      name: "Jean de Feu",
      tag: "Une énergie qui brûle",
      m: 4,
      s: 1,
      fur: "fire",
      aura: "fire",
      scene: "sunset",
    },
    {
      d: 365,
      name: "Roi Jean",
      tag: "Un an. Prends le trône.",
      m: 4,
      s: 1,
      crown: 1,
      throne: 1,
      scene: "golden",
    },
    {
      d: 500,
      name: "Jean Ange",
      tag: "Au-dessus de tout ça",
      m: 4,
      s: 1,
      fur: "white",
      hat: "halo",
      cape: 1,
      capeC: "#ffffff",
      emblem: 0,
      aura: "gold",
      scene: "golden",
    },
    {
      d: 600,
      name: "Jean Cosmique",
      tag: "Ton énergie traverse les galaxies",
      m: 4,
      s: 1,
      fur: "cosmic",
      crown: 1,
      throne: 1,
      aura: "cosmic",
      scene: "golden",
    },
    {
      d: 730,
      name: "Jean Légendaire",
      tag: "Deux ans. Mythique.",
      m: 4,
      s: 1,
      fur: "gold",
      silver: 0,
      crown: 1,
      throne: 1,
      aura: "gold",
      scene: "golden",
    },
  ];
  const rankIdx = (ms) => {
    const d = ms / DAY;
    let r = 0;
    RANKS.forEach((k, i) => {
      if (d >= k.d) r = i;
    });
    return r;
  };

  /* --------------------------- icônes -------------------------------- */
  const I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3.5 11 12 4l8.5 7v8.5a1 1 0 0 1-1 1H15v-6h-6v6H4.500a1 1 0 0 1-1-1z"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.700 1.700 0 0 0 .3 1.800l.1.1a2 2 0 1 1-2.800 2.800l-.1-.1a1.700 1.700 0 0 0-1.800-.3 1.700 1.700 0 0 0-1 1.500V21a2 2 0 1 1-4 0v-.1a1.700 1.700 0 0 0-1.100-1.500 1.700 1.700 0 0 0-1.800.3l-.1.1a2 2 0 1 1-2.800-2.800l.1-.1a1.700 1.700 0 0 0 .3-1.800 1.700 1.700 0 0 0-1.500-1H3a2 2 0 1 1 0-4h.1a1.700 1.700 0 0 0 1.500-1.100 1.700 1.700 0 0 0-.3-1.800l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1a1.700 1.700 0 0 0 1.800.3H9a1.700 1.700 0 0 0 1-1.500V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 1 1.500 1.700 1.700 0 0 0 1.800-.3l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1a1.700 1.700 0 0 0-.3 1.800V9a1.700 1.700 0 0 0 1.500 1H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    chev: '<svg class="ch" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    share:
      '<svg viewBox="0 0 24 24"><path d="M12 15V3M7.500 7.500 12 3l4.500 4.500"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M8 13V6.500a1.500 1.500 0 0 1 3 0V11"/><path d="M11 5.500v-1a1.500 1.500 0 0 1 3 0V11"/><path d="M14 6.500a1.500 1.500 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.700L3.500 14a1.600 1.600 0 0 1 2.600-1.800L8 14.500"/></svg>',
    lotus:
      '<svg viewBox="0 0 24 24"><path d="M12 20c-4.200 0-7.500-3-7.500-7.500 3.200 0 5.800 1.600 7.500 4.300 1.700-2.700 4.300-4.300 7.500-4.300 0 4.500-3.300 7.500-7.500 7.500z"/><path d="M12 16.500C9.800 14.300 9.500 10 12 5.500c2.500 4.500 2.200 8.800 0 11z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24"><path d="M12 20s-7.500-4.600-7.500-10.300A4.200 4.200 0 0 1 12 7.200a4.200 4.200 0 0 1 7.500 2.500C19.500 15.400 12 20 12 20z"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M4 8h9.500a6 6 0 0 1 0 12H10"/><path d="M8 4 4 8l4 4"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.500" y="5" width="17" height="15" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24"><path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500a3 3 0 0 0 3.500 4M16 6h3.500A3 3 0 0 1 16 10M12 14v4M8.500 20h7"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.500"/><rect x="14" y="4" width="6" height="6" rx="1.500"/><rect x="4" y="14" width="6" height="6" rx="1.500"/><rect x="14" y="14" width="6" height="6" rx="1.500"/></svg>',
    lock: '<svg class="lk" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    heartFill:
      '<svg viewBox="0 0 24 24" fill="#ef5a3c" stroke="#1c1410" stroke-width="2.200" stroke-linejoin="round"><path d="M12 20.500s-8-4.800-8-10.800A4.500 4.500 0 0 1 12 6.800a4.500 4.500 0 0 1 8 2.900c0 6-8 10.800-8 10.800z"/></svg>',
    check:
      '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
  };

  /* ------------------------------ état ------------------------------- */
  const defState = () => ({
    started: false,
    firstStart: 0,
    streakStart: 0,
    relapses: [], // yyyy-mm-dd de chaque rechute
    history: [], // durées (ms) des séries terminées
    why: "",
    pledgeDay: "",
    lastRank: 0,
    reminder: false,
  });
  let S = load();
  function load() {
    try {
      return Object.assign(
        defState(),
        JSON.parse(localStorage.getItem(KEY) || "{}"),
      );
    } catch (e) {
      return defState();
    }
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }

  const R = { tab: "home", stack: [], calY: 0, calM: 0, yearSel: 0 };
  const O = {
    step: 0,
    why: "",
    chips: [],
    start: "custom",
    custom: START_DEFAULT,
  }; // onboarding
  const W = { edit: false, draw: null };

  /* ---------------------------- utilitaires -------------------------- */
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const dayKey = (t) => {
    const d = new Date(t);
    return (
      d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate())
    );
  };
  const startOfDay = (t) => {
    const d = new Date(t);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  };
  const parts = (ms) => ({
    d: Math.floor(ms / DAY),
    h: Math.floor((ms % DAY) / HOUR),
    m: Math.floor((ms % HOUR) / MIN),
    s: Math.floor((ms % MIN) / 1000),
  });
  const clockText = (ms) => {
    const p = parts(Math.max(0, ms));
    return p.d > 0 ? `${p.d}j ${p.h}h ${p.m}m` : `${p.h}h ${p.m}m ${pad(p.s)}s`;
  };
  const plural = (n, a, b) => `${n} ${n > 1 ? b : a}`;
  const longText = (ms) => {
    const p = parts(Math.max(0, ms));
    return p.d > 0
      ? plural(p.d, "jour", "jours")
      : plural(p.h, "heure", "heures");
  };
  const fmtDate = (t, o) =>
    new Date(t).toLocaleDateString(
      "fr-FR",
      o || { day: "numeric", month: "long", year: "numeric" },
    );
  const MONTHS = [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ];
  const WD = ["L", "M", "M", "J", "V", "S", "D"];
  const mondayOffset = (d) => (d.getDay() + 6) % 7; // semaine qui commence le lundi
  const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const elapsed = () => Date.now() - S.streakStart;
  const bestMs = () => Math.max(elapsed(), ...S.history, 0);
  const localInput = (t) => {
    const d = new Date(t);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  function dayStatus(t, relSet) {
    const sod = startOfDay(t),
      today = startOfDay(Date.now());
    if (sod < startOfDay(S.firstStart) || sod > today) return "none";
    if (relSet.has(dayKey(sod))) return "relapse";
    return sod === today ? "today" : "clean";
  }
  function cleanDays() {
    const rel = new Set(S.relapses);
    let n = 0;
    const end = startOfDay(Date.now());
    for (let t = startOfDay(S.firstStart), i = 0; t <= end && i < 4000; i++) {
      if (!rel.has(dayKey(t))) n++;
      const d = new Date(t);
      d.setDate(d.getDate() + 1);
      t = d.getTime();
    }
    return n;
  }

  /* =====================================================================
   MASCOTTE — gorille cartoon en SVG, ombré, paramétré par rang
   ===================================================================== */
  let uid = 0;
  function shape(i, c, grow) {
    if (i.t === "l")
      return `<path d="${i.d}" fill="none" stroke="${c}" stroke-width="${i.w + grow * 2}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (i.t === "c")
      return `<circle cx="${i.x}" cy="${i.y}" r="${i.r + grow}" fill="${c}"/>`;
    return `<ellipse cx="${i.x}" cy="${i.y}" rx="${i.rx + grow}" ry="${i.ry + grow}" fill="${c}"/>`;
  }
  const outl = (items, fill, g = 4) =>
    items.map((i) => shape(i, INK, g)).join("") +
    items.map((i) => shape(i, fill, 0)).join("");
  const ln = (d, w) => ({ t: "l", d, w });
  const ci = (x, y, r) => ({ t: "c", x, y, r });
  const el = (x, y, rx, ry) => ({ t: "e", x, y, rx, ry });

  function monke(o = {}) {
    const id = "mk" + uid++;
    const m = o.m || 0,
      W2 = 46 + m * 8,
      cx = 120,
      sad = o.mood === "sad";
    const wA = 20 + m * 5;
    const RED = "#d9342b",
      GOLD = "#ffc928";
    const fc = FURS[o.fur || "brown"];
    const FUR = `url(#${id}f)`,
      SKN = `url(#${id}k)`;
    const capeC = o.capeC || RED;
    const dark = (c) =>
      c === "#ffffff" ? "#cfd6e2" : c === "#6a3fc2" ? "#4a2a96" : "#9c1f18";
    let s = `<defs>
    <radialGradient id="${id}f" gradientUnits="userSpaceOnUse" cx="92" cy="80" r="230"><stop offset="0" stop-color="${fc[0]}"/><stop offset=".5" stop-color="${fc[1]}"/><stop offset="1" stop-color="${fc[2]}"/></radialGradient>
    <radialGradient id="${id}k" gradientUnits="userSpaceOnUse" cx="105" cy="100" r="150"><stop offset="0" stop-color="#fbd9ba"/><stop offset="1" stop-color="#e9a478"/></radialGradient>
    <radialGradient id="${id}a"><stop offset="0" stop-color="${o.aura === "cosmic" ? "#d6b8ff" : o.aura === "fire" ? "#ffb35a" : "#fff3b0"}" stop-opacity=".95"/><stop offset="1" stop-color="${o.aura === "cosmic" ? "#7a4fd0" : o.aura === "fire" ? "#ff6a2c" : "#ffd24a"}" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}t"><ellipse cx="${cx}" cy="186" rx="${W2}" ry="64"/></clipPath>
    <clipPath id="${id}h"><ellipse cx="${cx}" cy="96" rx="50" ry="44"/></clipPath>
  </defs>`;

    /* aura / décor derrière */
    if (o.aura) {
      s += `<circle cx="${cx}" cy="150" r="175" fill="url(#${id}a)"/>`;
      if (o.aura === "fire")
        s += `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M22 270Q10 230 38 200Q36 232 56 226Q44 250 60 270Z" fill="#ff8a1f"/><path d="M218 270Q230 230 202 200Q204 232 184 226Q196 250 180 270Z" fill="#ff8a1f"/><path d="M34 270Q30 246 46 232Q46 252 56 258Q50 266 54 270Z" fill="#ffd24a" stroke="none"/><path d="M206 270Q210 246 194 232Q194 252 184 258Q190 266 186 270Z" fill="#ffd24a" stroke="none"/></g>`;
      else
        s += `<g fill="#fff" stroke="${o.aura === "cosmic" ? "#c9a7ff" : "#ffc928"}" stroke-width="2"><path d="M30 60l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/><path d="M205 40l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><path d="M214 160l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M24 170l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`;
    }
    if (o.throne) {
      s +=
        `<path d="M48 290V80Q48 24 120 24Q192 24 192 80V290Z" fill="#f6b92b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
        `<path d="M64 290V84Q64 42 120 42Q176 42 176 84V290Z" fill="#ffd666" stroke="#d8941a" stroke-width="3"/>` +
        `<circle cx="120" cy="22" r="9" fill="#ff5a4a" stroke="${INK}" stroke-width="3.500"/>` +
        `<rect x="34" y="188" width="34" height="102" rx="14" fill="#f6b92b" stroke="${INK}" stroke-width="4"/>` +
        `<rect x="172" y="188" width="34" height="102" rx="14" fill="#f6b92b" stroke="${INK}" stroke-width="4"/>`;
    }

    s += `<g transform="translate(120 285) scale(${o.s || 1}) translate(-120 -285)">`;
    s += `<ellipse cx="${cx}" cy="284" rx="${W2 + 26}" ry="8" fill="#000" opacity=".16"/>`;

    /* cape (derrière) */
    if (o.cape) {
      s +=
        `<path d="M${cx - W2 + 6} 138Q${cx - W2 - 62} 232 ${cx - W2 - 36} 284L${cx + W2 + 36} 284Q${cx + W2 + 62} 232 ${cx + W2 - 6} 138Z" fill="${capeC}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
        `<path d="M${cx - W2 - 8} 190Q${cx - W2 - 24} 240 ${cx - W2 - 18} 278M${cx + W2 + 8} 190Q${cx + W2 + 24} 240 ${cx + W2 + 18} 278" stroke="${dark(capeC)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      if (capeC === "#6a3fc2")
        s += `<g fill="#ffe36a"><path d="M${cx - W2 - 20} 214l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M${cx + W2 + 18} 244l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/></g>`;
    }

    /* jambes + torse */
    s += outl(
      [el(cx - 34, 258, 26, 22), el(cx + 34, 258, 26, 22), el(cx, 186, W2, 64)],
      FUR,
    );
    s += `<ellipse cx="${cx - 34}" cy="271" rx="17" ry="8" fill="${SKN}" stroke="${INK}" stroke-width="3"/><ellipse cx="${cx + 34}" cy="271" rx="17" ry="8" fill="${SKN}" stroke="${INK}" stroke-width="3"/>`;
    /* ombre + reflet du torse */
    s += `<g clip-path="url(#${id}t)"><ellipse cx="${cx + W2 * 0.55}" cy="214" rx="${W2 * 0.75}" ry="52" fill="#2a1208" opacity=".16"/><ellipse cx="${cx - W2 * 0.5}" cy="148" rx="${W2 * 0.5}" ry="14" fill="#fff" opacity=".16"/></g>`;
    s += `<g stroke="${fc[2]}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"><path d="M${cx - W2 + 8} 176l5 8 5-8M${cx + W2 - 28} 176l5 8 5-8M${cx - W2 + 14} 206l5 8 5-8M${cx + W2 - 34} 206l5 8 5-8"/></g>`;
    if (o.silver)
      s += `<ellipse cx="${cx}" cy="140" rx="${W2 * 0.78}" ry="15" fill="#cfd5dd"/><path d="M${cx - 20} 130l6 10M${cx} 128v12M${cx + 20} 130l-6 10" stroke="#9aa3b2" stroke-width="2.500" stroke-linecap="round"/>`;

    /* ventre */
    s += `<ellipse cx="${cx}" cy="192" rx="${W2 * 0.62}" ry="50" fill="${SKN}" stroke="#d79a70" stroke-width="2"/>`;
    if (m >= 2) {
      const mc = m >= 3 ? "#b4764f" : "#c98b62";
      s +=
        `<g stroke="${mc}" stroke-width="2.600" fill="none" stroke-linecap="round">` +
        `<path d="M${cx} 150V176"/><path d="M${cx - W2 * 0.5} 168Q${cx - W2 * 0.24} 188 ${cx} 176M${cx + W2 * 0.5} 168Q${cx + W2 * 0.24} 188 ${cx} 176"/>` +
        `<path d="M${cx - 15} 198H${cx + 15}M${cx - 15} 214H${cx + 15}${m >= 3 ? `M${cx - 14} 230H${cx + 14}` : ""}"/><path d="M${cx} 180V${m >= 3 ? 240 : 224}"/></g>`;
    }
    if (o.diaper)
      s +=
        outl([el(cx, 242, W2 * 0.9, 19)], "#fff", 3.5) +
        `<circle cx="${cx - W2 * 0.5}" cy="238" r="4.500" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>`;
    if (o.cape && o.emblem !== 0)
      s += `<path d="M${cx} 152L${cx + 21} 170L${cx} 200L${cx - 21} 170Z" fill="${GOLD}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${cx - 9} 188V168L${cx} 180L${cx + 9} 168V188" fill="none" stroke="${RED}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.cape && o.emblem === 0)
      s += `<circle cx="${cx - W2 + 14}" cy="144" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="2.500"/><circle cx="${cx + W2 - 14}" cy="144" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="2.500"/>`;

    /* bras */
    const fist = (x, y, r) =>
      `<path d="M${x - r * 0.45} ${y + r * 0.1}v${r * 0.42}M${x} ${y + r * 0.15}v${r * 0.46}M${x + r * 0.45} ${y + r * 0.1}v${r * 0.42}" stroke="${fc[2]}" stroke-width="2.600" stroke-linecap="round" fill="none"/>`;
    const down = (side) => {
      const sx = cx + side * (W2 - 8),
        hx = sx + side * 10;
      return [
        ln(`M${sx} 152Q${sx + side * 18} 196 ${hx} 226`, wA),
        ci(hx, 230, wA * 0.62),
      ];
    };
    const flex = (side) => {
      const sx = cx + side * (W2 - 8),
        ex = cx + side * (W2 + 28),
        fx = cx + side * (W2 + 32);
      return [
        ln(`M${sx} 154L${ex} 170L${fx} 120`, wA),
        ci(fx, 120, wA * 0.64),
        ci(cx + side * (W2 + 12), 147, wA * 0.6),
      ];
    };
    const flexDeco = (side) => {
      const fx = cx + side * (W2 + 32);
      return (
        fist(fx, 108, wA * 0.64) +
        `<ellipse cx="${cx + side * (W2 + 8)}" cy="140" rx="${wA * 0.22}" ry="${wA * 0.12}" fill="#fff" opacity=".28" transform="rotate(${-side * 30} ${cx + side * (W2 + 8)} 140)"/>`
      );
    };
    if (sad) {
      s += outl([...down(-1).slice(0, 1), ...down(1).slice(0, 1)], FUR);
      s += `<rect x="${cx - 21}" y="198" width="42" height="64" rx="7" fill="#2b2b33" stroke="${INK}" stroke-width="3.500"/><rect x="${cx - 16}" y="204" width="32" height="52" rx="4" fill="#8fd0ff"/><path d="M${cx - 16} 238h32" stroke="#fff" stroke-width="2" opacity=".6"/>`;
      s += outl([ci(cx - 22, 232, wA * 0.6), ci(cx + 22, 232, wA * 0.6)], FUR);
    } else if (o.banana) {
      s += outl(down(-1), FUR);
      const sx = cx + W2 - 8,
        ex = cx + W2 + 14,
        fx = cx + W2 + 18,
        fy = 138;
      s += `<path d="M${fx - 5} ${fy - 4}Q${fx + 4} ${fy - 48} ${fx + 32} ${fy - 42}Q${fx + 16} ${fy - 34} ${fx + 12} ${fy - 6}Z" fill="#ffd23f" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${fx + 6} ${fy - 14}Q${fx + 10} ${fy - 34} ${fx + 24} ${fy - 38}" stroke="#fff" stroke-width="2.500" fill="none" opacity=".6" stroke-linecap="round"/><circle cx="${fx + 31}" cy="${fy - 42}" r="3" fill="#6b4a1a"/>`;
      s += outl(
        [ln(`M${sx} 154L${ex} 178L${fx} ${fy}`, wA), ci(fx, fy, wA * 0.64)],
        FUR,
      );
    } else if (m >= 2) {
      s +=
        outl(flex(-1), FUR) + outl(flex(1), FUR) + flexDeco(-1) + flexDeco(1);
    } else {
      s += outl(down(-1), FUR) + outl(down(1), FUR);
    }

    /* tête */
    const hy = sad ? 10 : 0;
    s += `<g transform="translate(0 ${hy})">`;
    s += outl(
      [
        el(cx, 96, 50, 44),
        el(cx, 58, 27, 19),
        ci(cx - 52, 100, 12),
        ci(cx + 52, 100, 12),
      ],
      FUR,
    );
    s += `<g clip-path="url(#${id}h)"><ellipse cx="${cx + 22}" cy="118" rx="44" ry="34" fill="#2a1208" opacity=".12"/><ellipse cx="${cx - 20}" cy="64" rx="22" ry="9" fill="#fff" opacity=".2" transform="rotate(-18 ${cx - 20} 64)"/></g>`;
    s += `<path d="M${cx - 16} 44l4-9 4 9M${cx - 3} 40l4-10 4 10M${cx + 10} 44l4-9 4 9" stroke="${fc[2]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    if (o.silver)
      s += `<ellipse cx="${cx}" cy="56" rx="22" ry="12" fill="#cfd5dd"/>`;
    s += `<circle cx="${cx - 52}" cy="100" r="6" fill="${SKN}"/><circle cx="${cx + 52}" cy="100" r="6" fill="${SKN}"/>`;
    s += outl(
      [
        el(cx - 17, 92, 17, 15),
        el(cx + 17, 92, 17, 15),
        el(cx, 114, 30, 22),
        el(cx, 102, 28, 22),
      ],
      SKN,
      3,
    );
    if (m <= 1 && !sad)
      s += `<ellipse cx="${cx - 27}" cy="108" rx="6" ry="4" fill="#ff6b6b" opacity=".32"/><ellipse cx="${cx + 27}" cy="108" rx="6" ry="4" fill="#ff6b6b" opacity=".32"/>`;

    /* yeux */
    if (sad) {
      [cx - 17, cx + 17].forEach(
        (x) =>
          (s += `<circle cx="${x}" cy="92" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="92" r="6.500" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="92" r="3" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="92" r="1" fill="${INK}"/>`),
      );
    } else {
      [cx - 17, cx + 17].forEach(
        (x, k) =>
          (s += `<circle cx="${x}" cy="92" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${x + (k ? -1 : 1)}" cy="93" r="4.800" fill="${INK}"/><circle cx="${x + (k ? -2.6 : -0.6)}" cy="90.600" r="1.700" fill="#fff"/><circle cx="${x + (k ? 0.6 : 2.2)}" cy="95.600" r=".9" fill="#fff" opacity=".8"/>`),
      );
    }
    /* sourcils */
    if (sad)
      s += `<path d="M${cx - 29} 77Q${cx - 18} 71 ${cx - 7} 77M${cx + 29} 77Q${cx + 18} 71 ${cx + 7} 77" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    else if (m >= 2)
      s += `<path d="M${cx - 30} 73L${cx - 8} 82M${cx + 30} 73L${cx + 8} 82" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"/>`;
    else
      s += `<path d="M${cx - 28} 77Q${cx - 18} 70 ${cx - 8} 76M${cx + 28} 77Q${cx + 18} 70 ${cx + 8} 76" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    /* nez + bouche */
    s += `<ellipse cx="${cx - 5.5}" cy="108" rx="2.400" ry="3.200" fill="${INK}"/><ellipse cx="${cx + 5.5}" cy="108" rx="2.400" ry="3.200" fill="${INK}"/>`;
    if (sad)
      s += `<ellipse cx="${cx}" cy="124" rx="6" ry="5" fill="#7a2a1c" stroke="${INK}" stroke-width="3"/>`;
    else if (m >= 3)
      s += `<path d="M${cx - 17} 119Q${cx} 137 ${cx + 17} 119Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M${cx - 9} 125h18" stroke="${INK}" stroke-width="2" opacity=".5"/>`;
    else
      s += `<path d="M${cx - 15} 120Q${cx} 133 ${cx + 15} 120" fill="none" stroke="${INK}" stroke-width="3.600" stroke-linecap="round"/>`;

    /* chapeaux et accessoires */
    const hat = o.hat;
    if (hat === "band")
      s += `<path d="M${cx - 46} 70Q${cx} 54 ${cx + 46} 70" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${cx - 46} 70Q${cx} 54 ${cx + 46} 70" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/><path d="M${cx + 44} 70l22 6M${cx + 44} 70l18 -8" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`;
    if (hat === "cap")
      s += `<path d="M${cx - 46} 74Q${cx - 48} 30 ${cx} 28Q${cx + 48} 30 ${cx + 46} 74Z" fill="#3b82f6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 6} 74Q${cx + 28} 60 ${cx + 66} 78Q${cx + 30} 86 ${cx - 6} 80Z" fill="#2563eb" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="${cx}" cy="28" r="4" fill="#2563eb" stroke="${INK}" stroke-width="3"/><path d="M${cx - 26} 56Q${cx - 14} 40 ${cx} 38" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`;
    if (hat === "shades")
      s += `<rect x="${cx - 36}" y="81" width="30" height="20" rx="8" fill="#14141a" stroke="${INK}" stroke-width="3"/><rect x="${cx + 6}" y="81" width="30" height="20" rx="8" fill="#14141a" stroke="${INK}" stroke-width="3"/><path d="M${cx - 6} 88h12" stroke="${INK}" stroke-width="4"/><path d="M${cx - 30} 86l9 -2M${cx + 12} 86l9 -2" stroke="#8fd0ff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
    if (hat === "ninja")
      s += `<path d="M${cx - 30} 102Q${cx} 134 ${cx + 30} 102L${cx + 28} 128Q${cx} 146 ${cx - 28} 128Z" fill="#26262e" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${cx - 47} 68Q${cx} 52 ${cx + 47} 68" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${cx - 47} 68Q${cx} 52 ${cx + 47} 68" fill="none" stroke="#33333f" stroke-width="9" stroke-linecap="round"/><rect x="${cx - 12}" y="56" width="24" height="12" rx="3" fill="#cfd5dd" stroke="${INK}" stroke-width="2.500"/><path d="M${cx + 44} 68l26 8M${cx + 44} 68l22 -10" stroke="#33333f" stroke-width="6" stroke-linecap="round"/>`;
    if (hat === "pirate")
      s += `<ellipse cx="${cx - 17}" cy="92" rx="11" ry="10" fill="#15151b" stroke="${INK}" stroke-width="2.500"/><path d="M${cx - 28} 84L${cx - 50} 64M${cx - 6} 84L${cx + 40} 62" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${cx - 58} 66Q${cx} 4 ${cx + 58} 66Q${cx} 52 ${cx - 58} 66Z" fill="#2b2b33" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 50} 62Q${cx} 22 ${cx + 50} 62" fill="none" stroke="#ffc928" stroke-width="3"/><circle cx="${cx}" cy="38" r="7" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${cx - 2.5}" cy="37" r="1.500" fill="${INK}"/><circle cx="${cx + 2.5}" cy="37" r="1.500" fill="${INK}"/>`;
    if (hat === "astro")
      s += `<ellipse cx="${cx}" cy="138" rx="58" ry="11" fill="#e8edf5" stroke="${INK}" stroke-width="4"/><path d="M${cx - 66} 96a66 64 0 0 1 132 0v22a66 30 0 0 1 -132 0Z" fill="#bfe8ff" fill-opacity=".3" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/><path d="M${cx - 48} 60Q${cx - 36} 40 ${cx - 14} 34" stroke="#fff" stroke-width="5" fill="none" opacity=".85" stroke-linecap="round"/><circle cx="${cx + 4}" cy="31" r="2.500" fill="#fff" opacity=".85"/>`;
    if (hat === "viking")
      s += `<path d="M${cx - 46} 60Q${cx - 80} 58 ${cx - 72} 20Q${cx - 60} 44 ${cx - 40} 48Z" fill="#f7efd8" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${cx + 46} 60Q${cx + 80} 58 ${cx + 72} 20Q${cx + 60} 44 ${cx + 40} 48Z" fill="#f7efd8" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${cx - 50} 72Q${cx - 52} 30 ${cx} 28Q${cx + 52} 30 ${cx + 50} 72Z" fill="#b9c0cc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 50} 66Q${cx} 54 ${cx + 50} 66" fill="none" stroke="#7f8896" stroke-width="7"/><circle cx="${cx - 30}" cy="62" r="2.500" fill="#4c5361"/><circle cx="${cx}" cy="58" r="2.500" fill="#4c5361"/><circle cx="${cx + 30}" cy="62" r="2.500" fill="#4c5361"/>`;
    if (hat === "wizard")
      s += `<path d="M${cx - 62} 72Q${cx} 54 ${cx + 62} 72Q${cx} 82 ${cx - 62} 72Z" fill="#6a3fc2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 42} 68Q${cx - 30} 22 ${cx + 6} 2Q${cx + 28} -4 ${cx + 40} 10Q${cx + 24} 22 ${cx + 32} 68Z" fill="#7d4fdc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cx - 44} 62Q${cx} 52 ${cx + 38} 62" fill="none" stroke="#ffc928" stroke-width="6"/><path d="M${cx - 4} 36l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffe36a" stroke="${INK}" stroke-width="1.500"/>`;
    if (hat === "halo")
      s += `<ellipse cx="${cx}" cy="30" rx="34" ry="9" fill="none" stroke="${INK}" stroke-width="12"/><ellipse cx="${cx}" cy="30" rx="34" ry="9" fill="none" stroke="#ffd84a" stroke-width="7"/>`;
    if (o.crown)
      s += `<path d="M${cx - 34} 62L${cx - 28} 28L${cx - 12} 46L${cx} 20L${cx + 12} 46L${cx + 28} 28L${cx + 34} 62Z" fill="${GOLD}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${cx - 26} 44l8 6" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/><circle cx="${cx}" cy="48" r="5" fill="#ff5a4a" stroke="${INK}" stroke-width="2"/><circle cx="${cx - 20}" cy="52" r="3.200" fill="#58c7ff" stroke="${INK}" stroke-width="1.600"/><circle cx="${cx + 20}" cy="52" r="3.200" fill="#58c7ff" stroke="${INK}" stroke-width="1.600"/>`;
    s += "</g></g>";

    const vb = o.vb || "0 0 240 290";
    return `<svg class="monke ${o.cls || ""}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(o.label || "Monke")}">${s}</svg>`;
  }
  const monkeFor = (i, extra) =>
    monke(Object.assign({}, RANKS[i], extra || {}));

  /* =====================================================================
   DÉCORS — fonds illustrés (SVG)
   ===================================================================== */
  const cloud = (x, y, k = 1, op = 0.95) =>
    `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="${op}"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-20" cy="-8" rx="20" ry="14"/><ellipse cx="14" cy="-12" rx="24" ry="16"/></g>`;
  const flowers = (pts, c) =>
    pts
      .map(
        (p) =>
          `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] || 3}" fill="${c}"/>`,
      )
      .join("");

  function scene(kind, opt = {}) {
    const id = "sc" + uid++;
    const defs = [];
    const rnd = (i) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    const lg = (n, stops, horiz) => {
      defs.push(
        `<linearGradient id="${id}${n}" x1="0" y1="0" x2="${horiz ? 1 : 0}" y2="${horiz ? 0 : 1}">${stops.map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ""}/>`).join("")}</linearGradient>`,
      );
      return `url(#${id}${n})`;
    };
    const rg = (n, stops) => {
      defs.push(
        `<radialGradient id="${id}${n}">${stops.map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ""}/>`).join("")}</radialGradient>`,
      );
      return `url(#${id}${n})`;
    };

    /* briques de dessin */
    const cloudP = (x, y, k, tint, op = 1, cls = "drift") =>
      `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${k})" opacity="${op}"><ellipse cx="2" cy="9" rx="44" ry="11" fill="${tint || "#dcebfa"}"/><ellipse cx="-24" cy="-2" rx="24" ry="17" fill="#fff"/><ellipse cx="6" cy="-12" rx="30" ry="22" fill="#fff"/><ellipse cx="32" cy="0" rx="22" ry="15" fill="#fff"/><ellipse cx="2" cy="4" rx="46" ry="12" fill="#fff"/></g></g>`;
    const tree = (x, y, r, c1, c2) =>
      `<rect x="${x - r * 0.1}" y="${y}" width="${r * 0.2}" height="${r * 1.5}" rx="${r * 0.06}" fill="#6b4a2b"/><circle cx="${x - r * 0.55}" cy="${y + r * 0.3}" r="${r * 0.72}" fill="${c1}"/><circle cx="${x + r * 0.55}" cy="${y + r * 0.3}" r="${r * 0.72}" fill="${c1}"/><circle cx="${x}" cy="${y - r * 0.1}" r="${r}" fill="${c1}"/><circle cx="${x - r * 0.32}" cy="${y - r * 0.35}" r="${r * 0.5}" fill="${c2}" opacity=".7"/>`;
    const pine = (x, y, h, c, c2) =>
      `<path d="M${x} ${y - h}L${x + h * 0.32} ${y - h * 0.45}H${x + h * 0.16}L${x + h * 0.4} ${y}H${x - h * 0.4}L${x - h * 0.16} ${y - h * 0.45}H${x - h * 0.32}Z" fill="${c}"/><path d="M${x} ${y - h}L${x - h * 0.32} ${y - h * 0.45}H${x - h * 0.16}L${x - h * 0.4} ${y}H${x - h * 0.12}Z" fill="${c2}" opacity=".55"/>`;
    const blades = (y0, y1, n, col, seed = 0) => {
      let s = "";
      for (let i = 0; i < n; i++) {
        const x = rnd(i + seed) * 390,
          y = y0 + rnd(i + 99 + seed) * (y1 - y0),
          h = 9 + rnd(i + 7 + seed) * 16,
          b = (rnd(i + 3) - 0.5) * 8;
        s += `M${x.toFixed(1)} ${y.toFixed(1)}q${(b / 2).toFixed(1)} ${(-h / 2).toFixed(1)} ${b.toFixed(1)} ${(-h).toFixed(1)}`;
      }
      return `<path d="${s}" stroke="${col}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
    };
    const blooms = (y0, y1, n, cols, seed = 0) => {
      let s = "";
      for (let i = 0; i < n; i++) {
        const x = rnd(i + 5 + seed) * 390,
          y = y0 + rnd(i + 55 + seed) * (y1 - y0),
          r = 2.6 + rnd(i) * 2.6,
          c = cols[i % cols.length];
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.38).toFixed(1)}" fill="#ffd23f"/>`;
      }
      return s;
    };
    const birds = (pts) =>
      `<g stroke="#46567f" stroke-width="2.400" fill="none" stroke-linecap="round" opacity=".75" class="drift2">${pts.map((p) => `<path d="M${p[0]} ${p[1]}q${6 * p[2]} ${-6 * p[2]} ${12 * p[2]} 0q${6 * p[2]} ${-6 * p[2]} ${12 * p[2]} 0"/>`).join("")}</g>`;
    const bokeh = (n, seed, c, ymax = 440) => {
      let s = "";
      for (let i = 0; i < n; i++)
        s += `<circle class="bk" style="animation-delay:${(rnd(i + seed) * 6).toFixed(1)}s" cx="${(rnd(i + seed) * 390).toFixed(0)}" cy="${(40 + rnd(i + seed + 9) * ymax).toFixed(0)}" r="${(3 + rnd(i + seed + 4) * 9).toFixed(1)}" fill="${c}"/>`;
      return s;
    };
    const flies = (n, seed) => {
      let s = "";
      for (let i = 0; i < n; i++)
        s += `<circle class="ff" style="animation-delay:${(rnd(i + seed) * 5).toFixed(1)}s" cx="${(20 + rnd(i + seed) * 350).toFixed(0)}" cy="${(180 + rnd(i + seed + 8) * 290).toFixed(0)}" r="${(1.8 + rnd(i + seed + 2) * 2.2).toFixed(1)}" fill="#fff6a8"/>`;
      return s;
    };
    let b = "";

    if (kind === "sunset") {
      const sky = lg("s", [
        [0, "#3f9fe8"],
        [0.36, "#86cdf5"],
        [0.6, "#ffe7ad"],
        [0.78, "#ffc47e"],
        [1, "#ff9f70"],
      ]);
      const glow = rg("g", [
        [0, "#fffbe6", 1],
        [0.35, "#ffe9a8", 0.65],
        [1, "#ffd27a", 0],
      ]);
      const m1 = lg("m1", [
          [0, "#c5c8f2"],
          [1, "#e6dff5"],
        ]),
        m2 = lg("m2", [
          [0, "#8f94dc"],
          [1, "#b6b3ea"],
        ]);
      const h1 = lg("h1", [
          [0, "#c4ec8e"],
          [1, "#9edd62"],
        ]),
        h2 = lg("h2", [
          [0, "#8ad64f"],
          [1, "#5fbf3d"],
        ]),
        h3 = lg("h3", [
          [0, "#6ccb43"],
          [1, "#3f9a30"],
        ]);
      const haze = lg("hz", [
        [0, "#fff2c8", 0],
        [1, "#fff2c8", 0.7],
      ]);
      let rays = "";
      for (let a = -75; a <= -15; a += 12)
        rays += `<path d="M195 372L${195 + 700 * Math.cos((a * Math.PI) / 180)} ${372 + 700 * Math.sin((a * Math.PI) / 180)}L${195 + 700 * Math.cos(((a + 5) * Math.PI) / 180)} ${372 + 700 * Math.sin(((a + 5) * Math.PI) / 180)}Z" fill="#fff" opacity=".16"/>`;
      b =
        `<rect width="390" height="560" fill="${sky}"/>${rays}<circle cx="195" cy="372" r="210" fill="${glow}"/><circle cx="195" cy="372" r="46" fill="#fffdf0"/>` +
        bokeh(10, 3, "#fff", 300) +
        birds([
          [70, 120, 1],
          [96, 100, 0.8],
          [300, 150, 0.9],
        ]) +
        cloudP(70, 118, 1.15, "#ffe0bf") +
        cloudP(322, 92, 0.95, "#ffe0bf") +
        cloudP(250, 190, 0.7, "#ffd9ad", 0.85, "drift2") +
        cloudP(40, 230, 0.6, "#ffd9ad", 0.75, "drift2") +
        `<path d="M0 402L44 346 80 380 140 304 206 380 262 328 322 384 390 340V480H0Z" fill="${m1}"/><path d="M140 304l-17 24 11-5 7 12 9-10 12 8z" fill="#fff" opacity=".9"/><path d="M262 328l-12 16 8-3 5 8 7-7z" fill="#fff" opacity=".8"/>` +
        `<path d="M0 430L70 366 132 420 214 352 300 424 390 388V490H0Z" fill="${m2}"/>` +
        `<rect y="380" width="390" height="120" fill="${haze}"/>` +
        `<path d="M0 450Q80 410 170 440T330 428T390 436V540H0Z" fill="${h1}"/>` +
        `<g opacity=".85">${pine(36, 448, 40, "#3d9a58", "#6dc47f")}${pine(62, 452, 30, "#3d9a58", "#6dc47f")}${pine(334, 440, 44, "#3d9a58", "#6dc47f")}${pine(360, 446, 32, "#3d9a58", "#6dc47f")}</g>` +
        `<path d="M0 478Q90 440 190 470T390 452V560H0Z" fill="${h2}"/><path d="M0 478Q90 440 190 470T390 452" fill="none" stroke="#c6f08a" stroke-width="3" opacity=".7"/>` +
        tree(48, 454, 22, "#3fae4a", "#7bd470") +
        tree(344, 444, 26, "#3fae4a", "#7bd470") +
        `<path d="M0 512Q110 478 240 506T390 492V560H0Z" fill="${h3}"/><path d="M0 512Q110 478 240 506T390 492" fill="none" stroke="#a6e66e" stroke-width="3" opacity=".7"/>` +
        blades(500, 556, 46, "#2f8f2c") +
        blades(486, 520, 22, "#7fd24f", 40) +
        blooms(494, 552, 26, ["#fff", "#ffd23f", "#ff9ac2", "#fff"]);
    } else if (kind === "city") {
      const dusk = opt.dusk;
      const sky = dusk
        ? lg("s", [
            [0, "#2a5fc0"],
            [0.5, "#6fa8ec"],
            [1, "#d6e9fb"],
          ])
        : lg("s", [
            [0, "#4fb0f4"],
            [0.5, "#a9dcfb"],
            [1, "#f1faff"],
          ]);
      const bl = (x, w, h, c, wc, op = 1) => {
        let wnd = "";
        for (let yy = 430 - h + 12; yy < 420; yy += 17)
          for (let xx = x + 7; xx < x + w - 8; xx += 13)
            wnd += `<rect x="${xx}" y="${yy}" width="6" height="8" rx="1" fill="${wc}"/>`;
        return `<g opacity="${op}"><rect x="${x}" y="${430 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${430 - h}" width="${w}" height="5" fill="#fff" opacity=".18"/>${wnd}</g>`;
      };
      b =
        `<rect width="390" height="560" fill="${sky}"/>` +
        `<circle cx="300" cy="118" r="70" fill="${rg("g", [
          [0, "#fffbe6", 0.9],
          [1, "#fff3b0", 0],
        ])}"/><circle cx="300" cy="118" r="34" fill="#fffbe6"/>` +
        bokeh(8, 11, "#fff", 260) +
        birds([
          [60, 150, 1],
          [88, 130, 0.8],
        ]) +
        cloudP(70, 128, 1.1) +
        cloudP(240, 214, 0.8, "#dcebfa", 0.9, "drift2") +
        cloudP(344, 290, 0.65, "#dcebfa", 0.8) +
        bl(0, 56, 150, "#b3cdea", "#e4f0fb", 0.9) +
        bl(52, 40, 190, "#a8c4e6", "#e4f0fb", 0.9) +
        bl(90, 58, 140, "#b3cdea", "#e4f0fb", 0.9) +
        bl(150, 44, 220, "#a8c4e6", "#e4f0fb", 0.9) +
        bl(194, 58, 160, "#b3cdea", "#e4f0fb", 0.9) +
        bl(250, 46, 200, "#a8c4e6", "#e4f0fb", 0.9) +
        bl(298, 54, 150, "#b3cdea", "#e4f0fb", 0.9) +
        bl(350, 50, 190, "#a8c4e6", "#e4f0fb", 0.9) +
        bl(0, 44, 110, "#5f89c4", "#ffe9a0") +
        bl(40, 38, 170, "#4f7bb8", "#ffe9a0") +
        bl(76, 50, 100, "#5f89c4", "#ffe9a0") +
        bl(122, 40, 200, "#456fae", "#ffe9a0") +
        bl(238, 46, 130, "#5f89c4", "#ffe9a0") +
        bl(280, 40, 190, "#4f7bb8", "#ffe9a0") +
        bl(322, 68, 120, "#5f89c4", "#ffe9a0") +
        `<path d="M0 456Q100 426 200 450T390 436V560H0Z" fill="${lg("p1", [
          [0, "#9de066"],
          [1, "#6ccb43"],
        ])}"/>` +
        tree(40, 440, 24, "#3fae4a", "#7bd470") +
        tree(352, 436, 28, "#3fae4a", "#7bd470") +
        tree(300, 450, 18, "#4fbd52", "#8de07c") +
        `<path d="M0 506Q120 476 250 502T390 490V560H0Z" fill="${lg("p2", [
          [0, "#62c63f"],
          [1, "#3f9a30"],
        ])}"/>` +
        blades(496, 556, 44, "#2f8f2c") +
        blooms(496, 552, 22, ["#fff", "#ffd23f", "#ff9ac2"]);
    } else if (kind === "jungle") {
      const sky = lg("s", [
        [0, "#62cfd8"],
        [0.45, "#cdf3d2"],
        [1, "#e9fbc8"],
      ]);
      const shaft = (x, w) =>
        `<path d="M${x} 0L${x + w} 0L${x + w * 2.2 - 40} 480L${x + 30} 480Z" fill="#fff" opacity=".16"/>`;
      const leaf = (x, y, s, rot, c1, c2) =>
        `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C40 -30 110 -20 130 20C100 50 40 50 0 0Z" fill="${c1}"/><path d="M0 0C40 -30 110 -20 130 20" fill="none" stroke="${c2}" stroke-width="3"/><path d="M12 0L120 20M30 -10L60 28M60 -16L88 22M88 -12L110 14" stroke="${c2}" stroke-width="2.200" opacity=".6"/></g>`;
      b =
        `<rect width="390" height="560" fill="${sky}"/>${shaft(40, 50)}${shaft(150, 40)}${shaft(260, 60)}` +
        `<g opacity=".5">${tree(40, 240, 56, "#6fc58f", "#a6e6b8")}${tree(180, 220, 60, "#6fc58f", "#a6e6b8")}${tree(330, 244, 58, "#6fc58f", "#a6e6b8")}</g>` +
        `<path d="M0 420Q90 372 190 410T390 392V500H0Z" fill="${lg("j1", [
          [0, "#58c27a"],
          [1, "#33a35d"],
        ])}"/>` +
        `<g opacity=".9">${tree(96, 300, 44, "#2f9e5b", "#6cd08a")}${tree(290, 290, 48, "#2f9e5b", "#6cd08a")}</g>` +
        `<path d="M124 0Q92 84 132 156M268 0Q300 78 262 148M52 0Q34 60 58 110" stroke="#1d7d44" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#2f9e5b"><ellipse cx="132" cy="158" rx="9" ry="15"/><ellipse cx="262" cy="150" rx="9" ry="15"/><ellipse cx="58" cy="112" rx="8" ry="13"/></g>` +
        leaf(-10, 70, 1.1, 20, "#1f8a47", "#0f5f2e") +
        leaf(400, 52, 1.2, 160, "#1f8a47", "#0f5f2e") +
        leaf(-14, 250, 1, -8, "#2aa056", "#157a3c") +
        leaf(404, 230, 1, 188, "#2aa056", "#157a3c") +
        `<path d="M0 470Q100 436 200 462T390 446V560H0Z" fill="${lg("j2", [
          [0, "#78d24c"],
          [1, "#52b83a"],
        ])}"/>` +
        `<path d="M0 514Q120 484 250 510T390 496V560H0Z" fill="${lg("j3", [
          [0, "#4cb43a"],
          [1, "#2f8f30"],
        ])}"/>` +
        leaf(-20, 548, 1.1, -70, "#1f8a47", "#0f5f2e") +
        leaf(410, 548, 1.1, 250, "#1f8a47", "#0f5f2e") +
        blades(500, 556, 40, "#256f2a") +
        blooms(500, 552, 16, ["#ff8fb1", "#ffd23f", "#fff"]) +
        flies(14, 21);
    } else {
      /* golden */
      const sky = lg("s", [
        [0, "#ffc96b"],
        [0.5, "#ffeeb6"],
        [1, "#fff9e4"],
      ]);
      let rays = "";
      for (let a = 0; a < 360; a += 20)
        rays += `<path d="M195 330L${195 + 700 * Math.cos((a * Math.PI) / 180)} ${330 + 700 * Math.sin((a * Math.PI) / 180)}L${195 + 700 * Math.cos(((a + 9) * Math.PI) / 180)} ${330 + 700 * Math.sin(((a + 9) * Math.PI) / 180)}Z" fill="#fff" opacity=".28"/>`;
      const spark = (x, y, s) =>
        `<path class="tw" d="M${x} ${y - 9 * s}l${2.6 * s} ${6.4 * s} ${6.4 * s} ${2.6 * s}-${6.4 * s} ${2.6 * s}-${2.6 * s} ${6.4 * s}-${2.6 * s}-${6.4 * s}-${6.4 * s}-${2.6 * s} ${6.4 * s}-${2.6 * s}z" fill="#fff" stroke="#ffc928" stroke-width="1.400"/>`;
      b =
        `<rect width="390" height="560" fill="${sky}"/><g class="spin">${rays}</g><circle cx="195" cy="330" r="170" fill="${rg(
          "g",
          [
            [0, "#fffbe6", 1],
            [0.5, "#ffeaa0", 0.6],
            [1, "#ffd27a", 0],
          ],
        )}"/><circle cx="195" cy="330" r="52" fill="#fffdf0"/>` +
        bokeh(10, 5, "#fff", 300) +
        cloudP(70, 108, 1.15, "#ffe9bd") +
        cloudP(322, 150, 0.95, "#ffe9bd") +
        cloudP(250, 70, 0.7, "#ffe9bd", 0.85, "drift2") +
        spark(58, 220, 1.2) +
        spark(334, 250, 1) +
        spark(120, 150, 0.8) +
        spark(290, 110, 0.9) +
        `<path d="M0 424Q100 384 200 414T390 398V520H0Z" fill="${lg("g1", [
          [0, "#bdea8a"],
          [1, "#93dd5c"],
        ])}"/>` +
        `<path d="M0 470Q100 438 200 464T390 448V560H0Z" fill="${lg("g2", [
          [0, "#8ad64f"],
          [1, "#62c03c"],
        ])}"/>` +
        `<path d="M150 560Q184 500 190 458L202 458Q212 500 262 560Z" fill="#e4b04a"/><path d="M168 560Q190 506 194 462L200 462Q206 506 236 560Z" fill="#d93b3b"/><path d="M178 560Q192 510 195 464L198 464Q202 510 222 560Z" fill="#ff6a5a" opacity=".7"/>` +
        tree(46, 444, 24, "#45b04a", "#86dd78") +
        tree(346, 440, 28, "#45b04a", "#86dd78") +
        `<path d="M0 522Q120 492 250 518T390 504V560H0Z" fill="${lg("g3", [
          [0, "#62c63f"],
          [1, "#3f9a30"],
        ])}"/>` +
        blades(508, 556, 36, "#2f8f2c") +
        blooms(504, 554, 22, ["#fff", "#ff9ac2", "#ffd23f"]);
    }
    return `<svg class="bg" viewBox="0 0 390 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs.join("")}</defs>${b}</svg>`;
  }

  /* =====================================================================
   VUES
   ===================================================================== */
  /* La troupe: les anciens rangs viennent se ranger autour de ton monke. */
  function troupe(ri) {
    const n = ri >= 14 ? 4 : ri >= 10 ? 3 : ri >= 6 ? 2 : ri >= 3 ? 1 : 0;
    const slots = [
      { l: "1%", h: 30, d: 0.4 },
      { r: "1%", h: 30, d: 1.1 },
      { l: "17%", h: 22, d: 0.8 },
      { r: "17%", h: 22, d: 1.6 },
    ];
    let out = "";
    for (let k = 0; k < n; k++) {
      const sl = slots[k],
        idx = Math.max(0, ri - 2 - k * 2);
      out += `<div class="friend" style="${sl.l ? "left:" + sl.l : "right:" + sl.r};height:${sl.h}%;animation-delay:${sl.d}s" aria-hidden="true">${monkeFor(idx, { cls: "bob", label: RANKS[idx].name })}</div>`;
    }
    return out;
  }

  function home() {
    const el0 = elapsed(),
      ri = rankIdx(el0),
      rk = RANKS[ri];
    const best = bestMs();
    const sub = "";
    const pledged = S.pledgeDay === dayKey(Date.now());
    return `<section class="home">
    <div class="scene hs" data-scene="${rk.scene}">
      ${scene(rk.scene)}
      ${troupe(ri)}
      <div class="topbar">
        <span class="spacer"></span>
        <div class="brand">${APP_NAME}</div>
        <button class="iconbtn" data-act="settings" aria-label="Réglages">${I.gear}</button>
      </div>
      <div class="bubble" id="bubble"></div>
      <div class="mascot-wrap" data-act="poke">${monkeFor(ri, { cls: "bob", label: rk.name })}</div>
      <div class="rankname">${rk.name}</div>
      <div class="timerbar"><span class="t" data-timer>${clockText(el0)}</span><button class="help" data-act="helpme">Aide-moi</button></div>
    </div>
    <div class="urge">
      <h3>Quand l’envie frappe</h3><p>${sub}</p>
      <div class="actions">
        <button class="action ${pledged ? "done" : ""}" data-act="pledge"><span class="c">${pledged ? I.check : I.hand}</span>Promesse</button>
        <button class="action" data-act="breathe"><span class="c">${I.lotus}</span>Respire</button>
        <button class="action" data-act="why"><span class="c">${I.heart}</span>Pourquoi</button>
        <button class="action" data-act="relapse"><span class="c">${I.undo}</span>J’ai rechuté</button>
      </div>
    </div>
  </section>`;
  }

  function nextInfo(el0, ri) {
    const nx = RANKS[ri + 1];
    if (!nx)
      return {
        title: "Rang maximum atteint",
        small: "Tu es une légende. Continue.",
        pct: 100,
        idx: ri,
      };
    const left = nx.d * DAY - el0,
      from = RANKS[ri].d * DAY;
    const p = parts(left);
    const small =
      (p.d > 0 ? `${p.d}j ${p.h}h` : plural(p.h, "heure", "heures")) +
      " restantes";
    return {
      title:
        ri === 0 ? "Prochain : tes premières 24 h" : `Prochain : ${nx.name}`,
      small,
      pct: Math.min(
        100,
        Math.max(2, ((el0 - from) / (nx.d * DAY - from)) * 100),
      ),
      idx: ri + 1,
    };
  }

  function monthCard() {
    const y = R.calY,
      mo = R.calM,
      rel = new Set(S.relapses);
    const first = new Date(y, mo, 1),
      n = new Date(y, mo + 1, 0).getDate();
    let cells = WD.map((w) => `<div class="w">${w}</div>`).join("");
    for (let i = 0; i < mondayOffset(first); i++)
      cells += '<div class="d empty"></div>';
    for (let d = 1; d <= n; d++) {
      const st = dayStatus(new Date(y, mo, d).getTime(), rel);
      cells += `<div class="d ${st === "none" ? "" : st}">${d}</div>`;
    }
    return `<div class="sheetcard">
    <div class="calhead"><div class="m">${I.cal}${cap1(MONTHS[mo])} ${y}</div>
      <div class="nav"><button data-act="calPrev" aria-label="Mois précédent">‹</button><button data-act="calNext" aria-label="Mois suivant">›</button><button class="year" data-act="push:year">Année <span>›</span></button></div></div>
    <div class="calgrid">${cells}</div></div>`;
  }

  function stats() {
    const el0 = elapsed(),
      ri = rankIdx(el0),
      nx = nextInfo(el0, ri);
    const hrs = Math.floor(el0 / HOUR),
      big = el0 < DAY ? hrs : Math.floor(el0 / DAY);
    const unit =
      el0 < DAY
        ? hrs > 1
          ? "heures de liberté"
          : "heure de liberté"
        : big > 1
          ? "jours de liberté"
          : "jour de liberté";
    const best = bestMs();
    const sub = S.history.length
      ? el0 >= best && el0 > 0
        ? "Nouveau record !"
        : "Série en cours"
      : "Ta première série";
    const bestTxt =
      best >= DAY
        ? Math.floor(best / DAY) + "j"
        : Math.floor(best / HOUR) + "h";
    return `<div class="scroll"><div class="page">
    <div class="scene hero">${scene("city", { dusk: 1 })}
      <div class="mascot-wrap">${monkeFor(ri, { cls: "bob" })}</div>
      <div class="figures"><div class="big">${I.heartFill}<span>${big}</span></div><div class="unit">${unit}</div><div class="sub">${sub}</div></div>
    </div>
    <div class="sheetcard" style="margin-top:-14px;z-index:2">
      <div class="since">${I.flag}Libre depuis le ${fmtDate(S.streakStart)}</div>
      <div class="next"><div><h4>${nx.title}</h4><small>${nx.small}</small></div><div class="avatar">${monkeFor(Math.min(nx.idx, RANKS.length - 1), { vb: "62 26 116 116" })}</div></div>
      <div class="bar"><i style="width:${nx.pct}%"></i></div>
    </div>
    ${monthCard()}
    <div class="tiles">
      <div class="tile"><b>${bestTxt}</b><span>Meilleure série</span></div>
      <div class="tile"><b>${cleanDays()}</b><span>Jours propres</span></div>
      <div class="tile"><b>${S.relapses.length}</b><span>Rechutes</span></div>
    </div>
    <div class="rows">
      <button class="row" data-act="push:ninety"><span class="ic">${I.grid}</span><span><b>Plan de 90 jours</b><small>Jour ${Math.min(90, Math.floor(el0 / DAY) + 1)} sur 90</small></span>${I.chev}</button>
      <button class="row" data-act="push:ranks"><span class="ic">${I.trophy}</span><span><b>Ma collection de Jean</b><small>${RANKS[ri].name} · ${ri + 1} sur ${RANKS.length}</small></span>${I.chev}</button>
      <button class="row" data-act="push:year"><span class="ic">${I.cal}</span><span><b>Calendrier annuel</b><small>Chaque jour propre, d’un coup d’œil</small></span>${I.chev}</button>
      <button class="row" data-act="why"><span class="ic">${I.heart}</span><span><b>Mon pourquoi</b><small>${S.why ? esc(S.why.slice(0, 38)) + (S.why.length > 38 ? "…" : "") : "Écris ta raison"}</small></span>${I.chev}</button>
    </div>
  </div></div>`;
  }

  function pushed(name) {
    const back = `<button class="iconbtn" data-act="back" aria-label="Retour">${I.back}</button>`;
    if (name === "year") {
      const cur = new Date().getFullYear(),
        firstY = S.firstStart ? new Date(S.firstStart).getFullYear() : cur;
      if (!R.yearSel) R.yearSel = cur;
      const from = Math.min(cur - 4, firstY),
        years = [];
      for (let y = from; y <= cur; y++) years.push(y);
      const rel = new Set(S.relapses);
      const tabs = years
        .map(
          (y) =>
            `<button class="${y === R.yearSel ? "on" : ""}" data-act="year" data-y="${y}">${y}</button>`,
        )
        .join("");
      const y = R.yearSel;
      const months = MONTHS.map((mn, mo) => {
        const first = new Date(y, mo, 1),
          n = new Date(y, mo + 1, 0).getDate();
        let c = WD.map((w) => `<span class="w">${w}</span>`).join("");
        for (let i = 0; i < mondayOffset(first); i++) c += '<i class="n"></i>';
        for (let d = 1; d <= n; d++) {
          const st = dayStatus(new Date(y, mo, d).getTime(), rel);
          c += `<i class="${st === "clean" ? "c" : st === "relapse" ? "r" : st === "today" ? "t" : ""}"></i>`;
        }
        return `<div><div class="mname">${mn.slice(0, 4).toUpperCase()}${mn.length > 4 ? "." : ""}</div><div class="mgrid">${c}</div></div>`;
      }).join("");
      let cn = 0,
        rn = 0;
      for (let mo = 0; mo < 12; mo++)
        for (let d = 1; d <= new Date(y, mo + 1, 0).getDate(); d++) {
          const st = dayStatus(new Date(y, mo, d).getTime(), rel);
          if (st === "clean" || st === "today") cn++;
          if (st === "relapse") rn++;
        }
      return `<div class="pushed">${scene("jungle")}<div class="phead">${back}<h2>Calendrier</h2><span style="width:38px"></span></div>
      <div class="pbody"><div class="yeartabs">${tabs}</div><div class="yearcard"><div class="months">${months}</div>
      <div class="legend"><span><i style="background:#14110f"></i>Propre (${cn})</span><span><i style="background:#ef5a3c"></i>Rechute (${rn})</span><span><i style="background:#ff8a1f"></i>Aujourd’hui</span></div></div></div></div>`;
    }
    if (name === "ninety") {
      const el0 = elapsed(),
        days = Math.floor(el0 / DAY),
        done = Math.min(90, days),
        pct = Math.min(100, Math.round((el0 / DAY / 90) * 100));
      let g = "";
      for (let i = 0; i < 90; i++)
        g += `<i class="${i < done ? "f" : i === done ? "n" : ""}"></i>`;
      const bg = `<svg viewBox="0 0 340 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="n9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2240"/><stop offset=".6" stop-color="#14507a"/><stop offset="1" stop-color="#0e3b3a"/></linearGradient></defs><rect width="340" height="460" fill="url(#n9)"/><circle cx="300" cy="30" r="22" fill="#ffe9a8" opacity=".7"/><g fill="#0b2f33" opacity=".85"><circle cx="30" cy="380" r="70"/><circle cx="300" cy="400" r="80"/><circle cx="160" cy="430" r="70"/></g><g stroke="#123c40" stroke-width="5" fill="none" opacity=".8"><path d="M40 0Q20 70 60 130M300 0Q320 60 290 120"/></g></svg>`;
      return `<div class="pushed">${scene("jungle")}<div class="phead">${back}<h2>Tes 90 jours</h2><button class="iconbtn" data-act="share" aria-label="Partager">${I.share}</button></div>
      <div class="pbody"><div class="ninety">${bg}<div class="in"><div class="day">Jour ${days + 1}</div><div class="tag">${days >= 90 ? "DÉFI DE 90 JOURS · TERMINÉ" : "DÉFI DE 90 JOURS"}</div><div class="g90">${g}</div>
      <div class="foot"><span>${fmtDate(S.streakStart, { day: "numeric", month: "short", year: "numeric" })}</span><span>${pct} %</span></div></div></div>
      <div class="lands"><small>Les 90 jours s’achèvent le</small><b>${fmtDate(S.streakStart + 90 * DAY, { day: "numeric", month: "short", year: "numeric" })}</b></div></div></div>`;
    }
    /* collection */
    const el0 = elapsed(),
      ri = rankIdx(el0);
    const list = RANKS.map((k, i) => {
      const locked = i > ri;
      const dTxt =
        k.d === 0
          ? "Jour 1"
          : k.d >= 365
            ? `${String(+(k.d / 365).toFixed(1)).replace(".", ",")} ${k.d > 365 ? "ans" : "an"}`
            : plural(k.d, "jour", "jours");
      return `<div class="rank ${i === ri ? "cur" : ""}"><div class="th ${locked ? "lock" : ""}">${scene(k.scene)}<div class="mk">${monkeFor(i)}</div></div>
      <div><b>${locked ? "???" : k.name}</b><small>${dTxt} · ${locked ? "Verrouillé" : k.tag}</small></div>${i === ri ? '<span class="badge">Tu es ici</span>' : locked ? I.lock : '<span class="badge" style="background:var(--green)">✓</span>'}</div>`;
    }).join("");
    return `<div class="pushed">${scene("sunset")}<div class="phead">${back}<h2>Collection (${ri + 1}/${RANKS.length})</h2><span style="width:38px"></span></div><div class="pbody">${list}</div></div>`;
  }

  /* ---------------------------- onboarding --------------------------- */
  function onboarding() {
    const dots = (n) =>
      `<div class="dots">${[0, 1, 2].map((i) => `<i class="${i === n ? "on" : ""}"></i>`).join("")}</div>`;
    if (O.step === 0)
      return `<div class="onb">${scene("sunset")}<div class="top"><h1 class="stroke-title">Reprends le contrôle.<br>Reconstruis-toi.</h1></div>
    <div class="mid"><div class="mk">${monke({ m: 3, s: 1, cls: "bob" })}</div></div>
    <div class="panel">${dots(0)}<h2>Rencontre ton Jean</h2><p>Chaque jour propre fait évoluer ton Jean, parmi 20 versions. Surmonte les envies en un geste et suis ta série. Pas de compte, tout reste sur ton appareil.</p><button class="btn" data-act="onbNext">C’est parti</button></div></div>`;
    if (O.step === 1) {
      const ch = [
        "Concentration",
        "Confiance",
        "Énergie",
        "Relations",
        "Discipline",
        "Clarté mentale",
      ]
        .map(
          (c) =>
            `<button class="chip ${O.chips.includes(c) ? "on" : ""}" data-act="chip" data-c="${c}">${c}</button>`,
        )
        .join("");
      return `<div class="onb plain">${scene("jungle")}<div class="top"><h1 class="stroke-title" style="font-size:38px">Pourquoi<br>es-tu là ?</h1></div>
    <div class="mid"><div class="mk">${monkeFor(2, { cls: "bob" })}</div></div>
    <div class="panel">${dots(1)}<h2>Écris ton pourquoi</h2><p>Tu le reverras à chaque envie.</p><div class="chips" style="margin-top:0">${ch}</div>
    <textarea id="onbWhy" rows="3" placeholder="Je veux retrouver ma concentration, ma confiance et mon énergie…">${esc(O.why)}</textarea><div style="height:12px"></div><button class="btn" data-act="onbNext">Continuer</button></div></div>`;
    }
    return `<div class="onb plain">${scene("city")}<div class="top"><h1 class="stroke-title" style="font-size:38px">Le compteur<br>démarre ici.</h1></div>
    <div class="mid"><div class="mk">${monkeFor(0, { cls: "bob" })}</div></div>
    <div class="panel">${dots(2)}<h2>Lance ta série</h2><p>Chaque voyage commence par un bébé Jean.</p>
    <div class="toggle ${O.start === "custom" ? "on" : ""}" data-act="toggleCustom" style="padding-top:0"><span>Mon compteur a déjà commencé</span><span class="sw"></span></div>
    ${O.start === "custom" ? `<div class="field" style="margin-bottom:12px"><label for="onbDate">Début du compteur</label><input id="onbDate" type="datetime-local" value="${esc(O.custom)}" max="${localInput(Date.now())}"></div>` : ""}
    <button class="btn" data-act="onbStart">Commencer</button></div></div>`;
  }

  /* ------------------------------- feuilles -------------------------- */
  let closeCb = null;
  function openSheet(html, cb) {
    closeCb = cb || null;
    const L = $("#sheetLayer");
    L.innerHTML = `<div class="backdrop" data-act="close"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
    void L.offsetWidth;
    L.classList.add("open");
  }
  function closeSheet() {
    const L = $("#sheetLayer");
    if (!L.classList.contains("open")) return;
    L.classList.remove("open");
    if (closeCb) {
      closeCb();
      closeCb = null;
    }
    setTimeout(() => {
      if (!L.classList.contains("open")) L.innerHTML = "";
    }, 340);
  }
  function sheetPledge() {
    const done = S.pledgeDay === dayKey(Date.now());
    const ri = rankIdx(elapsed());
    openSheet(`<h2>Promesse du jour</h2><p class="lead">${done ? "Tu as déjà fait ta promesse aujourd’hui. Tiens-la." : "Rends-la officielle. Maintiens appuyé pour verrouiller ta promesse du jour."}</p>
    <div class="mini">${monkeFor(ri)}</div>
    <div class="quote">« Aujourd’hui, je choisis mon futur moi plutôt qu’un plaisir rapide. Je ne céderai pas. »</div>
    ${done ? '<button class="btn ghost" data-act="close">Fermer</button>' : '<button class="btn hold" id="holdBtn"><i></i><span>Maintiens pour promettre</span></button>'}`);
    const b = $("#holdBtn");
    if (!b) return;
    let tm = null;
    const start = (e) => {
      e.preventDefault();
      b.classList.add("holding");
      tm = setTimeout(() => {
        S.pledgeDay = dayKey(Date.now());
        save();
        closeSheet();
        render();
        toast("Promesse faite. Tiens-la.");
      }, 1200);
    };
    const stop = () => {
      clearTimeout(tm);
      b.classList.remove("holding");
    };
    b.addEventListener("pointerdown", start);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) =>
      b.addEventListener(ev, stop),
    );
  }
  function sheetWhy() {
    W.edit = !S.why;
    const draw = () => {
      $("#sheetLayer .sheet").innerHTML =
        `<div class="grab"></div><h2>Ton pourquoi</h2><p class="lead">${W.edit ? "Pourquoi fais-tu ça ?" : "Souviens-toi pourquoi tu as commencé."}</p>` +
        (W.edit
          ? `<textarea id="whyTa" rows="4" placeholder="Écris ta raison…">${esc(S.why)}</textarea><div style="height:12px"></div><button class="btn" data-act="saveWhy">Enregistrer</button>`
          : `<div class="quote">« ${esc(S.why)} »</div><div class="stack"><button class="btn" data-act="close">Je gère ça</button><button class="btn ghost small" data-act="editWhy">Modifier</button></div>`);
    };
    openSheet("");
    draw();
    W.draw = draw;
  }
  function sheetRelapse() {
    openSheet(`<h2>Sois honnête. Ce n’est pas grave.</h2><p class="lead">Tu vas perdre ta série de <b>${clockText(elapsed())}</b>, mais ton record, ton historique et ton pourquoi restent. Les rechutes arrivent. Abandonner est la seule vraie défaite.</p>
    <div class="mini">${monke({ m: 0, s: 0.9, mood: "sad" })}</div>
    <div class="stack"><button class="btn danger" data-act="doRelapse">Oui, réinitialiser ma série</button><button class="btn ghost" data-act="close">Continuer</button></div>`);
  }
  function sheetHelp() {
    const ri = rankIdx(elapsed());
    openSheet(`<h2>Une envie ?</h2><p class="lead">Elle monte puis retombe en quelques minutes. Choisis une action maintenant.</p><div class="mini">${monkeFor(ri)}</div>
    <div class="stack"><button class="btn" data-act="closeThen" data-n="breathe">Respire avec moi</button><button class="btn ghost" data-act="closeThen" data-n="why">Lire mon pourquoi</button><button class="btn ghost" data-act="closeThen" data-n="pledge">Faire ma promesse</button></div>`);
  }
  function sheetRankUp(i) {
    const k = RANKS[i];
    openSheet(`<div class="rankup"><h2>Nouveau rang !</h2><p class="lead">${esc(k.tag)}</p><div class="burst"><div class="rays"></div><div class="mk">${monkeFor(i)}</div></div>
    <h2 style="font-size:28px;color:var(--orange-d)">${k.name}</h2><button class="btn" data-act="close">C’est parti</button></div>`);
  }
  function sheetConfirm(title, lead, yesLabel, yesAct) {
    openSheet(
      `<h2>${title}</h2><p class="lead">${lead}</p><div class="stack"><button class="btn danger" data-act="${yesAct}">${yesLabel}</button><button class="btn ghost" data-act="close">Annuler</button></div>`,
    );
  }
  function sheetSettings() {
    const gh = ghCfg();
    openSheet(`<h2>Réglages</h2><p class="lead">${APP_NAME} · tout reste sur cet appareil.</p>
    <div class="toggle ${S.reminder ? "on" : ""}" data-act="toggleRem"><span>Rappel quotidien<br><small class="muted">N’affiche ni le compteur ni le sujet</small></span><span class="sw"></span></div>
    <button class="row" style="padding-left:0;padding-right:0" data-act="editWhyFromSettings"><span class="ic">${I.heart}</span><span><b>Modifier mon pourquoi</b></span>${I.chev}</button>
    <div class="ghcard"><h3>Sauvegarde GitHub</h3><p class="hint">Envoie ta progression dans ton dépôt et récupère-la sur un autre appareil. Utilise un dépôt <b>privé</b> : la sauvegarde contient ton pourquoi et tes dates de rechute. Crée un token « fine-grained » avec l’accès <b>Contents : lecture et écriture</b> sur ce seul dépôt.</p>
      <input id="ghRepo" type="text" value="${esc(gh.repo)}" placeholder="proprietaire/depot" autocomplete="off" autocapitalize="off" spellcheck="false">
      <input id="ghToken" type="password" value="${esc(gh.token)}" placeholder="Token GitHub (github_pat_…)" autocomplete="off">
      <div class="two"><button class="btn small" id="ghPushBtn" data-act="ghPush">Envoyer ↑</button><button class="btn ghost small" id="ghPullBtn" data-act="ghPull">Récupérer ↓</button></div>
      <p class="ghs ${gh.lastOk ? "ok" : ""}" id="ghStatus">${gh.last ? esc(gh.last) : "Aucune sauvegarde envoyée pour le moment."}</p></div>
    <div style="height:14px"></div><button class="btn ghost small" data-act="eraseAsk" style="color:#c13a22">Effacer toutes les données</button>`);
  }

  /* -------------------------- sauvegarde GitHub ---------------------- */
  const ghDefault = () => ({
    repo: "gregorryy/monkeyy",
    path: "sauvegarde/progression.json",
    token: "",
    last: "",
    lastOk: false,
  });
  function ghCfg() {
    try {
      return Object.assign(
        ghDefault(),
        JSON.parse(localStorage.getItem(GH_KEY) || "{}"),
      );
    } catch (e) {
      return ghDefault();
    }
  }
  function ghStore(c) {
    try {
      localStorage.setItem(GH_KEY, JSON.stringify(c));
    } catch (e) {}
  }
  const b64enc = (s) => {
    const b = new TextEncoder().encode(s);
    let t = "";
    b.forEach((x) => (t += String.fromCharCode(x)));
    return btoa(t);
  };
  const b64dec = (s) =>
    new TextDecoder().decode(
      Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0)),
    );
  function ghStatus(txt, kind) {
    const e = $("#ghStatus");
    if (e) {
      e.textContent = txt;
      e.className = "ghs " + (kind || "");
    }
  }
  function ghReadForm() {
    const c = ghCfg(),
      r = $("#ghRepo"),
      t = $("#ghToken");
    if (r)
      c.repo = r.value
        .trim()
        .replace(/^https?:\/\/github\.com\//, "")
        .replace(/\.git$/, "")
        .replace(/\/$/, "");
    if (t) c.token = t.value.trim();
    ghStore(c);
    return c;
  }
  async function ghApi(c, method, body) {
    if (!c.token) throw new Error("Ajoute d’abord ton token GitHub.");
    if (!/^[\w.-]+\/[\w.-]+$/.test(c.repo))
      throw new Error("Dépôt invalide (format : proprietaire/depot).");
    const url = `https://api.github.com/repos/${c.repo}/contents/${c.path}`;
    const r = await fetch(url, {
      method,
      headers: {
        Authorization: "Bearer " + c.token,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 404 && method === "GET") return null;
    if (!r.ok) {
      let m = "";
      try {
        m = (await r.json()).message;
      } catch (e) {}
      throw new Error(`GitHub ${r.status}${m ? " : " + m : ""}`);
    }
    return r.json();
  }
  let ghBusy = false;
  async function ghPush() {
    if (ghBusy) return;
    if (!S.started) {
      toast("Rien à sauvegarder pour le moment");
      return;
    }
    const c = ghReadForm();
    ghBusy = true;
    ghStatus("Envoi en cours…");
    try {
      const cur = await ghApi(c, "GET");
      const payload = {
        app: "monke-reset",
        version: 1,
        savedAt: Date.now(),
        state: S,
      };
      await ghApi(
        c,
        "PUT",
        Object.assign(
          {
            message: `Sauvegarde ${new Date().toLocaleString("fr-FR")}`,
            content: b64enc(JSON.stringify(payload, null, 2)),
          },
          cur && cur.sha ? { sha: cur.sha } : {},
        ),
      );
      c.last = `Envoyé le ${new Date().toLocaleString("fr-FR")}`;
      c.lastOk = true;
      ghStore(c);
      ghStatus(c.last, "ok");
      toast("Progression envoyée sur GitHub");
    } catch (e) {
      ghStatus(e.message, "err");
    } finally {
      ghBusy = false;
    }
  }
  let pendingPull = null;
  async function ghPull() {
    if (ghBusy) return;
    const c = ghReadForm();
    ghBusy = true;
    ghStatus("Récupération en cours…");
    try {
      const f = await ghApi(c, "GET");
      if (!f) throw new Error("Aucune sauvegarde trouvée dans ce dépôt.");
      const p = JSON.parse(b64dec(f.content));
      if (!p || p.app !== "monke-reset" || !p.state)
        throw new Error("Fichier de sauvegarde invalide.");
      pendingPull = p;
      const st = p.state,
        ms = st.streakStart ? Date.now() - st.streakStart : 0;
      sheetConfirm(
        "Récupérer cette sauvegarde ?",
        `Sauvegarde du <b>${new Date(p.savedAt).toLocaleString("fr-FR")}</b> : série de <b>${clockText(ms)}</b>, ${plural((st.relapses || []).length, "rechute", "rechutes")}. Elle remplacera la progression actuelle de cet appareil.`,
        "Remplacer ma progression",
        "ghApply",
      );
    } catch (e) {
      ghStatus(e.message, "err");
    } finally {
      ghBusy = false;
    }
  }
  function ghApply() {
    if (!pendingPull) return;
    S = Object.assign(defState(), pendingPull.state);
    pendingPull = null;
    save();
    const d = new Date();
    R.calY = d.getFullYear();
    R.calM = d.getMonth();
    R.yearSel = d.getFullYear();
    R.stack = [];
    R.tab = "home";
    const c = ghCfg();
    c.last = `Récupéré le ${new Date().toLocaleString("fr-FR")}`;
    c.lastOk = true;
    ghStore(c);
    closeSheet();
    render();
    toast("Progression restaurée");
  }

  /* -------------------------------- respiration ---------------------- */
  let BR = null;
  function startBreathe() {
    const ph = $("#app");
    let ov = $("#overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "overlay";
      ph.appendChild(ov);
    }
    ov.innerHTML = `<button class="iconbtn x" data-act="stopBreathe" aria-label="Fermer">${I.x}</button>
    <div class="orb"><div class="ring" id="ring"></div><div class="mk">${monke({ m: 0, s: 1, vb: "40 14 160 150" })}</div></div>
    <div class="phase" id="phase">Prépare-toi</div><div class="count" id="bcount">4 cycles · inspire 4 · retiens 3 · expire 6</div>`;
    ov.classList.add("show");
    const steps = [];
    for (let r = 1; r <= 4; r++)
      steps.push(
        ["Inspire", 4, 1, r],
        ["Retiens", 3, 1, r],
        ["Expire", 6, 0.55, r],
      );
    BR = { t: [], on: true };
    let i = 0;
    const run = () => {
      if (!BR || !BR.on) return;
      if (i >= steps.length) {
        $("#phase").textContent = "Bien joué";
        $("#bcount").innerHTML =
          '<button class="btn small" style="margin-top:10px;width:auto;padding:10px 28px" data-act="finishBreathe">Terminé</button>';
        return;
      }
      const [txt, secs, sc, r] = steps[i++],
        ring = $("#ring");
      if (!ring) return;
      $("#phase").textContent = txt;
      $("#bcount").textContent = `Cycle ${r} sur 4`;
      ring.style.transition =
        txt === "Retiens" ? "none" : `transform ${secs}s ease-in-out`;
      ring.style.transform = `scale(${sc})`;
      BR.t.push(setTimeout(run, secs * 1000));
    };
    BR.t.push(setTimeout(run, 900));
  }
  function stopBreathe(done) {
    if (BR) {
      BR.on = false;
      BR.t.forEach(clearTimeout);
      BR = null;
    }
    const ov = $("#overlay");
    if (ov) ov.classList.remove("show");
    if (done) toast("Calme retrouvé.");
  }

  /* -------------------------------- toast ---------------------------- */
  let toastT = null;
  function toast(t) {
    const e = $("#toast");
    e.textContent = t;
    e.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => e.classList.remove("show"), 2600);
  }

  /* =====================================================================
   RENDU + ACTIONS
   ===================================================================== */
  function render() {
    const screen = $("#screen"),
      bar = $("#tabbar");
    if (!S.started) {
      screen.className = "noTab";
      bar.classList.add("hide");
      screen.innerHTML = onboarding();
      return;
    }
    const top = R.stack[R.stack.length - 1];
    bar.classList.toggle("hide", !!top);
    screen.classList.toggle("noTab", !!top);
    const sc = screen.querySelector(".scroll");
    const keep = sc ? sc.scrollTop : 0;
    screen.innerHTML = top ? pushed(top) : R.tab === "home" ? home() : stats();
    const n = screen.querySelector(".scroll");
    if (n && !top) n.scrollTop = keep;
    bar.innerHTML = `<button class="tab ${R.tab === "home" ? "on" : ""}" data-act="tab" data-t="home">${I.home}Accueil</button><button class="tab ${R.tab === "stats" ? "on" : ""}" data-act="tab" data-t="stats">${I.chart}Stats</button>`;
  }

  const QUOTES = [
    "Ouh ouh !",
    "Un jour à la fois.",
    "Protège la série.",
    "Les bananes battent les envies.",
    "Je crois en toi.",
    "Reste fort, Jean.",
    "Ton futur toi te remercie.",
  ];
  let qi = 0;

  function startStreak(ts) {
    S.started = true;
    S.firstStart = ts;
    S.streakStart = ts;
    S.relapses = [];
    S.history = [];
    S.pledgeDay = "";
    S.lastRank = rankIdx(Date.now() - ts);
    const d = new Date();
    R.calY = d.getFullYear();
    R.calM = d.getMonth();
    R.yearSel = d.getFullYear();
    R.tab = "home";
    R.stack = [];
    save();
    render();
  }
  function act(a, e0) {
    const ds = e0.dataset;
    if (a.startsWith("push:")) {
      R.stack.push(a.slice(5));
      render();
      return;
    }
    switch (a) {
      case "tab":
        R.tab = ds.t;
        R.stack = [];
        render();
        break;
      case "back":
        R.stack.pop();
        render();
        break;
      case "close":
        closeSheet();
        break;
      case "settings":
        sheetSettings();
        break;
      case "pledge":
        sheetPledge();
        break;
      case "why":
        sheetWhy();
        break;
      case "editWhy":
        W.edit = true;
        W.draw();
        break;
      case "saveWhy": {
        const v = ($("#whyTa").value || "").trim();
        S.why = v;
        save();
        W.edit = !v;
        W.draw();
        if (v) {
          closeSheet();
          render();
          toast("Enregistré");
        }
        break;
      }
      case "editWhyFromSettings":
        closeSheet();
        setTimeout(() => {
          sheetWhy();
          W.edit = true;
          W.draw();
        }, 360);
        break;
      case "relapse":
        sheetRelapse();
        break;
      case "doRelapse": {
        S.history.push(elapsed());
        const k = dayKey(Date.now());
        if (!S.relapses.includes(k)) S.relapses.push(k);
        S.streakStart = Date.now();
        S.lastRank = 0;
        save();
        closeSheet();
        render();
        toast("Retour au jour 1, Jean. C’est reparti.");
        break;
      }
      case "breathe":
        startBreathe();
        break;
      case "stopBreathe":
        stopBreathe(false);
        break;
      case "finishBreathe":
        stopBreathe(true);
        break;
      case "helpme":
        sheetHelp();
        break;
      case "poke": {
        const b = $("#bubble");
        if (!b) break;
        b.textContent = QUOTES[qi++ % QUOTES.length];
        b.classList.add("show");
        clearTimeout(b._t);
        b._t = setTimeout(() => b.classList.remove("show"), 1800);
        break;
      }
      case "calPrev":
        R.calM--;
        if (R.calM < 0) {
          R.calM = 11;
          R.calY--;
        }
        render();
        break;
      case "calNext":
        R.calM++;
        if (R.calM > 11) {
          R.calM = 0;
          R.calY++;
        }
        render();
        break;
      case "year":
        R.yearSel = +ds.y;
        render();
        break;
      case "share": {
        const d = Math.floor(elapsed() / DAY) + 1,
          txt = `Jour ${d} de mon défi de 90 jours avec ${APP_NAME}.`;
        if (navigator.share) navigator.share({ text: txt }).catch(() => {});
        else if (navigator.clipboard)
          navigator.clipboard
            .writeText(txt)
            .then(() => toast("Copié dans le presse-papiers"));
        break;
      }
      case "toggleRem":
        S.reminder = !S.reminder;
        save();
        e0.classList.toggle("on", S.reminder);
        break;
      case "eraseAsk":
        sheetConfirm(
          "Tout effacer ?",
          "Ta série, ton historique et ton pourquoi seront supprimés de cet appareil. Une sauvegarde GitHub existante n’est pas touchée.",
          "Oui, tout effacer",
          "eraseDo",
        );
        break;
      case "eraseDo":
        try {
          localStorage.removeItem(KEY);
        } catch (e) {}
        S = defState();
        O.step = 0;
        O.why = "";
        O.chips = [];
        O.start = "custom";
        O.custom = START_DEFAULT;
        closeSheet();
        R.stack = [];
        R.tab = "home";
        render();
        break;
      case "ghPush":
        ghPush();
        break;
      case "ghPull":
        ghPull();
        break;
      case "ghApply":
        ghApply();
        break;
      /* onboarding */
      case "onbNext": {
        const t = $("#onbWhy");
        if (t) O.why = t.value;
        O.step++;
        render();
        break;
      }
      case "chip": {
        const c = ds.c,
          i = O.chips.indexOf(c);
        i < 0 ? O.chips.push(c) : O.chips.splice(i, 1);
        const t = $("#onbWhy");
        if (t) O.why = t.value;
        if (!O.why.trim() && O.chips.length)
          O.why =
            "Je veux retrouver : " + O.chips.join(", ").toLowerCase() + ".";
        render();
        break;
      }
      case "toggleCustom": {
        O.start = O.start === "custom" ? "now" : "custom";
        if (O.start === "custom" && !O.custom) O.custom = START_DEFAULT;
        render();
        break;
      }
      case "onbStart": {
        let ts = Date.now();
        if (O.start === "custom") {
          const inp = $("#onbDate");
          const t = inp && inp.value ? new Date(inp.value).getTime() : NaN;
          if (!isNaN(t) && t <= Date.now()) ts = t;
        }
        S.why = O.why.trim();
        startStreak(ts);
        toast("Le compteur est lancé. C’est parti, Jean !");
        break;
      }
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    if (t.dataset.act === "closeThen") {
      const n = t.dataset.n;
      closeSheet();
      setTimeout(() => act(n, t), 360);
      return;
    }
    act(t.dataset.act, t);
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "onbWhy") O.why = e.target.value;
    if (e.target.id === "onbDate") O.custom = e.target.value;
  });

  /* ------------------------------ temps réel ------------------------- */
  let tickN = 0;
  function tick() {
    if (!S.started) return;
    tickN++;
    const e = elapsed();
    document
      .querySelectorAll("[data-timer]")
      .forEach((n) => (n.textContent = clockText(e)));
    const rk = rankIdx(e);
    if (rk > S.lastRank) {
      S.lastRank = rk;
      save();
      render();
      sheetRankUp(rk);
      return;
    }
    const sheetOpen = $("#sheetLayer").classList.contains("open");
    if (tickN % 30 === 0 && !sheetOpen && R.tab === "stats" && !R.stack.length)
      render();
  }
  setInterval(tick, 1000);

  /* -------------------------------- démarrage ------------------------ */
  const nowD = new Date();
  R.calY = nowD.getFullYear();
  R.calM = nowD.getMonth();
  R.yearSel = nowD.getFullYear();
  render();
})();
