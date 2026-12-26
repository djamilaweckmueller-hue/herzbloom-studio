'use strict';
/* 26.12.2026 · WebGL2-Szene: Aus den vier Standbildern werden Kamerafahrten mit echter Tiefe.
   Jedes Bild hat eine Tiefenkarte (tiefeN.png) und eine Maske (maskeN.png: R Fenster, G Lichter, B Tasse bzw. Kakaostrahl).
   In Bild 3 und 4 ist die Tasse in Licht (lichtN) und Druck (strauss.png) zerlegt: So kann sie schwarz sein, warm werden,
   sich drehen und Namen zeigen, ohne dass sich Licht, Form oder Rosenstrauß ändern. Der Henkel dazu kommt aus 3D (henkel.webp). */
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
const gl = glc.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
gl.getExtension('EXT_color_buffer_float');

const VS = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;
const KOPF = `#version 300 es
precision highp float; precision highp int; out vec4 o;
const vec2 R=vec2(1080.,1920.);
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h2(vec2 p){ return vec2(h1(p),h1(p+17.7)); }
float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*no(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s; }
vec3 lin(vec3 c){ return pow(max(c,0.),vec3(2.2)); } vec3 gam(vec3 c){ return pow(clamp(c,0.,1.),vec3(1./2.2)); }`;

