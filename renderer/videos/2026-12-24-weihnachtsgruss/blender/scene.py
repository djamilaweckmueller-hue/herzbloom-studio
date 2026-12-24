import bpy, numpy as np, json, math, sys, os, time
from mathutils import Vector, noise as mn
HH=1.2; PI=math.pi
def lerp(a,b,t): return a+(b-a)*t
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=3; c.transmission_bounces=2; c.sample_clamp_indirect=4; c.sample_clamp_direct=0
    c.use_adaptive_sampling=True; c.adaptive_threshold=.03
    s.render.film_transparent=True; s.render.threads_mode='AUTO'; s.render.use_persistent_data=True
    s.render.image_settings.file_format='OPEN_EXR'; s.render.image_settings.color_depth='16'; s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='Raw' if 'Raw' in [i.identifier for i in s.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    return s
def mesh(name,V,F,mat=None,uv=None,smooth=True):
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(v) for v in V],[],[tuple(int(i) for i in f) for f in F]); m.update()
    if uv is not None:
        l=m.uv_layers.new(name='uv'); vi=np.empty(len(m.loops),np.int32); m.loops.foreach_get('vertex_index',vi); l.data.foreach_set('uv',np.asarray(uv,np.float32)[vi].ravel())
    if smooth: m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool))
    o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    if mat: m.materials.append(mat)
    return o
def pbr(name,col=(.8,.8,.8),rough=.5,metal=0,sss=0,sssr=(.3,.2,.2),coat=0,em=None,ems=0,img=None,spec=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; b=n.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=sssr; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08
    if spec is not None: b.inputs['Specular IOR Level'].default_value=spec
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=ems
    if img:
        t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.abspath(img),check_existing=True); t.interpolation='Cubic'; n.links.new(t.outputs['Color'],b.inputs['Base Color'])
    return m
def lathe(pts,seg=160):
    V=[];UV=[];F=[]
    for r,z in pts:
        for j in range(seg+1):
            th=-PI+2*PI*j/seg; V.append((r*math.sin(th),-r*math.cos(th),z)); UV.append((j/seg,z/2.4))
    n=seg+1
    for i in range(len(pts)-1):
        for j in range(seg): a=i*n+j; F.append((a,a+1,a+n+1,a+n))
    return V,F,UV
arc=lambda cx,cy,r,a0,a1,n:[(cx+r*math.cos(lerp(a0,a1,i/n)),cy+r*math.sin(lerp(a0,a1,i/n))) for i in range(n+1)]
OUT=[(0.001,-HH+.02),(.80,-HH+.02),(.84,-HH)]+arc(.92,-HH+.08,.08,-PI/2,0,8)+[(1,y) for y in np.linspace(-1.05,HH-.06,14)]+arc(.955,HH-.045,.045,0,PI/2,8)
INN=arc(.955,HH-.045,.045,PI/2,PI,8)+[(.908,.9),(.905,.6),(.9,0),(.9,-.9)]+arc(.78,-HH+.22,.12,0,-PI/2,6)+[(0.001,-HH+.1)]
def handle(kind):
    j=json.load(open('/tmp/w/show/assets/handles.json'))[kind]; rad=.108 if kind=='heart' else .088
    p=[[-abs(a),b] for a,b in j['p']]; r=[]
    L=len(p)
    for i,v in enumerate(j['r']):
        e=min(i,L-1-i); r.append(lerp(rad*1.45,rad,e/4) if e<4 else v)
    p[0]=[-.93,p[2][1]-.02]; p[1]=[-1.03,p[2][1]-.01]; p[-1]=[-.93,p[-3][1]-.05]
    p=np.array(p); r=np.array(r)
    # glaetten und dicht abtasten
    from scipy.interpolate import splprep,splev
    for _ in range(3): r[1:-1]=.25*r[:-2]+.5*r[1:-1]+.25*r[2:]
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; tck,u=splprep(p.T,u=d/d[-1],s=.0006,k=3); q=np.linspace(0,1,200); x,y=splev(q,tck); dx,dy=splev(q,tck,der=1); rr=np.interp(q,u,r)
    M=36; V=[];F=[]
    for i in range(200):
        l=math.hypot(dx[i],dy[i]); nx,ny=-dy[i]/l,dx[i]/l
        for k in range(M):
            a=2*PI*k/M; V.append((x[i]+nx*math.cos(a)*rr[i], math.sin(a)*rr[i]*1.12, y[i]+ny*math.cos(a)*rr[i]))
    for i in range(199):
        for k in range(M): a=i*M+k;b=i*M+(k+1)%M; F.append((a,b,b+M,a+M))
    return V,F
