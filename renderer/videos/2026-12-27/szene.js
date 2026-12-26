'use strict';
/* Winterszene aus Djamilas vier Bildern (WebGL2).
   Welt A = Tasse im Schnee (Bild 1 und 2, deckungsgleich), Welt B = Tasse im Schmelzwasser (Bild 4).
   Die Tasse ist in beiden Welten ein echter Zylinder: Glasur (leer) und Druck (Rosenstrauß, Namen, Datum) sind getrennt,
   deshalb kann sie sich drehen, schwarz werden und beschriftet werden. Koordinaten: Bildpunkte der 2-fach geschärften Bilder (1882 × 3344). */
const GLC = mk(W, H); let GL, PR, U = {}, TX = {}, PC, PG, druckKey = '', ZC, ZG, zeiKey = -1;
const FS_ = `#version 300 es
precision highp float; out vec4 o;
const vec2 RES=vec2(1080.,1920.), PS=vec2(1882.,3344.); const float PI=3.14159265;
uniform sampler2D tBg1,tBg2,tT1,tT2,tMA,tBgB,tTB,tMB,tLeer,tKalt,tDruck,tFrost,tDampf,tZei;
uniform vec4 camA,camB; uniform vec2 zielP; uniform float t,welt,rot,heat,akt,melt,kaffee,guss,frost,glut,glanz,dampf,reflB,wind,gust,gustA; uniform vec3 zit; uniform float ringe,gold,zei;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 P3(sampler2D s,vec2 q){return lin(texture(s,q/PS).rgb);}
// Zylinder: Bildpunkt -> (s = -1..1 quer, v = 0 oben .. 1 unten)
const vec4 A0=vec4(801.5,1222.,540.,87.),A1=vec4(797.5,2460.,514.,106.),B0=vec4(868.,1356.,358.,49.),B1=vec4(866.,2145.,354.,59.);
vec2 inv(vec4 a,vec4 b,vec2 q){float v=.5,s=0.;for(int i=0;i<4;i++){vec4 m=mix(a,b,v);s=clamp((q.x-m.x)/m.z,-1.2,1.2);float k=sqrt(max(0.,1.-s*s));v=clamp((q.y-a.y-a.w*k)/((b.y-a.y)+(b.w-a.w)*k),-1.,2.);}return vec2(s,v);}
vec2 fwd(vec4 a,vec4 b,vec2 sv){vec4 m=mix(a,b,sv.y);return vec2(m.x+sv.x*m.z,m.y+m.w*sqrt(max(0.,1.-sv.x*sv.x)));}
vec4 LOD(sampler2D s,vec2 u,vec2 px){return textureGrad(s,u,vec2(px.x,0.),vec2(0.,px.y));}
// Glasur mit Druck: kalt (schwarz) -> warm (Rosen), Waermefront von unten
vec3 huelle(vec2 sv,vec3 kalt,float z,float rx,float hh,out vec3 em){
  float s=clamp(sv.x,-.999,.999),v=sv.y,ph=asin(s),cz=sqrt(1.-s*s); em=vec3(0.);
  float du=1./(z*rx*max(cz,.12)*2.*PI),dv=1./(z*hh);
  vec3 leer=lin(texture(tLeer,vec2(s*.5+.5,(v+.02)/1.04)).rgb);
  vec3 dr=lin(LOD(tDruck,vec2(fract((ph-rot)/(2.*PI)+.5),v),vec2(du,dv)).rgb)*1.25;
  vec3 warm=leer*mix(vec3(1.),dr,step(0.,v)*step(v,1.));
  float n=(fbm(vec2(ph*2.4,v*2.6-t*.18))-.5)*.34+(fbm(vec2(ph*9.,v*9.-t*.5))-.5)*.07;
  float f=heat*1.55-(1.-v)-n-.12; float m=smoothstep(0.,.13,f);
  // Reif auf der kalten Tasse
  vec3 fr=texture(tFrost,vec2(ph/PI+.5,v)).rgb; float vis=smoothstep(0.,.10,frost-fr.g*1.8);
  float li=.30+.70*smoothstep(1.,-.6,s); vec3 eis=vec3(.62,.76,1.)*li;
  kalt=mix(kalt,eis*.62,clamp(fr.r*.92*vis,0.,1.)); kalt+=eis*fr.b*vis*.26;
  float hd=min(v,1.-v)*1.7+fbm(vec2(ph*2.2+4.,v*3.1))*.75+.10*(1.-s*s),hv=smoothstep(.0,.42,frost*.46-hd);                     // Eishauch zwischen den Eisblumen
  float kr=pow(vn(vec2(ph*64.+v*22.,v*96.)),2.2)*.55+pow(vn(vec2(ph*150.-v*60.,v*210.)),3.)*.75;kalt+=eis*hv*(.075+.42*kr*(.35+.65*fbm(vec2(ph*7.,v*9.))));
  if(zei>0.){float zm=texture(tZei,vec2(ph/PI+.5,v)).r,fz=fbm(vec2(ph*34.,v*48.)),ez=smoothstep(.30,.62,zm+(fz-.5)*.55)*zei,sz=smoothstep(.02,.5,zm)*zei;            // Fragezeichen aus Eis
    kalt=mix(kalt,vec3(.66,.80,1.)*(.55+.75*kr+.35*fz)*(.65+.35*cz),ez);kalt+=vec3(.30,.48,.95)*sz*(1.-ez)*.26;kalt+=vec3(1.)*ez*pow(h1(floor(vec2(ph*190.,v*210.))+floor(t*8.)*.013),34.)*2.6;}
  kalt+=vec3(1.,.95,1.)*vis*fr.r*pow(h1(floor(vec2(ph*170.,v*190.))+floor(t*7.)*.01),40.)*2.2;
  // Rand der Verwandlung: warmer Lichtsaum, darunter noch leicht rauchig
  vec3 c=mix(kalt,mix(kalt,warm,.80+.20*smoothstep(.10,.34,f)),m*m*(3.-2.*m));
  float saum=exp(-pow((f-.035)/.030,2.)),hof=exp(-abs(f-.03)*13.);
  em=(vec3(1.35,.50,.20)*saum*(.55+.9*fbm(vec2(ph*20.,v*20.-t*2.)))+vec3(.75,.20,.14)*hof*.30)*akt*(.35+.65*cz)*smoothstep(-.01,.02,v)*smoothstep(1.02,.98,v);
  c*=1.+gold*m*vec3(.10,.03,-.05);
  c+=vec3(1.,.93,.88)*exp(-pow((ph-glanz-(v-.5)*.22)/.10,2.))*.34*mix(.25,1.,m)*mix(.22,1.,smoothstep(.1,.75,dr.g))*smoothstep(0.,.05,v)*smoothstep(1.,.95,v);
  return c;}
vec3 schneefall(vec2 p,float k){ // Flocken hinter der Tasse
  float a=0.;for(int i=0;i<4;i++){float fi=float(i),g=150.+fi*95.;vec2 q=p;q.x-=t*(26.+fi*34.)*(1.+wind*9.)+sin(t*.6+fi*2.)*12.;q.y-=t*(80.+fi*62.)*(1.+wind*.6);q+=fi*331.;
    vec2 c=floor(q/g),f=q/g-c;float r=h1(c+fi*7.1);vec2 m=vec2(h1(c+3.3),h1(c+8.8))*.56+.22;float ra=(.010+.030*r*r)*(1.+fi*.25);vec2 d=(f-m)*vec2(1./(1.+wind*5.),1.);d=vec2(d.x+d.y*.25,d.y);a+=smoothstep(ra,ra*.15,length(d))*step(.35,r)*(.35+.5*r);}
  return mix(vec3(.80,.88,1.),vec3(1.,.74,.52),k)*a;}
float dampfA(vec2 u){float s=0.;for(int k=0;k<2;k++){float ph=fract(t*.21+float(k)*.5),w=1.-abs(ph*2.-1.);float ho=1.-u.y;
    vec2 q=u+vec2((fbm(vec2(u.x*2.+float(k)*5.,u.y*2.6+t*.55))-.5)*.34*ho,(ph-.5)*.17*smoothstep(0.,.25,ho)); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<.995)s+=w*texture(tDampf,q).r;}return s;}
/* ---------- Welt A ---------- */
vec3 weltA(vec2 p){
  float z=camA.z;vec2 q=(p-zielP)/z+camA.xy;
  vec2 pv=vec2(800.,2520.),d=q-pv;float ca=cos(zit.z),sa=sin(zit.z);vec2 qj=vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca)+pv-zit.xy;
  float hin=smoothstep(2500.,1700.,q.y);vec2 qb=q+vec2(camA.w*hin,0.);
  vec3 b1=P3(tBg1,qb),b2=P3(tBg2,qb);vec4 M0=texture(tMA,q/PS);float un=smoothstep(2240.,2330.,q.y);
  float drin=step(0.,q.x)*step(q.x,PS.x)*step(0.,q.y)*step(q.y,PS.y);
  b1=mix(b1,P3(tT1,q),un*(1.-M0.r)*drin); 
  float dm=length((q-vec2(800.,2490.))/vec2(1.,.40)),nm=(fbm(q/vec2(80.,46.))-.5)*230.+(vn(q/13.)-.5)*46.;float fr=melt*1050.-dm+nm;float mm=smoothstep(0.,46.,fr)*step(.001,melt);
  vec3 c=mix(b1,b2,mm);
  float sz=smoothstep(1500.,2700.,q.y);
  c+=vec3(.75,.80,1.)*pow(vn(q/7.+floor(t*9.)*3.1),18.)*2.4*exp(-pow((fr-12.)/34.,2.))*step(.001,melt)*step(melt,.995);           // Tauperlen am Rand
  c+=schneefall(p,gold)*(1.-.6*sz)*.8;
  // Waerme faerbt die Luft und den Schnee
  float r=length((q-vec2(801.,1500.))/vec2(1000.,900.));c+=(vec3(.62,.22,.16)*exp(-r*r*2.2)*(1.-sz)+vec3(.30,.10,.035)*exp(-dm*dm/420000.)*sz)*glut;
  c=mix(c,c*vec3(1.18,1.0,.84),gold*.75);
  // Spiegelbild im Schmelzwasser
  vec2 s0=inv(A0,A1,vec2(q.x,2300.));
  if(mm>0.&&M0.b>.003){float k=sqrt(max(0.,1.-s0.x*s0.x));float yb=2460.+106.*k;vec2 w=vec2(sin(q.y/9.+t*3.)*5.+(vn(q/vec2(40.,9.)+t)-.5)*26.,(vn(q/vec2(60.,10.)-t*.8)-.5)*30.);
    vec2 sv=inv(A0,A1,vec2(q.x+w.x,2.*yb-q.y+w.y));vec3 e;vec3 kk=lin(texture(tKalt,vec2(sv.x*.5+.5,(sv.y+.02)/1.04)).rgb);vec3 h=huelle(sv,kk,z,540.,1240.,e);
    c=mix(c,h*.74+c*.20+e*.5,mm*M0.b*.80*step(yb-3.,q.y));}
  // Tasse
  vec4 M=texture(tMA,qj/PS);vec2 sv=inv(A0,A1,qj);float px=1.2/z;
  float voll=smoothstep(px,-px,(abs(sv.x)-1.)*535.)*smoothstep(.0,.006,1.-sv.y)*step(0.,sv.y);
  float a=max(M.r,mm*voll);
  if(a>.002){vec3 e=vec3(0.),b;
    vec3 k1=P3(tT1,qj);float unter=smoothstep(.875,.92,sv.y);k1=mix(k1,P3(tT1,fwd(A0,A1,vec2(sv.x,.86+.02*fract(sv.y*9.)))),unter*mm);
    vec2 oe=(qj-vec2(801.5,1221.))/vec2(540.,87.);float deckel=step(length(oe),1.)*step(sv.y,.0);
    if(sv.y>0.&&abs(sv.x)<1.&&M.g<.98){b=huelle(sv,k1,z,540.,1240.,e);b=mix(b,k1,M.g);}
    else{ b=k1;
      // Kaffee steigt
      float hub=(1.-kaffee)*120.;vec2 qi=(qj-vec2(801.,1225.))/vec2(503.,71.);float innen=smoothstep(1.,.97,length(qi));
      vec2 qk=qj-vec2(0.,hub);vec2 ck=(qk-vec2(801.,1243.))/vec2(466.-hub*.25,61.);float kf=innen*smoothstep(1.02,.97,length(ck)+step(0.,ck.y)*-9.)*step(.004,kaffee);
      vec3 wand=mix(k1,P3(tT2,qj),smoothstep(0.,1.,kaffee)*step(.9,kaffee)*.0);b=mix(wand,P3(tT2,qk)*mix(.8,1.,kaffee),kf);
      if(guss>0.){float r2=length((qj-vec2(806.,1244.+hub))/vec2(1.,.16));b+=innen*kf*vec3(.55,.34,.18)*guss*(exp(-pow((r2-70.-20.*sin(t*21.))/16.,2.))*.5+exp(-r2*r2/2600.)*.5);}
      b+=innen*vec3(.30,.12,.05)*glut*.25;}
    c=mix(c,b,a);c+=e*a*(1.-M.g);}
  // Strahl Kaffee
  if(guss>0.){float ys=1244.+(1.-kaffee)*120.;vec2 qi=(q-vec2(801.,1225.))/vec2(503.,71.);float frei=q.y<1225.?1.:smoothstep(1.,.97,length(qi));
    float xw=806.+3.5*sin(q.y/170.-t*9.)+1.6*sin(q.y/61.-t*17.),br=mix(46.,25.,smoothstep(500.,1230.,q.y))*(1.+.07*sin(q.y/74.-t*19.)+.04*sin(q.y/29.-t*31.))*guss;
    float kopf=(t-2.98)*7200.-200.;float x=(q.x-xw)/br;float al=smoothstep(1.,.86,abs(x))*frei*step(q.y,ys)*smoothstep(kopf,kopf-60.,q.y);
    float n=sqrt(max(0.,1.-x*x));vec3 kc=mix(vec3(.20,.075,.022),vec3(.030,.010,.004),n);kc+=vec3(.95,.62,.36)*pow(max(0.,1.-abs(x+.45)*4.5),2.)*(.35+.5*vn(vec2(x*2.,q.y/70.-t*14.)));kc+=vec3(.8,.45,.42)*pow(max(0.,1.-abs(x-.72)*6.),2.)*.4;
    c=mix(c,kc,al);}
  // Dampf
  if(dampf>0.){vec2 u=(q-vec2(470.,300.))/vec2(660.,1030.);c+=vec3(1.,.84,.74)*lin(vec3(dampfA(u)*1.5)).r*dampf*1.5;}
  return c;}
/* ---------- Welt B ---------- */
vec4 tasseB(vec2 q,float z,out vec3 em){ // Farbe mit Deckung
  vec2 sv=inv(B0,B1,q);em=vec3(0.);float px=1./z;vec4 M=texture(tMB,q/PS);
  float koerper=smoothstep(px,-px,(abs(sv.x)-1.)*357.)*step(sv.y,1.)*smoothstep(1.001,.996,sv.y)*step(0.,sv.y);float rand=M.b;
  vec4 c=vec4(0.);float ko=max(koerper,rand);
  float a=PI*.5+rot,sa=sin(a),co=cos(a);vec4 m=mix(B0,B1,clamp((q.y-1356.)/790.,0.,1.));
  float sx=(q.x-m.x)/m.z,ss=sx/(abs(sa)<.03?.03*sign(sa+1e-5):sa);vec2 qs=vec2(m.x+ss*m.z,q.y-(ss-0.)*54.*co*.9);float ah=0.;vec3 hc=vec3(0.);
  if(ss>.93){ah=texture(tMB,qs/PS).g;hc=P3(tTB,qs)*mix(.62,1.,smoothstep(-1.,.0,co));}
  if(ko>.002){vec3 kk=lin(texture(tKalt,vec2(sv.x*.5+.5,(sv.y+.02)/1.04)).rgb);vec3 h=vec3(0.);if(koerper>0.)h=huelle(sv,kk,z,357.,790.,em);vec3 r=P3(tTB,q);
    vec3 b=mix(h,r,rand);c=vec4(b,ko);em*=koerper;}
  if(ah>0.){if(co<0.)c=vec4(mix(hc,c.rgb,c.a),ah*(1.-c.a)+c.a);else c=vec4(mix(c.rgb,hc,ah),max(ah,c.a));}
  return c;}
vec3 weltB(vec2 p){
  float z=camB.z;vec2 q=(p-zielP)/z+camB.xy;vec2 w=vec2(0.);float br=0.;
  float wa=smoothstep(1990.,2140.,q.y);
  if(q.y>1980.){vec2 d=(q-vec2(867.,2165.))/vec2(1.,.23);float r=length(d);float ph=r/21.-t*5.2;float en=exp(-r/520.)*smoothstep(340.,420.,r);
    w+=normalize(d+.001)*vec2(1.,.23)*cos(ph)*en*(7.+20.*ringe);br=max(0.,sin(ph))*en*ringe;
    w+=vec2(vn(q/vec2(70.,14.)+vec2(t*.7,0.))-.5,(vn(q/vec2(60.,12.)-vec2(0.,t*.9))-.5)*.6)*9.*wa;}
  float hin=smoothstep(2150.,1700.,q.y);
  vec3 c=P3(tBgB,q+vec2(camB.w*hin,0.)+w*wa);c+=vec3(1.,.72,.55)*br*.10;
  c+=schneefall(p,.35)*(1.-.75*smoothstep(1500.,2200.,q.y));
  // Spiegelbild
  vec4 m=B1;float s=(q.x-m.x)/m.z,k=sqrt(max(0.,1.-s*s));float yb=m.y+m.w*k;
  if(q.y>2120.){vec4 rs=vec4(0.);float dy=max(0.,q.y-yb);for(int i=0;i<4;i++){float j=(float(i)-1.5+(h1(p+float(i))-.5))/1.5;vec2 wr=w*(1.+dy/160.)*vec2(.55,.8)+vec2(0.,j*(1.5+dy*.022));vec3 e;vec2 qr=vec2(q.x+wr.x,2.*yb-q.y+wr.y);vec4 h=tasseB(qr,z,e);h.rgb+=e*.6;rs+=vec4(h.rgb*h.a,h.a);}rs/=4.;
    float st=reflB*mix(.86,.60,smoothstep(0.,760.,dy))*smoothstep(yb-2.,yb+5.,q.y);c=c*(1.-rs.a*st)+(rs.rgb*vec3(.80,.79,.87))*st;
    c*=1.-.42*exp(-dy/13.)*smoothstep(1.06,.98,abs(s))*step(yb,q.y);}
  vec3 e;vec4 h=tasseB(q,z,e);c=mix(c,h.rgb,h.a)+e;
  if(dampf>0.){vec2 qa=(q-vec2(868.,1356.))/.663+vec2(801.,1221.);vec2 u=(qa-vec2(470.,300.))/vec2(660.,1030.);c+=vec3(1.,.84,.74)*lin(vec3(dampfA(u)*1.5)).r*dampf*1.5;}
  return c;}
void main(){vec2 p=vec2(gl_FragCoord.x,RES.y-gl_FragCoord.y);vec3 c;
  if(welt<=0.)c=weltA(p);else if(welt>=1.)c=weltB(p);else c=mix(weltA(p),weltB(p),welt);
  // Schneewehe quer durchs Bild
  if(gustA>0.){float sx=(p.x-gust)/1080.+.10*(fbm(vec2(p.y/210.,t*3.))-.5)*4.+(p.y-960.)*.00022;float n=fbm(vec2(p.x/420.-t*5.5,p.y/64.+p.x/900.))*.65+fbm(vec2(p.x/130.-t*9.,p.y/30.))*.35;
    float kern=smoothstep(-.02,.42,sx)*smoothstep(2.25,1.7,sx),saum=smoothstep(-.55,.25,sx)*smoothstep(2.6,1.8,sx);float a=clamp(kern*1.25+saum*smoothstep(.42,.72,n)*.9,0.,1.)*gustA;
    c=mix(c,mix(vec3(.42,.52,.78),vec3(.90,.93,1.),clamp(n*1.35,0.,1.)),a);}
  c=mix(c,1.-exp(-c*1.25)*1.0,smoothstep(.62,1.3,max(c.r,max(c.g,c.b)))*.6);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(t)*91.)-.5)/200.;o=vec4(c,1.);}`;
