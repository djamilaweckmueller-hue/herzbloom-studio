from prep import *; import os
OUT='/tmp/w/assets'; os.makedirs(OUT,exist_ok=True); 
z=np.load('img/grid.npz'); m={k:cv2.imread(f'img/m{k}.png',0)/255. for k in (3,4)}
def back(k,G_,x0,y0,x1,y1):   # Raster (s,v) -> Bild k
    Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32); s,v=sv(k,X,Y); u=(np.clip(s,-.997,.997)+.997)/1.994*(NS-1); w=(np.clip(v,.004,.985)-.004)/.981*(NV-1); return cv2.remap(G_,u.astype(np.float32),w.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
box={3:(300,1080,1400,2400),4:(460,1930,1320,2940)}
for k in (3,4):
    b=box[k]; K=back(k,z['K'],*b); L=back(k,z[f'L{k}'],*b); ph=lin(im(k)[b[1]:b[3],b[0]:b[2]])
    # warme Raumreflexe in der schwarzen Tasse etwas anheben, damit sie in die Szene passt
    M=m[k][b[1]:b[3],b[0]:b[2]][...,None]; T=back(k,z['T'],*b)
    cv2.imwrite(f'{OUT}/kalt{k}.jpg',gam(K),[1,93]); cv2.imwrite(f'{OUT}/licht{k}.jpg',gam(L),[1,94])
    cv2.imwrite(f'sheets/ex{k}.jpg',np.hstack([gam(ph),gam(ph*(1-M)+K*M),gam(ph*(1-M)+L*T*M)])[::2,::2])
# Druck in (theta,v): 90 Grad breit genug fuer den Strauss (+-50 Grad), Cremeton = 1 -> Wert 200
th=np.linspace(-50,50,1000)*np.pi/180; u=(np.sin(th)+.997)/1.994*(NS-1); vv=np.linspace(0,NV-1,1200); U,V=np.meshgrid(u,vv); T=cv2.remap(z['T'],U.astype(np.float32),V.astype(np.float32),cv2.INTER_CUBIC)
cv2.imwrite(f'{OUT}/strauss.png',np.clip(gam(np.clip(T,0,1.3)/1.3),0,255).astype(np.uint8))
# Henkel in Bild 3 entfernen
a=im(3); c=(1240,1100,1882,2316); cr=a[c[1]:c[3],c[0]:c[2]]; hm=np.zeros(cr.shape[:2],np.uint8)
out=np.array([(1340,1205),(1450,1196),(1560,1222),(1660,1292),(1735,1410),(1785,1550),(1795,1660),(1778,1810),(1715,1965),(1610,2070),(1500,2112),(1340,2116)]); inn=np.array([(1336,1925),(1380,1948),(1455,1970),(1520,1958),(1605,1880),(1656,1765),(1669,1640),(1657,1535),(1618,1436),(1550,1364),(1470,1338),(1400,1348),(1336,1390)])
cv2.fillPoly(hm,[np.vstack([out,inn])-[c[0],c[1]]],255); hm=cv2.dilate(hm,np.ones((9,9),np.uint8)); bod=(m[3][c[1]:c[3],c[0]:c[2]]>.01)
r=cr.astype(np.float32).copy(); R=np.random.default_rng(2); sm=cv2.GaussianBlur(cr,(0,0),1).astype(np.float32)
for y in range(cr.shape[0]):   # Hintergrund besteht aus waagerechten Streifen: zeilenweise von links nach rechts ueberblenden
    bad=(hm[y]>0)|bod[y]; i=0; n=len(bad); good=np.nonzero(~bad)[0]
    if len(good)==0: continue
    run=np.nonzero(hm[y]>0)[0]
    for x_ in np.split(run,np.nonzero(np.diff(run)>1)[0]+1):
        if len(x_)==0: continue
        l=good[good<x_[0]]; q=good[good>x_[-1]]; cl=sm[y,l[-9:]].mean(0) if len(l)>8 else None; cq=sm[y,q[:9]].mean(0) if len(q) else cl
        if cl is None: cl=cq
        u=((x_-x_[0]+1)/(len(x_)+1))[:,None]; r[y,x_]=cl*(1-u)+cq*u
rb=cv2.GaussianBlur(r,(0,0),7,sigmaY=1.2); r=np.where((hm>0)[...,None],rb+R.normal(0,1.6,rb.shape[:2])[...,None],r)
w=cv2.GaussianBlur(hm.astype(np.float32)/255,(0,0),3)[...,None]; w=np.maximum(w,(hm>0)[...,None]*1.); pl=cr*(1-w)+np.clip(r,0,255)*w; pl=np.where(bod[...,None],cr,pl); cv2.imwrite(f'{OUT}/platte3.jpg',pl,[1,93]); cv2.imwrite('sheets/pl.jpg',np.hstack([cr,pl]))
