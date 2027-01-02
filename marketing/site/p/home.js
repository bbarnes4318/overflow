/* The opening. A real call's loudness, drawn as engraved line that winds itself
   into a seal. When the example call plays, line, words and record follow it. */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const hero = $('.hero'), d = JSON.parse($('#call-data').textContent), a = $('audio', hero), vis = $('.h-vis'), say = $('.h-say'), rows = $$('.rec [data-at]');
  let level = 0, at = 0, mx = 0, my = 0;
  const start = () => {
    const cv = $('.lathe'), gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return;
    const K = 78, N = 900;
    const vs = `#version 300 es
    precision highp float; uniform sampler2D pk; uniform float t,lv,pos,sz,nar; uniform vec2 c,sc,tilt; out vec4 col;
    const float P=6.2831853; float pe(float x){return texture(pk,vec2(fract(x),.5)).r;}
    void main(){ float u=float(gl_VertexID)/${N - 1}.; float id=float(gl_InstanceID)/${K}.; float g=id*3.; float b=floor(g); float ph=fract(g)*P;
      float u0=.34; float s=min(u/u0,1.); float v=max((u-u0)/(1.-u0),0.);
      float R=b<1.?.86:b<2.?.60:.375; float A=b<1.?.15:b<2.?.14:.10; float n=b<1.?22.:b<2.?15.:9.;
      float th=3.75-v*P*1.03; float e=pe(v*.5+pos); A*=.62+.62*e+lv*.35;
      float r=R+A*cos(n*th+ph+t*.10*(b-1.)); vec3 q=vec3(r*cos(th),r*sin(th),.20*cos(r*3.1)+.05*sin(n*th+ph));
      float amp=(.03+.21*pe(s*.62+pos))*smoothstep(0.,.12,s)*(1.-.7*smoothstep(.72,1.,s))*(1.+lv*.7);
      vec3 w=vec3(mix(-3.1,-.70,s),mix(-1.16,-.62,smoothstep(.45,1.,s))+amp*cos(ph+s*34.-t*.5)*(b<1.?1.:b<2.?.66:.36),.1*sin(ph+s*20.));
      vec3 p=mix(w,q,smoothstep(u0-.075,u0+.075,u));
      float ca=cos(tilt.x),sa=sin(tilt.x),cb=cos(tilt.y),sb=sin(tilt.y); p=vec3(p.x*ca+p.z*sa,p.y,-p.x*sa+p.z*ca); p=vec3(p.x,p.y*cb-p.z*sb,p.y*sb+p.z*cb);
      float z=1./(1.+p.z*.22); gl_Position=vec4(c+p.xy*z*sc,0.,1.);
      vec3 gold=vec3(.90,.72,.44),pap=vec3(.90,.95,.90),mint=vec3(.42,.72,.60);
      vec3 k=b<1.?mix(mint,pap,.35+.5*e):b<2.?gold:mix(mint,pap,.7); k=mix(gold,k,smoothstep(u0-.03,u0+.1,u));
      float al=(u<u0?.25+.45*s*s:.62)*smoothstep(0.,.1,s)*(1.-.0*v); al*=.62+.5*clamp(p.z*-1.5+.5,0.,1.); al*=mix(1.,.8,nar); float run=fract(t*.07); float hit=smoothstep(.03,0.,abs(u*1.0-run*1.15)); k=mix(k,vec3(1.,.93,.78),hit); al+=hit*.35; col=vec4(k*al,al); }`;
    const fs = `#version 300 es
    precision highp float; in vec4 col; out vec4 o; void main(){o=col;}`;
    const sh = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr); hero.classList.add('gl');
    const px = new Uint8Array(d.peaks.length); d.peaks.forEach((v, i) => { px[i] = 255 * (d.peaks[i - 1] || v) * .25 + 127 * v + 64 * (d.peaks[i + 1] || v); });
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, px.length, 1, 0, gl.RED, gl.UNSIGNED_BYTE, px);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const U = Object.fromEntries(['t', 'lv', 'pos', 'c', 'sc', 'tilt', 'nar'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let box, tx = 0, ty = 0, lv = 0, pos = 0, on = true, raf = 0, last = 0;
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2), h = hero.getBoundingClientRect(), v = vis.getBoundingClientRect(), nar = innerWidth <= 900, W = h.width, H = h.height;
      cv.width = W * r; cv.height = H * r; gl.viewport(0, 0, cv.width, cv.height);
      const rel = v.left - h.left, mid = Math.min(v.width * .41, vis.querySelector('.rec').offsetLeft - 64); /* the play button always clears the record */
      const cx = nar ? W / 2 : rel + mid, R = nar ? Math.min(W * .47, 200) : Math.min(H * .47, W * .245, mid + 2), cy = nar ? v.top - h.top + 170 : H * .44;
      if (!nar) { vis.style.setProperty('--cx', cx - (v.left - h.left) + 'px'); vis.style.setProperty('--cy', cy - (v.top - h.top) + 'px'); }
      box = { c: [cx / W * 2 - 1, 1 - cy / H * 2], s: [R * 2 / W, R * 2 / H], nar };
    };
    const draw = (ms) => {
      const t = ms / 1000, dt = Math.min(.05, t - last); last = t; lv += (level - lv) * .16; tx += (mx - tx) * .05; ty += (my - ty) * .05; pos = level || at ? at / d.dur : pos + dt * .012;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.t, t); gl.uniform1f(U.lv, lv); gl.uniform1f(U.pos, pos); gl.uniform1f(U.nar, box.nar ? 1 : 0); gl.uniform2f(U.c, ...box.c); gl.uniform2f(U.sc, ...box.s); gl.uniform2f(U.tilt, .22 + tx * .25 + .05 * Math.sin(t * .3), -.30 + ty * .2);
      gl.drawArraysInstanced(gl.LINE_STRIP, 0, N, K);
    };
    const loop = (ms) => { draw(ms); raf = on && !document.hidden ? requestAnimationFrame(loop) : 0; };
    size(); new ResizeObserver(() => { size(); if (calm) draw(6000); }).observe(hero); document.fonts?.ready.then(size);
    if (calm) return draw(6000);
    new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && on && !raf) raf = requestAnimationFrame(loop); });
    hero.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  };
  try { start(); } catch { hero.classList.remove('gl'); }

  const fill = (now) => rows.forEach((r) => r.classList.toggle('in', now >= +r.dataset.at));
  if (calm) fill(100); else rows.forEach((r, i) => setTimeout(() => { if (a.paused && !at) r.classList.add('in'); }, 900 + i * 330));
  const btn = $('[data-play]'); let raf = 0, cur = -1;
  const sync = () => {
    at = a.currentTime; level = a.paused ? 0 : d.peaks[Math.min(d.peaks.length - 1, Math.floor(at / d.dur * d.peaks.length))] || 0; fill(at);
    const i = d.lines.findLastIndex((l) => at >= l.t0 - .1); if (i !== cur && i >= 0) { cur = i; const l = d.lines[i]; say.innerHTML = ''; const b = document.createElement('b'); b.textContent = l.who === 'Alex' ? 'Alex, your AI' : l.who; say.append(b, '“' + l.say + '”'); }
    raf = a.paused ? 0 : requestAnimationFrame(sync);
  };
  const toggle = () => { if (a.paused) a.play().catch((e) => { if (e.name !== 'AbortError') say.textContent = 'The sound didn’t load. Press play to try again.'; }); else a.pause(); };
  btn.addEventListener('click', toggle); $('[data-hear]').addEventListener('click', () => { toggle(); if (innerWidth <= 900) btn.scrollIntoView({ block: 'center' }); });
  const state = (on) => { btn.classList.toggle('playing', on); btn.setAttribute('aria-label', on ? 'Pause the example call' : 'Play the example call'); $('[data-hear]').textContent = on ? 'Pause the call' : 'Hear the call'; };
  a.addEventListener('play', () => { state(true); if (!raf) sync(); });
  a.addEventListener('pause', () => { state(false); level = 0; });
  a.addEventListener('ended', () => { at = 0; cur = -1; say.textContent = ''; rows.forEach((r, i) => setTimeout(() => r.classList.add('in'), i * 160)); });
}
