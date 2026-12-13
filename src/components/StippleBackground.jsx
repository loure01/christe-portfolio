import React, { useEffect, useRef, useState } from 'react';

/* Three grainy blue / gray / black backgrounds with a switcher button */
const LOOKS = ['Aurora', 'Silk', 'Halftone'];
const BRIGHTNESS = '0.85'; // 0.6 = darker, 1.0 = more vivid

const VERT = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res, mouse;
uniform float time, on, light, look;
vec3 col;

// one wavy band of light with a long soft tail rising above it
void ribbon(vec2 p, vec2 m, float base, float amp, float freq, float speed, vec3 tint, float power) {
  float t = time * speed;
  float y = base + amp * sin(p.x * freq + t) + amp * 0.5 * sin(p.x * freq * 2.3 - t * 1.4);
  // bend toward the mouse
  float near = exp(-pow(p.x - m.x, 2.0) * 7.0) * on;
  y += (m.y - y) * near * 0.55;
  float d = p.y - y;
  float width = d < 0.0 ? 0.20 : 0.045;
  float glow = exp(-d * d / (width * width));
  // fine vertical curtain streaks
  float streak = 0.80 + 0.12 * sin(p.x * 38.0 + t * 2.0 + sin(p.x * 11.0 - t)) + 0.08 * sin(p.x * 87.0 - t * 3.0);
  float k = glow * power * streak * (1.0 + near * 0.6);
  col = mix(col, tint, clamp(k, 0.0, 1.0) * mix(1.0, 0.5, light));
}

void aurora(vec2 p, vec2 m, vec3 navy, vec3 royal, vec3 sky, vec3 gray) {
  ribbon(p, m, 0.34, 0.11, 2.1, 0.22, navy,  0.95 * ${BRIGHTNESS});
  ribbon(p, m, 0.56, 0.13, 1.7, 0.30, royal, 0.85 * ${BRIGHTNESS});
  ribbon(p, m, 0.78, 0.09, 2.8, 0.26, sky,   0.65 * ${BRIGHTNESS});
  ribbon(p, m, 0.92, 0.07, 2.2, 0.18, gray,  0.45 * ${BRIGHTNESS});
}

// soft folds of fabric
void silk(vec2 p, vec2 m, vec3 navy, vec3 royal, vec3 gray) {
  float t = time * 0.18;
  vec2 d = p - m;
  float r = length(d);
  p += d * sin(r * 28.0 - time * 3.0) * exp(-r * r * 14.0) * on * 0.12;
  vec2 q = p;
  q += 0.22 * vec2(sin(q.y * 2.6 + t), cos(q.x * 2.1 - t));
  q += 0.14 * vec2(sin(q.y * 4.3 - t * 1.3), cos(q.x * 3.7 + t));
  float f = 0.5 + 0.5 * sin((q.x + q.y) * 6.0);
  float g = 0.5 + 0.5 * sin((q.x * 0.6 - q.y) * 4.0 + t);
  vec3 c = mix(col, navy, smoothstep(0.1, 0.7, f));
  c = mix(c, royal, smoothstep(0.55, 1.0, f) * g);
  c = mix(c, gray, pow(f, 8.0) * g * 0.8);
  col = mix(col, c, ${BRIGHTNESS} * mix(1.0, 0.45, light));
}

// rolling waves of printed dots
void halftone(vec2 m, vec3 royal, vec3 sky, vec3 gray) {
  float size = 14.0;
  vec2 cell = (floor(gl_FragCoord.xy / size) + 0.5) * size;
  vec2 c = vec2(cell.x / res.y, 1.0 - cell.y / res.y);
  float wave = 0.5 + 0.5 * sin(c.x * 4.0 + sin(c.y * 3.0 + time * 0.4) * 2.0 - time * 0.6);
  wave *= 0.5 + 0.5 * sin(c.y * 5.0 - c.x * 2.0 + time * 0.3);
  float near = exp(-dot(c - m, c - m) * 18.0) * on;
  float radius = size * 0.5 * clamp(wave * 0.95 + near * 0.8, 0.0, 1.0);
  float dotMask = 1.0 - smoothstep(radius - 1.0, radius + 0.5, length(gl_FragCoord.xy - cell));
  vec3 tint = mix(royal, gray, smoothstep(0.3, 1.0, c.x * res.y / res.x));
  tint = mix(tint, sky, near);
  col = mix(col, tint, dotMask * ${BRIGHTNESS} * mix(0.9, 0.45, light));
}

