import OpenEXR,numpy as np
def rd(p):
    with OpenEXR.File(p) as f:
        c=f.channels(); 
        if 'RGBA' in c: a=c['RGBA'].pixels
        else: a=np.stack([c[k].pixels for k in 'RGBA'],-1)
        return a.astype(np.float32)