def mug(kind='heart',cold=False,loc=(0,0,0),rotz=0,tilt=0,cocoa=True):
    e=bpy.data.objects.new('mug_'+kind,None); bpy.context.scene.collection.objects.link(e); obs=[]
    white=pbr('weiss',(.84,.82,.825),.09,coat=.3)
    if kind=='heart': mo=pbr('aussen',rough=.12,coat=.3,img='tex/heart.png'); mh=white
    else:
        mo=pbr('aussen',(.012,.0105,.0105),.42,spec=.45) if cold else pbr('aussen',rough=.3,img='tex/magic.png'); mh=pbr('henkel',(.012,.0105,.0105),.22,spec=.5)
    V,F,UV=lathe([(r,z+HH) for r,z in OUT]); obs.append(mesh('o',V,F,mo,UV))
    V,F,UV=lathe([(r,z+HH) for r,z in INN]); obs.append(mesh('i',V,F,white,UV))
    # Rand oben immer weiss
    V,F=handle(kind)
    if kind=='magic': V=[(-x,y,z) for x,y,z in V]; F=[f[::-1] for f in F]
    obs.append(mesh('h',[(x,y,z+HH) for x,y,z in V],F,mh))
    if cocoa:
        obs+=cocoa_top()
    for o in obs: o.parent=e
    e.location=loc; e.rotation_euler=(tilt,0,rotz)
    return e,obs
def heart2d(n=90,s=1):
    t=np.linspace(0,2*PI,n,endpoint=False); x=16*np.sin(t)**3; y=13*np.cos(t)-5*np.cos(2*t)-2*np.cos(3*t)-np.cos(4*t); return np.stack([x/16*s,(y+2.5)/16*s],1)
def puff(outline,h,mat,loc,rot,name='m'):
    # gewoelbter Koerper aus einer Umrisslinie (Marshmallow)
    n=len(outline); V=[];F=[]; prof=[(0.0,-1),(.55,-1),(.85,-.9),(.97,-.6),(1,0),(.97,.6),(.85,.9),(.55,1),(0.0,1)]
    for s,z in prof:
        for x,y in outline: V.append((x*s,y*s,z*h))
    for i in range(len(prof)-1):
        for k in range(n): a=i*n+k;b=i*n+(k+1)%n; F.append((a,b,b+n,a+n))
    o=mesh(name,V,F,mat); o.location=loc; o.rotation_euler=rot; return o
