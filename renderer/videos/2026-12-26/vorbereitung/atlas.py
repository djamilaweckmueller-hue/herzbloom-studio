from ex import rd
import cv2,numpy as np
from PIL import Image
cw,ch=371,700; A=np.zeros((6*ch,10*cw,4),np.uint8)
for i in range(60):
    x=np.clip(rd(f'/tmp/w/hk/h{i:02d}.exr').astype(np.float32),0,4); x=cv2.resize(x,(cw,ch),interpolation=cv2.INTER_AREA); a=np.clip(x[...,3:],0,1); c=np.clip(x[...,:3]/np.maximum(a,1e-3),0,1)**(1/2.2); r,k=divmod(i,10); A[r*ch:(r+1)*ch,k*cw:(k+1)*cw]=(np.dstack([c,a])*255+.5).astype(np.uint8)
Image.fromarray(A).save('/tmp/w/assets/henkel.webp',quality=90,method=4); print(A.shape)
