'use strict';
const $ = id => document.getElementById(id);
const width = 1080, height = 1530;
const layout = { margin: 164, top: 148, bottom: 166, folioY: 1456 };

const papers = {
  ivory: {
    label: '素宣',
    craft: 'wove',
    themeColor: '#e7e2d7',
    paper: [245, 241, 232],
    ink: [45, 41, 38],
    muted: '#8a8276',
    isDark: false,
    leading: 76,
    gap: 20,
    mottle: 2.0,
    grain: 4.6,
    fibers: 36,
    fiberDark: 'rgba(116,98,74,0.034)',
    fiberLight: 'rgba(255,253,248,0.052)',
    vignette: 'rgba(92,78,56,0.034)',
    spine: 'rgba(84,70,50,0.03)',
    absorb: 0.056
  },
  parchment: {
    label: '旧笺',
    craft: 'laid',
    themeColor: '#ddd3c0',
    paper: [236, 226, 206],
    ink: [54, 44, 34],
    muted: '#8b7d6b',
    isDark: false,
    leading: 76,
    gap: 20,
    mottle: 2.6,
    grain: 5.4,
    fibers: 48,
    fiberDark: 'rgba(112,84,52,0.044)',
    fiberLight: 'rgba(255,250,238,0.056)',
    fleckColor: 'rgba(104,76,44,0.095)',
    vignette: 'rgba(96,74,46,0.046)',
    spine: 'rgba(88,66,40,0.038)',
    absorb: 0.064
  },
  cotton: {
    label: '棉麻',
    craft: 'cotton',
    themeColor: '#e0ded8',
    paper: [239, 236, 230],
    ink: [40, 39, 37],
    muted: '#817d75',
    isDark: false,
    leading: 76,
    gap: 20,
    mottle: 2.4,
    grain: 4.6,
    emboss: 3.2,
    fibers: 54,
    fiberDark: 'rgba(96,90,80,0.038)',
    fiberLight: 'rgba(255,255,252,0.07)',
    vignette: 'rgba(68,64,56,0.038)',
    spine: 'rgba(62,58,50,0.034)',
    absorb: 0.06
  },
  celadon: {
    label: '竹青',
    craft: 'bamboo',
    themeColor: '#d6dfd6',
    paper: [229, 236, 229],
    ink: [36, 48, 41],
    muted: '#748379',
    isDark: false,
    leading: 76,
    gap: 20,
    mottle: 2.0,
    grain: 4.4,
    fibers: 60,
    fiberDark: 'rgba(64,90,72,0.036)',
    fiberLight: 'rgba(248,255,250,0.052)',
    vignette: 'rgba(54,76,62,0.034)',
    spine: 'rgba(50,72,58,0.03)',
    absorb: 0.055
  },
  night: {
    label: '松烟',
    craft: 'velvet',
    themeColor: '#141413',
    paper: [27, 26, 24],
    ink: [204, 197, 185],
    muted: '#7b756a',
    isDark: true,
    leading: 80,
    gap: 22,
    mottle: 1.4,
    grain: 3.2,
    fibers: 24,
    fiberDark: 'rgba(0,0,0,0.085)',
    fiberLight: 'rgba(255,248,236,0.025)',
    vignette: 'rgba(0,0,0,0.14)',
    spine: 'rgba(0,0,0,0.18)',
    absorb: 0.045
  }
};

// Per-font optical sizing & tracking compensation so visual density stays balanced across typefaces
const fonts = {
  kai: {
    label: '文楷',
    family: 'PaperKai',
    fallback: '"Kaiti SC","STKaiti","Songti SC","Noto Serif CJK SC",serif',
    size: 42,
    tracking: 1.6,
    nightTracking: 2.0,
    leadingOffset: 0
  },
  song: {
    label: '宋体',
    family: 'PaperSong',
    fallback: '"Songti SC","STSong","Noto Serif CJK SC",serif',
    size: 42,
    tracking: 2.0,
    nightTracking: 2.3,
    leadingOffset: 0
  },
  fang: {
    label: '仿宋',
    family: 'PaperFang',
    fallback: '"STFangsong","FangSong","Songti SC",serif',
    size: 44,
    tracking: 1.4,
    nightTracking: 1.8,
    leadingOffset: 0
  },
  ming: {
    label: '明朝',
    family: 'PaperMing',
    fallback: '"Songti SC","STSong","Noto Serif CJK SC",serif',
    size: 43,
    tracking: 1.8,
    nightTracking: 2.2,
    leadingOffset: 0
  },
  hei: {
    label: '晰黑',
    family: 'PaperHei',
    fallback: '-apple-system,"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif',
    size: 40,
    tracking: 1.6,
    nightTracking: 2.0,
    leadingOffset: -2
  }
};