void main() {
  float a = res.x / res.y;
  vec2 p = vec2(gl_FragCoord.x / res.y, 1.0 - gl_FragCoord.y / res.y);
  vec2 m = vec2(mouse.x * a, mouse.y);

  col = mix(vec3(0.012, 0.020, 0.040), vec3(0.955, 0.965, 0.985), light);
  vec3 navy  = vec3(0.075, 0.170, 0.500);
  vec3 royal = vec3(0.110, 0.305, 0.850);
  vec3 sky   = vec3(0.270, 0.580, 0.980);
  vec3 gray  = vec3(0.520, 0.590, 0.690);

  if (look < 0.5) aurora(p, m, navy, royal, sky, gray);
  else if (look < 1.5) silk(p, m, navy, royal, gray);
  else halftone(m, royal, sky, gray);

  // soft light under the cursor
  vec2 q = p - m;
  col = mix(col, sky, exp(-dot(q, q) * 22.0) * on * 0.35);

  // film grain
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) * mix(0.13, 0.07, light);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function StippleBackground() {
  const ref = useRef(null);
  const [look, setLook] = useState(() => {
    try { return Number(localStorage.getItem('bg-look')) % LOOKS.length || 0; } catch { return 0; }
  });
  const lookRef = useRef(look);
  const redraw = useRef(() => {});

  useEffect(() => {
    lookRef.current = look;
    redraw.current();
    try { localStorage.setItem('bg-look', look); } catch { /* ignore */ }
  }, [look]);

  useEffect(() => {
    const c = ref.current;
    const gl = c.getContext('webgl');
    if (!gl) return; // the CSS gradient on the canvas stays as a fallback

    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      gl.attachShader(prog, s);
    });
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {};
    ['res', 'mouse', 'time', 'on', 'light', 'look'].forEach((k) => (u[k] = gl.getUniformLocation(prog, k)));

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, want: 0 };
    let raf;

    const draw = (now = 0) => {
      m.x += (m.tx - m.x) * 0.07;
      m.y += (m.ty - m.y) * 0.07;
      m.on += (m.want - m.on) * 0.05;
      gl.uniform2f(u.mouse, m.x, m.y);
      gl.uniform1f(u.on, m.on);
      gl.uniform1f(u.time, still ? 0 : now / 1000);
      gl.uniform1f(u.light, document.documentElement.dataset.theme === 'light' ? 1 : 0);
      gl.uniform1f(u.look, lookRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(u.res, c.width, c.height);
      if (still) draw();
    };
    const move = (e) => {
      m.tx = e.clientX / window.innerWidth;
      m.ty = e.clientY / window.innerHeight;
      m.want = 1;
    };
    const leave = () => { m.want = 0; };

    // redraw on theme change when animation is turned off
    const mo = new MutationObserver(() => still && draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    resize();
    redraw.current = () => still && draw();
    if (!still) {
      draw();
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointercancel', leave);
      document.documentElement.addEventListener('mouseleave', leave);
    }
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointercancel', leave);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full z-0 pointer-events-none print:hidden"
        style={{ background: 'linear-gradient(160deg, #1d4ed8, #05070b 50%, #3b82f6)' }}
      />
      <button
        onClick={() => setLook((n) => (n + 1) % LOOKS.length)}
        aria-label={`Background: ${LOOKS[look]}. Click to change`}
        className="fixed left-4 bottom-24 sm:left-6 sm:bottom-6 z-40 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 bg-[#13161F] border border-white/10 cursor-pointer print:hidden"
      >
        Background: {LOOKS[look]}
      </button>
    </>
  );
}