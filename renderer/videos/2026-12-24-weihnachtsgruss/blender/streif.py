# Glanzstreifen auf der Tasse in s4_c abschwächen, damit der Strauß frei bleibt
import cv2, numpy as np
D='/home/user/herzbloom-studio/renderer/videos/2026-12-24-weihnachtsgruss/assets/'
a=(cv2.imread(D+'s4_a.jpg')/255.)**2.2; c8=cv2.imread(D+'s4_c.jpg'); c=(c8/255.)**2.2
x0,x1,y0,y1=655,810,300,600
q=cv2.GaussianBlur(c,(0,0),5)/(cv2.GaussianBlur(a,(0,0),5)+1e-3); q=cv2.blur(q,(1,41))
u=np.linspace(0,1,x1-x0)[None,:,None]; k=q[y0:y1,x0-8:x0].mean(1,keepdims=True)*(1-u)+q[y0:y1,x1:x1+8].mean(1,keepdims=True)*u
d=a[y0:y1,x0:x1]*k; r=c[y0:y1,x0:x1]; s=np.maximum(0,r-d); f=np.sin(np.pi*u)**.35; g=np.clip(np.arange(y1-y0)/8.,0,1)[:,None,None]
c[y0:y1,x0:x1]=r-.72*s*f*g
cv2.imwrite(D+'s4_c.jpg',np.clip(c**(1/2.2)*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