const sample = `从旧书店出来，雨已经停了。巷口修伞的人还没收摊，把一把把撑开的伞倒过来，搁在矮墙上晾。路过的人都放慢了脚步，好像那里种着一排说不出名字的花。
我买的书很薄，夹在外套里，走起来碰到肋骨。等红灯的时候翻开，有人在一处页角写了一个小小的「是」。铅笔很轻，迎着天光才看得真切。
那一页写的也寻常：夏天的夜里，母亲总要留半扇窗。我想，写下这个字的人，多半也有一扇记了很久的窗。
绿灯亮了。我把书合上，跟着人群走过马路。回家的路上，晚风从桥那头慢慢吹过来，带着一点潮湿的、刚刚洗过的树叶气味。
到家我把书搁上窗台，去厨房烧水。水还没开，楼下传来几声自行车铃。我推开窗看了一眼，一个穿蓝色雨衣的小孩正学着骑车，他的父亲跟在后面，手早就松开了。
后来那本书在窗边放了好些日子。每次经过，我总想起那个铅笔写的字，和那天下午桥上的风。`;

let state = { text: '', author: '', paper: 'ivory', font: 'kai', genre: 'auto', savedKey: '', albumPages: [] };
try {
  const draft = JSON.parse(localStorage.getItem('zhijian-draft') || '{}');
  for (const key of ['text', 'author']) if (typeof draft[key] === 'string') state[key] = draft[key];
  if (draft.paper && papers[draft.paper]) state.paper = draft.paper;
  else if (draft.theme === 'dark') { state.paper = 'night'; state.font = 'song'; }
  if (Object.hasOwn(fonts, draft.font)) state.font = draft.font;
  if (['prose', 'verse', 'dialogue'].includes(draft.genre)) state.genre = draft.genre;
  if (typeof draft.savedKey === 'string') state.savedKey = draft.savedKey;
  if (Array.isArray(draft.albumPages)) state.albumPages = [...new Set(draft.albumPages.filter(i => Number.isSafeInteger(i) && i >= 0))];
} catch {}
function persist() { try { localStorage.setItem('zhijian-draft', JSON.stringify(state)); } catch {} }

const glyphs = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null;
const split = text => glyphs ? Array.from(glyphs.segment(text), item => item.segment) : Array.from(text);

const opening = /[（《〈「『【〔“‘(\[]$/u;
const closing = /^[，。、；：！？）》〉」』】〕”’％…,.!?;:%)\]]/u;
const fullOpening = /^[（《〈「『【〔“‘]$/u;
const fullClosing = /^[，。、；：！？）》〉」』】〕”’]$/u;
const trailingSoft = /^[，。、；：！？]$/u;
const isLatin = /^[A-Za-z0-9]$/;
const isCJK = /[\u4e00-\u9fff]/;

const measure = document.createElement('canvas').getContext('2d');
const widthCaches = new Map();
const face = (f, size = f.size) => size + 'px ' + f.family + ',' + f.fallback;

function charWidth(ch, fontStr) {
  let cache = widthCaches.get(fontStr);
  if (!cache) {
    cache = new Map();
    widthCaches.set(fontStr, cache);
  }
  let w = cache.get(ch);
  if (w === undefined) {
    measure.font = fontStr;
    w = measure.measureText(ch).width;
    cache.set(ch, w);
  }
  return w;
}

function layoutGlyphs(chars, fontStr, size, tracking, optical = true) {
  const items = [];
  let total = 0;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const prev = i > 0 ? chars[i - 1] : '';
    const next = i + 1 < chars.length ? chars[i + 1] : '';
    const w = charWidth(ch, fontStr);
    let leftShift = 0;
    let advance = w + (i < chars.length - 1 ? tracking : 0);

    if (optical) {
      if (fullClosing.test(ch) && (fullClosing.test(next) || fullOpening.test(next))) {
        advance -= size * 0.38;
      }
      if (fullOpening.test(ch) && i === 0) {
        leftShift = -size * 0.24;
        advance -= size * 0.24;
      } else if (fullOpening.test(ch) && fullClosing.test(prev)) {
        leftShift = -size * 0.14;
        advance -= size * 0.14;
      }
      if (next && ((isCJK.test(ch) && isLatin.test(next)) || (isLatin.test(ch) && isCJK.test(next)))) {
        advance += size * 0.22;
      }
    }

    items.push({ ch, leftShift, advance });
    total += advance;
  }
  return { items, total };
}

