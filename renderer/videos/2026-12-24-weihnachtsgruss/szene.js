'use strict';
/* Winterszene als Lichtmischpult: Jede Einstellung ist in Blender (Cycles) mehrfach gerendert, einmal pro Lichtquelle
   (a = Mondlicht, b = Licht aus der Tasse, c = Lichterbaum). Der Shader mischt die Lichter in linearem Licht,
   legt Himmel und Winterdorf mit Parallaxe dahinter und entwickelt das Bild wie einen Film. */
const GLC = mk(W, H); let GL, PR, U = {}, TX = {};
const LICHT = 3.2;    // Weißpunkt der gespeicherten Lichtbilder (siehe bilder.py)
const FS_ = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 res; uniform sampler2D tA,tB,tC,tA2,tC2,tM,tF,tFM; uniform vec2 ps,fs; uniform vec3 cam,fcam,w,tint; uniform float two,rev,time,expo,sky,farBlur,farGain,seed; uniform vec4 revBox,fall; uniform vec3 warm;
vec3 L(sampler2D t,vec2 u){vec3 c=texture(t,u).rgb;return pow(c,vec3(2.2))*${LICHT.toFixed(1)};}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), d=p-res*.5;
  // Himmel
  vec2 fp=(d/fcam.z+fcam.xy)/fs; float y=fp.y;
  vec3 s=mix(vec3(.021,.0065,.019),vec3(.17,.050,.085),smoothstep(-.75,.36,y)); s=mix(s,vec3(.42,.150,.15),smoothstep(.12,.40,y)*.55);
  s+=vec3(.05,.016,.028)*(vn(fp*vec2(2.2,5.)+vec2(time*.02,0.))-.4)*smoothstep(-.6,.2,y);
  for(int k=0;k<2;k++){float g=k==0?58.:27.;vec2 q=fp*vec2(1.,fs.y/fs.x)*g+float(k)*7.7,i=floor(q);float r=h1(i+3.1);vec2 c=vec2(h1(i+9.2),h1(i+5.7))*.7+.15;float m=length(fract(q)-c);
    float tw=.55+.45*sin(time*(1.5+r*3.)+r*40.);if(r>.62)s+=vec3(1.,.86,.80)*smoothstep(k==0?.055:.034,0.,m)*tw*(r-.55)*2.2*smoothstep(.30,-.1,y);}
  s*=sky;
  // Winterdorf
  vec3 f=vec3(0.);float fa=0.;
  if(farBlur<=0.){if(fp.x>0.&&fp.x<1.&&fp.y>0.&&fp.y<1.){f=L(tF,fp);fa=texture(tFM,fp).r;}}
  else{float n=0.;for(int i=0;i<40;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/40.)*farBlur;vec2 q=fp+vec2(cos(a),sin(a)*fs.x/fs.y)*r;q=clamp(q,.001,.999);vec3 c=L(tF,q);f+=c;fa+=texture(tFM,q).r;n+=1.;}f/=n;fa/=n;}
  vec3 col=s*(1.-fa)+f*farGain;
  // Vordergrund: Lichter mischen
  vec2 u=(d/cam.z+cam.xy)/ps; u=clamp(u,vec2(.0005),vec2(.9995));
  vec3 a=L(tA,u),c=L(tC,u);
  if(two>.5){float n=vn(u*ps/90.)*.6+vn(u*ps/34.)*.4, h=1.-(u.y-revBox.y)/(revBox.w-revBox.y)+(n-.5)*.30; float r=smoothstep(rev+.02,rev-.05,h);
    a=mix(a,L(tA2,u),r);c=mix(c,L(tC2,u),r); float e=exp(-pow((h-rev)*16.,2.))*smoothstep(revBox.x-.001,revBox.x+.006,u.x)*smoothstep(revBox.z+.001,revBox.z-.006,u.x)*smoothstep(revBox.y,revBox.y+.03,u.y)*smoothstep(revBox.w-.022,revBox.w-.075,u.y)*step(-.1,rev)*step(rev,1.25); c+=vec3(1.5,.62,.2)*e*.55;}
  float r2=length((p-fall.xy)*vec2(1.,1.25))/max(fall.z,1.), sp=mix(1.,.16+.84*exp(-r2*r2),fall.w);
  vec3 n=a*w.x*tint*mix(1.,sp,.55)+(L(tB,u)*w.y+c*w.z)*warm*sp; float m=texture(tM,u).r;
  col=col*(1.-m)+n;
  // Entwicklung: weiche Schulter, Schatten leicht weinrot
  col*=expo; col=1.-exp(-col*1.95); col=mix(col,col*col*(3.-2.*col),.42); col=pow(max(col,0.),vec3(1./2.2)); float g_=dot(col,vec3(.3,.59,.11)); col=max(mix(vec3(g_),col,1.05),0.); col+=vec3(.030,.006,.018)*(1.-col)*(1.-g_);
  col+=(h1(gl_FragCoord.xy+seed)-.5)/160.;
  o=vec4(col,1.);
}`;
function glInit() {
  GL = GLC.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false }); const g = GL;
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; };
  PR = g.createProgram(); g.attachShader(PR, sh(g.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); g.attachShader(PR, sh(g.FRAGMENT_SHADER, FS_)); g.linkProgram(PR); g.useProgram(PR);
  if (!g.getProgramParameter(PR, g.LINK_STATUS)) console.error(g.getProgramInfoLog(PR));
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const l = g.getAttribLocation(PR, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
  for (const n of ['res', 'tA', 'tB', 'tC', 'tA2', 'tC2', 'tM', 'tF', 'tFM', 'ps', 'fs', 'cam', 'fcam', 'w', 'tint', 'two', 'rev', 'time', 'expo', 'sky', 'farBlur', 'farGain', 'seed', 'revBox', 'fall', 'warm']) U[n] = g.getUniformLocation(PR, n);
}
function tex(n) {
  if (TX[n]) return TX[n]; const g = GL, t = TX[n] = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t);
  g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
  if (n === '0') g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array(4)); else { g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, g.RGB, g.UNSIGNED_BYTE, A[n]); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); }
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t;
}
// o: { s: Einstellung, cam:[x,y,zoom] (Plattenpunkte), f:[x,y,zoom] fürs Dorf, w:[a,b,c], rev, blur, expo }
function szene(c, R, t, o) {
  const g = GL, w = Math.max(2, Math.ceil(R.w)), h = Math.max(2, Math.ceil(R.h)), P_ = A[o.s + '_a'], F = A.far_a;
  const bind = (i, u, n) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tex(A[n] ? n : '0')); g.uniform1i(U[u], i); };
  const two = !!A[o.s + '_a2'];
  bind(0, 'tA', o.s + '_a'); bind(1, 'tB', o.s + '_b'); bind(2, 'tC', o.s + '_c'); bind(3, 'tM', o.s + '_m'); bind(4, 'tF', 'far_a'); bind(5, 'tFM', 'far_m'); bind(6, 'tA2', o.s + '_a2'); bind(7, 'tC2', o.s + '_c2');
  g.viewport(0, 0, w, h); g.uniform2f(U.res, w, h); g.uniform2f(U.ps, P_.width, P_.height); g.uniform2f(U.fs, F.width, F.height);
  g.uniform3f(U.cam, ...o.cam); g.uniform3f(U.fcam, ...o.f); g.uniform3f(U.w, ...o.w); g.uniform3f(U.tint, ...(o.tint || [1, .92, .95])); g.uniform1f(U.two, two ? 1 : 0); g.uniform1f(U.rev, o.rev ?? -1);
  g.uniform4f(U.revBox, ...(o.box || [0, 0, 1, 1])); g.uniform1f(U.time, t); g.uniform3f(U.warm, ...(o.warm || [1, .95, 1.02])); g.uniform4f(U.fall, ...(o.fall ? [o.fall[0] - R.x, o.fall[1] - R.y, o.fall[2], o.fall[3]] : [0, 0, 1, 0])); g.uniform1f(U.expo, o.expo ?? 1); g.uniform1f(U.sky, o.sky ?? 1); g.uniform1f(U.farBlur, o.blur || 0); g.uniform1f(U.farGain, o.far ?? 1); g.uniform1f(U.seed, Math.floor(t * 30) % 97);
  g.drawArrays(g.TRIANGLES, 0, 3);
  c.drawImage(GLC, 0, H - h, w, h, R.x, R.y, w, h);
  // Plattenpunkt → Bildschirm
  return { z: o.cam[2], at: (x, y) => [R.x + R.w / 2 + (x - o.cam[0]) * o.cam[2], R.y + R.h / 2 + (y - o.cam[1]) * o.cam[2]] };
}

/* ---------- Schneefall in drei Tiefen ---------- */
const FLOCKEN = (() => { const R = rng(12), a = []; for (let i = 0; i < 300; i++) { const z = Math.pow(R(), 2.2); a.push({ x: R(), y: R(), z, v: .035 + .10 * z + R() * .02, r: 1.3 + 3.6 * z + (z > .82 ? 12 * (z - .82) / .18 : 0), ph: R() * TAU, f: .3 + R() * .8, a: z > .82 ? .30 : .35 + .5 * z }); } return a; })();
function schnee(c, R, t, o = {}) {
  const k = R.w / W, warm = o.warm || 0; c.save();
  for (const f of FLOCKEN) {
    if (o.max && f.z > o.max) continue;
    const y = ((f.y + t * f.v * (o.v ?? 1)) % 1.06) - .03, x = ((f.x + t * .012 * (1 + f.z) + Math.sin(t * f.f + f.ph) * .012 + 1) % 1.04) - .02;
    const X = R.x + x * R.w, Y = R.y + y * R.h, r = f.r * lerp(.8, 1, k) * (o.s || 1) * 1.6;
    c.globalAlpha = f.a * (o.a ?? 1); c.drawImage(f.z > .82 ? SOFT2 : SOFT, X - r, Y - r, r * 2, r * 2);
  }
  c.restore();
}
/* ---------- Lichtpunkt ---------- */
const LP = {};
function lichtSprite(k) {
  if (LP[k]) return LP[k]; const col = { gold: '255,190,96', rosa: '255,132,150', creme: '255,232,206', rot: '255,72,92' }[k], s = 96, m = LP[k] = mk(s, s), g = m.getContext('2d'), q = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  q.addColorStop(0, 'rgba(255,252,244,1)'); q.addColorStop(.09, 'rgba(255,246,228,.95)'); q.addColorStop(.2, `rgba(${col},.55)`); q.addColorStop(.45, `rgba(${col},.15)`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(0, 0, s, s); return m;
}
function licht(c, x, y, r, k = 'gold', a = 1) { if (a <= .004 || r <= 0) return; c.globalAlpha = Math.min(1, a); c.drawImage(lichtSprite(k), x - r, y - r, r * 2, r * 2); }
function dampf(c, x, y, h, w, t, a) {       // weicher Dampf aus überlagerten Schwaden
  if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 30; i++) { const u = ((i / 30 + t * .16) % 1), s = (i * 7.31) % 1, X = x + (s - .5) * w * (1 - u * .3) + Math.sin(u * 5 + i * 2.1 + t * .9) * w * .22 * u * 1.6, r = w * (.16 + .42 * u); c.globalAlpha = a * .085 * Math.sin(Math.PI * Math.pow(u, .7)); c.drawImage(SOFT2, X - r, y - u * h - r * 1.3, r * 2, r * 2.6); }
  c.restore();
}