const FOTO = KOPF + `
uniform sampler2D B,D,M,K,Li,S,N,BM,HK,PL;
uniform vec2 c,scr,par,dc; uniform float z,dol,piv,t,lod,dof,fok;       // Kamera
uniform vec4 pu[3]; uniform vec3 pd[3];                                  // Puppen: Mitte (uv), Radius, Drehung | Verschiebung, Tiefengrenze
uniform float tasse,rot,front,glut,hkZeig; uniform vec3 fleck; uniform vec4 kb; uniform float g[10];   // Tasse
uniform vec4 dampf; uniform float dampfA,schnee,licht,strahl,strom,strahlen; uniform vec4 glanz;
vec2 sv(vec2 q){ vec2 p=q*vec2(1882.,3344.); float u=(p.y-g[0])/(g[1]-g[0]),l=mix(g[2],g[3],u),r=mix(g[4],g[5],u),s=(p.x-(l+r)*.5)/((r-l)*.5),k=sqrt(clamp(1.-s*s,0.,1.)),a=g[6]+g[7]*k,b=g[8]+g[9]*k; return vec2(s,(p.y-a)/(b-a)); }
vec3 druck(float al,float v){ vec3 T=vec3(1.);
  for(int i=0;i<2;i++){ float a=al+(i==1?3.14159265:0.); a=mod(a+3.14159265,6.2831853)-3.14159265; float u=a/1.7453293+.5; if(u>0.&&u<1.) T*=lin(textureLod(S,vec2(u,(v-.004)/.981),1.).rgb)*1.3; }
  return T; }
float flocken(vec2 p){ float s=0.; for(int i=0;i<3;i++){ float k=float(i),sc=15.+k*13.; vec2 q=p*vec2(1.,1.777)*sc; q.y-=t*(3.4+k*.9); q.x+=sin(t*.5+k*2.)*.7+q.y*.12; vec2 e=floor(q),f=fract(q)-.5,r=(h2(e+k*31.)-.5)*.62; s+=smoothstep(.20-k*.02,.05,length(f-r))*step(.42,h1(e+k*7.))*(1.-k*.2); } return s; }
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y), q0=c+(p-scr)/(z*R), q=q0; float d=0.;
  // Strahl durch die Tiefenkarte: von vorn nach hinten, erster Treffer gewinnt
  if(abs(par.x)+abs(par.y)+abs(dol)>1e-5){ float pl=1.,pd0=-1.; vec2 pq=q0; const int NS=16; for(int i=0;i<=NS;i++){ float L=1.-float(i)/float(NS),k=L-piv; q=dc+(q0-dc-par*k)/(1.+dol*k); d=textureLod(D,q,0.).r; if(d>=L){ if(i>0){ float a=pl-pd0,b=d-L,w=clamp(a/(a+b+1e-5),0.,1.); q=mix(pq,q,w); } break; } pl=L; pd0=d; pq=q; } }
  d=textureLod(D,q,0.).r;
  for(int i=0;i<3;i++){ if(pu[i].z<=0.) continue; vec2 e=(q-pu[i].xy)*vec2(1.,1.777); float r=length(e)/pu[i].z; if(r<1.){ float w=1.-r*r; w=w*w*smoothstep(pd[i].z-.03,pd[i].z+.02,d)*(1.-smoothstep(.36,.42,d)); float a=pu[i].w*w; vec2 f=vec2(e.x*cos(a)-e.y*sin(a),e.x*sin(a)+e.y*cos(a)); q=pu[i].xy+f/vec2(1.,1.777)-pd[i].xy*w; } }
  float lo=lod+dof*clamp(abs(d-fok)*2.4-.12,0.,1.);
  vec3 col; if(lo>1.2){ vec2 e=exp2(lo)/vec2(1882.,3344.)*.55; col=vec3(0.); for(int i=0;i<6;i++){ float a=float(i)*1.0472+h1(p)*.9; col+=textureLod(B,q+vec2(cos(a),sin(a))*e*(i%2==0?1.:.55),lo).rgb; } col/=6.; } else col=textureLod(B,q,max(lo,0.)).rgb;
  vec3 m=textureLod(M,q,0.).rgb;
  // Schnee draussen, Lichterkette, Kakaostrahl
  if(schnee>0.&&m.r>.01) col=mix(col,vec3(1.,.97,.95),clamp(flocken(q+par*.4)*m.r*schnee,0.,.92));
  if(m.g>.01){ float ph=no(q*vec2(13.,22.))*40.; col+=col*m.g*(licht*(.55+.45*sin(t*3.1+ph))+strahl); }
  if(strom>0.&&m.b>.01&&tasse<.5){ float x=q.x*120.,y=q.y*1.777; float f=no(vec2(x*1.3+sin(y*40.-t*9.)*.5,y*26.-t*17.)),f2=no(vec2(x*3.1,y*60.-t*31.)); col=mix(col,col*(.80+.52*f)+vec3(1.,.82,.7)*smoothstep(.70,.95,f2)*.22,m.b*strom); }
  if(strom>0.&&tasse<.5){ vec2 e=(q*vec2(1882.,3344.)-vec2(913.,2038.))/vec2(205.,22.); float r=length(e); if(r<1.&&m.b<.5){ float w=sin(r*22.-t*16.)*(1.-r)*.10; col*=1.+w; } }
  // Tasse
  if(tasse>.5){
    vec2 k=(q-kb.xy)/(kb.zw-kb.xy), e=sv(q); float bm=textureLod(BM,q,0.).r;
    if(hkZeig>.5&&k.x>.5){ vec2 px=q*vec2(1882.,3344.); vec2 pk=(px-vec2(1240.,1100.))/vec2(642.,1216.); if(pk.x>0.&&pk.x<1.&&pk.y>0.&&pk.y<1.&&bm<.99) col=mix(textureLod(PL,pk,max(lod,0.)).rgb,col,bm);
      float w=rot*57.29578; if(w<60.){ vec2 hu=(px-vec2(1300.,1150.))/vec2(530.,1000.); if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.){ float i0=floor(clamp(w+.5,0.,59.)); vec2 zelle=vec2(mod(i0,10.),floor(i0/10.)); hu=clamp(hu,vec2(.004),vec2(.996)); vec4 hk=textureLod(HK,(zelle+hu)/vec2(10.,6.),0.); col=col*(1.-hk.a)+hk.rgb; } } }
    if(bm>.002){
      float s=clamp(e.x,-.999,.999),v=clamp(e.y,0.,1.),al=asin(s)-rot; vec3 kalt=lin(textureLod(K,k,0.).rgb),l=lin(textureLod(Li,k,0.).rgb); vec3 T=druck(al,v);
      float nu=(al+1.5708)/1.42+.5; vec2 tx=vec2(0.); if(nu>0.&&nu<1.&&v>.12&&v<.88) tx=textureLod(N,vec2(nu,(v-.12)/.76),1.).rg; T*=mix(1.,.035,tx.r);
      vec3 warm=l*T*(1.-.45*smoothstep(.955,1.,v));
      // Waermefront: steigt mit dem heissen Kakao von unten nach oben, dazu eine erste Stelle (fleck: s, v, Groesse)
      float n=fbm(vec2(al*2.6,v*3.2)+3.)*.34+fbm(vec2(al*6.,v*7.))*.08-.21; float hf=front*1.55-.25-(1.-v)+n*.75; float fl=fleck.z>0.?fleck.z-length((vec2(s,v)-fleck.xy)*vec2(1.,2.15))+n*.10:-1.; float hh=max(hf,fl), a=smoothstep(-.02,.17,hh);
      vec3 b=mix(kalt,warm,a); float kante=exp(-pow((hh-.035)/.045,2.))*glut; b+=vec3(1.,.36,.10)*kante*(.30+.6*T); b+=vec3(1.,.42,.14)*tx.g*.9;
      col=mix(col,gam(b),bm);
    }
  }
  // Lichtstreif ueber die schwarze Glasur
  if(glanz.w>0.){ vec2 e=sv(q); float in_=smoothstep(1.,.96,abs(e.x))*smoothstep(0.,.02,e.y)*smoothstep(1.,.95,e.y); float a=asin(clamp(e.x,-1.,1.)); float st=exp(-pow((a-glanz.x+(e.y-.5)*glanz.z)/glanz.y,2.)); col+=vec3(1.,.86,.72)*st*in_*glanz.w; }
  // Sonnenstrahlen vom Fenster
  if(strahlen>0.){ float r=dot(q*vec2(1.,1.777)-vec2(.05,.05),vec2(-.62,.78)),l=dot(q*vec2(1.,1.777),vec2(.78,.62)); float b=pow(fbm(vec2(r*7.+t*.10,t*.13)),2.2)*1.9; col+=vec3(1.,.74,.48)*b*strahlen*smoothstep(.05,.5,l)*(1.-smoothstep(.9,1.9,l)); }
  if(dampfA>0.){ vec2 e=vec2((q.x-dampf.x)/dampf.z,(dampf.y-q.y)/dampf.w); if(e.y>-.05&&e.y<1.){ float w=e.x*2.0+.8*sin(e.y*5.-t*1.1)*e.y; float n=fbm(vec2(w*1.6+fbm(vec2(w*2.,e.y*3.-t*.9))*1.5,e.y*2.3-t*.8)); float a=smoothstep(.40,.80,n)*exp(-e.x*e.x*(3.4-2.*e.y))*smoothstep(-.05,.12,e.y)*pow(1.-max(e.y,0.),1.25); col+=(vec3(1.,.93,.86)-col*.6)*a*dampfA; } }
  o=vec4(col,1.);
}`;
const ZEIG = KOPF + `uniform sampler2D A; void main(){ o=texelFetch(A,ivec2(gl_FragCoord.xy),0); }`;
const HELLP = KOPF + `uniform sampler2D A; void main(){ vec2 u=gl_FragCoord.xy*4./R; vec3 c=textureLod(A,u,0.).rgb; float l=max(c.r,max(c.g,c.b)); o=vec4(c*smoothstep(.80,1.25,l),1.); }`;
const WEICH = KOPF + `uniform sampler2D A; uniform vec2 r; void main(){ vec2 px=1./vec2(270.,480.),u=gl_FragCoord.xy*px; vec3 s=vec3(0.); float w=0.; for(int i=-9;i<=9;i++){ float k=exp(-float(i*i)/30.); s+=textureLod(A,u+r*px*float(i)*1.6,0.).rgb*k; w+=k; } o=vec4(s/w,1.); }`;
const FERTIG = KOPF + `uniform sampler2D A,G; uniform float bloom,bel,ca; uniform vec3 ton; void main(){ vec2 u=gl_FragCoord.xy/R,e=(u-.5)*ca; vec3 c=ca>1e-4?vec3(texture(A,u+e).r,texture(A,u).g,texture(A,u-e).b):texelFetch(A,ivec2(gl_FragCoord.xy),0).rgb; c+=texture(G,u).rgb*bloom; c=c*bel*ton; float m=max(c.r,max(c.g,c.b)); if(m>1.){ c/=m; c=mix(c,vec3(1.,.985,.96),clamp((m-1.)*.75,0.,.9)); } o=vec4(c,1.); }`;