const TEXTUREN = { tBg1: 'a_bg1', tBg2: 'a_bg2', tT1: 'a_tasse1', tT2: 'a_tasse2', tMA: 'a_maske', tBgB: 'b_bg', tTB: 'b_tasse', tMB: 'b_maske', tLeer: 'warm_leer', tKalt: 'kalt', tFrost: 'frost', tDampf: 'dampf' };
function glInit() {
  GL = GLC.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false }); const g = GL, an = g.getExtension('EXT_texture_filter_anisotropic');
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; };
  PR = g.createProgram(); g.attachShader(PR, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}')); g.attachShader(PR, sh(g.FRAGMENT_SHADER, FS_)); g.linkProgram(PR); g.useProgram(PR);
  if (!g.getProgramParameter(PR, g.LINK_STATUS)) console.error(g.getProgramInfoLog(PR));
  const n = g.getProgramParameter(PR, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = g.getActiveUniform(PR, i); U[a.name] = g.getUniformLocation(PR, a.name); }
  g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  let i = 0; for (const [u, bild] of Object.entries(TEXTUREN)) {
    const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, g.RGB, g.UNSIGNED_BYTE, A[bild]); g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); const wr = /Bg/.test(u) ? g.MIRRORED_REPEAT : g.CLAMP_TO_EDGE; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wr); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, wr);
    if (U[u]) g.uniform1i(U[u], i); i++;
  }
  TX.druck = g.createTexture(); TX.i = i; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, TX.druck); g.uniform1i(U.tDruck, i);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  TX.zei = g.createTexture(); TX.j = i + 1; g.activeTexture(g.TEXTURE0 + i + 1); g.bindTexture(g.TEXTURE_2D, TX.zei); g.uniform1i(U.tZei, i + 1);
  for (const [k, w] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, w);
  ZC = mk(512, 420); ZG = ZC.getContext('2d');
  PC = mk(4096, 1469); PG = PC.getContext('2d');
}
/* Druck rund um die Tasse (360° = 4096 Punkte): Strauß vorn, Namen und Datum 66° links davon, daneben der zweite Strauß.
   txt = { l1, l2, c1, c2 (Cursor), s1, s2 (markiert) } oder null = ohne Schrift */
