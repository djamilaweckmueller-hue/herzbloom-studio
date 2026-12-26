import cv2,numpy as np
# Tassenkoerper in 2x-Bildpunkten: l0/r0 bei y0, l1/r1 bei y1; Oberkante yt + bt*sqrt(1-s^2), Unterkante yb + bb*sqrt(1-s^2)
G={1:dict(y0=1965,y1=2500,l0=674.5,l1=685,r0=1160,r1=1149,yt=1966,bt=27,yb=2519,bb=48),
   2:dict(y0=2050,y1=2600,l0=664,l1=673,r0=1163,r1=1153,yt=2036,bt=33,yb=2612,bb=53),
   3:dict(y0=1110,y1=2200,l0=342,l1=347.5,r0=1350,r1=1335,yt=1103,bt=61,yb=2268,bb=97),
   4:dict(y0=1960,y1=2780,l0=502,l1=506,r0=1282,r1=1270,yt=1958,bt=45,yb=2822,bb=77)}
def im(k): return cv2.imread(f'/tmp/w/img/u{k}.png')
def sv(k,x,y):
    g=G[k]; u=(y-g['y0'])/(g['y1']-g['y0']); l=g['l0']+(g['l1']-g['l0'])*u; r=g['r0']+(g['r1']-g['r0'])*u
    s=(x-(l+r)/2)/((r-l)/2); c=np.sqrt(np.clip(1-s*s,0,1)); t=g['yt']+g['bt']*c; b=g['yb']+g['bb']*c
    return s,(y-t)/(b-t)
def xy(k,s,v):
    g=G[k]; c=np.sqrt(np.clip(1-s*s,0,1)); t=g['yt']+g['bt']*c; b=g['yb']+g['bb']*c; y=t+(b-t)*v
    u=(y-g['y0'])/(g['y1']-g['y0']); l=g['l0']+(g['l1']-g['l0'])*u; r=g['r0']+(g['r1']-g['r0'])*u
    return (l+r)/2+s*(r-l)/2,y