function wrap(text, available, indent, fontStr, size, tracking, optical = true) {
  const chars = split(text), lines = [];
  let start = 0;
  while (start < chars.length) {
    if (start > 0) while (start < chars.length && chars[start] === ' ') start++;
    if (start >= chars.length) break;
    const inset = start === 0 ? indent : 0;
    const room = available - inset;
    let end = start;
    while (end < chars.length) {
      const candidate = chars.slice(start, end + 1);
      const { total } = layoutGlyphs(candidate, fontStr, size, tracking, optical);
      if (total > room && end > start) break;
      end++;
    }
    if (end === start) end++;
    if (end < chars.length) {
      if (isLatin.test(chars[end])) {
        let word = end;
        while (word > start && isLatin.test(chars[word - 1])) word--;
        if (word > start) end = word;
      }
      while (end > start + 1 && (opening.test(chars[end - 1]) || closing.test(chars[end]))) end--;
    }
    let sliceEnd = end;
    while (sliceEnd > start + 1 && chars[sliceEnd - 1] === ' ') sliceEnd--;
    const slice = chars.slice(start, sliceEnd);
    const { items, total } = layoutGlyphs(slice, fontStr, size, tracking, optical);
    lines.push({
      chars: slice,
      items,
      total,
      text: slice.join(''),
      inset,
      last: end >= chars.length
    });
    start = end;
  }
  return lines;
}

