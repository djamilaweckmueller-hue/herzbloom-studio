# Henkel der Zaubertasse in 3D, Kamera auf Bild 3 eingemessen. Aufruf: henkel.py a b  (Winkel a..b-1) | fit
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import numpy as np, json, math, os
from geo import *
from scipy.optimize import least_squares
from scipy.interpolate import splprep,splev
W,H=1882,3344
def cam(p):   # Tasse: Achse z, Radius 1, Hoehe h (0..h). Kamera bei (0,-D,zc), Neigung a, Brennweite f (px), Bildmitte verschoben
    return dict(D=p[0],zc=p[1],a=p[2],f=p[3],cx=p[4],cy=p[5],h=p[6])
def proj(c,P):
    x,y,z=P.T; Y=y+c['D']; Z=z-c['zc']; ca,sa=math.cos(c['a']),math.sin(c['a']); d=Y*ca-Z*sa; u=Y*sa+Z*ca; return np.stack([c['cx']+c['f']*x/d,c['cy']-c['f']*u/d],1)
S=np.linspace(-1,1,41); A=np.arcsin(S)
top=np.stack(xy(3,S,np.zeros(41)),1); bot=np.stack(xy(3,S,np.ones(41)),1)
def res(p):
    c=cam(p); t=proj(c,np.stack([np.sin(A),-np.cos(A),np.full(41,c['h'])],1)); b=proj(c,np.stack([np.sin(A),-np.cos(A),np.zeros(41)],1)); return np.r_[(t-top).ravel(),(b-bot).ravel(),(p[0]-22)*.3]
r=least_squares(res,[22,5,.15,11000,846,1700,2.3],x_scale=[5,1,.05,3000,50,200,.2]); C=cam(r.x); print('fit rms',np.sqrt((r.fun**2).mean()),C)
# Mittellinie aus dem Foto (Aussen-/Innenkante) in die Ebene y=0 zurueckrechnen
aus=np.array([(1350,1211),(1400,1210),(1465,1211),(1550,1234),(1640,1298),(1712,1405),(1758,1530),(1775,1650),(1763,1790),(1712,1925),(1625,2030),(1530,2082),(1440,2100),(1390,2102),(1345,2104)],float)
inn=np.array([(1350,1370),(1400,1338),(1465,1325),(1525,1338),(1585,1378),(1632,1445),(1668,1545),(1682,1650),(1672,1760),(1632,1858),(1575,1932),(1510,1972),(1450,1984),(1395,1970),(1345,1942)],float)
mid=(aus+inn)/2; rad=np.hypot(*(aus-inn).T)/2; rad[[0,1,-2,-1]]=[62,60,60,64]
mid[0]=[1350,1282]; mid[1]=[1400,1270]; mid[-2]=[1395,2038]; mid[-1]=[1345,2032]
def inv(p):
    f=lambda q:proj(C,np.array([[q[0],0,q[1]]]))[0]-p; return least_squares(f,[1.4,1.2]).x
Q=np.array([inv(p) for p in mid]); px=proj(C,np.array([[1.,0,1.2],[0,0,1.2]])); k=1/(px[0,0]-px[1,0]); R=rad*k; print(Q.round(3).tolist(),R.round(3))
if sys.argv[1]=='fit': sys.exit()
import bpy, scene as sc
from mathutils import Matrix
s=sc.reset(); s.cycles.max_bounces=4; s.view_settings.view_transform='Raw' if False else s.view_settings.view_transform
# Schlauch
P=np.vstack([[.90,Q[0,1]-.02],Q,[.90,Q[-1,1]+.0]]); RR=np.r_[R[0],R,R[-1]]
d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; tck,u=splprep(P.T,u=d/d[-1],s=.0008,k=3); q=np.linspace(0,1,220); x,z=splev(q,tck); dx,dz=splev(q,tck,der=1); rr=np.interp(q,u,RR); from scipy.ndimage import gaussian_filter1d as g1; rr=g1(rr,9); V=[];F=[]; M=40
for i in range(220):
    l=math.hypot(dx[i],dz[i]); nx,nz=-dz[i]/l,dx[i]/l
    for j in range(M): a=2*math.pi*j/M; V.append((x[i]+nx*math.cos(a)*rr[i],math.sin(a)*rr[i]*1.15,z[i]+nz*math.cos(a)*rr[i]))
for i in range(219):
    for j in range(M): a=i*M+j;b=i*M+(j+1)%M; F.append((a,b,b+M,a+M))
hm=sc.pbr('henkel',(.0105,.0108,.012),.33,spec=.42,coat=.08); h=sc.mesh('h',V,F,hm)
BB=1.0; body=sc.pbr('koerper',(.62,.42,.30),.3); o=sc.lathe([(1.0,0),(1.0,.4),(1.0,1.2),(1.0,C['h'])],200); bo=sc.mesh('b',o[0],o[1],body,o[2]); bo.is_holdout=True
tab=sc.pbr('tisch',(.50,.20,.075),.35); t=sc.mesh('t',[(-30,-30,-.02),(30,-30,-.02),(30,30,-.02),(-30,30,-.02)],[(0,1,2,3)],tab,smooth=False); t.visible_camera=False
sc.grad_world((.26,.16,.12),(.42,.25,.17),.8)
sc.light('AREA',(-7,8,7),(1,.80,.58),900,3,(0,0,1.2),'a',5)      # Fenster hinten links
sc.light('AREA',(4,9,8),(1,.62,.38),500,3,(1,0,1.2),'a',3)        # Lichterkette hinten rechts
sc.light('AREA',(-5,-9,8),(1,.74,.55),260,4,(1,0,1.2),'a',4)      # weiches Licht von vorn
co=bpy.data.cameras.new('c'); cobj=bpy.data.objects.new('c',co); s.collection.objects.link(cobj); s.camera=cobj; cobj.location=(0,-C['D'],C['zc']); cobj.rotation_euler=(math.pi/2-C['a'],0,0)
co.sensor_width=36; co.sensor_fit='HORIZONTAL'; co.lens=C['f']/W*36; co.shift_x=-(C['cx']-W/2)/W; co.shift_y=(C['cy']-H/2)/W; co.clip_end=500
x0,y0,x1,y1=1300,1150,1830,2150; s.render.use_border=True; s.render.use_crop_to_border=True; s.render.border_min_x=x0/W; s.render.border_max_x=x1/W; s.render.border_min_y=1-y1/H; s.render.border_max_y=1-y0/H
os.makedirs('/tmp/w/hk',exist_ok=True)
for w in range(int(sys.argv[1]),int(sys.argv[2])):
    h.rotation_euler=(0,0,math.radians(w)); sc.render(f'/tmp/w/hk/h{w:02d}.exr',W,H,24)
