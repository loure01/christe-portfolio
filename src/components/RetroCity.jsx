import React, { useEffect, useRef, useState } from 'react';

const mulberry = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hashf = (a, b) => {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
};
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixc = (a, b, t) => `rgb(${(a[0] + (b[0] - a[0]) * t) | 0},${(a[1] + (b[1] - a[1]) * t) | 0},${(a[2] + (b[2] - a[2]) * t) | 0})`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const P = (s, n) => [hex(s), hex(n)];
const PAL = {
  sky: [P('#10253f', '#04060b'), P('#1c3f63', '#060a12'), P('#3b5f78', '#09101c'), P('#c98458', '#0c1626'), P('#f0a35e', '#112038'), P('#ffd27a', '#1a2c4a')],
  far: P('#2a3a52', '#0b1424'),
  mid: P('#1c2738', '#070d18'),
  near: P('#111925', '#04070c'),
  off: P('#26354a', '#0d1626'),
  stone: P('#3b4a63', '#0c1424'),
  street: P('#1a2230', '#0a0f18'),
  walk: P('#2a3446', '#111a29'),
  edge: P('#4a5d78', '#16233a'),
  track: P('#1b2331', '#05080d'),
  esc: P('#3a465b', '#17233a')
};
const col = (pair, n) => mixc(pair[0], pair[1], n);

const FONT = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110',
  E: '111100110100111', H: '101101111101101', I: '111010010010111', L: '100100100100111',
  N: '101111111111101', O: '111101101101111', P: '110101110100100', R: '110101110101101',
  T: '111010010010010', X: '101101010101101', Y: '101101010010010'
};
const WORDS = ['HOTEL', 'DINER', 'BAR', 'OPEN', 'NYC', 'TAXI'];
const SIGN_COLORS = ['#ff3b5c', '#2de2c9', '#ffd23f', '#ff7a45'];
const FW_COLORS = ['#ffd23f', '#ff3b5c', '#2de2c9', '#ffffff', '#ff7a45', '#7fc4ff'];
const AWNING = ['#b0303c', '#2a7f6f', '#c58a2b'];
const SKIP = 'a,button,input,textarea,select,summary,img,video,h1,h2,h3,h4,p,li,dt,dd,span,label,nav,header,footer,article,.fixed,.card-surface,[role="button"],[role="dialog"],[role="group"],[data-card]';