function detectGenre(lines) {
  const spoken = /^(?:[“「『"—]|(?:问|答|[^，。！？：:\s]{1,5})[：:])/u;
  if (lines.length >= 2 && lines.filter(line => spoken.test(line.trimStart())).length >= lines.length * 0.6) return 'dialogue';
  const short = lines.filter(line => line.trim().length <= 18).length;
  if (lines.length >= 3 && short >= lines.length * 0.8 &&
      lines.filter(line => /[。！？.!?][”’」』"]?$/.test(line.trimEnd())).length < lines.length / 2) return 'verse';
  return 'prose';
}

function paginate(text, author, p, f, requestedGenre) {
  const raw = text.replace(/\r\n|[\r\u2028\u2029]/gu, '\n').split('\n');
  const paragraphs = raw.filter(s => s.trim());
  const genre = requestedGenre === 'auto' ? detectGenre(paragraphs) : requestedGenre;
  const isVerse = genre === 'verse';
  // Give short passages a larger face. Longer works retain a consistent body size on every page.
  const length = paragraphs.reduce((n, line) => n + line.trim().length, 0);
  const short = paragraphs.length <= 2 && genre === 'prose';
  const boost = short ? Math.round(22 * Math.max(0, 1 - length / 120)) : 0;
  f = { ...f, size: f.size + boost };

  const size = f.size;
  const leading = p.leading + f.leadingOffset + boost + (isVerse ? 6 : 0);
  const tracking = p.isDark ? f.nightTracking : f.tracking;
  const bodyFont = face(f, size);
  const available = width - 2 * layout.margin;
  const indent = genre === 'prose' && !boost ? 2 * (size + tracking) : 0;
  const pages = [[]];
  const limit = height - layout.bottom;
  let page = pages[0], y = layout.top + size;

  function next() {
    page = [];
    pages.push(page);
    y = layout.top + size;
  }

  let group = [];
  function placeGroup() {
    if (!group.length) return;
    const groupHeight = (group.length - 1) * leading;
    if (isVerse && page.length && groupHeight <= limit - layout.top - size && y + groupHeight > limit) next();
    for (let i = 0; i < group.length; i++) {
      const needsTwoLines = (i === 0 && group.length > 1) || group.length - i === 2;
      if (y > limit || (page.length && needsTwoLines && y + leading > limit)) next();
      page.push({ ...group[i], y });
      y += leading;
    }
    group = [];
  }

  for (const rawLine of raw) {
    if (!rawLine.trim()) {
      if (isVerse && group.length) {
        placeGroup();
        y += leading * 0.62;
      }
      continue;
    }
    const lines = wrap(isVerse ? rawLine.trimEnd() : rawLine.trim(), available, indent, bodyFont, size, tracking);
    for (const line of lines) group.push(line);
    if (!isVerse) {
      placeGroup();
      y += genre === 'dialogue' ? p.gap * 0.65 : p.gap;
    }
  }
  placeGroup();

  if (author.trim()) {
    const sigSize = Math.round(size * 0.8);
    const sigTracking = Math.round(sigSize * 0.14);
    const sigFont = face(f, sigSize);
    const sigLeading = Math.round(sigSize * 1.55);
    const signed = wrap(author.trim(), available, 0, sigFont, sigSize, sigTracking, false);
    const signatureHeight = (signed.length - 1) * sigLeading;
    const minSigOffset = leading * 1.65;

    if (page.length && page.at(-1).y + minSigOffset + signatureHeight > limit) {
      const tail = page.splice(-Math.min(2, page.length));
      if (page.length) next();
      tail.forEach((item, i) => page.push({ ...item, y: layout.top + size + i * leading }));
    }
    const base = Math.min(limit - signatureHeight, (page.at(-1)?.y ?? layout.top) + leading * 1.85);
    signed.forEach((line, i) => page.push({
      ...line,
      signed: true,
      sigFirst: i === 0,
      sigSize,
      sigFont,
      y: base + i * sigLeading
    }));
  }
  if (pages.length === 1 && page.length) {
    const freeSpace = limit - page.at(-1).y;
    const shift = Math.max(0, Math.round(freeSpace * (genre === 'dialogue' ? 0.26 : 0.41)));
    for (const line of page) line.y += shift;
  }
  return { pages, size, genre };

}

function mulberry32(seed) {
  return function () {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePeriodicNoise(gridSize, rand) {
  const grid = new Float32Array(gridSize * gridSize);
  for (let i = 0; i < grid.length; i++) grid[i] = (rand() - 0.5) * 2;
  return (x, y, span) => {
    const gx = ((x % span) + span) % span / span * gridSize;
    const gy = ((y % span) + span) % span / span * gridSize;
    const x0 = Math.floor(gx) % gridSize, y0 = Math.floor(gy) % gridSize;
    const x1 = (x0 + 1) % gridSize, y1 = (y0 + 1) % gridSize;
    const fx = gx - Math.floor(gx), fy = gy - Math.floor(gy);
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = grid[y0 * gridSize + x0] + (grid[y0 * gridSize + x1] - grid[y0 * gridSize + x0]) * sx;
    const b = grid[y1 * gridSize + x0] + (grid[y1 * gridSize + x1] - grid[y1 * gridSize + x0]) * sx;
    return a + (b - a) * sy;
  };
}

const tileCache = new Map();
function getPaperTile(key) {
  if (tileCache.has(key)) return tileCache.get(key);
  const p = papers[key];
  const S = 256;
  const tile = document.createElement('canvas');
  tile.width = tile.height = S;
  const ctx = tile.getContext('2d');
  const img = ctx.createImageData(S, S);
  const data = img.data;
  const rand = mulberry32(4219 + key.length * 131);

  const mottleNoise = makePeriodicNoise(16, rand);
  const toothNoise = p.craft === 'cotton' ? makePeriodicNoise(64, rand) : null;

  const [r0, g0, b0] = p.paper;
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));

  for (let y = 0; y < S; y++) {
    // Subtle laid-paper horizontal wire modulation for vintage parchment (16px pitch)
    const laidWave = p.craft === 'laid' ? Math.sin((y / 16) * Math.PI * 2) * 1.15 : 0;
    for (let x = 0; x < S; x++) {
      const idx = (y * S + x) * 4;
      const mottle = mottleNoise(x, y, S) * p.mottle;
      const grain = ((rand() + rand()) - 1) * p.grain;
      let craftDelta = laidWave;

      if (p.craft === 'laid') {
        // Ultra-faint vertical chain wire mark every 128px
        const dChain = Math.min(x % 128, 128 - (x % 128));
        if (dChain < 2) craftDelta -= (2 - dChain) * 0.55;
      } else if (toothNoise) {
        // Cold-press directional micro-emboss: top-left grazing light over cotton tooth
        const h0 = toothNoise(x, y, S);
        const hx = toothNoise(x + 2, y, S);
        const hy = toothNoise(x, y + 2, S);
        craftDelta += ((h0 - hx) + (h0 - hy)) * p.emboss;
      }

      const warm = mottle * 0.18;
      const delta = mottle + grain + craftDelta;
      data[idx] = clamp(r0 + delta + warm);
      data[idx + 1] = clamp(g0 + delta);
      data[idx + 2] = clamp(b0 + delta - warm);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Sparse organic bark/flax pulp flecks on vintage laid parchment
  if (p.craft === 'laid' && p.fleckColor) {
    ctx.fillStyle = p.fleckColor;
    for (let i = 0; i < 22; i++) {
      const x = rand() * S, y = rand() * S;
      const rx = 0.6 + rand() * 0.9, ry = 0.45 + rand() * 0.65;
      const rot = rand() * Math.PI;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Seamless organic paper fibers (craft-specific length & orientation)
  ctx.lineCap = 'round';
  for (let i = 0; i < p.fibers; i++) {
    const x = rand() * S, y = rand() * S;
    const isBamboo = p.craft === 'bamboo';
    const len = isBamboo ? (12 + rand() * 18) : (6 + rand() * 16);
    const angle = isBamboo ? ((rand() - 0.5) * 0.52) : (rand() * Math.PI * 2);
    const bend = (rand() - 0.5) * (isBamboo ? 4 : 6);
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    const cx = (x + x2) / 2 - Math.sin(angle) * bend;
    const cy = (y + y2) / 2 + Math.cos(angle) * bend;
    ctx.strokeStyle = rand() > 0.62 ? p.fiberLight : p.fiberDark;
    ctx.lineWidth = isBamboo ? (0.55 + rand() * 0.45) : (0.65 + rand() * 0.55);
    for (const ox of [-S, 0, S]) {
      for (const oy of [-S, 0, S]) {
        if (Math.max(x + ox, x2 + ox) < -4 || Math.min(x + ox, x2 + ox) > S + 4 ||
            Math.max(y + oy, y2 + oy) < -4 || Math.min(y + oy, y2 + oy) > S + 4) continue;
        ctx.beginPath();
        ctx.moveTo(x + ox, y + oy);
        ctx.quadraticCurveTo(cx + ox, cy + oy, x2 + ox, y2 + oy);
        ctx.stroke();
      }
    }
  }

  tileCache.set(key, tile);
  return tile;
}

async function makeImage(canvas, lines, paperKey, fontKey, pageIndex, totalPages, size, genre) {
  const p = papers[paperKey], f = fonts[fontKey];
  const ctx = canvas.getContext('2d');
  const tile = getPaperTile(paperKey);
  const pattern = ctx.createPattern(tile, 'repeat');
  const available = width - 2 * layout.margin;

  // Base physical paper texture
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, width, height);

  // Ambient directional daylight, soft page vignette & subtle left spine depth
  const lightGrad = ctx.createLinearGradient(0, 0, width, height);
  lightGrad.addColorStop(0, p.isDark ? 'rgba(255,248,236,0.024)' : 'rgba(255,254,250,0.22)');
  lightGrad.addColorStop(0.55, 'rgba(0,0,0,0)');
  lightGrad.addColorStop(1, p.vignette);
  ctx.fillStyle = lightGrad;
  ctx.fillRect(0, 0, width, height);

  const rad = ctx.createRadialGradient(width * 0.48, height * 0.44, width * 0.35, width * 0.5, height * 0.5, height * 0.68);
  rad.addColorStop(0, 'rgba(0,0,0,0)');
  rad.addColorStop(1, p.vignette);
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, width, height);

  const spineGrad = ctx.createLinearGradient(0, 0, 32, 0);
  spineGrad.addColorStop(0, p.spine);
  spineGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(0, 0, 32, height);

  // Typography pass
  const [ir, ig, ib] = p.ink;
  const bodyFont = face(f, size);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  for (const line of lines) {
    if (line.signed) {
      if (line.sigFirst) {
        ctx.save();
        ctx.strokeStyle = p.muted;
        ctx.globalAlpha = 0.36;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(width / 2 - 26, line.y - size * 1.1);
        ctx.lineTo(width / 2 + 26, line.y - size * 1.1);
        ctx.stroke();
        ctx.restore();
      }
      ctx.font = line.sigFont;
      ctx.fillStyle = `rgba(${ir},${ig},${ib},0.78)`;
      let sx = (width - line.total) / 2;
      for (const it of line.items) {
        ctx.fillText(it.ch, sx + it.leftShift, line.y);
        sx += it.advance;
      }
      continue;
    }

    ctx.font = bodyFont;
    ctx.fillStyle = `rgba(${ir},${ig},${ib},0.94)`;
    const items = line.items;
    const gaps = items.length - 1;
    let extraPerGap = 0;

    if (genre === 'prose' && !line.last && gaps > 0) {
      const lastChar = items[items.length - 1].ch;
      const opticalEnd = trailingSoft.test(lastChar) ? size * 0.14 : 0;
      const room = available - line.inset;
      const slack = room - (line.total - opticalEnd);
      if (slack > -size * 0.25 && slack < size * 2.2) {
        extraPerGap = Math.min(size * 0.3, slack / gaps);
      }
    }

    let x = layout.margin + line.inset;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      ctx.fillText(it.ch, x + it.leftShift, line.y);
      x += it.advance + (i < gaps ? extraPerGap : 0);
    }
  }

  // Subtle bottom folio for multi-page documents
  if (totalPages > 1) {
    ctx.save();
    ctx.fillStyle = p.muted;
    ctx.globalAlpha = p.isDark ? 0.48 : 0.56;
    ctx.font = '24px Georgia,"Times New Roman",serif';
    ctx.textAlign = 'center';
    const cur = String(pageIndex + 1).padStart(2, '0');
    const tot = String(totalPages).padStart(2, '0');
    ctx.fillText(cur + '  ·  ' + tot, width / 2, layout.folioY);
    ctx.restore();
  }

  // Ink-into-paper fiber absorption pass
  ctx.save();
  ctx.globalAlpha = p.absorb;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG')), 'image/png'));
}

let generation = 0, current = 0, pages = [], pageStyle, originalURL = '', saving = false;
const imageCache = new Map();
let request = 0;
const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.userAgent));
const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.userAgent));
const isWeChat = /MicroMessenger/i.test(navigator.userAgent);

function currentRenderKey() {
  const text = state.text.trim() ? state.text : sample;
  const author = state.text.trim() ? state.author : '';
  return [text, author, state.paper, state.font, state.genre, layout.margin].join('\0');
}

function extractTitle(text) {
  const lines = text.replace(/\r\n|[\r\u2028\u2029]/gu, '\n').split('\n').map(s => s.trim()).filter(Boolean);
  if (!lines.length) return '';
  let candidate = lines[0]
    .replace(/^#+\s*/, '')
    .replace(/^(?:《([^》]+)》|「([^」]+)」|『([^』]+)』|【([^】]+)】|“([^”]+)”|\[([^\]]+)\])$/, (_, ...m) => m.find(Boolean) || '')
    .trim();

  // Standalone short heading line without sentence-ending punctuation
  const isHeading = lines.length > 1 && split(candidate).length <= 20 && !/[。！？.!?]$/.test(candidate);
  if (!isHeading) {
    const firstSentence = candidate.split(/[。！？!?]/u)[0].trim();
    const sentChars = split(firstSentence);
    if (sentChars.length >= 2 && sentChars.length <= 16) {
      candidate = firstSentence;
    } else {
      const firstClause = firstSentence.split(/[，、；,;：:]/u)[0].trim();
      const clauseChars = split(firstClause);
      if (clauseChars.length >= 4 && clauseChars.length <= 16) {
        candidate = firstClause;
      } else {
        candidate = split(firstSentence || candidate).slice(0, 16).join('');
      }
    }
  }

  // Strip OS-reserved filename chars (Windows / Android FAT / macOS / iOS Files)
  candidate = candidate
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[.\s\-_]+|[.\s\-_]+$/g, '');

  const chars = split(candidate);
  return chars.length > 18 ? chars.slice(0, 18).join('').replace(/[.\s\-_]+$/g, '') : candidate;
}

function documentBaseName() {
  const text = state.text.trim() ? state.text : sample;
  return extractTitle(text) || (papers[state.paper].label + '-' + fonts[state.font].label);
}

function pageFileName(index) {
  const base = documentBaseName();
  if (pages.length <= 1) return base + '.png';
  const pad = Math.max(2, String(pages.length).length);
  return base + '-' + String(index + 1).padStart(pad, '0') + '.png';
}

function saveButtonLabel() {
  if (isAppleMobile && !isWeChat) return state.albumPages.includes(current) ? '已确认保存此页' : '保存到相册';
  if (state.savedKey && state.savedKey === currentRenderKey()) return isMobile ? '已发起下载' : '已保存';
  return pages.length > 1 ? '保存 ' + pages.length + ' 张' : '保存图片';
}

async function buildPageFile(index) {
  const cached = imageCache.get(index);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  try {
    canvas.width = width;
    canvas.height = height;
    const blob = await makeImage(canvas, pages[index], state.paper, state.font, index, pages.length, pageStyle.size, pageStyle.genre);
    const file = new File([blob], pageFileName(index), { type: 'image/png' });
    if (imageCache.size >= 4) imageCache.delete(imageCache.keys().next().value);
    imageCache.set(index, file);
    return file;
  } finally {
    canvas.width = canvas.height = 1;
  }
}

async function display(index) {
  if (!pages[index]) return;
  const ticket = ++request;
  current = index;
  $('save').disabled = true;
  $('prev').disabled = index === 0;
  $('next').disabled = index === pages.length - 1;
  $('counter').textContent = (index + 1) + ' / ' + pages.length;
  $('sheet').setAttribute('aria-busy', 'true');
  $('pageImage').hidden = true;
  $('loading').textContent = '正在生成书页…';
  $('loading').hidden = false;
  try {
    const file = await buildPageFile(index);
    if (ticket !== request) return;
    if (originalURL) URL.revokeObjectURL(originalURL);
    originalURL = URL.createObjectURL(file);
    $('pageImage').src = originalURL;
    $('pageImage').alt = pages[index].map(line => line.text).join('');
    $('pageImage').hidden = false;
    $('loading').hidden = true;
    $('save').disabled = saving;
    $('save').querySelector('span').textContent = saveButtonLabel();
  } catch {
    if (ticket === request) $('loading').textContent = '生成失败，请重新预览。';
  } finally {
    if (ticket === request) $('sheet').setAttribute('aria-busy', 'false');
  }
}

async function render() {
  const token = ++generation;
  request++;
  imageCache.clear();
  pages = [];
  const f = fonts[state.font], p = papers[state.paper];
  const text = state.text.trim() ? state.text : sample;
  const author = state.text.trim() ? state.author : '';
  $('save').disabled = $('prev').disabled = $('next').disabled = true;
  $('pageImage').hidden = true;
  $('loading').hidden = false;
  $('loading').textContent = '正在排版…';
  $('sheet').setAttribute('aria-busy', 'true');
  $('counter').textContent = '…';
  $('status').textContent = '';
  $('save').querySelector('span').textContent = saveButtonLabel();
  document.body.dataset.paper = state.paper;
  document.querySelector('meta[name=theme-color]').content = p.themeColor;
  const genreNames = { prose: '散文', verse: '诗歌', dialogue: '对话' };
  const detected = detectGenre(text.replace(/\r\n|[\r\u2028\u2029]/gu, '\n').split('\n').filter(s => s.trim()));
  const activeGenre = state.genre === 'auto' ? detected : state.genre;
  $('genreLabel').textContent = genreNames[activeGenre] || '散文';
  $('autoGenreHint').textContent = genreNames[detected] || '';
  for (const k of Object.keys(papers)) $('paper-' + k).setAttribute('aria-pressed', String(k === state.paper));
  for (const k of Object.keys(fonts)) $('font-' + k).setAttribute('aria-pressed', String(k === state.font));
  for (const button of genreButtons) button.setAttribute('aria-checked', String(button.dataset.genre === state.genre));
  try {
    let fontFailed = false;
    try { await document.fonts.load(face(f), '书页'); } catch { fontFailed = true; }
    if (token !== generation) return;
    widthCaches.clear();
    pageStyle = paginate(text, author, p, f, state.genre);
    pages = pageStyle.pages;
    if (fontFailed) $('status').textContent = '已使用设备字体排版。';
    await display(0);
  } catch {
    if (token === generation) {
      $('loading').textContent = '暂时无法排版，请重新预览。';
      $('sheet').setAttribute('aria-busy', 'false');
    }
  }
}
function setGenreMenu(open) {
  $('genreMenu').hidden = !open;
  $('genreToggle').setAttribute('aria-expanded', String(open));
}
$('genreToggle').onclick = () => setGenreMenu($('genreMenu').hidden);
document.addEventListener('pointerdown', e => {
  if ($('genreMenu').hidden) return;
  if (!$('genreMenu').contains(e.target) && !$('genreToggle').contains(e.target)) setGenreMenu(false);
});
function selectStyle(property, key) {
  if (state[property] === key || saving) return;
  state.albumPages = [];
  state[property] = key;
  persist();
  render();
}
for (const key of Object.keys(papers)) $('paper-' + key).onclick = () => selectStyle('paper', key);
for (const key of Object.keys(fonts)) $('font-' + key).onclick = () => selectStyle('font', key);
const genreButtons = document.querySelectorAll('button[data-genre]');
for (const button of genreButtons) button.onclick = () => { setGenreMenu(false); selectStyle('genre', button.dataset.genre); };

$('prev').onclick = () => display(current - 1);
$('next').onclick = () => display(current + 1);

let touch;
$('sheet').addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
$('sheet').addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) display(current + (dx < 0 ? 1 : -1));
  touch = null;
}, { passive: true });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('genreMenu').hidden) { setGenreMenu(false); return; }
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight') display(current + 1);
  if (e.key === 'ArrowLeft') display(current - 1);
});

