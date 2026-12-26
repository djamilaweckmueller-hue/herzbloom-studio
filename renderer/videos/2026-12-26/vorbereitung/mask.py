from prep import *
OUT='/tmp/w/assets'
def boxf(x,r): return cv2.blur(x,(2*r+1,2*r+1))
def guided(I,p,r,e):
    mI,mp=boxf(I,r),boxf(p,r); c=boxf(I*p,r)-mI*mp; v=boxf(I*I,r)-mI*mI; a=c/(v+e); b=mp-a*mI; return boxf(a,r)*I+boxf(b,r)
V=[]
for k in (1,2,3,4):
    a=cv2.imread(f'img/b{k}.png'); d=np.load(f'img/d{k}.npy'); h,w=d.shape; g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
    dd=cv2.dilate(d,np.ones((7,7),np.uint8)); dd=guided(g,dd,6,2e-4); dd=cv2.GaussianBlur(dd,(0,0),1.0); dd=np.clip(dd,0,1)
    b,gg,r=[x.astype(np.float32)/255 for x in cv2.split(a)]; lum=.3*r+.59*gg+.11*b
    Y,X=np.mgrid[0:h,0:w].astype(np.float32); s=941/788.
    # Fenster: hellste, tiefste Stelle oben links
    W_=np.zeros((h,w),np.float32); poly={1:(60,8,312,420),2:(60,8,312,420),3:(62,10,336,345),4:(62,10,350,320)}[k]; x0,y0,x1,y1=[int(q*s) for q in poly]
    dr=d[y0:y1,x0:x1]; W_[y0:y1,x0:x1]=((dr<.022)&(lum[y0:y1,x0:x1]>.50)&((r-b)[y0:y1,x0:x1]<.42)).astype(np.float32); W_=cv2.morphologyEx(W_,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); W_=cv2.GaussianBlur(W_,(0,0),2.0)
    # Lichterkette: kleine, helle, warme Punkte im Hintergrund
    bg=cv2.GaussianBlur(lum,(0,0),16); L=((lum-bg>.16)&(lum>.72)&(r-b>.18)&(d<.16)&(Y<h*.42)).astype(np.float32); L*=(W_<.05); nl,lab,st,_=cv2.connectedComponentsWithStats(L.astype(np.uint8)); keep=np.zeros(nl,bool)
    for i in range(1,nl):
        x_,y_,w_,h_,a_=st[i]; keep[i]=a_>12 and max(w_,h_)<34 and max(w_,h_)<2.2*min(w_,h_) and np.percentile(cv2.dilate(d,np.ones((25,25),np.uint8))[lab==i],50)<.16
    L=keep[lab].astype(np.float32); L=cv2.dilate(L,np.ones((5,5),np.uint8)); L=np.clip(cv2.GaussianBlur(L,(0,0),7)*1.6,0,1)
    Z=np.zeros((h,w),np.float32)
    if k==2:   # Kakaostrahl
        p=np.array([(962,1735),(985,1712),(1040,1735),(1062,1752),(1012,1810),(978,1900),(955,2000),(938,2058),(893,2058),(897,1995),(912,1900),(932,1810)])/2; cv2.fillPoly(Z,[p.astype(int)],1.); Z=cv2.GaussianBlur(Z,(0,0),1.6)
    if k in (3,4): Z=cv2.resize(cv2.imread(f'img/m{k}.png',0),(w,h),interpolation=cv2.INTER_AREA)/255.
    m=np.dstack([Z,L,W_]); cv2.imwrite(f'{OUT}/maske{k}.png',(np.clip(m,0,1)*255+.5).astype(np.uint8)); cv2.imwrite(f'{OUT}/tiefe{k}.png',(dd*255+.5).astype(np.uint8)); cv2.imwrite(f'{OUT}/bild{k}.jpg',cv2.imread(f'img/u{k}.png'),[1,92])
    if k in (3,4): cv2.imwrite(f'{OUT}/koerper{k}.png',cv2.imread(f'img/m{k}.png',0))
    V.append(np.vstack([np.dstack([(q*255).astype(np.uint8)]*3) if q.ndim==2 else q for q in (a//2+(m*127).astype(np.uint8),dd)]))
cv2.imwrite('sheets/mask.jpg',np.hstack(V)[::2,::2])
