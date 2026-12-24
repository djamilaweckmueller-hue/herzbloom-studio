# Rundum-Texturen für die Tassen (th = -180..180 Grad, Handgriff bei -90 bzw. +90)
import numpy as np, cv2
A=cv2.imread('/tmp/w/show/assets/printA.jpg').astype(np.float32); B=cv2.imread('/tmp/w/show/assets/printB.jpg').astype(np.float32)
W,H=6144,2347   # Umfang 2pi, Hoehe 2.4
WHITE=np.array([238,236,240],np.float32); PINK=np.array([206,201,242],np.float32); BEIGE=np.array([190,206,220],np.float32)
def paste(img,P,th0,th1,y0,y1,feather=60):
    x0=int((th0/360+.5)*W); x1=int((th1/360+.5)*W); a=int((1.2-y1)/2.4*H); b=int((1.2-y0)/2.4*H)
    q=cv2.resize(P,(x1-x0,b-a),interpolation=cv2.INTER_AREA)
    m=np.ones(q.shape[:2],np.float32); f=np.linspace(0,1,feather); m[:,:feather]*=f; m[:,-feather:]*=f[::-1]; m[:feather]*=f[:,None]; m[-feather:]*=f[::-1,None]
    img[a:b,x0:x1]=img[a:b,x0:x1]*(1-m[...,None])+q*m[...,None]
a=np.empty((H,W,3),np.float32); a[:]=WHITE
g=28.4 # Luecke am Henkel in Grad
hc=-90; xs=np.arange(W)/W*360-180; d=np.abs((xs-hc+180)%360-180)
ya=int((1.2-.985)/2.4*H); yb=int((1.2+1.022)/2.4*H)
a[ya:yb,d>g]=PINK
paste(a,A,-58,58,-1.022,.985)
a[:ya]=WHITE; a[yb:]=WHITE
b=np.empty((H,W,3),np.float32); b[:]=BEIGE
paste(b,B,-55,58,-1.05,1.01)
for n,i in(('heart',a),('magic',b)):
    cv2.imwrite(f'tex/{n}.png',cv2.GaussianBlur(i,(0,0),.7).clip(0,255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,1])