function edit() {
  setGenreMenu(false);
  $('bodyText').value = state.text;
  $('author').value = state.author;
  $('bodyText').setCustomValidity('');
  $('editor').showModal();
  $('bodyText').focus();
}
$('edit').onclick = edit;
$('bodyText').oninput = () => $('bodyText').setCustomValidity('');
$('editorForm').onsubmit = e => {
  e.preventDefault();
  if (!$('bodyText').value.trim()) {
    $('bodyText').setCustomValidity('请贴入正文');
    $('bodyText').reportValidity();
    return;
  }
  if (state.text !== $('bodyText').value || state.author !== $('author').value.trim()) state.albumPages = [];
  state.text = $('bodyText').value;
  state.author = $('author').value.trim();
  persist();
  $('edit').querySelector('span').textContent = '编辑文字';
  $('editor').close();
  render();
};

document.querySelectorAll('dialog .close').forEach(button => button.onclick = () => button.closest('dialog').close());

const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[i] = c >>> 0;
}

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

async function packZip(files) {
  const enc = new TextEncoder();
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const nameBytes = enc.encode(file.name);
    const data = new Uint8Array(await file.arrayBuffer());
    const crc = crc32(data);

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, dosTime, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    local.setUint16(28, 0, true);
    localParts.push(new Uint8Array(local.buffer), nameBytes, data);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0x0800, true);
    central.setUint16(10, 0, true);
    central.setUint16(12, dosTime, true);
    central.setUint16(14, dosDate, true);
    central.setUint32(16, crc, true);
    central.setUint32(20, data.length, true);
    central.setUint32(24, data.length, true);
    central.setUint16(28, nameBytes.length, true);
    central.setUint16(30, 0, true);
    central.setUint16(32, 0, true);
    central.setUint16(34, 0, true);
    central.setUint16(36, 0, true);
    central.setUint32(38, 0, true);
    central.setUint32(42, offset, true);
    centralParts.push(new Uint8Array(central.buffer), nameBytes);

    offset += 30 + nameBytes.length + data.length;
  }

  let centralSize = 0;
  for (const part of centralParts) centralSize += part.length;

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(4, 0, true);
  end.setUint16(6, 0, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  end.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, new Uint8Array(end.buffer)], { type: 'application/zip' });
}