def cocoa_top():
    m=bpy.data.materials.new('kakao'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.18; b.inputs['Coat Weight'].default_value=.4
    tc=n.nodes.new('ShaderNodeTexCoord'); w=n.nodes.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=2.2; w.inputs['Detail'].default_value=4; w.inputs['Distortion'].default_value=2.6
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(.055,.016,.006,1); r.color_ramp.elements[0].position=.42; r.color_ramp.elements[1].color=(.42,.2,.095,1); r.color_ramp.elements[1].position=.72
    n.links.new(tc.outputs['Object'],w.inputs['Vector']); n.links.new(w.outputs['Fac'] if 'Fac' in w.outputs else w.outputs[0],r.inputs['Fac']); n.links.new(r.outputs['Color'],b.inputs['Base Color'])
    z=2.02; P=[(0.001,z),(.4,z),(.8,z),(.88,z+.012),(.908,z+.035)]
    V,F,UV=lathe(P,96); o=[mesh('kakao',V,F,m,UV)]
    c=pbr('mm_creme',(.9,.8,.72),.6,sss=.4,sssr=(.3,.18,.12)); p=pbr('mm_rosa',(.88,.42,.46),.6,sss=.4,sssr=(.35,.15,.12))
    H=heart2d(80,.24)
    for i,(x,y,rz,mm,s) in enumerate([(-.28,-.3,.35,p,1.12),(.36,-.12,-.5,c,1.0),(-.05,.36,2.6,c,.95),(-.52,.22,1.2,p,.8),(.42,.42,-1.6,p,.8)]):
        o.append(puff(H*s,.1,mm,(x,y,z+.045),(.09*math.sin(i*2),.1*math.cos(i*3),rz),'mm'))
    return o
def fbm(x,y,s,o=5,seed=0):
    v=0;a=1;t=0
    for i in range(o): v+=a*mn.noise(Vector((x*s+seed*7.3,y*s-seed*3.1,seed*1.7+i*11.3)));t+=a;a*=.5;s*=2.03
    return v/t
def snow_mat():
    m=pbr('schnee',(.86,.845,.87),.62,sss=.35,sssr=(.34,.24,.26)); n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Subsurface Scale'].default_value=.35; b.inputs['Specular IOR Level'].default_value=.35
    tc=n.nodes.new('ShaderNodeTexCoord'); prev=None
    for sc,st,ds in((9,.5,.09),(42,.6,.03),(140,.5,.012)):
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=5; t.inputs['Roughness'].default_value=.65; n.links.new(tc.outputs['Object'],t.inputs['Vector'])
        bu=n.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=st; bu.inputs['Distance'].default_value=ds; n.links.new(t.outputs[0],bu.inputs['Height'])
        if prev: n.links.new(prev.outputs['Normal'],bu.inputs['Normal'])
        prev=bu
    n.links.new(prev.outputs['Normal'],b.inputs['Normal']); return m
def height(x,y,mugs):
    h=.6*fbm(x,y,.16,3,1)+.24*fbm(x,y,.62,4,2)+.052*fbm(x,y,2.4,4,3)+.03*fbm(x,y,7,3,4)
    # Kuppe hinten faellt ab -> weicher Horizont
    h-=.03*max(0,y-4)**2
    # rund um die Tassen eben mit kleinem Wall
    for mx,my in mugs:
        r=math.hypot(x-mx,y-my); w=math.exp(-(max(0,r-1.0)/1.1)**2); base=.015+.05*fbm(x,y,1.5,3,8)
        h=lerp(h,base,w); h+=(.13+.1*fbm(x,y,1.4,3,9))*math.exp(-((r-1.2)/.22)**2)
        if r<.98: h=min(h,.04)
    return h
def snow(mugs,x0=-11,x1=11,y0=-9,y1=13,fine=.045,name='boden'):
    def axis(a,b,c,w,fine,coarse):
        out=[a]; 
        while out[-1]<b: d=min(abs(out[-1]-q) for q in c); out.append(out[-1]+lerp(fine,coarse,min(1,max(0,d-w)/6)))
        return out
    X=axis(x0,x1,[m[0] for m in mugs],2.6,fine,.14); Y=axis(y0,y1,[m[1]-1 for m in mugs],2.6,fine,.14)
    V=[(x,y,height(x,y,mugs)) for y in Y for x in X]; n=len(X); F=[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(len(Y)-1) for i in range(n-1)]
    return mesh(name,V,F,snow_mat())
def crumbs(mugs,n=0,seed=3):
    R=np.random.default_rng(seed); m=snow_mat(); b=bpy.data.meshes.new('kr'); 
    import bmesh; bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1); 
    for v in bm.verts: v.co*=1+.35*mn.noise(v.co*1.7)
    bm.to_mesh(b); bm.free(); b.materials.append(m); b.polygons.foreach_set('use_smooth',np.ones(len(b.polygons),bool))
    for i in range(n):
        mx,my=mugs[i%len(mugs)]; a=R.uniform(0,2*PI); r=1.12+abs(R.normal(0,.5)); x,y=mx+r*math.cos(a),my+r*math.sin(a); s=.012+.045*R.random()**4
        o=bpy.data.objects.new('k',b); o.location=(x,y,height(x,y,mugs)+s*.3); o.scale=(s,s*R.uniform(.7,1.2),s*R.uniform(.6,.9)); o.rotation_euler=(R.uniform(0,6),R.uniform(0,6),R.uniform(0,6)); bpy.context.scene.collection.objects.link(o)
def needle_mat():
    m=pbr('nadel',(.02,.055,.03),.5); n=m.node_tree; b=n.nodes['Principled BSDF']; g=n.nodes.new('ShaderNodeNewGeometry'); tc=n.nodes.new('ShaderNodeTexCoord'); t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1.6; t.inputs['Detail'].default_value=3
    se=n.nodes.new('ShaderNodeSeparateXYZ'); n.links.new(g.outputs['Normal'],se.inputs[0]); n.links.new(tc.outputs['Object'],t.inputs['Vector'])
    ma=n.nodes.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; n.links.new(se.outputs['Z'],ma.inputs[0]); ma.inputs[1].default_value=.55; n.links.new(t.outputs[0],ma.inputs[2])
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.72; r.color_ramp.elements[0].color=(.022,.05,.03,1); r.color_ramp.elements[1].position=.95; r.color_ramp.elements[1].color=(.8,.78,.82,1)
    n.links.new(ma.outputs[0],r.inputs['Fac']); n.links.new(r.outputs['Color'],b.inputs['Base Color']); return m
