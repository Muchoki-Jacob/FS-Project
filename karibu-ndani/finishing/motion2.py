# Background camera step per frame pair, then the leftover local movement on a grid (for in-between frames).
import numpy as np, sys
from PIL import Image
W,H=480,270; a0,a1=int(sys.argv[1]),int(sys.argv[2])
def g(i): return np.asarray(Image.open(f'walk/f/{i:03d}.jpg').convert('L').resize((W,H),Image.BOX),np.float32)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); X=xx-(W-1)/2; Y=yy-(H-1)/2
def samp(a,x,y):
    x=np.clip(x,0,W-1.01);y=np.clip(y,0,H-1.01);i=x.astype(np.int32);j=y.astype(np.int32);u=x-i;v=y-j
    return a[j,i]*(1-u)*(1-v)+a[j,i+1]*u*(1-v)+a[j+1,i]*(1-u)*v+a[j+1,i+1]*u*v
def box(a,r):
    for ax in (0,1):
        p=np.pad(a,[(r+1,r) if k==ax else (0,0) for k in (0,1)],mode='edge');c=np.cumsum(p,ax,dtype=np.float64)
        a=(np.take(c,range(2*r+1,c.shape[ax]),ax)-np.take(c,range(0,c.shape[ax]-2*r-1),ax))/(2*r+1)
    return a.astype(np.float32)
p=np.array([.0114,0,0]);cam=[];flows=[]
a=g(a0)
for i in range(a0+1,a1+1):
    b=g(i);gy,gx=np.gradient(b);m=np.ones((H,W),bool)
    if 88<=i<=162: m=(xx>W*.38)&(xx<W*(.74 if i<126 else .97))      # clear of both doors
    best=None
    for s in (p,np.array([.0114,0,0]),np.array([.0114,16,1]),np.array([.0114,-16,-1]),np.zeros(3)):
        q=s.astype(float).copy()
        for _ in range(12):
            x=xx+q[0]*X+q[1];y=yy+q[0]*Y+q[2];r=samp(b,x,y)-a;w=m/(1+(r/6)**2);IX=samp(gx,x,y);IY=samp(gy,x,y)
            J=np.stack([(IX*X+IY*Y)[m],IX[m],IY[m]],-1).astype(float);ww=w[m][:,None]
            d=np.linalg.solve((J*ww).T@J+1e-3*np.eye(3),-(J*ww).T@r[m]);q+=d
            if abs(d).max()<2e-4:break
        e=np.abs(samp(b,xx+q[0]*X+q[1],yy+q[0]*Y+q[2])-a)[m].mean()
        if best is None or e<best[0]-.02:best=(e,q)
        if best[0]<5 and s is p:break
    e,p=best;cam.append([i,e,p[0],p[1]*4,p[2]*4])
    fx=p[0]*X+p[1];fy=p[0]*Y+p[2];fx=fx.astype(np.float32);fy=fy.astype(np.float32)
    for r in (14,14,9,6,6):
        x=xx+fx;y=yy+fy;d=samp(b,x,y)-a;IX=samp(gx,x,y);IY=samp(gy,x,y)
        A=box(IX*IX,r)+4;B=box(IX*IY,r);C=box(IY*IY,r)+4;U=box(IX*d,r);V=box(IY*d,r);D=A*C-B*B
        fx=fx-np.clip((C*U-B*V)/D,-3,3);fy=fy-np.clip((A*V-B*U)/D,-3,3)
    fx=box(fx,3);fy=box(fy,3);e2=np.abs(samp(b,xx+fx,yy+fy)-a).mean()
    cam[-1].append(e2);flows.append(np.stack([fx,fy],-1)[1::4,1::4]*4);a=b
np.save(f'walk/cam_{a0}.npy',np.array(cam));np.save(f'walk/flow_{a0}.npy',np.array(flows,np.float32))