function prog(fs) {
  const p = gl.createProgram(); for (const [ty, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), nm = a.name.replace('[0]', ''); u[nm] = { l: gl.getUniformLocation(p, a.name), ty: a.type, n: a.size }; } return { p, u };
}
const PR = {}; const TX = {};
function tex(src, mip = true, premul = false) { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premul); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); return x; }
function neu(x, src) { gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); }
function ziel(w, h) { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR); for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { x, f, w, h }; }
let F0, G0, G1, SICHT = [0, H];
function lauf(pr, un, zi) {   // ein Vollbild-Durchgang; un = Uniforms (Texturen als WebGLTexture)
  gl.bindFramebuffer(gl.FRAMEBUFFER, zi ? zi.f : null); const w = zi ? zi.w : W, h = zi ? zi.h : H; gl.viewport(0, 0, w, h); const k = h / H; gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.floor((H - SICHT[1]) * k), w, Math.ceil((SICHT[1] - SICHT[0]) * k)); gl.useProgram(pr.p); let te = 0;
  for (const [n, u] of Object.entries(pr.u)) { const v = un[n]; if (v === undefined) { if (u.ty === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + te); gl.bindTexture(gl.TEXTURE_2D, TX.leer); gl.uniform1i(u.l, te++); } else if (u.ty === gl.FLOAT) gl.uniform1fv(u.l, new Float32Array(u.n)); else if (u.ty === gl.FLOAT_VEC2) gl.uniform2fv(u.l, new Float32Array(2 * u.n)); else if (u.ty === gl.FLOAT_VEC3) gl.uniform3fv(u.l, new Float32Array(3 * u.n)); else if (u.ty === gl.FLOAT_VEC4) gl.uniform4fv(u.l, new Float32Array(4 * u.n)); continue; }
    if (u.ty === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + te); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(u.l, te++); } else if (u.ty === gl.FLOAT) u.n > 1 ? gl.uniform1fv(u.l, v) : gl.uniform1f(u.l, v); else if (u.ty === gl.FLOAT_VEC2) gl.uniform2fv(u.l, v); else if (u.ty === gl.FLOAT_VEC3) gl.uniform3fv(u.l, v); else gl.uniform4fv(u.l, v); }
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
// Tassengeometrie in Bildpunkten der doppelt grossen Bilder (Kanten und Ellipsen, von Hand eingemessen)
const GEO = {
  1: [1965, 2500, 674.5, 685, 1160, 1149, 1966, 27, 2519, 48], 2: [2050, 2600, 664, 673, 1163, 1153, 2036, 33, 2612, 53],
  3: [1110, 2200, 342, 347.5, 1350, 1335, 1103, 61, 2268, 97], 4: [1960, 2780, 502, 506, 1282, 1270, 1958, 45, 2822, 77],
};
const KASTEN = { 3: [300, 1080, 1400, 2400], 4: [460, 1930, 1320, 2940] };
function initGL() {
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  Object.assign(PR, { foto: prog(FOTO), hell: prog(HELLP), weich: prog(WEICH), fertig: prog(FERTIG) });
  TX.leer = tex(mk(2, 2), false);
  for (const k of [1, 2, 3, 4]) { TX['b' + k] = tex(A['b' + k]); TX['d' + k] = tex(A['d' + k], false); TX['m' + k] = tex(A['m' + k], false); }
  for (const k of [3, 4]) { TX['k' + k] = tex(A['k' + k], false); TX['l' + k] = tex(A['l' + k], false); TX['bm' + k] = tex(A['bm' + k], false); }
  TX.s = tex(A.strauss); TX.hk = tex(A.henkel, false, true); TX.pl = tex(A.platte);
  F0 = ziel(W, H); G0 = ziel(W / 4, H / 4); G1 = ziel(W / 4, H / 4);
}
function foto(k, o) {
  const kb = KASTEN[k] ? [KASTEN[k][0] / 1882, KASTEN[k][1] / 3344, KASTEN[k][2] / 1882, KASTEN[k][3] / 3344] : [0, 0, 1, 1];
  const p = o.puppen || [], pu = new Float32Array(12), pd = new Float32Array(9); p.forEach((q, i) => { pu.set([q.x, q.y, q.r, q.a || 0], i * 4); pd.set([q.dx || 0, q.dy || 0, q.d ?? .1], i * 3); });
  lauf(PR.foto, Object.assign({ B: TX['b' + k], D: TX['d' + k], M: TX['m' + k], K: TX['k' + k], Li: TX['l' + k], BM: TX['bm' + k], S: TX.s, N: TX.n, HK: TX.hk, PL: TX.pl, g: GEO[k], kb, piv: .35, par: [0, 0], dol: 0, dc: o.c, schnee: .85, licht: .5, lod: Math.log2(1882 / (W * o.z)) - .25, tasse: 0, rot: 0, front: 2, pu, pd, strahlen: .10 }, o), F0);
}
function entwickeln(o) { lauf(PR.hell, { A: F0.x }, G0); lauf(PR.weich, { A: G0.x, r: [1, 0] }, G1); lauf(PR.weich, { A: G1.x, r: [0, 1] }, G0); lauf(PR.weich, { A: G0.x, r: [2.2, 0] }, G1); lauf(PR.weich, { A: G1.x, r: [0, 2.2] }, G0); lauf(PR.fertig, Object.assign({ A: F0.x, G: G0.x, bloom: .5, bel: 1, ca: 0, ton: [1, 1, 1] }, o), null); }
