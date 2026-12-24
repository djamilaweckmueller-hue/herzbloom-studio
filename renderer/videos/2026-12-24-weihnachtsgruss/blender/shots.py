from scene import *
name=sys.argv[1]; pct=int(sys.argv[2]); spp=int(sys.argv[3]); only=sys.argv[4].split(',') if len(sys.argv)>4 else None
s=reset(); P={}
def baum(z0=3.4,h=5.2,p=95):
    for i in range(16):
        u=i/15; r=2.0*(1-u)**.8+.1; an=i*2.4; light('POINT',(r*math.cos(an),r*math.sin(an),z0+u*h),(1,.55,.24),p*(1-.5*u),.3,None,'c')
def run(w,h,gs):
    json.dump(P,open(f'out/{name}.json','w')); passes(name,w,h,spp,pct,[g for g in gs if not only or g in only])
def res(w,h): s.render.resolution_x=w; s.render.resolution_y=h
if name=='s1':
    MU=[(0,0)]; mug('heart'); snow(MU,y0=-14); crumbs(MU); nm=needle_mat(); deko(nm); zweig_l(nm); licht_a()
    light('POINT',(0,0,3.0),(1,.50,.17),330,.35,None,'b'); baum(); res(1900,1640)
    camera((0,-19,3.9),(0,0,1.75),lens=70.9,fstop=.6,focus=18.7,shift=(0,-.31))
    P=dict(rim=project((0,0,2.4)),base=project((0,0,0)),l=project((-1,0,1.2)),r=project((1,0,1.2)),top=project((0,0,8.6)))
    run(1900,1640,['a','b','c'])
if name=='s2':   # Blick in den Kakao
    MU=[(0,0)]; mug('heart'); snow(MU); crumbs(MU); nm=needle_mat(); deko(nm); licht_a(1.4); light('POINT',(0,-.2,4.6),(1,.52,.2),420,.5,None,'b'); res(1300,1060)
    camera((-1.3,-7.4,8.6),(-.42,-.05,1.75),lens=88,fstop=.7,focus=None); P=dict(c=project((0,0,2.05)),l=project((-.9,0,2.05)),r=project((.9,0,2.05)),f=project((0,-.9,2.05)),h=project((0,.9,2.05)))
    run(1300,1060,['a','b'])
if name=='s3':   # durch den Herzhenkel
    MU=[(0,0)]; mug('heart'); snow(MU); crumbs(MU); licht_a(); baum(3.4,5.2,80); res(1300,1060)
    camera((-2.35,-9,1.75),(-1.22,0,1.36),lens=96,fstop=.35,focus=9.0); P=dict(h=project((-1.5,0,1.33)),l=project((-2.05,0,1.33)),r=project((-1,0,1.33)))
    run(1300,1060,['a','c'])
if name=='s4':   # nah und tief: Waerme
    MU=[(0,0)]; mug('heart'); snow(MU); crumbs(MU); nm=needle_mat(); deko(nm); licht_a(); light('POINT',(0,0,2.95),(1,.50,.17),330,.35,None,'b'); light('POINT',(1.7,-3.2,2.2),(1,.45,.15),130,.6,None,'c'); res(1300,1060)
    camera((2.6,-10,1.5),(-.15,0,1.62),lens=78,fstop=.4,focus=9.6); P=dict(rim=project((0,0,2.4)),l=project((-1,0,2.4)),r=project((1,0,2.4)))
    run(1300,1060,['a','b','c'])
if name in('s5k','s5w'):   # zwei Tassen, Zaubertasse kalt / warm
    MU=[(-1.13,0),(1.13,.1)]; mug('heart',loc=(-1.13,0,0),rotz=.12); mug('magic',cold=name=='s5k',loc=(1.13,.1,0),rotz=-.16); snow(MU); crumbs(MU); licht_a()
    for x,y,z in((0,-1.6,4.4),(-2.2,-2.5,3.6),(2.2,-2.5,3.6)): light('POINT',(x,y,z),(1,.55,.24),150,.4,None,'c')
    light('AREA',(5,3,4),(1,.62,.66),260,2,(1,0,1.3),'a',4)
    res(1300,1060); camera((0,-16,3.1),(0,0,1.45),lens=84,fstop=.5,focus=15.4); P=dict(m=project((1.13,.1,1.2)),ml=project((.13,.1,1.2)),mr=project((2.13,.1,1.2)),mt=project((1.13,-.9,2.4)),mb=project((1.13,-.9,0)),h=project((-1.13,0,2.4)),z=project((1.13,.1,2.4)))
    run(1300,1060,['a','c'])