export default function RetroCity() {
  const canvasRef = useRef(null);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 11000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ctx.imageSmoothingEnabled = false;

    let S = 3, W = 320, H = 200, GY = 170, u = 1;
    let world = null, taxis = [], vents = [], rng = mulberry(5);
    let night = 0.2, sp = 0, spT = 0, shake = 0;
    let t = 0, last = 0, raf = 0, lastFill = '';
    let heli = null, heliT = 8;
    let subway = { on: false, x: 0, dir: 1, cars: 5 };
    let subwayT = 14;
    let steamT = 0;
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const ptr = { ax: -99, ay: -99, on: false, seen: 0 };
    const sparks = [], rockets = [], puffs = [], drops = [];
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    let yaw = 0, drag = null, vpX = 160, vpY = 80, hover = null;

    const layout = () => {
      S = Math.max(2, Math.round(window.innerHeight / 260));
      W = Math.ceil(window.innerWidth / S);
      H = Math.ceil(window.innerHeight / S);
      c.width = W; c.height = H;
      c.style.width = `${W * S}px`; c.style.height = `${H * S}px`;
      ctx.imageSmoothingEnabled = false;
      u = H / 270;
      GY = Math.round(H * 0.855);
      rng = mulberry(2024);

      const row = (minH, maxH, minW, maxW, idBase, gap) => {
        const out = []; let x = -70;
        while (x < W + 70) {
          const w = Math.round(minW + rng() * (maxW - minW));
          const h = Math.round((minH + rng() * (maxH - minH)) * u);
          out.push({ x, w, h, id: idBase + out.length, step: rng() < 0.4, tank: rng() < 0.28, ant: rng() < 0.3, tint: Math.floor(rng() * 3), esc: rng() < 0.6, force: 0, flash: 0, pop: 0 });
          x += w + Math.round(rng() * gap);
        }
        return out;
      };
      const far = row(30, 92, 14, 30, 1000, 2);
      const mid = row(48, 125, 16, 32, 2000, 8);
      const near = row(20, 50, 18, 38, 3000, 10);
      const signs = [];
      mid.forEach((b) => {
        if (b.w >= 19 && rng() < 0.35 && signs.length < 7) {
          const word = WORDS[Math.floor(rng() * WORDS.length)];
          const sw = word.length * 4 - 1;
          if (sw <= b.w - 4) signs.push({ b, word, sw, dy: Math.round(b.h * (0.2 + rng() * 0.5)), c: SIGN_COLORS[Math.floor(rng() * 4)], seed: rng() * 100 });
        }
      });
      world = { far, mid, near, signs, emp: Math.round(W * 0.68), chr: Math.round(W * 0.27) };
      taxis = Array.from({ length: Math.max(4, Math.round(W / 110)) }, (_, i) => ({ x: rng() * W, lane: i % 2, v: 16 + rng() * 14, honk: 0 }));
      vents = [Math.round(W * 0.33), Math.round(W * 0.78)];
      drops.length = 0;
      for (let i = 0; i < Math.min(220, Math.round(W / 2)); i++) drops.push({ x: rng() * W, y: rng() * H, z: 0.15 + rng() * 0.85, phase: rng() * 6.28 });
    };

    const offX = (p) => Math.round(((m.x - 0.5) * -44 - yaw * 60) * p);
    const offY = (p) => Math.round(sp * 10 * p);
    const laneY = (lane) => GY + Math.round((H - GY) * (lane === 0 ? 0.42 : 0.82));

    const quad = (pts, color) => {
      ctx.fillStyle = color; lastFill = '';
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath(); ctx.fill();
    };
    const prism = (x, y, w, bottom, k, side, roof) => {
      const back = (px, py) => [px + (vpX - px) * k, py + (vpY - py) * k];
      const sx = vpX > x + w ? x + w : vpX < x ? x : null;
      if (sx !== null) quad([[sx, y], back(sx, y), back(sx, bottom), [sx, bottom]], side);
      if (y > vpY) quad([[x, y], [x + w, y], back(x + w, y), back(x, y)], roof);
      return sx;
    };
    const depthSides = (row, p, k, n, side) => {
      row.forEach((b) => {
        const x = b.x + offX(p), y = GY - b.h + offY(p) - Math.round(b.pop * 9);
        if (x > W + 40 || x + b.w < -40) return;
        const depth = k + b.pop * 0.08;
        const sx = prism(x, y, b.w, GY + 2, depth, col(side, n), col(PAL.stone, n));
        if (sx === null) return;
        for (let yy = y + 5, r = 0; yy < GY - 8; yy += 7, r++) {
          if (hashf(b.id, r) > 0.25 + 0.4 * n) continue;
          R(sx + (vpX - sx) * depth * 0.5, yy + (vpY - yy) * depth * 0.5, 1, 2, '#c9a45c');
        }
      });
    };
    const R = (x, y, w, h, color) => {
      if (color !== lastFill) { ctx.fillStyle = color; lastFill = color; }
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    const drawText = (str, x, y, color) => {
      for (let ci = 0; ci < str.length; ci++) {
        const g = FONT[str[ci]]; if (!g) continue;
        for (let i = 0; i < 15; i++) if (g[i] === '1') R(x + ci * 4 + (i % 3), y + ((i / 3) | 0), 1, 1, color);
      }
    };
    const withAlpha = (a, fn) => { ctx.globalAlpha = clamp(a, 0, 1); fn(); ctx.globalAlpha = 1; lastFill = ''; };

    const windows = (b, bx, by, litP, aMul, cursor) => {
      const cols = Math.floor((b.w - 3) / 4), rows = Math.floor((b.h - 5) / 5);
      const warm = '#ffd978', cool = '#b9f0ff', hot = '#fff3b0', off = col(PAL.off, night);
      for (let r = 0; r < rows; r++) {
        for (let cc = 0; cc < cols; cc++) {
          const wx = bx + 2 + cc * 4, wy = by + 3 + r * 5;
          if (wx < -4 || wx > W) continue;
          const id = b.id * 997 + r * 37 + cc;
          const s = hashf(id, 0);
          let lit = hashf(id, Math.floor(t / 6 + s * 7)) < litP;
          let colr = lit ? (s > 0.8 ? cool : warm) : off;
          if (b.force === 1) { lit = true; colr = warm; } else if (b.force === -1) { lit = false; colr = off; }
          if (cursor) {
            const dx = wx - ptr.ax, dy = wy - ptr.ay;
            if (dx * dx + dy * dy < 700) { lit = true; colr = hot; }
          }
          if (b.flash > 0) colr = '#ffffff';
          if (aMul < 1) { ctx.globalAlpha = aMul; R(wx, wy, 2, 3, colr); ctx.globalAlpha = 1; } else R(wx, wy, 2, 3, colr);
        }
      }
    };

    const waterTank = (x, y) => {
      const wood = col(P('#3a2f2a', '#120d0b'), night);
      R(x + 1, y - 4, 1, 4, wood); R(x + 6, y - 4, 1, 4, wood);
      R(x, y - 11, 8, 7, wood);
      R(x + 1, y - 13, 6, 2, wood); R(x + 3, y - 15, 2, 2, wood);
    };

    const drawBuilding = (b, p, color, opts) => {
      const bx = b.x + offX(p), by = GY - b.h + offY(p) - Math.round(b.pop * 9);
      if (bx > W + 2 || bx + b.w < -2) return;
      R(bx, by, b.w, GY - by + 2, color);
      if (b.step) { R(bx + 3, by - Math.round(b.h * 0.14), b.w - 6, Math.round(b.h * 0.14), color); }
      const roofY = b.step ? by - Math.round(b.h * 0.14) : by;
      R(bx, by, b.w, 1, col(PAL.edge, night));
      if (opts.props) {
        if (b.tank) waterTank(bx + Math.round(b.w * 0.25), roofY);
        if (b.ant) {
          R(bx + b.w - 5, roofY - 10, 1, 10, color);
          if (Math.floor(t * 1.2 + b.id) % 2 === 0) R(bx + b.w - 5, roofY - 11, 1, 1, '#ff3b3b');
        }
      }
      if (opts.windows) windows(b, bx, by, opts.litP, opts.aMul, opts.cursor);
      if (opts.esc && b.esc) {
        const e = col(PAL.esc, night);
        for (let y = by + 8; y < GY - 6; y += 9) { R(bx + 2, y, b.w - 4, 1, e); R(bx + 2, y - 2, 1, 2, e); R(bx + b.w - 3, y - 2, 1, 2, e); }
        for (let y = by + 8, k = 0; y < GY - 15; y += 9, k++) for (let d = 0; d < 8; d++) R(bx + (k % 2 ? b.w - 5 - d / 2 : 3 + d / 2), y + d, 1, 1, e);
      }
      if (opts.store) {
        R(bx + 1, GY - 9, b.w - 2, 1, AWNING[b.tint]);
        R(bx + 2, GY - 8, b.w - 4, 6, night > 0.35 ? '#ffcf70' : '#6b5a3a');
        R(bx + 2, GY - 8, b.w - 4, 1, 'rgba(0,0,0,.25)');
      }
    };

    const spawnRocket = (ax, ay) => {
      if (reduce) return;
      rockets.push({ x: ax, y: GY, ty: clamp(ay, 12, GY - 20), vy: -(GY - ay) / 0.5 });
    };
    const explode = (x, y) => {
      const baseHue = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      const alt = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      for (let i = 0; i < 90; i++) {
        const z = 1 - (2 * (i + 0.5)) / 90, ring = Math.sqrt(1 - z * z), a = i * 2.39996;
        const v = 40 + Math.random() * 14;
        sparks.push({ x, y, z: 0, ox: x, oy: y, vx: Math.cos(a) * ring * v, vy: Math.sin(a) * ring * v, vz: z * v, life: 1 + Math.random() * 0.7, max: 1.7, c: i % 3 ? baseHue : alt });
      }
    };
    const honk = (tx) => { tx.honk = 0.9; };
    const startSubway = () => {
      if (subway.on) return;
      subway.on = true; subway.dir = Math.random() < 0.5 ? 1 : -1;
      subway.x = subway.dir > 0 ? -subway.cars * 24 : W + subway.cars * 24;
    };

    const HEROES = [
      {
        name: 'gwen',
        state: 'wait', timer: 1.0, dir: 1, ax: 0, ay: 0, L: 60, a0: -0.5, a1: 0.5, a: -0.5, tt: 0, dur: 1, old: null, landB: null, landX: 0, landT: 0, swings: 0, phase: 0,
        suit: { primary: '#f4f7fd', secondary: '#12151f', shin1: '#1c2236', shin2: '#12151f', accent1: '#ff4fa3', accent2: '#35d6ff', glove: '#ff4fa3', shoe: '#ff4fa3', head: '#f4f7fd', face: '#f3cba8', eye: '#12151f', glow: '#ff4fa3', web: '#eef5ff' }
      },
      {
        name: 'miles',
        state: 'wait', timer: 2.6, dir: -1, ax: 0, ay: 0, L: 60, a0: -0.5, a1: 0.5, a: -0.5, tt: 0, dur: 1, old: null, landB: null, landX: 0, landT: 0, swings: 0, phase: 1.3,
        suit: { primary: '#12151f', secondary: '#d92638', shin1: '#181c28', shin2: '#12151f', accent1: '#ff2e4c', accent2: '#d92638', glove: '#ff2e4c', shoe: '#ff2e4c', head: '#12151f', face: '#12151f', eye: '#f4f7fd', glow: '#ff2e4c', web: '#eef5ff' }
      },
      {
        name: 'tobey',
        state: 'wait', timer: 4.2, dir: 1, ax: 0, ay: 0, L: 60, a0: -0.5, a1: 0.5, a: -0.5, tt: 0, dur: 1, old: null, landB: null, landX: 0, landT: 0, swings: 0, phase: 2.5,
        suit: { primary: '#d62828', secondary: '#1d3b7a', shin1: '#1d3b7a', shin2: '#d62828', accent1: '#c0cad8', accent2: '#1d3b7a', glove: '#d62828', shoe: '#d62828', head: '#d62828', face: '#d62828', eye: '#ffffff', glow: '#3b82f6', web: '#eef5ff' }
      },
      {
        name: 'andrew',
        state: 'wait', timer: 5.8, dir: -1, ax: 0, ay: 0, L: 60, a0: -0.5, a1: 0.5, a: -0.5, tt: 0, dur: 1, old: null, landB: null, landX: 0, landT: 0, swings: 0, phase: 3.7,
        suit: { primary: '#e02f3f', secondary: '#16356b', shin1: '#16356b', shin2: '#e02f3f', accent1: '#16356b', accent2: '#ffd23f', glove: '#e02f3f', shoe: '#e02f3f', head: '#e02f3f', face: '#e02f3f', eye: '#ffffff', glow: '#ffd23f', web: '#eef5ff' }
      },
      {
        name: 'tom',
        state: 'wait', timer: 7.4, dir: 1, ax: 0, ay: 0, L: 60, a0: -0.5, a1: 0.5, a: -0.5, tt: 0, dur: 1, old: null, landB: null, landX: 0, landT: 0, swings: 0, phase: 4.9,
        suit: { primary: '#c81e2f', secondary: '#152238', shin1: '#152238', shin2: '#c81e2f', accent1: '#f5b82e', accent2: '#35d6ff', glove: '#f5b82e', shoe: '#f5b82e', head: '#c81e2f', face: '#c81e2f', eye: '#ffffff', glow: '#f5b82e', web: '#eef5ff' }
      }
    ];

    const vec = (th) => [Math.sin(th), Math.cos(th)];
    const pline = (x0, y0, x1, y1, w, color) => {
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
      const o = (w - 1) / 2;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        R(Math.round(x0 + (x1 - x0) * f - o), Math.round(y0 + (y1 - y0) * f - o), w, w, color);
      }
    };
    const disc = (cx, cy, r, color) => {
      for (let dy = -r; dy <= r; dy++) {
        const half = Math.round(Math.sqrt(r * r + 0.5 - dy * dy));
        R(cx - half, cy + dy, half * 2 + 1, 1, color);
      }
    };
    const angleAt = (G, tau) => {
      const k = Math.PI * 0.72;
      const e = Math.sin((tau - 0.5) * k) / Math.sin(0.5 * k);
      return (G.a0 + G.a1) / 2 + ((G.a1 - G.a0) / 2) * e;
    };
    const findBuildingAnchor = (G, px) => {
      const d = G.dir;
      const ahead = world.mid.filter((b) => {
        const cx = b.x + b.w * 0.5;
        const dist = (cx - px) * d;
        return dist > 18 * u && dist < 110 * u && b.h > 42 * u;
      });
      const pool = ahead.length ? ahead : world.mid.filter((b) => (b.x + b.w * 0.5 - px) * d > 0);
      const b = pool.length ? pool[Math.floor(Math.random() * Math.min(3, pool.length))] : world.mid[0];
      const top = GY - b.h;
      return {
        ax: b.x + 2 + Math.random() * Math.max(2, b.w - 4),
        ay: top + 3 + Math.random() * Math.min(18 * u, b.h * 0.25)
      };
    };
    const startSwing = (G, px, py) => {
      const d = G.dir;
      const anc = findBuildingAnchor(G, px);
      G.ax = anc.ax;
      G.ay = anc.ay;
      const dx = px - G.ax, dy = Math.max(12 * u, py - G.ay);
      G.L = Math.hypot(dx, dy);
      G.a0 = Math.atan2(dx, dy);
      const yEnd = Math.max(G.ay + 18 * u, GY - (62 + Math.random() * 44) * u);
      const cosE = clamp((yEnd - G.ay) / G.L, 0.35, 0.97);
      G.a1 = -Math.sign(G.a0 || d) * clamp(Math.acos(cosE), 0.38, 1.05);
      G.dur = 0.78 + (G.L / (110 * u)) * 0.48;
      G.tt = 0;
      G.a = G.a0;
      G.swings += 1;
      const sx = G.ax + offX(0.4), sy = G.ay + offY(0.4);
      for (let i = 0; i < 4; i++) puffs.push({ x: sx, y: sy, vx: (Math.random() - 0.5) * 18, vy: (Math.random() - 0.5) * 18, life: 0.35, max: 0.35, c: '#ffffff', spark: true });
    };
    const SPRITE = [
      '....OOOOO....',
      '..OORRRRROO..',
      '.ORRRRRRRRRO.',
      '.OROOOROOORO.',
      '.OOWWOOOWWOO.',
      'OOWWWOOOWWWOO',
      'OOWWWO.OWWWOO',
      'OOOWWOOOWWOOO',
      '.OROOOROOORO.',
      '..OORRRRRRO..',
      '.ORROKKKORRO.',
      'OBOOROKOROBO.',
      'ORO.ORRRRO.RO',
      'OO..OBBBBO..O',
      '....OB..BO...',
      '....OR..RO...'
    ];
    const drawSprite = (cx, cy, dir, GW) => {
      const w = SPRITE[0].length, h = SPRITE.length;
      const x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h);
      const map = {
        O: '#0b0e16',
        R: GW.primary,
        B: GW.secondary,
        W: GW.eye === '#12151f' ? '#f4f7fd' : GW.eye,
        K: '#0b0e16'
      };
      for (let r = 0; r < h; r++) {
        const row = SPRITE[r];
        for (let c = 0; c < w; c++) {
          const ch = row[dir > 0 ? c : w - 1 - c];
          const color = map[ch];
          if (color) R(x0 + c, y0 + r, 1, 1, color);
        }
      }
    };
    const drawHero = (G) => {
      if (reduce) return;
      const GW = G.suit;
      const ox = offX(0.4), oy = offY(0.4);
      if (G.old) {
        const o = G.old;
        withAlpha(0.6 * (o.life / 0.3), () => pline(o.ax + ox, o.ay + oy, o.hx + ox, o.hy + oy, 1, GW.web));
      }
      if (G.state === 'land' && G.landB) {
        const b = G.landB;
        const lx = Math.round(G.landX + ox);
        const roofY = GY - b.h + oy - Math.round(b.pop * 9) - (b.step ? Math.round(b.h * 0.14) : 0);
        withAlpha(0.14, () => disc(lx, roofY - 7, 10, GW.glow));
        drawSprite(lx, roofY, G.dir, GW);
        return;
      }
      if (G.state !== 'swing') return;
      const dir = G.dir, a = G.a;
      const ax = G.ax + ox, ay = G.ay + oy;
      const hx = G.ax + G.L * Math.sin(a) + ox, hy = G.ay + G.L * Math.cos(a) + oy;

      const prog = clamp((G.tt * G.dur) / 0.1, 0, 1);
      const ex = hx + (ax - hx) * prog, ey = hy + (ay - hy) * prog;
      withAlpha(0.9, () => pline(hx, hy, ex, ey, 1, GW.web));
      if (prog >= 1) withAlpha(0.5, () => R(ax - 1, ay - 1, 3, 3, GW.web));

      withAlpha(0.12, () => disc(Math.round(hx), Math.round(hy + 6), 11, GW.glow));
      drawSprite(hx, hy + 13, dir, GW);
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const mv = reduce ? 0 : 1;
      t += dt * mv;

      m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06;
      const dh = document.documentElement;
      spT = dh.scrollTop / (dh.scrollHeight - dh.clientHeight || 1);
      sp += (spT - sp) * 0.08;
      const target = clamp(0.15 + 0.85 * sp, 0, 1);
      if (coarse && !reduce) m.tx = 0.5 + Math.sin(t * 0.25) * 0.35;
      if (!drag) yaw *= 0.985;
      vpX = W * (0.5 - (m.x - 0.5) * 0.9 - yaw);
      vpY = H * (0.38 - (m.y - 0.5) * 0.4);
      hover = ptr.on ? world.mid.find((q) => { const x = q.x + offX(0.4); return ptr.ax >= x && ptr.ax < x + q.w && ptr.ay >= GY - q.h + offY(0.4) - 9 && ptr.ay < GY; }) : null;
      world.mid.forEach((b) => { b.pop += ((b === hover ? 1 : 0) - b.pop) * 0.18; });
      night += (target - night) * 0.05;
      if (ptr.on && now - ptr.seen > 3000) ptr.on = false;

      subwayT -= dt * mv; if (subwayT <= 0) { startSubway(); subwayT = 22 + Math.random() * 18; }
      heliT -= dt * mv;
      if (heliT <= 0 && !heli) { const dir = Math.random() < 0.5 ? 1 : -1; heli = { x: dir > 0 ? -12 : W + 12, y: H * (0.14 + Math.random() * 0.2), dir, v: 38 }; heliT = 20 + Math.random() * 20; }
      if (heli) { heli.x += heli.dir * heli.v * dt * mv; if (heli.x < -20 || heli.x > W + 20) heli = null; }
      if (subway.on) { subway.x += subway.dir * 95 * dt * mv; if (subway.x < -subway.cars * 26 - 10 || subway.x > W + subway.cars * 26 + 10) subway.on = false; }
      shake = subway.on && !reduce ? 0.8 : 0;
      taxis.forEach((tx) => {
        const dir = tx.lane === 0 ? 1 : -1;
        tx.x += dir * tx.v * dt * mv;
        if (tx.x > W + 30) tx.x = -30; if (tx.x < -30) tx.x = W + 30;
        if (tx.honk > 0) tx.honk -= dt;
      });
      world.mid.forEach((b) => { if (b.flash > 0) b.flash -= dt; });

      if (!reduce) {
        HEROES.forEach((G) => {
          if (G.old) { G.old.life -= dt; if (G.old.life <= 0) G.old = null; }
          if (G.state === 'wait') {
            G.timer -= dt;
            if (G.timer <= 0) { G.state = 'swing'; G.swings = 0; startSwing(G, G.dir > 0 ? -42 : W + 42, GY - (84 + Math.random() * 18) * u); }
          } else if (G.state === 'land') {
            G.landT -= dt;
            if (G.landT <= 0) {
              const b = G.landB;
              const roofY = GY - b.h - (b.step ? Math.round(b.h * 0.14) : 0);
              G.state = 'swing';
              G.landB = null;
              startSwing(G, G.landX, roofY - 12);
            }
          } else {
            G.tt += dt / G.dur;
            if (G.tt >= 1) {
              const px = G.ax + G.L * Math.sin(G.a1), py = G.ay + G.L * Math.cos(G.a1);
              G.old = { ax: G.ax, ay: G.ay, hx: px, hy: py, life: 0.3 };
              if ((G.dir > 0 && px > W + 50) || (G.dir < 0 && px < -50)) {
                G.state = 'wait'; G.timer = 2.0 + Math.random() * 3.5; G.dir = -G.dir; G.swings = 0;
              } else {
                const bLand = G.swings >= 2 ? world.mid.find((b) => {
                  const bx = b.x + offX(0.4);
                  return px + offX(0.4) >= bx + 3 && px + offX(0.4) <= bx + b.w - 3 && bx > 24 && bx + b.w < W - 24;
                }) : null;
                if (bLand) {
                  G.state = 'land';
                  G.landB = bLand;
                  G.landX = clamp(px, bLand.x + 5, bLand.x + bLand.w - 5);
                  G.landT = 2.0 + Math.random() * 1.4;
                  G.swings = 0;
                } else {
                  startSwing(G, px, py);
                }
              }
            }
            if (G.state === 'swing') G.a = angleAt(G, Math.min(G.tt, 1));
          }
        });
      }

      ctx.setTransform(1, 0, 0, 1, shake ? Math.round(Math.sin(t * 60) * shake) : 0, shake ? Math.round(Math.cos(t * 47) * shake) : 0);
      lastFill = '';
      const n = night;

      const bandH = Math.ceil(GY / 6);
      for (let i = 0; i < 6; i++) R(0, i * bandH, W, bandH + 1, col(PAL.sky[i], n));
      const sunR = Math.round(30 * u), sunX = Math.round(W * 0.46 + offX(0.05));
      const sunY = Math.round(GY - sunR * 0.4 + n * sunR * 2.4 + offY(0.05));
      if (n < 0.95) {
        withAlpha(1 - n, () => {
          for (let k = 0; k < sunR * 2; k++) {
            const tt = k / (sunR * 2);
            if (tt > 0.45 && k % 5 < Math.floor((tt - 0.45) * 9)) continue;
            const dy = k - sunR, half = Math.sqrt(Math.max(0, sunR * sunR - dy * dy));
            R(sunX - half, sunY - sunR + k, half * 2, 1, mixc(hex('#ffe08a'), hex('#ff7a45'), tt));
          }
        });
      }
      if (n > 0.3) {
        const mx = Math.round(W * 0.2 + offX(0.05)), my = Math.round(H * 0.17 + offY(0.05)), mr = Math.round(9 * u);
        withAlpha((n - 0.3) / 0.7, () => {
          for (let dy = -mr; dy <= mr; dy++) { const half = Math.round(Math.sqrt(mr * mr - dy * dy)); R(mx - half, my + dy, half * 2, 1, '#dfe8f2'); }
          R(mx - 3, my - 2, 3, 3, '#b5c2d1'); R(mx + 2, my + 2, 2, 2, '#b5c2d1'); R(mx - 1, my + 4, 2, 1, '#b5c2d1');
        });
      }
      for (let i = 0; i < 9; i++) withAlpha(0.05 * (9 - i) * (1 - n * 0.65), () => R(0, GY - 9 * (i + 1), W, 9, '#ffb15e'));

      depthSides(world.far, 0.12, 0.05, n, P('#1f2d44', '#08101d'));
      world.far.forEach((b) => drawBuilding(b, 0.12, col(PAL.far, n), { windows: true, litP: 0.08 + 0.3 * n, aMul: 0.55 }));

      const stone = col(PAL.stone, n), lightPhase = Math.floor(t / 8) % FW_COLORS.length;
      {
        const cx = world.chr + offX(0.2), top = GY - Math.round(95 * u) + offY(0.2);
        prism(cx - 11, top, 22, GY, 0.1, col(P('#2b374d', '#081020'), n), col(PAL.edge, n));
        R(cx - 11, top, 22, GY - top, stone);
        const rows = [[18, 7], [14, 6], [10, 6], [6, 6]];
        let y = top;
        rows.forEach(([w, h]) => { for (let i = 0; i < h; i++) R(cx - w / 2 + (i < 2 ? 0 : 1), y - i - 1, w - (i < 2 ? 0 : 2), 1, col(P('#6b7c93', '#18253a'), n)); y -= h; });
        R(cx - 1, y - 20, 2, 20, col(P('#7d8ea5', '#223250'), n));
        if (n > 0.3) withAlpha(n, () => { for (let k = 0; k < 4; k++) R(cx - 6 + k * 4, top - 6 - k * 3, 1, 2, '#ffd978'); R(cx - 1, y - 22, 1, 1, '#ff3b3b'); });
      }
      {
        const ex = world.emp + offX(0.2), base = GY + offY(0.2);
        const tiers = [[30, 70], [22, 105], [14, 135], [8, 152], [4, 166], [2, 182]];
        tiers.forEach(([w, h]) => prism(ex - w / 2, base - Math.round(h * u), w, base, 0.1, col(P('#2b374d', '#081020'), n), col(PAL.edge, n)));
        tiers.forEach(([w, h]) => R(ex - w / 2, base - Math.round(h * u), w, Math.round(h * u), stone));
        R(ex, base - Math.round(196 * u), 1, Math.round(14 * u), stone);
        const glow = FW_COLORS[lightPhase];
        withAlpha(n, () => {
          [[14, 135], [8, 152], [4, 166]].forEach(([w, h]) => R(ex - w / 2, base - Math.round(h * u), w, 4, glow));
          [[30, 70], [22, 105]].forEach(([w, h]) => { R(ex - w / 2 + 2, base - Math.round(h * u) + 2, 1, Math.round(30 * u), '#ffd978'); R(ex + w / 2 - 3, base - Math.round(h * u) + 2, 1, Math.round(30 * u), '#ffd978'); });
        });
        if (Math.floor(t * 1.1) % 2 === 0) R(ex, base - Math.round(196 * u) - 1, 1, 2, '#ff3b3b');
      }

      if (heli) {
        const { x, y, dir } = heli, body = col(P('#2a3446', '#0a0f18'), n);
        R(x, y, 8, 3, body); R(x + (dir > 0 ? 6 : -1), y + 1, 2, 1, '#9be7ff');
        R(x + (dir > 0 ? -6 : 8), y + 1, 6, 1, body);
        const fl = Math.floor(t * 20) % 2;
        R(x - 2 + (fl ? 2 : 0), y - 2, fl ? 8 : 12, 1, '#8895a8');
        if (Math.floor(t * 1.4) % 2 === 0) R(x + (dir > 0 ? -6 : 13), y + 1, 1, 1, '#ff3b3b');
        if (Math.floor(t * 2.2) % 5 === 0) R(x + 3, y + 3, 1, 1, '#ffffff');
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * dt;
        puffs.push({ x: r.x + (Math.random() - 0.5), y: r.y + 2, vx: 0, vy: 10, life: 0.35, max: 0.35, c: '#ffd978', spark: true });
        R(r.x, r.y, 1, 2, '#ffffff');
        if (r.y <= r.ty) { explode(r.x, r.y); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.vy += 38 * dt; s.vx *= 0.985; s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        const f = 90 / (90 + s.z), size = clamp(Math.round(f * (s.life > 0.6 ? 2 : 1)), 1, 4);
        withAlpha((s.life / s.max + 0.15) * clamp(f, 0.4, 1), () => R(s.ox + (s.x - s.ox) * f, s.oy + (s.y - s.oy) * f, size, size, s.c));
      }

      if (n > 0.35) {
        const bases = [Math.round(W * 0.14), Math.round(W * 0.9)];
        bases.forEach((bx0, i) => {
          const bx = bx0 + offX(0.3);
          let a = Math.sin(t * 0.4 + i * 2) * 0.5 + (i ? -0.12 : 0.12);
          if (ptr.on) { const aim = Math.atan2(ptr.ax - bx, GY - ptr.ay); a = a * 0.45 + clamp(aim, -0.9, 0.9) * 0.55; }
          const L = GY * 1.25, hw = 7;
          ctx.globalAlpha = 0.085 * (n - 0.35) / 0.65;
          ctx.fillStyle = '#bfe6ff'; lastFill = '';
          ctx.beginPath(); ctx.moveTo(bx - 1, GY); ctx.lineTo(bx + Math.sin(a) * L - hw, GY - Math.cos(a) * L); ctx.lineTo(bx + Math.sin(a) * L + hw, GY - Math.cos(a) * L); ctx.lineTo(bx + 1, GY); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = 1;
        });
      }

      const cursor = ptr.on;
      depthSides(world.mid, 0.4, 0.11, n, P('#2b3b55', '#0d182a'));
      world.mid.forEach((b) => drawBuilding(b, 0.4, col(PAL.mid, n), { windows: true, litP: 0.12 + 0.48 * n, aMul: 1, props: true, cursor }));
      world.signs.forEach((sg) => {
        const bx = sg.b.x + offX(0.4), by = GY - sg.b.h + offY(0.4) + sg.dy - Math.round(sg.b.pop * 9), x0 = bx + Math.round((sg.b.w - sg.sw) / 2);
        const dead = Math.sin(t * 3 + sg.seed) < -0.92 || Math.floor(t * 7 + sg.seed) % 29 === 0;
        const a = (0.45 + 0.55 * n) * (dead ? 0.15 : 1);
        withAlpha(a * 0.22, () => R(x0 - 2, by - 2, sg.sw + 4, 9, sg.c));
        withAlpha(a, () => drawText(sg.word, x0, by, sg.c));
      });

      HEROES.forEach((G) => drawHero(G));

      depthSides(world.near, 0.7, 0.15, n, P('#1d2939', '#09111d'));
      world.near.forEach((b) => drawBuilding(b, 0.7, col(PAL.near, n), { esc: true, store: true }));
      R(0, GY, W, H - GY, col(PAL.street, n));
      R(0, GY, W, 3, col(PAL.walk, n));
      const deckY = GY - Math.round(14 * u) + offY(0.85), tr = col(PAL.track, n);
      R(0, deckY, W, 3, tr); R(0, deckY, W, 1, col(PAL.edge, n));
      for (let x = -((offX(0.85)) % 34); x < W; x += 34) R(x, deckY + 3, 2, GY - deckY + 4, tr);
      if (subway.on) {
        for (let i = 0; i < subway.cars; i++) {
          const cx = subway.x - subway.dir * i * 24 - (subway.dir > 0 ? 22 : 0);
          R(cx, deckY - 10, 22, 8, col(P('#3a475c', '#1a2434'), n)); R(cx, deckY - 5, 22, 1, '#2de2c9');
          for (let k = 0; k < 4; k++) R(cx + 2 + k * 5, deckY - 9, 3, 3, '#ffd978');
          R(cx + 2, deckY - 2, 4, 2, '#0c0f14'); R(cx + 16, deckY - 2, 4, 2, '#0c0f14');
        }
        if (n > 0.3) withAlpha(0.25 * n, () => R(subway.x + (subway.dir > 0 ? 2 : -14), deckY - 8, 12, 5, '#fff3b0'));
      }

      for (let x = -W; x < W * 2; x += 28) quad([[x, GY + 3], [x + 1, GY + 3], [x + 2 + (x - vpX) * 0.5, H], [x + (x - vpX) * 0.5, H]], col(PAL.walk, n));

      for (let x = -((offX(0.9)) % 16); x < W; x += 16) withAlpha(0.45, () => R(x, GY + Math.round((H - GY) * 0.62), 8, 1, '#c9b24d'));
      vents.forEach((vx0, vi) => {
        const vx = vx0 + offX(0.9);
        R(vx, GY - 6, 4, 8, '#ff7a2f'); R(vx, GY - 4, 4, 1, '#ffffff'); R(vx, GY - 1, 4, 1, '#ffffff');
        if (!reduce && Math.floor(t * 4.5 + vi * 3) !== Math.floor((t - dt) * 4.5 + vi * 3)) puffs.push({ x: vx + 1.5, y: GY - 7, vx: 3 + Math.random() * 4, vy: -(11 + Math.random() * 7), life: 2.4, max: 2.4, c: '#dce6f0' });
      });
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { puffs.splice(i, 1); continue; }
        if (p.spark) { withAlpha(p.life / p.max, () => R(p.x, p.y, 1, 1, p.c)); continue; }
        const sz = 2 + Math.round((1 - p.life / p.max) * 4);
        withAlpha(0.32 * (p.life / p.max), () => R(p.x - sz / 2, p.y - sz / 2, sz, sz, p.c));
      }
      taxis.forEach((tx) => {
        const y = laneY(tx.lane) - (tx.honk > 0.7 ? 1 : 0), x0 = tx.x + offX(0.9), f = tx.lane === 1;
        const sp1 = (px, py, w, h, c) => R(f ? x0 + 16 - px - w : x0 + px, y + py, w, h, c);
        if (n > 0.3) {
          ctx.globalAlpha = 0.11 * n; ctx.fillStyle = '#fff0b0'; lastFill = '';
          const hx = f ? x0 : x0 + 16, d = f ? -1 : 1;
          ctx.beginPath(); ctx.moveTo(hx, y - 2); ctx.lineTo(hx + d * 24, y - 6); ctx.lineTo(hx + d * 24, y + 2); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = 1;
        }
        sp1(0, -4, 16, 4, '#ffc21a'); sp1(4, -7, 8, 3, '#ffc21a');
        sp1(5, -6, 3, 2, '#1b2434'); sp1(9, -6, 2, 2, '#1b2434'); sp1(7, -8, 3, 1, '#ffffff');
        sp1(2, 0, 3, 2, '#0c0f14'); sp1(11, 0, 3, 2, '#0c0f14');
        sp1(15, -3, 1, 1, '#fff6c8'); sp1(0, -3, 1, 1, '#ff3b3b');
        if (tx.honk > 0) { drawText('BEEP', Math.round(x0) - 1, y - 16, '#ffffff'); }
      });

      drops.forEach((d) => {
        d.y += (8 + 26 * d.z) * dt * mv;
        d.x += Math.sin(t * 0.9 + d.phase) * 7 * d.z * dt * mv;
        if (d.y > H) { d.y = -3; d.x = Math.random() * W; }
        const x = (((d.x + offX(d.z * 1.4)) % W) + W) % W;
        const size = d.z > 0.85 ? 3 : d.z > 0.55 ? 2 : 1;
        withAlpha(0.35 + 0.55 * d.z, () => R(x, d.y, size, size, '#dfe8f2'));
      });
    };

    const onMove = (e) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        drag.moved += Math.abs(dx); drag.x = e.clientX;
        yaw = clamp(yaw + dx / window.innerWidth, -0.8, 0.8);
      }
      m.tx = e.clientX / window.innerWidth; m.ty = e.clientY / window.innerHeight;
      if (e.pointerType === 'mouse') { ptr.ax = e.clientX / S; ptr.ay = e.clientY / S; ptr.on = true; ptr.seen = performance.now(); }
    };
    const onDown = (e) => {
      if (e.button !== 0 || (e.target.closest && e.target.closest(SKIP))) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      drag = { x: e.clientX, moved: 0 };
    };
    const onCancel = () => { drag = null; };
    const onUp = (e) => {
      const d0 = drag; drag = null;
      if (!d0 || d0.moved > 6) return;
      const ax = e.clientX / S, ay = e.clientY / S;
      const tx = taxis.find((q) => Math.abs(ax - (q.x + offX(0.9) + 8)) < 12 && Math.abs(ay - (laneY(q.lane) - 4)) < 9);
      if (tx) { honk(tx); return; }
      const b = world.mid.find((q) => { const bx = q.x + offX(0.4), top = GY - q.h + offY(0.4); return ax >= bx && ax < bx + q.w && ay >= top && ay < GY; });
      if (b) { b.force = b.force === 1 ? -1 : 1; b.flash = 0.25; return; }
      if (ay < GY - 4) { spawnRocket(ax, ay); return; }
      let best = null, bd = 1e9;
      taxis.forEach((q) => { const d = Math.abs(q.x - ax); if (d < bd) { bd = d; best = q; } });
      if (best) honk(best);
    };

    layout();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', layout);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', layout);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="fixed left-0 top-0 z-0 pointer-events-none print:hidden" style={{ imageRendering: 'pixelated' }} />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none print:hidden"
        style={{
          background:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(5,7,12,0.55) 100%), linear-gradient(180deg, rgba(11,13,18,0.5), rgba(11,13,18,0.28) 45%, rgba(11,13,18,0.6))'
        }}
      />

      
    </>
  );
}