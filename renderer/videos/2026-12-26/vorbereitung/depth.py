import onnxruntime as ort,numpy as np,cv2
so=ort.SessionOptions(); so.intra_op_num_threads=2
s=ort.InferenceSession('models/depth_anything_v2_vits.onnx',so); i=s.get_inputs()[0]; print(i.name,i.shape)
m,sd=np.array([.485,.456,.406]),np.array([.229,.224,.225]); T=[]
for k in (1,2,3,4):
    im=cv2.imread(f'img/b{k}.png')[...,::-1]; h,w=im.shape[:2]
    try: H,W=1120,630; x=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)/255.; d=s.run(None,{i.name:((x-m)/sd).transpose(2,0,1)[None].astype(np.float32)})[0]
    except Exception as e: print(str(e)[:200]); H=W=518; x=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)/255.; d=s.run(None,{i.name:((x-m)/sd).transpose(2,0,1)[None].astype(np.float32)})[0]
    d=np.squeeze(d); print(k,d.shape,d.min(),d.max()); d=(d-d.min())/(d.max()-d.min()); d=cv2.resize(d,(w,h),interpolation=cv2.INTER_CUBIC); np.save(f'img/d{k}.npy',d.astype(np.float32)); T.append(cv2.resize((np.clip(d,0,1)*255).astype(np.uint8),(470,836)))
cv2.imwrite('sheets/depth.jpg',np.hstack(T))