def sprig(L=3.2,seed=1,mat=None,dens=1.0,droop=.12,nl=.24,side=1.25):
    R=np.random.default_rng(seed); V=[];F=[]
    def needle(p,d,l,w=.011):
        d=d/np.linalg.norm(d); u=np.cross(d,[0,0,1.]); u/=np.linalg.norm(u)+1e-9; v=np.cross(d,u); i=len(V)
        for a in (0,2.1,4.2): V.append(p+w*(math.cos(a)*u+math.sin(a)*v))
        q=p+d*l*.55; 
        for a in (0,2.1,4.2): V.append(q+w*.9*(math.cos(a)*u+math.sin(a)*v))
        V.append(p+d*l+np.array([0,0,-.01]))
        for k in range(3): F.append((i+k,i+(k+1)%3,i+3+(k+1)%3)); F.append((i+k,i+3+(k+1)%3,i+3+k)); F.append((i+3+k,i+3+(k+1)%3,i+6))
    def twig(p0,d0,l,wr):
        n=int(l/.018*dens); d=d0/np.linalg.norm(d0); p=p0.copy(); st=l/n; pts=[p.copy()]
        for k in range(n):
            u=k/n; d=d+np.array([0,0,-droop*st]); d/=np.linalg.norm(d); p=p+d*st; pts.append(p.copy())
            s=np.cross(d,[0,0,1.]); s/=np.linalg.norm(s)+1e-9; up=np.cross(s,d)
            for _ in range(2):
                a=R.uniform(-2.0,2.0) ; rad=math.cos(a)*up+math.sin(a)*s*1.2
                needle(p,d*R.uniform(.55,1.0)+rad*R.uniform(.7,1.05),nl*(1-.35*u)*R.uniform(.75,1.1))
        # Ast
        i0=len(V); M=6
        for k in range(0,len(pts),4):
            r=wr*(1-.75*k/len(pts))
            for a in range(M): V.append(pts[k]+r*np.array([0,math.cos(a*PI/3),math.sin(a*PI/3)]) if abs(d0[0])>abs(d0[1]) else pts[k]+r*np.array([math.cos(a*PI/3),0,math.sin(a*PI/3)]))
        for k in range((len(pts)-1)//4):
            for a in range(M): q=i0+k*M; F.append((q+a,q+(a+1)%M,q+M+(a+1)%M,q+M+a))
        return pts
    main=twig(np.zeros(3),np.array([1,0,.12]),L,.035); nT=int(L/.27)
    for k in range(1,nT):
        u=k/nT; p=main[int(u*(len(main)-1)*.93)]; l=side*(1-u*.78)*R.uniform(.85,1.1)
        for s in(-1,1): twig(p+np.array([R.uniform(-.05,.05),0,0]),np.array([.75+R.uniform(-.1,.1),s*.95,R.uniform(-.02,.16)]),l,.018)
    return mesh('zweig',np.array(V),F,mat or needle_mat(),smooth=False)
def bauble(r,mat,loc,rot=(0,0,0)):
    e=bpy.data.objects.new('kugel',None); bpy.context.scene.collection.objects.link(e)
    P=[(max(.001,r*math.sin(a)),-r*math.cos(a)) for a in np.linspace(0,PI,40)]; V,F,_=lathe(P,64); a=mesh('k',V,F,mat)
    g=pbr('gold',(.95,.62,.26),.22,1); P=[(.001,r*1.12),(r*.2,r*1.12),(r*.22,r*1.1),(r*.22,r*.96)]; V,F,_=lathe(P,32); b=mesh('kappe',V,F,g)
    V=[];F=[]
    for i in range(24):
        t=i/24*2*PI
        for k in range(8): w=k/8*2*PI; q=r*.13+r*.025*math.cos(w); V.append((q*math.cos(t),r*.025*math.sin(w),r*1.22+q*math.sin(t)))
    for i in range(24):
        for k in range(8): F.append((i*8+k,i*8+(k+1)%8,((i+1)%24)*8+(k+1)%8,((i+1)%24)*8+k))
    c=mesh('ring',V,F,g)
    for o in(a,b,c): o.parent=e
    e.location=loc; e.rotation_euler=rot; return e
def world(col,strength):
    n=bpy.context.scene.world.node_tree; b=n.nodes.get('Background'); b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=strength
def grad_world(top,hor,strength):
    n=bpy.context.scene.world.node_tree; b=n.nodes.get('Background'); tc=n.nodes.new('ShaderNodeTexCoord'); s=n.nodes.new('ShaderNodeSeparateXYZ'); r=n.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=(*hor,1); r.color_ramp.elements[1].color=(*top,1); r.color_ramp.elements[1].position=.7
    n.links.new(tc.outputs['Generated'],s.inputs[0]); n.links.new(s.outputs['Z'],r.inputs['Fac']); n.links.new(r.outputs['Color'],b.inputs[0]); b.inputs[1].default_value=strength
def light(kind,loc,col,power,size=1,target=None,group='a',size_y=None):
    l=bpy.data.lights.new('L_'+group,kind); l.color=col; l.energy=power
    if kind=='AREA': l.size=size; 
    if kind=='AREA' and size_y: l.shape='RECTANGLE'; l.size_y=size_y
    if kind in('POINT','SPOT'): l.shadow_soft_size=size
    if kind=='SUN': l.angle=size
    o=bpy.data.objects.new('L_'+group,l); o.location=loc; bpy.context.scene.collection.objects.link(o)
    if target is not None: o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o
def camera(loc,target,lens=85,sensor=36,fstop=None,focus=None,shift=(0,0)):
    c=bpy.data.cameras.new('cam'); o=bpy.data.objects.new('cam',c); bpy.context.scene.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens; c.sensor_width=sensor; c.sensor_fit='HORIZONTAL'; c.shift_x,c.shift_y=shift; c.clip_end=500
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=focus if focus else (Vector(target)-Vector(loc)).length
    bpy.context.scene.camera=o; return o
def groups(on):
    for o in bpy.context.scene.objects:
        if o.name.startswith('L_'): o.hide_render=o.name.split('.')[0][2:] not in on
def render(path,w,h,spp,pct=100):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=pct; s.cycles.samples=spp; s.render.filepath=os.path.abspath(path); t=time.time(); bpy.ops.render.render(write_still=True); print('RENDER',path,f'{time.time()-t:.1f}s',flush=True)
def project(p):
    bpy.context.view_layer.update()
    from bpy_extras.object_utils import world_to_camera_view as w; c=w(bpy.context.scene,bpy.context.scene.camera,Vector(p)); return [round(c.x,5),round(1-c.y,5)]

def fogify(m,col,d0,d1,mx=.9):
    n=m.node_tree; out=n.nodes['Material Output']; src=out.inputs['Surface'].links[0].from_socket
    cd=n.nodes.new('ShaderNodeCameraData'); mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=d0; mr.inputs['From Max'].default_value=d1; mr.inputs['To Max'].default_value=mx
    e=n.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*col,1); x=n.nodes.new('ShaderNodeMixShader')
    n.links.new(cd.outputs['View Distance'],mr.inputs['Value']); n.links.new(mr.outputs[0],x.inputs[0]); n.links.new(src,x.inputs[1]); n.links.new(e.outputs[0],x.inputs[2]); n.links.new(x.outputs[0],out.inputs['Surface'])
