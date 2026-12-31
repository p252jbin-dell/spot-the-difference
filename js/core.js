/* Core namespace, seeded PRNG, palettes, SVG patterns, and reusable vector primitives */
(function () {
  "use strict";

  const STD = (window.STD = window.STD || {});
  STD.SCENES = [];
  STD.W = 600;
  STD.H = 380;

  STD.CATEGORIES = [
    { id: "fest", name: "節慶", color: "#6e4f9e", desc: "農曆新年・元宵・端午・中秋・聖誕・萬聖・生日・情人・母親・廟會" },
    { id: "life", name: "生活", color: "#3b64a0", desc: "早餐店・書房・烘焙・公園・咖啡廳・客廳・市場・海邊・教室・陽台" },
    { id: "toon", name: "卡通造型", color: "#b9545f", desc: "太空・森林露營・甜點・海底・恐龍・機器人・雲朵城堡・魔法貓・農場・賽車" }
  ];

  STD.registerScene = function (scene) {
    STD.SCENES.push(scene);
  };

  STD.getScene = function (id) {
    return STD.SCENES.find((s) => s.id === id) || STD.SCENES[0];
  };

  /* Deterministic seeded PRNG (mulberry32) */
  STD.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  STD.randomSeed = function () {
    return Math.floor(10000 + Math.random() * 89999);
  };

  STD.shuffle = function (arr, rnd) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  };

  /* Escape XML text */
  STD.esc = function (str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* Palette & Style converter */
  const INK = "#2c2620";

  function hexToRgb(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!m) return null;
    return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
  }

  function rgbToHex(r, g, b) {
    const cl = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    return "#" + cl(r) + cl(g) + cl(b);
  }

  function mixHex(hex, targetHex, ratio) {
    const a = hexToRgb(hex);
    const b = hexToRgb(targetHex);
    if (!a || !b) return hex;
    return rgbToHex(
      a[0] + (b[0] - a[0]) * ratio,
      a[1] + (b[1] - a[1]) * ratio,
      a[2] + (b[2] - a[2]) * ratio
    );
  }

  function luminance(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return 0.9;
    return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  }

  STD.STROKE_WIDTHS = {
    thick: 2.8,
    medium: 2.0,
    thin: 1.35
  };

  /* Create drawing context for a given style + stroke weight + unique pattern prefix */
  STD.makeCtx = function (style, strokeKey, patPrefix) {
    const sw = STD.STROKE_WIDTHS[strokeKey] || 2.0;
    const isBW = style === "bw";
    const isPastel = style === "pastel";
    const pfx = patPrefix || "p";

    const c = (hex, bwAlt) => {
      if (!hex || hex === "none" || hex === "transparent") return "none";
      if (typeof hex !== "string" || !hex.startsWith("#")) return hex;
      if (isBW) {
        if (bwAlt === "hatch") return `url(#${pfx}-hatch)`;
        if (bwAlt === "dots") return `url(#${pfx}-dots)`;
        if (bwAlt === "stripe") return `url(#${pfx}-stripe)`;
        if (bwAlt === "dark") return "#4a443e";
        if (bwAlt === "mid") return "#b8b2a8";
        if (bwAlt === "light") return "#e6e2da";
        if (bwAlt === "white") return "#ffffff";
        const l = luminance(hex);
        if (l < 0.25) return "#38332d";
        if (l < 0.48) return `url(#${pfx}-hatch-soft)`;
        if (l < 0.68) return "#eae6df";
        return "#ffffff";
      }
      if (isPastel) {
        return mixHex(hex, "#fffdf8", 0.36);
      }
      return hex;
    };

    /* Background fill: even lighter in BW so line-art stays crisp */
    const bg = (hex) => {
      if (isBW) {
        const l = luminance(hex);
        return l < 0.4 ? "#f0ece4" : "#ffffff";
      }
      if (isPastel) return mixHex(hex, "#fffdf8", 0.44);
      return hex;
    };

    /* Alt fill for color differences: always guaranteed visually distinct in BW too! */
    const alt = (hexA, hexB, bwMode) => {
      if (isBW) return c(hexB, bwMode || "hatch");
      return c(hexB);
    };

    return {
      style,
      isBW,
      isPastel,
      sw,
      swSm: Math.max(0.95, sw * 0.72),
      swLg: sw * 1.3,
      ink: isBW ? "#1f1b18" : INK,
      c,
      bg,
      alt,
      pat: (name) => `url(#${pfx}-${name})`
    };
  };

  STD.patternDefs = function (pfx) {
    return `<defs>
      <pattern id="${pfx}-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="#fff"/>
        <line x1="0" y1="0" x2="0" y2="7" stroke="#2a2622" stroke-width="1.5"/>
      </pattern>
      <pattern id="${pfx}-hatch-soft" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#faf8f3"/>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#666058" stroke-width="1"/>
      </pattern>
      <pattern id="${pfx}-dots" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#fff"/>
        <circle cx="3" cy="3" r="1.4" fill="#2a2622"/>
      </pattern>
      <pattern id="${pfx}-stripe" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#fff"/>
        <line x1="0" y1="3" x2="6" y2="3" stroke="#2a2622" stroke-width="1.4"/>
      </pattern>
      <pattern id="${pfx}-check" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#fff"/>
        <rect width="5" height="5" fill="#999"/>
        <rect x="5" y="5" width="5" height="5" fill="#999"/>
      </pattern>
    </defs>`;
  };

  /* Helper to create a difference slot descriptor */
  STD.slot = function (id, name, x, y, r, type, diff, render) {
    return { id, name, x, y, r, type, diff, render };
  };

  /* Pick N (10 or 20) non-overlapping slots with difficulty weighting */
  STD.selectDiffs = function (scene, count, difficulty, seed) {
    const rnd = STD.rng(seed);
    const pool = scene.slots.slice();
    const target = Math.min(count, pool.length);

    // Weight slots according to chosen difficulty
    const scored = pool.map((s) => {
      let w = 1;
      if (difficulty === "easy") {
        w = s.diff === "easy" ? 3.2 : s.diff === "medium" ? 1.5 : 0.45;
      } else if (difficulty === "hard") {
        w = s.diff === "hard" ? 3.2 : s.diff === "medium" ? 1.6 : 0.55;
      } else {
        w = s.diff === "medium" ? 2.0 : 1.3;
      }
      // Weighted random key (Efraimidis-Spirakis style)
      const u = Math.max(1e-6, rnd());
      return { slot: s, key: Math.pow(u, 1 / w) };
    });

    scored.sort((a, b) => b.key - a.key);

    // Pass 1: greedy pick ensuring clean minimum separation between answer circles
    const chosen = [];
    const minFactor = target >= 18 ? 0.62 : 0.85;
    for (const item of scored) {
      if (chosen.length >= target) break;
      const s = item.slot;
      const ok = chosen.every((p) => {
        const dx = p.slot.x - s.x;
        const dy = p.slot.y - s.y;
        const dist = Math.hypot(dx, dy);
        return dist >= (p.slot.r + s.r) * minFactor;
      });
      if (ok) chosen.push(item);
    }

    // Pass 2: if still short (rare), fill from remaining slots by largest minimum distance
    if (chosen.length < target) {
      const used = new Set(chosen.map((c) => c.slot.id));
      const rem = scored.filter((item) => !used.has(item.slot.id));
      while (chosen.length < target && rem.length) {
        rem.sort((a, b) => {
          const da = Math.min(...chosen.map((p) => Math.hypot(p.slot.x - a.slot.x, p.slot.y - a.slot.y)));
          const db = Math.min(...chosen.map((p) => Math.hypot(p.slot.x - b.slot.x, p.slot.y - b.slot.y)));
          return db - da;
        });
        chosen.push(rem.shift());
      }
    }

    // Assign spatial reading order (top-to-bottom bands, left-to-right) for numbered badges
    chosen.sort((a, b) => {
      const bandA = Math.floor(a.slot.y / 85);
      const bandB = Math.floor(b.slot.y / 85);
      if (bandA !== bandB) return bandA - bandB;
      return a.slot.x - b.slot.x;
    });

    const activeMap = {};
    const diffs = chosen.map((item, idx) => {
      const flip = rnd() < 0.5;
      const info = {
        num: idx + 1,
        slot: item.slot,
        aVariant: flip ? 1 : 0,
        bVariant: flip ? 0 : 1
      };
      activeMap[item.slot.id] = info;
      return info;
    });

    return { diffs, activeMap, seed };
  };

  /* Render a single scene image (variant = "a", "b", or "thumb") */
  STD.renderSceneContent = function (scene, ctx, activeMap, mode) {
    let out = scene.bg(ctx);
    for (const s of scene.slots) {
      let v = 0;
      if (mode !== "thumb" && activeMap && activeMap[s.id]) {
        v = mode === "a" ? activeMap[s.id].aVariant : activeMap[s.id].bVariant;
      }
      out += s.render(v, ctx);
    }
    if (scene.fg) out += scene.fg(ctx);
    return out;
  };

  /* ================= Reusable Vector Motifs ================= */
  const D = (STD.draw = {});

  function st(ctx, scale) {
    const w = (ctx.sw * (scale || 1)).toFixed(2);
    return `stroke="${ctx.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  }
  D.st = st;

  D.star = function (x, y, r, fill, ctx, pts = 5, rot = -90) {
    let d = "";
    const inner = r * 0.46;
    for (let i = 0; i < pts * 2; i++) {
      const ang = ((rot + i * (180 / pts)) * Math.PI) / 180;
      const rad = i % 2 === 0 ? r : inner;
      const px = (x + Math.cos(ang) * rad).toFixed(1);
      const py = (y + Math.sin(ang) * rad).toFixed(1);
      d += (i === 0 ? "M" : "L") + px + "," + py;
    }
    d += "Z";
    return `<path d="${d}" fill="${fill}" ${st(ctx, 0.85)}/>`;
  };

  D.sparkle = function (x, y, r, fill, ctx) {
    const k = r * 0.25;
    const d = `M${x},${y - r} Q${x + k},${y - k} ${x + r},${y} Q${x + k},${y + k} ${x},${y + r} Q${x - k},${y + k} ${x - r},${y} Q${x - k},${y - k} ${x},${y - r}Z`;
    return `<path d="${d}" fill="${fill}" ${st(ctx, 0.7)}/>`;
  };

  D.heart = function (x, y, s, fill, ctx) {
    const d = `M${x},${y + s * 0.6} C${x - s * 1.15},${y - s * 0.05} ${x - s * 0.95},${y - s * 0.95} ${x},${y - s * 0.35} C${x + s * 0.95},${y - s * 0.95} ${x + s * 1.15},${y - s * 0.05} ${x},${y + s * 0.6}Z`;
    return `<path d="${d}" fill="${fill}" ${st(ctx, 0.85)}/>`;
  };

  D.cloud = function (x, y, s, fill, ctx) {
    const d = `M${x - s * 1.05},${y + s * 0.3}
      C${x - s * 1.3},${y + s * 0.3} ${x - s * 1.35},${y - s * 0.25} ${x - s * 0.78},${y - s * 0.28}
      C${x - s * 0.68},${y - s * 0.82} ${x + s * 0.05},${y - s * 0.95} ${x + s * 0.32},${y - s * 0.45}
      C${x + s * 0.82},${y - s * 0.58} ${x + s * 1.28},${y - s * 0.15} ${x + s * 1.1},${y + s * 0.3} Z`;
    return `<path d="${d}" fill="${fill}" ${st(ctx, 0.85)}/>`;
  };

  D.sun = function (x, y, r, fill, ctx, rays = 8) {
    let out = "";
    for (let i = 0; i < rays; i++) {
      const a = (i * Math.PI * 2) / rays;
      const x1 = (x + Math.cos(a) * (r + 4)).toFixed(1);
      const y1 = (y + Math.sin(a) * (r + 4)).toFixed(1);
      const x2 = (x + Math.cos(a) * (r + 12)).toFixed(1);
      const y2 = (y + Math.sin(a) * (r + 12)).toFixed(1);
      out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${st(ctx, 0.95)}/>`;
    }
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${st(ctx)}/>`;
    return out;
  };

  D.crescent = function (x, y, r, fill, ctx, tilt = -20) {
    return `<g transform="translate(${x},${y}) rotate(${tilt})">
      <path d="M ${-r * 0.15} ${-r} A ${r} ${r} 0 1 0 ${-r * 0.15} ${r} A ${r * 0.72} ${r * 0.72} 0 1 1 ${-r * 0.15} ${-r} Z" fill="${fill}" ${st(ctx)}/>
    </g>`;
  };

  D.flower = function (x, y, r, petalFill, centerFill, ctx, petals = 5) {
    let out = "";
    const pr = r * 0.56;
    const dist = r * 0.65;
    for (let i = 0; i < petals; i++) {
      const a = ((i * 360) / petals - 90) * (Math.PI / 180);
      const px = (x + Math.cos(a) * dist).toFixed(1);
      const py = (y + Math.sin(a) * dist).toFixed(1);
      out += `<circle cx="${px}" cy="${py}" r="${pr.toFixed(1)}" fill="${petalFill}" ${st(ctx, 0.78)}/>`;
    }
    out += `<circle cx="${x}" cy="${y}" r="${(r * 0.42).toFixed(1)}" fill="${centerFill}" ${st(ctx, 0.78)}/>`;
    return out;
  };

  D.tulip = function (x, y, s, petalFill, ctx) {
    return `<g transform="translate(${x},${y})">
      <line x1="0" y1="0" x2="0" y2="${s * 1.4}" ${st(ctx, 0.9)}/>
      <path d="M0,${s * 0.9} Q${-s * 0.6},${s * 0.5} ${-s * 0.55},${s * 0.25} Q${-s * 0.15},${s * 0.45} 0,${s * 0.75}" fill="${ctx.c("#69a86b", "light")}" ${st(ctx, 0.75)}/>
      <path d="M${-s * 0.48},${-s * 0.45} L${-s * 0.25},${-s * 0.15} L0,${-s * 0.55} L${s * 0.25},${-s * 0.15} L${s * 0.48},${-s * 0.45} C${s * 0.55},${s * 0.15} ${s * 0.3},${s * 0.32} 0,${s * 0.32} C${-s * 0.3},${s * 0.32} ${-s * 0.55},${s * 0.15} ${-s * 0.48},${-s * 0.45}Z" fill="${petalFill}" ${st(ctx, 0.85)}/>
    </g>`;
  };

  D.leaf = function (x, y, s, rot, fill, ctx) {
    return `<g transform="translate(${x},${y}) rotate(${rot})">
      <path d="M0,0 C${-s * 0.6},${-s * 0.5} ${-s * 0.5},${-s * 1.2} 0,${-s * 1.45} C${s * 0.5},${-s * 1.2} ${s * 0.6},${-s * 0.5} 0,0Z" fill="${fill}" ${st(ctx, 0.75)}/>
      <line x1="0" y1="0" x2="0" y2="${-s * 1.15}" ${st(ctx, 0.55)}/>
    </g>`;
  };

  D.tree = function (x, y, s, crownFill, trunkFill, ctx) {
    return `<g transform="translate(${x},${y})">
      <rect x="${-s * 0.16}" y="0" width="${s * 0.32}" height="${s * 0.75}" rx="3" fill="${trunkFill}" ${st(ctx)}/>
      <circle cx="${-s * 0.32}" cy="${-s * 0.2}" r="${s * 0.44}" fill="${crownFill}" ${st(ctx)}/>
      <circle cx="${s * 0.32}" cy="${-s * 0.2}" r="${s * 0.44}" fill="${crownFill}" ${st(ctx)}/>
      <circle cx="0" cy="${-s * 0.58}" r="${s * 0.54}" fill="${crownFill}" ${st(ctx)}/>
    </g>`;
  };

  D.pine = function (x, y, s, fill, trunkFill, ctx) {
    return `<g transform="translate(${x},${y})">
      <rect x="${-s * 0.15}" y="0" width="${s * 0.3}" height="${s * 0.45}" fill="${trunkFill}" ${st(ctx)}/>
      <polygon points="0,${-s * 1.35} ${-s * 0.75},${-s * 0.45} ${s * 0.75},${-s * 0.45}" fill="${fill}" ${st(ctx)}/>
      <polygon points="0,${-s * 0.9} ${-s * 0.9},${0} ${s * 0.9},${0}" fill="${fill}" ${st(ctx)}/>
    </g>`;
  };

  D.bird = function (x, y, s, fill, ctx, dir = 1) {
    return `<g transform="translate(${x},${y}) scale(${dir},1)">
      <path d="M${-s * 0.9},${s * 0.05} C${-s * 0.6},${-s * 0.65} ${s * 0.45},${-s * 0.65} ${s * 0.7},${0} C${s * 0.8},${s * 0.35} ${s * 0.35},${s * 0.6} ${-s * 0.25},${s * 0.5} L${-s * 1.15},${s * 0.35} Z" fill="${fill}" ${st(ctx, 0.85)}/>
      <polygon points="${s * 0.68},${-s * 0.08} ${s * 1.15},${s * 0.04} ${s * 0.68},${s * 0.2}" fill="${ctx.c("#f2b63d", "light")}" ${st(ctx, 0.75)}/>
      <circle cx="${s * 0.35}" cy="${-s * 0.15}" r="${s * 0.11}" fill="${ctx.ink}"/>
      <path d="M${-s * 0.35},${s * 0.1} Q${0},${-s * 0.25} ${s * 0.25},${s * 0.15} Q${-s * 0.05},${s * 0.35} ${-s * 0.35},${s * 0.1}Z" fill="${ctx.c("#ffffff", "white")}" opacity="0.7" ${st(ctx, 0.65)}/>
    </g>`;
  };

  D.butterfly = function (x, y, s, fill, ctx) {
    return `<g transform="translate(${x},${y})">
      <ellipse cx="${-s * 0.55}" cy="${-s * 0.25}" rx="${s * 0.55}" ry="${s * 0.42}" transform="rotate(-18 ${-s * 0.55} ${-s * 0.25})" fill="${fill}" ${st(ctx, 0.78)}/>
      <ellipse cx="${s * 0.55}" cy="${-s * 0.25}" rx="${s * 0.55}" ry="${s * 0.42}" transform="rotate(18 ${s * 0.55} ${-s * 0.25})" fill="${fill}" ${st(ctx, 0.78)}/>
      <ellipse cx="${-s * 0.42}" cy="${s * 0.32}" rx="${s * 0.36}" ry="${s * 0.28}" transform="rotate(15 ${-s * 0.42} ${s * 0.32})" fill="${fill}" ${st(ctx, 0.78)}/>
      <ellipse cx="${s * 0.42}" cy="${s * 0.32}" rx="${s * 0.36}" ry="${s * 0.28}" transform="rotate(-15 ${s * 0.42} ${s * 0.32})" fill="${fill}" ${st(ctx, 0.78)}/>
      <ellipse cx="0" cy="0" rx="${s * 0.14}" ry="${s * 0.55}" fill="${ctx.ink}"/>
      <path d="M${-s * 0.08},${-s * 0.48} Q${-s * 0.32},${-s * 0.85} ${-s * 0.42},${-s * 0.78}" fill="none" ${st(ctx, 0.65)}/>
      <path d="M${s * 0.08},${-s * 0.48} Q${s * 0.32},${-s * 0.85} ${s * 0.42},${-s * 0.78}" fill="none" ${st(ctx, 0.65)}/>
    </g>`;
  };

  D.fish = function (x, y, s, fill, ctx, dir = 1) {
    return `<g transform="translate(${x},${y}) scale(${dir},1)">
      <polygon points="${-s * 0.75},0 ${-s * 1.35},${-s * 0.48} ${-s * 1.35},${s * 0.48}" fill="${fill}" ${st(ctx, 0.8)}/>
      <ellipse cx="0" cy="0" rx="${s * 0.88}" ry="${s * 0.52}" fill="${fill}" ${st(ctx, 0.85)}/>
      <path d="M${-s * 0.15},${-s * 0.48} Q${s * 0.12},${-s * 0.85} ${s * 0.32},${-s * 0.45}" fill="${fill}" ${st(ctx, 0.75)}/>
      <circle cx="${s * 0.42}" cy="${-s * 0.12}" r="${s * 0.12}" fill="${ctx.c("#ffffff", "white")}" ${st(ctx, 0.6)}/>
      <circle cx="${s * 0.45}" cy="${-s * 0.12}" r="${s * 0.06}" fill="${ctx.ink}"/>
      <path d="M${s * 0.1},${-s * 0.32} Q${-s * 0.05},0 ${s * 0.1},${s * 0.32}" fill="none" ${st(ctx, 0.65)}/>
    </g>`;
  };

  D.balloon = function (x, y, r, fill, ctx, stringLen = 30) {
    return `<g transform="translate(${x},${y})">
      <path d="M0,${r * 1.18} Q${-r * 0.3},${r * 1.18 + stringLen * 0.45} ${r * 0.1},${r * 1.18 + stringLen}" fill="none" ${st(ctx, 0.65)}/>
      <ellipse cx="0" cy="0" rx="${r}" ry="${r * 1.14}" fill="${fill}" ${st(ctx, 0.85)}/>
      <polygon points="-4,${r * 1.12} 4,${r * 1.12} 0,${r * 1.28}" fill="${fill}" ${st(ctx, 0.7)}/>
      <path d="M${-r * 0.42},${-r * 0.48} Q${-r * 0.52},${-r * 0.12} ${-r * 0.34},${r * 0.08}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    </g>`;
  };

  D.lantern = function (x, y, r, fill, ctx, tassel = true) {
    return `<g transform="translate(${x},${y})">
      <line x1="0" y1="${-r * 1.35}" x2="0" y2="${-r * 0.95}" ${st(ctx, 0.8)}/>
      <rect x="${-r * 0.35}" y="${-r * 0.98}" width="${r * 0.7}" height="${r * 0.24}" rx="2" fill="${ctx.c("#e5b548", "mid")}" ${st(ctx, 0.75)}/>
      <ellipse cx="0" cy="0" rx="${r * 0.95}" ry="${r * 0.82}" fill="${fill}" ${st(ctx, 0.85)}/>
      <ellipse cx="0" cy="0" rx="${r * 0.45}" ry="${r * 0.82}" fill="none" ${st(ctx, 0.55)}/>
      <rect x="${-r * 0.35}" y="${r * 0.74}" width="${r * 0.7}" height="${r * 0.22}" rx="2" fill="${ctx.c("#e5b548", "mid")}" ${st(ctx, 0.75)}/>
      ${tassel ? `<line x1="0" y1="${r * 0.96}" x2="0" y2="${r * 1.55}" stroke="${ctx.c("#e5b548", "dark")}" stroke-width="2.2" stroke-linecap="round"/><circle cx="0" cy="${r * 1.6}" r="3.5" fill="${ctx.c("#e5b548", "dark")}" ${st(ctx, 0.6)}/>` : ""}
    </g>`;
  };

  D.gift = function (x, y, w, h, boxFill, ribFill, ctx, bow = true) {
    return `<g transform="translate(${x},${y})">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" fill="${boxFill}" ${st(ctx, 0.85)}/>
      <rect x="${-w * 0.14}" y="${-h / 2}" width="${w * 0.28}" height="${h}" fill="${ribFill}" ${st(ctx, 0.65)}/>
      <rect x="${-w / 2 - 2}" y="${-h / 2 - 4}" width="${w + 4}" height="${h * 0.28}" rx="2" fill="${boxFill}" ${st(ctx, 0.85)}/>
      <rect x="${-w * 0.14}" y="${-h / 2 - 4}" width="${w * 0.28}" height="${h * 0.28}" fill="${ribFill}" ${st(ctx, 0.65)}/>
      ${bow ? `<ellipse cx="${-w * 0.18}" cy="${-h / 2 - 10}" rx="${w * 0.2}" ry="${w * 0.12}" transform="rotate(-18 ${-w * 0.18} ${-h / 2 - 10})" fill="${ribFill}" ${st(ctx, 0.7)}/>
      <ellipse cx="${w * 0.18}" cy="${-h / 2 - 10}" rx="${w * 0.2}" ry="${w * 0.12}" transform="rotate(18 ${w * 0.18} ${-h / 2 - 10})" fill="${ribFill}" ${st(ctx, 0.7)}/>` : ""}
    </g>`;
  };

  D.mug = function (x, y, s, fill, ctx, steam = false) {
    return `<g transform="translate(${x},${y})">
      ${steam ? `<path d="M${-s * 0.28},${-s * 0.9} Q${-s * 0.45},${-s * 1.25} ${-s * 0.15},${-s * 1.55}" fill="none" ${st(ctx, 0.65)}/>
      <path d="M${s * 0.22},${-s * 0.9} Q${s * 0.05},${-s * 1.28} ${s * 0.35},${-s * 1.58}" fill="none" ${st(ctx, 0.65)}/>` : ""}
      <path d="M${s * 0.62},${-s * 0.35} C${s * 1.25},${-s * 0.35} ${s * 1.25},${s * 0.45} ${s * 0.62},${s * 0.45}" fill="none" ${st(ctx, 1.1)}/>
      <rect x="${-s * 0.65}" y="${-s * 0.6}" width="${s * 1.3}" height="${s * 1.25}" rx="5" fill="${fill}" ${st(ctx, 0.85)}/>
      <ellipse cx="0" cy="${-s * 0.6}" rx="${s * 0.65}" ry="${s * 0.16}" fill="${ctx.c("#6f4e37", "dark")}" ${st(ctx, 0.75)}/>
    </g>`;
  };

  D.cupcake = function (x, y, s, topFill, cupFill, ctx, cherry = true) {
    return `<g transform="translate(${x},${y})">
      <polygon points="${-s * 0.55},${s * 0.1} ${s * 0.55},${s * 0.1} ${s * 0.38},${s * 0.85} ${-s * 0.38},${s * 0.85}" fill="${cupFill}" ${st(ctx, 0.8)}/>
      <line x1="${-s * 0.2}" y1="${s * 0.12}" x2="${-s * 0.14}" y2="${s * 0.84}" ${st(ctx, 0.5)}/>
      <line x1="${s * 0.2}" y1="${s * 0.12}" x2="${s * 0.14}" y2="${s * 0.84}" ${st(ctx, 0.5)}/>
      <path d="M${-s * 0.68},${s * 0.1} C${-s * 0.78},${-s * 0.52} ${-s * 0.15},${-s * 0.82} 0,${-s * 0.72} C${s * 0.2},${-s * 0.85} ${s * 0.78},${-s * 0.52} ${s * 0.68},${s * 0.1} Z" fill="${topFill}" ${st(ctx, 0.85)}/>
      ${cherry ? `<circle cx="0" cy="${-s * 0.82}" r="${s * 0.2}" fill="${ctx.c("#d84c57", "dark")}" ${st(ctx, 0.7)}/>` : ""}
    </g>`;
  };

  D.potPlant = function (x, y, s, potFill, leafFill, ctx, leaves = 3) {
    let lv = "";
    if (leaves >= 1) lv += D.leaf(-s * 0.1, -s * 0.1, s * 0.55, -28, leafFill, ctx);
    if (leaves >= 2) lv += D.leaf(s * 0.1, -s * 0.1, s * 0.55, 28, leafFill, ctx);
    if (leaves >= 3) lv += D.leaf(0, -s * 0.12, s * 0.68, 0, leafFill, ctx);
    if (leaves >= 4) lv += D.leaf(-s * 0.22, -s * 0.05, s * 0.42, -55, leafFill, ctx);
    if (leaves >= 5) lv += D.leaf(s * 0.22, -s * 0.05, s * 0.42, 55, leafFill, ctx);
    return `<g transform="translate(${x},${y})">
      ${lv}
      <polygon points="${-s * 0.52},0 ${s * 0.52},0 ${s * 0.36},${s * 0.78} ${-s * 0.36},${s * 0.78}" fill="${potFill}" ${st(ctx, 0.85)}/>
      <rect x="${-s * 0.58}" y="${-s * 0.14}" width="${s * 1.16}" height="${s * 0.2}" rx="2" fill="${potFill}" ${st(ctx, 0.8)}/>
    </g>`;
  };

  D.cat = function (x, y, s, bodyFill, ctx, mood = "happy") {
    const face =
      mood === "sleep"
        ? `<path d="M${-s * 0.28},${-s * 0.48} Q${-s * 0.18},${-s * 0.38} ${-s * 0.08},${-s * 0.48}" fill="none" ${st(ctx, 0.65)}/>
           <path d="M${s * 0.08},${-s * 0.48} Q${s * 0.18},${-s * 0.38} ${s * 0.28},${-s * 0.48}" fill="none" ${st(ctx, 0.65)}/>`
        : `<circle cx="${-s * 0.18}" cy="${-s * 0.48}" r="${s * 0.075}" fill="${ctx.ink}"/>
           <circle cx="${s * 0.18}" cy="${-s * 0.48}" r="${s * 0.075}" fill="${ctx.ink}"/>`;
    return `<g transform="translate(${x},${y})">
      <path d="M${s * 0.45},${s * 0.5} C${s * 1.05},${s * 0.45} ${s * 1.05},${-s * 0.15} ${s * 0.72},${-s * 0.1}" fill="none" stroke="${bodyFill}" stroke-width="${s * 0.24}" stroke-linecap="round"/>
      <path d="M${s * 0.45},${s * 0.5} C${s * 1.05},${s * 0.45} ${s * 1.05},${-s * 0.15} ${s * 0.72},${-s * 0.1}" fill="none" ${st(ctx, 0.7)}/>
      <ellipse cx="0" cy="${s * 0.25}" rx="${s * 0.56}" ry="${s * 0.58}" fill="${bodyFill}" ${st(ctx, 0.85)}/>
      <polygon points="${-s * 0.48},${-s * 0.65} ${-s * 0.38},${-s * 1.12} ${-s * 0.08},${-s * 0.85}" fill="${bodyFill}" ${st(ctx, 0.82)}/>
      <polygon points="${s * 0.48},${-s * 0.65} ${s * 0.38},${-s * 1.12} ${s * 0.08},${-s * 0.85}" fill="${bodyFill}" ${st(ctx, 0.82)}/>
      <circle cx="0" cy="${-s * 0.45}" r="${s * 0.48}" fill="${bodyFill}" ${st(ctx, 0.85)}/>
      ${face}
      <polygon points="-3,${-s * 0.36} 3,${-s * 0.36} 0,${-s * 0.29}" fill="${ctx.c("#e68a8a", "dark")}"/>
      <path d="M${-s * 0.1},${-s * 0.24} Q0,${-s * 0.16} ${s * 0.1},${-s * 0.24}" fill="none" ${st(ctx, 0.6)}/>
      <line x1="${-s * 0.32}" y1="${-s * 0.34}" x2="${-s * 0.68}" y2="${-s * 0.4}" ${st(ctx, 0.5)}/>
      <line x1="${-s * 0.32}" y1="${-s * 0.26}" x2="${-s * 0.68}" y2="${-s * 0.22}" ${st(ctx, 0.5)}/>
      <line x1="${s * 0.32}" y1="${-s * 0.34}" x2="${s * 0.68}" y2="${-s * 0.4}" ${st(ctx, 0.5)}/>
      <line x1="${s * 0.32}" y1="${-s * 0.26}" x2="${s * 0.68}" y2="${-s * 0.22}" ${st(ctx, 0.5)}/>
    </g>`;
  };

  D.bunny = function (x, y, s, fill, ctx) {
    return `<g transform="translate(${x},${y})">
      <ellipse cx="${-s * 0.24}" cy="${-s * 1.15}" rx="${s * 0.18}" ry="${s * 0.52}" transform="rotate(-10 ${-s * 0.24} ${-s * 1.15})" fill="${fill}" ${st(ctx, 0.8)}/>
      <ellipse cx="${s * 0.24}" cy="${-s * 1.15}" rx="${s * 0.18}" ry="${s * 0.52}" transform="rotate(10 ${s * 0.24} ${-s * 1.15})" fill="${fill}" ${st(ctx, 0.8)}/>
      <ellipse cx="0" cy="${s * 0.28}" rx="${s * 0.52}" ry="${s * 0.54}" fill="${fill}" ${st(ctx, 0.85)}/>
      <circle cx="0" cy="${-s * 0.44}" r="${s * 0.46}" fill="${fill}" ${st(ctx, 0.85)}/>
      <circle cx="${-s * 0.17}" cy="${-s * 0.48}" r="${s * 0.07}" fill="${ctx.ink}"/>
      <circle cx="${s * 0.17}" cy="${-s * 0.48}" r="${s * 0.07}" fill="${ctx.ink}"/>
      <circle cx="0" cy="${-s * 0.34}" r="${s * 0.07}" fill="${ctx.c("#e68a8a", "dark")}"/>
    </g>`;
  };

  D.bear = function (x, y, s, fill, ctx) {
    return `<g transform="translate(${x},${y})">
      <circle cx="${-s * 0.4}" cy="${-s * 0.84}" r="${s * 0.2}" fill="${fill}" ${st(ctx, 0.8)}/>
      <circle cx="${s * 0.4}" cy="${-s * 0.84}" r="${s * 0.2}" fill="${fill}" ${st(ctx, 0.8)}/>
      <ellipse cx="0" cy="${s * 0.28}" rx="${s * 0.56}" ry="${s * 0.56}" fill="${fill}" ${st(ctx, 0.85)}/>
      <circle cx="0" cy="${-s * 0.42}" r="${s * 0.48}" fill="${fill}" ${st(ctx, 0.85)}/>
      <ellipse cx="0" cy="${-s * 0.28}" rx="${s * 0.24}" ry="${s * 0.18}" fill="${ctx.c("#f3e3c8", "white")}" ${st(ctx, 0.65)}/>
      <circle cx="${-s * 0.18}" cy="${-s * 0.5}" r="${s * 0.075}" fill="${ctx.ink}"/>
      <circle cx="${s * 0.18}" cy="${-s * 0.5}" r="${s * 0.075}" fill="${ctx.ink}"/>
      <circle cx="0" cy="${-s * 0.33}" r="${s * 0.08}" fill="${ctx.ink}"/>
    </g>`;
  };

  D.clock = function (x, y, r, fill, ctx, hourAng = -60, minAng = 30) {
    const hx = (Math.cos((hourAng * Math.PI) / 180) * r * 0.48).toFixed(1);
    const hy = (Math.sin((hourAng * Math.PI) / 180) * r * 0.48).toFixed(1);
    const mx = (Math.cos((minAng * Math.PI) / 180) * r * 0.72).toFixed(1);
    const my = (Math.sin((minAng * Math.PI) / 180) * r * 0.72).toFixed(1);
    return `<g transform="translate(${x},${y})">
      <circle cx="0" cy="0" r="${r}" fill="${fill}" ${st(ctx, 1.05)}/>
      <circle cx="0" cy="0" r="${r * 0.82}" fill="${ctx.c("#fffdf6", "white")}" ${st(ctx, 0.65)}/>
      <line x1="0" y1="${-r * 0.72}" x2="0" y2="${-r * 0.56}" ${st(ctx, 0.75)}/>
      <line x1="0" y1="${r * 0.72}" x2="0" y2="${r * 0.56}" ${st(ctx, 0.75)}/>
      <line x1="${-r * 0.72}" y1="0" x2="${-r * 0.56}" y2="0" ${st(ctx, 0.75)}/>
      <line x1="${r * 0.72}" y1="0" x2="${r * 0.56}" y2="0" ${st(ctx, 0.75)}/>
      <line x1="0" y1="0" x2="${hx}" y2="${hy}" ${st(ctx, 1.15)}/>
      <line x1="0" y1="0" x2="${mx}" y2="${my}" ${st(ctx, 0.85)}/>
      <circle cx="0" cy="0" r="2.6" fill="${ctx.ink}"/>
    </g>`;
  };

  D.bunting = function (x1, y1, x2, y2, count, colors, ctx) {
    let out = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${st(ctx, 0.8)}/>`;
    for (let i = 0; i < count; i++) {
      const t0 = i / count;
      const t1 = (i + 1) / count;
      const tm = (t0 + t1) / 2;
      const ax = x1 + (x2 - x1) * t0;
      const ay = y1 + (y2 - y1) * t0;
      const bx = x1 + (x2 - x1) * t1;
      const by = y1 + (y2 - y1) * t1;
      const mx = x1 + (x2 - x1) * tm;
      const my = y1 + (y2 - y1) * tm + 18;
      const fill = colors[i % colors.length];
      out += `<polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}" fill="${fill}" ${st(ctx, 0.72)}/>`;
    }
    return out;
  };

  D.book = function (x, y, w, h, fill, ctx, horiz = false) {
    if (horiz) {
      return `<g transform="translate(${x},${y})">
        <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="2" fill="${fill}" ${st(ctx, 0.8)}/>
        <line x1="${-w / 2 + 6}" y1="0" x2="${w / 2 - 6}" y2="0" ${st(ctx, 0.55)}/>
      </g>`;
    }
    return `<g transform="translate(${x},${y})">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="2" fill="${fill}" ${st(ctx, 0.8)}/>
      <line x1="${-w / 2 + 3}" y1="${-h / 2 + 7}" x2="${w / 2 - 3}" y2="${-h / 2 + 7}" ${st(ctx, 0.55)}/>
      <line x1="${-w / 2 + 3}" y1="${h / 2 - 7}" x2="${w / 2 - 3}" y2="${h / 2 - 7}" ${st(ctx, 0.55)}/>
    </g>`;
  };

  D.pumpkin = function (x, y, s, fill, ctx, face = true) {
    return `<g transform="translate(${x},${y})">
      <rect x="${-s * 0.12}" y="${-s * 0.95}" width="${s * 0.24}" height="${s * 0.35}" rx="3" fill="${ctx.c("#5f8c4e", "dark")}" ${st(ctx, 0.75)}/>
      <ellipse cx="${-s * 0.35}" cy="0" rx="${s * 0.42}" ry="${s * 0.6}" fill="${fill}" ${st(ctx, 0.82)}/>
      <ellipse cx="${s * 0.35}" cy="0" rx="${s * 0.42}" ry="${s * 0.6}" fill="${fill}" ${st(ctx, 0.82)}/>
      <ellipse cx="0" cy="0" rx="${s * 0.36}" ry="${s * 0.64}" fill="${fill}" ${st(ctx, 0.82)}/>
      ${face ? `<polygon points="${-s * 0.32},${-s * 0.18} ${-s * 0.12},${-s * 0.18} ${-s * 0.22},${-s * 0.35}" fill="${ctx.ink}"/>
      <polygon points="${s * 0.32},${-s * 0.18} ${s * 0.12},${-s * 0.18} ${s * 0.22},${-s * 0.35}" fill="${ctx.ink}"/>
      <path d="M${-s * 0.32},${s * 0.16} Q0,${s * 0.48} ${s * 0.32},${s * 0.16} Z" fill="${ctx.ink}"/>` : ""}
    </g>`;
  };

  D.musicNote = function (x, y, s, fill, ctx) {
    return `<g transform="translate(${x},${y})">
      <line x1="${s * 0.22}" y1="${s * 0.1}" x2="${s * 0.22}" y2="${-s * 0.8}" ${st(ctx, 1.0)}/>
      <path d="M${s * 0.22},${-s * 0.8} Q${s * 0.72},${-s * 0.68} ${s * 0.62},${-s * 0.32}" fill="none" ${st(ctx, 1.0)}/>
      <ellipse cx="0" cy="${s * 0.18}" rx="${s * 0.28}" ry="${s * 0.2}" transform="rotate(-18)" fill="${fill}" ${st(ctx, 0.75)}/>
    </g>`;
  };

  D.mushroom = function (x, y, s, capFill, ctx, dots = 3) {
    let dt = "";
    if (dots >= 1) dt += `<circle cx="${-s * 0.28}" cy="${-s * 0.26}" r="${s * 0.12}" fill="#fff" ${st(ctx, 0.45)}/>`;
    if (dots >= 2) dt += `<circle cx="${s * 0.25}" cy="${-s * 0.2}" r="${s * 0.11}" fill="#fff" ${st(ctx, 0.45)}/>`;
    if (dots >= 3) dt += `<circle cx="0" cy="${-s * 0.48}" r="${s * 0.11}" fill="#fff" ${st(ctx, 0.45)}/>`;
    return `<g transform="translate(${x},${y})">
      <rect x="${-s * 0.24}" y="0" width="${s * 0.48}" height="${s * 0.56}" rx="6" fill="${ctx.c("#f6ecd8", "white")}" ${st(ctx, 0.82)}/>
      <path d="M${-s * 0.76},${s * 0.05} C${-s * 0.76},${-s * 0.88} ${s * 0.76},${-s * 0.88} ${s * 0.76},${s * 0.05} Z" fill="${capFill}" ${st(ctx, 0.85)}/>
      ${dt}
    </g>`;
  };

  D.smile = function (x, y, s, mood, ctx) {
    if (mood === "happy") return `<path d="M${x - s},${y} Q${x},${y + s * 0.9} ${x + s},${y}" fill="none" ${st(ctx, 0.75)}/>`;
    if (mood === "o") return `<circle cx="${x}" cy="${y + s * 0.2}" r="${s * 0.35}" fill="${ctx.c("#d85b63", "dark")}" ${st(ctx, 0.6)}/>`;
    return `<line x1="${x - s * 0.7}" y1="${y + s * 0.25}" x2="${x + s * 0.7}" y2="${y + s * 0.25}" ${st(ctx, 0.75)}/>`;
  };
})();
