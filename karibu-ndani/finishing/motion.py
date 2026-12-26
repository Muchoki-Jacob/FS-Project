# Camera step (zoom, shift) and leftover difference between each pair of frames.
import numpy as np, sys, json
from PIL import Image
W,H=384,216
def g(i): return np.asarray(Image.open(f'walk/f/{i:03d}.jpg').convert('L').resize((W,H),Image.BOX),float)
yy,xx=np.mgrid[0:H,0:W].astype(float); X=xx-W/2; Y=yy-H/2
def samp(a,x,y):
    x=np.clip(x,0,W-1.001);y=np.clip(y,0,H-1.001);i=x.astype(int);j=y.astype(int);u=x-i;v=y-j
    return a[j,i]*(1-u)*(1-v)+a[j,i+1]*u*(1-v)+a[j+1,i]*(1-u)*v+a[j+1,i+1]*u*v
out=[];a=g(0);p=np.zeros(3)
for i in range(1,359):
    b=g(i);gy,gx=np.gradient(b);raw=np.abs(a-b).mean()
    best=None
    for s in ([p,np.zeros(3)]):
        q=s.copy()
        for _ in range(14):
            x=xx+q[0]*X+q[1];y=yy+q[0]*Y+q[2]
            r=samp(b,x,y)-a;w=1/(1+(r/8)**2);IX=samp(gx,x,y);IY=samp(gy,x,y)
            J=np.stack([IX*X+IY*Y,IX,IY],-1).reshape(-1,3);ww=w.ravel()
            d=np.linalg.solve((J*ww[:,None]).T@J+1e-3*np.eye(3),-(J*ww[:,None]).T@r.ravel());q+=d
            if abs(d).max()<1e-4:break
        e=np.abs(samp(b,xx+q[0]*X+q[1],yy+q[0]*Y+q[2])-a).mean()
        if best is None or e<best[0]:best=(e,q)
    p=best[1];out.append([i,round(raw,2),round(best[0],2),round(p[0]*100,3),round(p[1]*5,2),round(p[2]*5,2)]);a=b
json.dump(out,open('walk/motion.json','w'))
for o in out: print(*o)
