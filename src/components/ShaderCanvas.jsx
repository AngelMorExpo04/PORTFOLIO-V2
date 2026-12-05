import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_velocity;
  uniform float u_theme;      // 0.0 = dark, 1.0 = light
  uniform vec3 u_accent;      // RGB 0..1 project/section accent
  uniform float u_mode;       // 0.0 = Silk Fluid, 1.0 = Topographic, 2.0 = Vector Lattice
  uniform float u_scroll;

  // Hash & 2D Simplex-like value noise
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float distToMouse = length(p - m);
    float mouseFalloff = exp(-distToMouse * (2.6 - clamp(u_velocity * 0.8, 0.0, 1.2)));

    // Base architectural colors: Dark (#09090b) vs Light (#f2f0ea)
    vec3 darkBg = vec3(0.035, 0.036, 0.043);
    vec3 lightBg = vec3(0.949, 0.941, 0.918);
    vec3 baseBg = mix(darkBg, lightBg, u_theme);

    float t = u_time * 0.16;
    float scrollShift = u_scroll * 0.35;
    vec3 finalCol = baseBg;

    if (u_mode < 0.5) {
      // MODE 0: P5AHOLIC DOMAIN-WARPED MONO/ACCENT SILK FLUID
      vec2 warp = p * 1.65 + vec2(0.0, scrollShift);
      warp += (p - m) * mouseFalloff * (0.45 + u_velocity * 0.5);

      vec2 q = vec2(
        fbm(warp + vec2(0.0, 0.0) + t * 0.55),
        fbm(warp + vec2(5.2, 1.3) - t * 0.42)
      );
      vec2 r = vec2(
        fbm(warp + 2.8 * q + vec2(1.7, 9.2) + t * 0.35),
        fbm(warp + 2.8 * q + vec2(8.3, 2.8) - t * 0.30)
      );
      float f = fbm(warp + 2.2 * r);

      float ribbon = smoothstep(0.22, 0.88, f);
      float crest = pow(clamp(f * 1.18, 0.0, 1.0), 3.2);

      vec3 darkInk = mix(vec3(0.085, 0.09, 0.105), u_accent * 0.38 + vec3(0.08), crest + mouseFalloff * 0.45);
      vec3 lightInk = mix(vec3(0.875, 0.862, 0.832), mix(vec3(0.76, 0.75, 0.72), u_accent * 0.82 + vec3(0.18), 0.45), crest + mouseFalloff * 0.4);

      vec3 shade = mix(darkInk, lightInk, u_theme);
      finalCol = mix(baseBg, shade, ribbon * 0.82);

      // Subtle mouse halo
      vec3 halo = mix(u_accent * 0.22, u_accent * 0.16, u_theme);
      finalCol += halo * mouseFalloff * (0.55 + u_velocity * 0.45) * (1.0 - u_theme * 1.45);

    } else if (u_mode < 1.5) {
      // MODE 1: TOPOGRAPHIC ELEVATION ISOLINES
      vec2 tp = p * 2.2 + vec2(t * 0.25, scrollShift * 0.8);
      tp -= (p - m) * mouseFalloff * 0.55;
      float elev = fbm(tp) + 0.22 * mouseFalloff;
      float bands = elev * 16.0;
      float line = abs(fract(bands - 0.5) - 0.5);
      float contour = 1.0 - smoothstep(0.02, 0.09, line);

      float majorLine = abs(fract(elev * 4.0 - 0.5) - 0.5);
      float majorContour = 1.0 - smoothstep(0.015, 0.055, majorLine);

      vec3 lineColDark = mix(vec3(0.16, 0.17, 0.20), u_accent * 0.75, majorContour * 0.7 + mouseFalloff * 0.65);
      vec3 lineColLight = mix(vec3(0.79, 0.78, 0.74), u_accent * 0.65, majorContour * 0.65 + mouseFalloff * 0.6);
      vec3 lineCol = mix(lineColDark, lineColLight, u_theme);

      float strength = clamp(contour * 0.42 + majorContour * 0.58, 0.0, 1.0);
      finalCol = mix(baseBg, lineCol, strength * 0.68);

    } else {
      // MODE 2: PGVECTOR / GENERATIVE VECTOR LATTICE
      float density = 26.0;
      vec2 grid = p * density + vec2(0.0, scrollShift * 4.0);
      vec2 cellId = floor(grid);
      vec2 cellUv = fract(grid) - 0.5;

      vec2 cellWorld = (cellId + 0.5) / density;
      float dMouse = length(cellWorld - m);
      float influence = exp(-dMouse * 3.2);

      float angle = fbm(cellId * 0.14 + vec2(t * 0.9, -t * 0.6)) * 6.28318;
      float targetAngle = atan(m.y - cellWorld.y, m.x - cellWorld.x);
      angle = mix(angle, targetAngle, influence * 0.85);

      vec2 dir = vec2(cos(angle), sin(angle));
      float proj = clamp(dot(cellUv, dir), -0.34, 0.34);
      float segDist = length(cellUv - dir * proj);

      float thickness = mix(0.045, 0.075, influence);
      float tick = 1.0 - smoothstep(thickness, thickness + 0.045, segDist);

      vec3 vecDark = mix(vec3(0.15, 0.16, 0.19), u_accent * 0.9, influence * 0.85);
      vec3 vecLight = mix(vec3(0.76, 0.75, 0.71), u_accent * 0.75, influence * 0.85);
      finalCol = mix(baseBg, mix(vecDark, vecLight, u_theme), tick * 0.72);
    }

    // Architectural film grain (p5aholic tactile paper/CRT feel)
    float grain = (hash(uv * u_resolution + fract(u_time) * 100.0) - 0.5) * 0.026;
    finalCol += grain;

    // Subtle vignette inside the frame
    float vig = smoothstep(1.18, 0.25, length((uv - 0.5) * vec2(1.15, 1.15)));
    finalCol = mix(finalCol * mix(0.86, 0.96, u_theme), finalCol, vig);

    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
  }
