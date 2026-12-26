from geo import *
from scipy import ndimage as nd
H,W=3344,1882
def bodymask(k):
    a=im(k); g=G[k]; x0,x1=int(min(g['l0'],g['l1']))-40,int(max(g['r0'],g['r1']))+40; y0,y1=int(g['yt'])-30,int(g['yb']+g['bb'])+40
    Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32); s,v=sv(k,X,Y); w=(g['r0']-g['l0'])/2
    hh=g['yb']-g['yt']
    ex=np.minimum((1-np.abs(s))*w,np.minimum(v,1-v)*hh)   # Abstand nach innen in px
    m=np.where(ex>14,cv2.GC_FGD,np.where(ex<-3,cv2.GC_BGD,cv2.GC_PR_FGD)).astype(np.uint8)
    # untere Ecken sind gerundet: Radius rx waagerecht, ry senkrecht
    rx,ry={3:(62,95),4:(50,66)}[k]; dx=(1-np.abs(s))*w; dy=(1-v)*hh; cor=(dx<rx)&(dy<ry); d=rx-np.hypot(rx-dx,(ry-dy)*rx/ry); ex=np.where(cor,np.minimum(ex,d),ex)
    out=np.clip(ex+.2,0,1).astype(np.float32)
    M=np.zeros((H,W),np.float32); M[y0:y1,x0:x1]=out; return M
NS,NV=1000,1200
sg=np.linspace(-.997,.997,NS); vg=np.linspace(.004,.985,NV); Sg,Vg=np.meshgrid(sg,vg)
CR={1:(40,50),2:(40,52),3:(62,95),4:(56,74)}
def grid(k,a=None):
    a=im(k) if a is None else a; g=G[k]; w=(g['r0']-g['l0'])/2; hh=g['yb']-g['yt']; rx,ry=CR[k]; dx=(1-np.abs(Sg))*w
    dy=np.where(dx<rx,ry*(1-np.sqrt(np.clip(1-((rx-dx)/rx)**2,0,1))),0)+9+(30*np.clip((np.abs(Sg)-.15)/.4,0,1)+4 if k==4 else 0); X,Y=xy(k,Sg,np.minimum(Vg,1-dy/hh)); return cv2.remap(a,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_CUBIC).astype(np.float32)
def lin(x): return (np.clip(x,0,255)/255.)**2.2
def gam(x): return np.clip(x,0,1)**(1/2.2)*255
if __name__=='__main__':
    m={k:bodymask(k) for k in (3,4)}
    for k in m: cv2.imwrite(f'img/m{k}.png',(m[k]*255+.5).astype(np.uint8))
    g4=lin(grid(4)); g3=lin(grid(3)); g1=lin(grid(1))
    # Strauss-Bereich in (s,v): grosszuegige Huelle
    pts=np.array([(690,2450),(625,2400),(625,2310),(690,2170),(800,2095),(860,2095),(1010,2150),(1160,2190),(1160,2420),(1080,2520),(1010,2640),(1015,2820),(840,2820),(790,2700),(790,2570),(720,2480)],np.float32)
    P=np.array([[(s+.997)/1.994*NS,(v-.004)/.981*NV] for s,v in (sv(4,x,y) for x,y in pts)]).astype(np.int32)
    B=np.zeros((NV,NS),np.uint8); cv2.fillPoly(B,[P],255); B=cv2.dilate(B,np.ones((21,21),np.uint8))
    # Licht = Koerper ohne Strauss: Laplace-Fuellung, klein gerechnet
    q=5; small=cv2.resize(g4,(NS//q,NV//q),interpolation=cv2.INTER_AREA); bm=cv2.resize(B,(NS//q,NV//q))>0; L=small.copy(); L[bm]=small[~bm].mean(0)
    for it in range(4000): 
        N=(np.roll(L,1,0)+np.roll(L,-1,0)+np.roll(L,1,1)+np.roll(L,-1,1))/4; L[bm]=N[bm]
    L=cv2.GaussianBlur(L,(0,0),2.0,borderType=cv2.BORDER_REPLICATE); L4=cv2.resize(L,(NS,NV),interpolation=cv2.INTER_CUBIC)
    # Rand scharf behalten: ausserhalb des Strausses die echten Werte (leicht entrauscht)
    wB=cv2.GaussianBlur((B>0).astype(np.float32),(0,0),14)[...,None]; edge=np.clip((np.abs(Sg)-.80)/.12,0,1)[...,None]; edgev=np.clip((np.abs(Vg-.5)-.40)/.06,0,1)[...,None]; e=np.maximum(edge,edgev)*(1-np.clip(wB*2,0,1)); L4=L4*(1-e)+cv2.GaussianBlur(g4,(0,0),1.2)*e
    # Druck: Verhaeltnis zum Licht, ausserhalb des Strausses exakt 1
    T=np.clip(g4/np.maximum(L4,1e-3),0,1.35); a=np.clip(cv2.GaussianBlur((B>0).astype(np.float32),(0,0),6)*1.0,0,1)[...,None]; dev=np.abs(T-1).max(-1,keepdims=True); key=np.clip(cv2.GaussianBlur((dev[...,0]>.035).astype(np.float32),(0,0),2.2)*2.2,0,1)[...,None]; T=1+(T-1)*a*key
    # Licht in Bild 3: Verhaeltnis dort, wo das Motiv schon ganz warm ist
    band=(Vg>.36)&(Vg<.66)&(B==0); r=np.ones((NS,3)); 
    for c in range(3):
        n=np.where(band,g3[...,c],np.nan); d=np.where(band,L4[...,c],np.nan); x=np.nanmedian(n,0)/np.nanmedian(d,0); ok=~np.isnan(x); x=np.interp(np.arange(NS),np.nonzero(ok)[0],x[ok]); r[:,c]=nd.gaussian_filter1d(x,14)
    print('ratio',r[[20,200,500,800,980]].round(2)); L3=L4*r[None]
    np.savez('img/grid.npz',L3=L3.astype(np.float32),L4=L4.astype(np.float32),T=T.astype(np.float32),K=g1.astype(np.float32),B=B)
    cv2.imwrite('sheets/gr.jpg',np.hstack([gam(x)[::2,::2] for x in (g4,L4,T/1.2,g3,L3,L3*T,g1)]))