const NAMENWINKEL = 66 * Math.PI / 180;
function druck(tx) {
  const key = JSON.stringify(tx || 0); if (key === druckKey) return; druckKey = key;
  const g = PG, w = 4096, h = 1469; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgb(230,230,230)'; g.fillRect(0, 0, w, h);
  const bw = w * 80 / 360, gr = x => 2048 + x / 360 * w;
  for (const m of [0, -136]) g.drawImage(A.strauss, gr(m) - bw / 2, .08 * h, bw, .84 * h);
  if (tx) {
    const fs = 220, sx = .715, cx = gr(-66); g.font = `600 ${fs}px STIX`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const zeile = (s, y, car, sel) => {
      const b = Math.max(g.measureText(s || ' ').width, 1); let k = sx; if (b * k > 700) k = 700 / b;
      g.save(); g.translate(cx, y * h); g.scale(k, 1);
      if (sel) { g.fillStyle = 'rgb(222,150,168)'; g.fillRect(-b / 2 - 16, -fs * .74, b + 32, fs * .98); }
      g.fillStyle = '#0b0909'; g.fillText(s, 0, 0);
      if (car) { g.fillStyle = '#C2425D'; g.fillRect(b / 2 + 14, -fs * .72, 13, fs * .92); }
      g.restore();
    };
    zeile(tx.l1, .475, tx.c1, tx.s1); zeile(tx.l2, .645, tx.c2, tx.s2);
  }
  GL.activeTexture(GL.TEXTURE0 + TX.i); GL.bindTexture(GL.TEXTURE_2D, TX.druck); GL.texImage2D(GL.TEXTURE_2D, 0, GL.RGB8, GL.RGB, GL.UNSIGNED_BYTE, PC); GL.generateMipmap(GL.TEXTURE_2D);
}
/* Fragezeichen aus Eis: wächst entlang des Strichs (p = 0..1). Fläche: Breite = halber Umfang, Höhe = Höhe der Tasse */
function zeichen(p) {
  p = Math.round(p * 200) / 200; if (p === zeiKey) return; zeiKey = p; const g = ZG, w = 512, h = 420; g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  const pts = [], cx = 256, r = 54, cy = 128; for (let i = 0; i <= 44; i++) { const a = Math.PI * (1.08 + 1.28 * i / 44); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * .98]); }
  const [ex, ey] = pts[pts.length - 1]; for (let i = 1; i <= 14; i++) { const u = i / 14, m = 1 - u; pts.push([m * m * ex + 2 * m * u * cx + u * u * cx, m * m * ey + 2 * m * u * (cy + 72) + u * u * (cy + 118)]); }
  const n = Math.max(2, Math.round(p * (pts.length - 1)) + 1); g.lineCap = g.lineJoin = 'round'; g.filter = 'blur(5px)'; g.strokeStyle = '#fff'; g.lineWidth = 27; if (p > .02) { g.beginPath(); pts.slice(0, n).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); } g.filter = 'none';
  GL.activeTexture(GL.TEXTURE0 + TX.j); GL.bindTexture(GL.TEXTURE_2D, TX.zei); GL.texImage2D(GL.TEXTURE_2D, 0, GL.RGB8, GL.RGB, GL.UNSIGNED_BYTE, ZC);
}
// o = alle Regler der Szene; R = sichtbares Rechteck (nur das wird gerechnet)
const RUHE = { camA: [1010, 1880, .5, 0], camB: [868, 2100, .7, 0], ziel: [540, 960], t: 0, welt: 0, rot: 0, heat: 0, akt: 0, melt: 0, kaffee: 0, guss: 0, frost: 0, glut: 0, glanz: -9, dampf: 0, reflB: 1, wind: 0, gust: -9999, gustA: 0, zit: [0, 0, 0], ringe: 0, gold: 0, zei: 0 };
function szene(o, R) {
  const g = GL, v = { ...RUHE, ...o }; g.useProgram(PR);
  for (const k in v) { const u = U[k === 'ziel' ? 'zielP' : k]; if (!u) continue; const x = v[k]; if (!Array.isArray(x)) g.uniform1f(u, x); else if (x.length === 2) g.uniform2f(u, ...x); else if (x.length === 3) g.uniform3f(u, ...x); else g.uniform4f(u, ...x); }
  const x0 = Math.max(0, Math.floor(R.x)), y0 = Math.max(0, Math.floor(R.y)), x1 = Math.min(W, Math.ceil(R.x + R.w)), y1 = Math.min(H, Math.ceil(R.y + R.h));
  g.viewport(0, 0, W, H); g.enable(g.SCISSOR_TEST); g.scissor(x0, H - y1, x1 - x0, y1 - y0); g.drawArrays(g.TRIANGLES, 0, 3);
}