if name=='far':  # Tal mit Tannen und Dorf
    R=np.random.default_rng(8); FOG=(.20,.085,.125); D0,D1=26,95
    sm=pbr('tschnee',(.8,.78,.82),.8); n=sm.node_tree; b=n.nodes['Principled BSDF']; g=n.nodes.new('ShaderNodeNewGeometry'); se=n.nodes.new('ShaderNodeSeparateXYZ'); n.links.new(g.outputs['Normal'],se.inputs[0])
    tc=n.nodes.new('ShaderNodeTexCoord'); t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=2.5; n.links.new(tc.outputs['Object'],t.inputs['Vector']); ma=n.nodes.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=.8; n.links.new(se.outputs['Z'],ma.inputs[0]); n.links.new(t.outputs[0],ma.inputs[2])
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.7; r.color_ramp.elements[0].color=(.02,.035,.03,1); r.color_ramp.elements[1].position=.95; r.color_ramp.elements[1].color=(.8,.76,.82,1); n.links.new(ma.outputs[0],r.inputs['Fac']); n.links.new(r.outputs['Color'],b.inputs['Base Color'])
    gs_=pbr('huegel',(.82,.8,.85),.8); hw=pbr('wand',(.30,.14,.12),.8); hs=pbr('dach',(.86,.84,.88),.8); win=pbr('fenster',(1,.6,.25),.5,em=(1,.46,.13),ems=16)
    for m in(sm,gs_,hw,hs): fogify(m,FOG,D0,D1)
    trees=[]
    for v in range(5):
        V=[];F=[];K=30;T=9
        for i in range(T):
            u=i/T; z0=.12+u*.86; r0=.30*(1-u)**.85+.03; z1=z0+.20*(1-u*.5); q=len(V)
            for ri,(rr,zz) in enumerate(((r0,z0-.045),(r0*.55,z0+.05),(.012,z1))):
                for k in range(K):
                    j=1+(.30*R.uniform(-1,1) if ri==0 else .12*R.uniform(-1,1)); a=2*PI*(k+.5*(i%2))/K; V.append((rr*j*math.cos(a),rr*j*math.sin(a),zz+(.02*R.uniform(-1,1) if ri<2 else 0)))
            for ri in range(2):
                for k in range(K): F.append((q+ri*K+k,q+ri*K+(k+1)%K,q+(ri+1)*K+(k+1)%K,q+(ri+1)*K+k))
        o=mesh('baum',V,F,sm); o.hide_render=True; trees.append(o.data)
    hill=lambda x,y: 1.0*fbm(x,y,.05,3,3)*2.2+max(0,y-40)*.085+.0011*max(0,abs(x)-4)**2*max(0,min(1,(y-25)/20))*8-1.6
    X=np.linspace(-45,45,220); Y=np.linspace(16,120,200); V=[(x,y,hill(x,y)) for y in Y for x in X]; nn=len(X); mesh('h',V,[(j*nn+i,j*nn+i+1,(j+1)*nn+i+1,(j+1)*nn+i) for j in range(len(Y)-1) for i in range(nn-1)],gs_)
    H=[(-5.6,37,.3,1.15),(-2.7,41,-.25,1.0),(.6,38.5,.15,1.1),(3.6,42,-.4,1.05),(6.4,38,.35,1.2),(-8.6,43,-.2,1.0),(9.2,45,-.2,1.05)]
    def haus(x,y,rz,sc):
        w,d,h,rf=1.1,.8,1.05,.95; z=hill(x,y)-.12; e=bpy.data.objects.new('haus',None); bpy.context.scene.collection.objects.link(e)
        V=[(-w,-d,0),(w,-d,0),(w,d,0),(-w,d,0),(-w,-d,h),(w,-d,h),(w,d,h),(-w,d,h),(-w,0,h+rf),(w,0,h+rf)]
        o1=mesh('w',V,[(0,1,5,4),(1,2,6,9,5),(2,3,7,6),(3,0,4,8,7)],hw,smooth=False); q=.16; tk=.17
        L=[(-w-q,-d-.24,h-.2),(w+q,-d-.24,h-.2),(w+q,0,h+rf+.05),(-w-q,0,h+rf+.05)]; M_=[(a,-b_,c) for a,b_,c in L]
        def slab(P): U=[(a,b_,c+tk) for a,b_,c in P]; return P+U,[(0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
        o2=mesh('d1',*slab(L),hs,smooth=False); o3=mesh('d2',*slab(M_),hs,smooth=False)
        W_=[]; Fw=[]
        for wx in(-.62,0,.62):
            a=.17; i=len(W_); W_+=[(wx-a,-d-.012,.34),(wx+a,-d-.012,.34),(wx+a,-d-.012,.78),(wx-a,-d-.012,.78)]; Fw.append((i,i+1,i+2,i+3))
        for sx in(-1,1): i=len(W_); W_+=[(sx*(w+.012),-.2,.95),(sx*(w+.012),.2,.95),(sx*(w+.012),.2,1.4),(sx*(w+.012),-.2,1.4)]; Fw.append((i,i+1,i+2,i+3))
        o4=mesh('f',W_,Fw,win,smooth=False); C=[(.42,-.12),(.70,-.12),(.70,.16),(.42,.16)]; o5=mesh('s',[(a,b_,h+.3) for a,b_ in C]+[(a,b_,h+rf+.42) for a,b_ in C],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],hw,smooth=False)
        for o in(o1,o2,o3,o4,o5): o.parent=e
        e.location=(x,y,z); e.rotation_euler=(0,0,rz); e.scale=(sc,)*3
    for q in H: haus(*q)
    def tree(x,y,h):
        o=bpy.data.objects.new('t',trees[R.integers(5)]); o.location=(x,y,hill(x,y)-.1); o.scale=(h,h,h); o.rotation_euler=(0,0,R.uniform(0,6)); bpy.context.scene.collection.objects.link(o)
    k=0
    while k<620:
        y=R.uniform(26,100); x=R.uniform(-1,1)*(5+y*.42)
        if any(math.hypot(x-a,y-b_)<2.3 or (abs(x-a*y/b_)<1.7 and y<b_) for a,b_,_,_ in H): continue
        if y<36 and abs(x)<5.5: continue
        tree(x,y,R.uniform(2.6,4.8)); k+=1
    grad_world((.10,.05,.11),(.34,.15,.20),1.0); light('SUN',(8,30,14),(1,.68,.78),2.0,.06,(0,0,0),'a'); light('AREA',(-20,-5,25),(1,.75,.85),3000,14,(0,40,0),'a')
    for x,y,_,_ in H: light('POINT',(x,y-1.7,hill(x,y)+.55),(1,.45,.13),34,.3,None,'a')
    camera((0,0,4.4),(0,40,3.6),lens=60,fstop=.42,focus=18.7); passes('far',1728,1100,spp,pct,['a'])