function triggerDownload(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

let photoPage = 0;
let photoRequest = 0;
function openAlbumPage(index) {
  const ticket = ++photoRequest;
  photoPage = index;
  const dialog = $('photoDialog'), img = $('photoOriginal'), confirm = $('photoConfirm');
  if (!dialog.open) dialog.showModal();
  img.hidden = true;
  confirm.disabled = true;
  const alreadyConfirmed = state.albumPages.includes(index);
  confirm.textContent = alreadyConfirmed ? '完成' : '我已保存此页';
  $('photoProgress').textContent = '正在准备原图…';
  const currentRequest = () => ticket === photoRequest && dialog.open;
  const failed = () => {
    if (currentRequest()) $('photoProgress').textContent = '原图加载失败，请关闭后重试。';
  };
  buildPageFile(index).then(file => {
    if (!currentRequest()) return;
    const reader = new FileReader();
    reader.onerror = failed;
    reader.onload = () => {
      if (!currentRequest()) return;
      img.onload = () => {
        if (!currentRequest()) return;
        img.hidden = false;
        confirm.disabled = false;
        $('photoProgress').textContent = '第 ' + (index + 1) + ' / ' + pages.length + ' 页'
          + (alreadyConfirmed ? ' · 此页已确认保存' : '');
      };
      img.onerror = failed;
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }).catch(failed);
}
$('photoDialog').addEventListener('close', () => {
  photoRequest++;
  const img = $('photoOriginal');
  img.onload = img.onerror = null;
  img.removeAttribute('src');
  $('save').querySelector('span').textContent = saveButtonLabel();
});
$('photoConfirm').onclick = () => {
  if (!state.albumPages.includes(photoPage)) {
    state.albumPages.push(photoPage);
    persist();
    $('status').textContent = '已确认保存 ' + state.albumPages.length + ' / ' + pages.length + ' 页';
    const next = pages.findIndex((_, i) => i > photoPage && !state.albumPages.includes(i));
    const pending = next >= 0 ? next : pages.findIndex((_, i) => !state.albumPages.includes(i));
    if (pending >= 0) { openAlbumPage(pending); return; }
  }
  $('photoDialog').close();
};

$('save').onclick = async () => {
  setGenreMenu(false);
  if (!pages.length || saving) return;

  if (isWeChat) {
    $('status').textContent = '微信内请直接长按上方书页图片存入相册';
    return;
  }

  if (isAppleMobile) {
    openAlbumPage(current);
    return;
  }
  const key = currentRenderKey();
  if (state.savedKey === key && !isMobile) {
    $('status').textContent = '已经保存过当前图片';
    return;
  }

  saving = true;
  const token = generation;
  $('save').disabled = true;
  const labelEl = $('save').querySelector('span');
  const total = pages.length;
  const baseName = documentBaseName();

  try {
    // Desktop: single-file Save As picker (allows Downloads, Desktop, and any folder without Chrome's folder-picker block)
    if (!isMobile) {
      const isMulti = total > 1;
      const targetName = isMulti ? baseName + '.zip' : pageFileName(0);
      let handle = null;
      if (typeof window.showSaveFilePicker === 'function') {
        const t0 = performance.now();
        try {
          handle = await window.showSaveFilePicker({
            id: 'long-text-cards',
            suggestedName: targetName,
            types: [isMulti
              ? { description: 'ZIP 压缩包', accept: { 'application/zip': ['.zip'] } }
              : { description: 'PNG 图片', accept: { 'image/png': ['.png'] } }]
          });
        } catch (err) {
          if (err && err.name === 'AbortError' && performance.now() - t0 > 120) return;
        }
      }

      const files = [];
      for (let i = 0; i < total; i++) {
        if (token !== generation) return;
        labelEl.textContent = isMulti ? '打包中 ' + (i + 1) + '/' + total : '保存中…';
        files.push(await buildPageFile(i));
      }
      const output = isMulti ? await packZip(files) : files[0];

      if (handle) {
        const writable = await handle.createWritable();
        await writable.write(output);
        await writable.close();
        state.savedKey = key;
        persist();
        $('status').textContent = '已保存「' + handle.name + '」';
        return;
      }

      triggerDownload(output, targetName);
      state.savedKey = key;
      persist();
      $('status').textContent = isMulti ? '已保存完成「' + targetName + '」' : '已保存完成';
      return;
    }

    // Mobile: direct PNG downloads without share sheet or intermediate modal
    for (let i = 0; i < total; i++) {
      if (token !== generation) return;
      if (total > 1) labelEl.textContent = '保存中 ' + (i + 1) + '/' + total;
      const file = await buildPageFile(i);
      triggerDownload(file, file.name);
      if (i + 1 < total) await new Promise(r => setTimeout(r, 220));
    }
    state.savedKey = key;
    persist();
    $('status').textContent = '已发起图片下载，请在浏览器下载记录中查看。';
  } catch (error) {
    if (error && error.name === 'AbortError') return;
    $('status').textContent = '保存失败，请重试';
  } finally {
    saving = false;
    if (token === generation) {
      $('save').disabled = false;
      labelEl.textContent = saveButtonLabel();
    }
  }
};

if (state.text.trim()) $('edit').querySelector('span').textContent = '编辑文字';
render();