`;

function hexToRgbNormalized(hex) {
  const clean = (hex || '#38bdf8').replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

export default function ShaderCanvas({ theme = 'dark', accentHex = '#38bdf8', shaderMode = 0, scrollProgress = 0 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    targetTheme: theme === 'light' ? 1 : 0,
    currentTheme: theme === 'light' ? 1 : 0,
    targetAccent: hexToRgbNormalized(accentHex),
    currentAccent: hexToRgbNormalized(accentHex),
    mode: shaderMode,
    targetScroll: scrollProgress,
    currentScroll: scrollProgress,
    mouse: [0.5, 0.5],
    targetMouse: [0.5, 0.5],
    velocity: 0,
  });

  useEffect(() => {
    stateRef.current.targetTheme = theme === 'light' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    stateRef.current.targetAccent = hexToRgbNormalized(accentHex);
  }, [accentHex]);

  useEffect(() => {
    stateRef.current.mode = shaderMode;
  }, [shaderMode]);

  useEffect(() => {
    stateRef.current.targetScroll = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn('Shader compile warning:', gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      res: gl.getUniformLocation(prog, 'u_resolution'),
      time: gl.getUniformLocation(prog, 'u_time'),
      mouse: gl.getUniformLocation(prog, 'u_mouse'),
      vel: gl.getUniformLocation(prog, 'u_velocity'),
      theme: gl.getUniformLocation(prog, 'u_theme'),
      accent: gl.getUniformLocation(prog, 'u_accent'),
      mode: gl.getUniformLocation(prog, 'u_mode'),
      scroll: gl.getUniformLocation(prog, 'u_scroll'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.65);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;
      const dx = nx - stateRef.current.targetMouse[0];
      const dy = ny - stateRef.current.targetMouse[1];
      stateRef.current.velocity = Math.min(2.0, stateRef.current.velocity + Math.hypot(dx, dy) * 5.0);
      stateRef.current.targetMouse = [nx, ny];
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      const s = stateRef.current;
      s.currentTheme += (s.targetTheme - s.currentTheme) * 0.08;
      s.currentScroll += (s.targetScroll - s.currentScroll) * 0.08;
      s.mouse[0] += (s.targetMouse[0] - s.mouse[0]) * 0.07;
      s.mouse[1] += (s.targetMouse[1] - s.mouse[1]) * 0.07;
      s.velocity *= 0.93;
      for (let i = 0; i < 3; i++) {
        s.currentAccent[i] += (s.targetAccent[i] - s.currentAccent[i]) * 0.06;
      }

      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, (now - start) * 0.001);
      gl.uniform2f(uniforms.mouse, s.mouse[0], s.mouse[1]);
      gl.uniform1f(uniforms.vel, s.velocity);
      gl.uniform1f(uniforms.theme, s.currentTheme);
      gl.uniform3f(uniforms.accent, s.currentAccent[0], s.currentAccent[1], s.currentAccent[2]);
      gl.uniform1f(uniforms.mode, s.mode);
      gl.uniform1f(uniforms.scroll, s.currentScroll);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="shader-canvas" aria-hidden="true" />;
}
