# EXR-Lichtbilder -> JPG fürs Video (Weißpunkt 3.2, Gamma 2.2, vormultipliziert) + Masken
import sys,os,numpy as np,cv2; from ex import rd
src=sys.argv[1]; D='/home/user/herzbloom-studio/renderer/videos/2026-12-24-weihnachtsgruss/assets/'
SZ=dict(s1=(1900,1640),far=(1728,1100),s2=(1300,1060),s3=(1300,1060),s4=(1300,1060),s5=(1300,1060))
J=[('s1_a','s1_a'),('s1_b','s1_b'),('s1_c','s1_c'),('far_a','far_a'),('s2_a','s2_a'),('s2_b','s2_b'),('s3_a','s3_a'),('s3_c','s3_c'),('s4_a','s4_a'),('s4_b','s4_b'),('s4_c','s4_c'),('s5k_a','s5_a'),('s5k_c','s5_c'),('s5w_a','s5_a2'),('s5w_c','s5_c2')]
for i,o in J:
    f=f'{src}/{i}.exr'
    if not os.path.exists(f): print('fehlt',f); continue
    x=rd(f); s=SZ[o.split('_')[0]]
    if (x.shape[1],x.shape[0])!=s: x=cv2.resize(x,s,interpolation=cv2.INTER_CUBIC)
    q=np.clip(x[...,:3]/3.2,0,1)**(1/2.2)*255; q=q+np.random.default_rng(1).random(q.shape)-.5
    cv2.imwrite(D+o+'.jpg',np.clip(q+.5,0,255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,94,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
    if o.endswith('_a'): cv2.imwrite(D+o[:-1]+'m.jpg',(np.clip(x[...,3],0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,96])
