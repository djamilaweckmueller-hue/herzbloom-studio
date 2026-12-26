import sys,torch,torch.nn as nn,torch.nn.functional as F,numpy as np,cv2,time
torch.set_grad_enabled(False)
class RDB(nn.Module):
    def __init__(s,n=64,g=32):
        super().__init__(); s.conv1=nn.Conv2d(n,g,3,1,1);s.conv2=nn.Conv2d(n+g,g,3,1,1);s.conv3=nn.Conv2d(n+2*g,g,3,1,1);s.conv4=nn.Conv2d(n+3*g,g,3,1,1);s.conv5=nn.Conv2d(n+4*g,n,3,1,1)
    def forward(s,x):
        l=lambda v:F.leaky_relu(v,.2); a=l(s.conv1(x));b=l(s.conv2(torch.cat((x,a),1)));c=l(s.conv3(torch.cat((x,a,b),1)));d=l(s.conv4(torch.cat((x,a,b,c),1)));return s.conv5(torch.cat((x,a,b,c,d),1))*.2+x
class RRDB(nn.Module):
    def __init__(s): super().__init__(); s.rdb1=RDB();s.rdb2=RDB();s.rdb3=RDB()
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class Net(nn.Module):
    def __init__(s):
        super().__init__(); s.conv_first=nn.Conv2d(12,64,3,1,1); s.body=nn.Sequential(*[RRDB() for _ in range(23)])
        for k in ('conv_body','conv_up1','conv_up2','conv_hr'): setattr(s,k,nn.Conv2d(64,64,3,1,1))
        s.conv_last=nn.Conv2d(64,3,3,1,1)
    def forward(s,x):
        x=F.pixel_unshuffle(x,2); f=s.conv_first(x); f=f+s.conv_body(s.body(f)); l=lambda v:F.leaky_relu(v,.2)
        f=l(s.conv_up1(F.interpolate(f,scale_factor=2))); f=l(s.conv_up2(F.interpolate(f,scale_factor=2))); return s.conv_last(l(s.conv_hr(f)))
n=Net().eval(); n.load_state_dict(torch.load('models/RealESRGAN_x2plus.pth',map_location='cpu')['params_ema']); n=n.to(memory_format=torch.channels_last)
torch.set_num_threads(int(sys.argv[1]))
for a in sys.argv[2:]:
    src,dst=a.split('='); im=cv2.imread(src)[...,::-1].astype(np.float32)/255; h,w=im.shape[:2]; im=cv2.copyMakeBorder(im,0,h%2,0,w%2,cv2.BORDER_REPLICATE); H=im.shape[0]; t=time.time(); out=[]; k=4; pad=24; st=(H//k+1)//2*2
    x=torch.from_numpy(im.transpose(2,0,1).copy())[None]
    for y in range(0,H,st):
        y0=max(0,y-pad);y1=min(H,y+st+pad); 
        with torch.autocast('cpu',torch.bfloat16): r=n(x[:,:,y0:y1].contiguous())
        out.append(r[0,:,(y-y0)*2:(y-y0)*2+min(st,H-y)*2].float().numpy())
    o=np.concatenate(out,1).transpose(1,2,0)[:h*2,:w*2]; cv2.imwrite(dst,(np.clip(o,0,1)*255+.5).astype(np.uint8)[...,::-1]); print(dst,o.shape,time.time()-t,flush=True)