def deko(nm,x=0,small=False):
    rose=pbr('k_rosa',(.86,.36,.40),.16,.85,coat=.6); wine=pbr('k_wein',(.30,.018,.05),.2,.75,coat=.7); cream=pbr('k_creme',(.88,.72,.6),.38,.5)
    a=sprig(3.3,1,nm); a.location=(x+1.15,.85,.28); a.rotation_euler=(.1,-.10,.22)
    b=sprig(2.7,2,nm); b.location=(x+1.3,.35,.22); b.rotation_euler=(-.1,-.04,-.34)
    bauble(.44,rose,(x+2.05,-.55,.46),(.5,.35,.4)); bauble(.33,wine,(x+2.92,-.2,.4),(-.3,.9,.2)); bauble(.26,cream,(x+1.55,-1.12,.28),(.9,-.5,.1))
def zweig_l(nm,x=0):
    c=sprig(2.4,5,nm); c.location=(x-1.2,1.25,.3); c.rotation_euler=(0,-.12,2.75)
def licht_a(k=1):
    grad_world((.10,.055,.12),(.30,.14,.19),1.0)
    light('SUN',(8,9,4.6),(1,.70,.78),1.9,.05,(0,0,0),'a'); light('AREA',(-6,-9,7),(1,.80,.84),170*k,5,(0,0,1.2),'a')
def passes(name,w,h,spp,pct,gs):
    wd=bpy.context.scene.world.node_tree.nodes['Background'].inputs[1]
    for g in gs:
        groups([g]); wd.default_value=1.0 if g=='a' else 0; render(f'out/{name}_{g}.exr',w,h,spp,pct)
