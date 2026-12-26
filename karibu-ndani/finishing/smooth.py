# Global zoom+shift between consecutive finished frames (Gauss-Newton on gradients), to see any jump or stall.
import numpy as np,sys
n,h=sys.argv[1],int(sys.argv[2]);w=320;F=np.fromfile(f'walk/{n}.gray',np.uint8).reshape(-1,h,w).astype(np.float32)
def bl(a):
    for ax in(0,1):
        for _ in range(2): a=(np.roll(a,1,ax)+2*a+np.roll(a,-1,ax))/4
    return a
yy,xx=np.mgrid[0:h,0:w].astype(np.float32);X=(xx-w/2);Y=(yy-h/2)
m=np.zeros((h,w),bool);m[6:-6,6:-6]=1;out=[];P=bl(F[0])
for i in range(1,len(F)):
    Q=bl(F[i]);A=(P+Q)/2;gy,gx=np.gradient(A);d=(P-Q);W=m.copy()
    for _ in range(4):
        G=np.stack([gx[W]*X[W]+gy[W]*Y[W],gx[W],gy[W],np.ones(W.sum())],1);s=np.linalg.lstsq(G,d[W],rcond=None)[0]
        r=np.abs(d-(s[0]*(gx*X+gy*Y)+s[1]*gx+s[2]*gy+s[3]));W=m&(r<max(np.percentile(r[m],75),1))
    out.append((s[0]*60,s[1]*1920/w,s[2]*1920/w));P=Q
o=np.array(out);np.save(f'walk/{n}_motion.npy',o)
t=np.arange(1,len(F))/60
for a in np.arange(0,12.3,.5):
    k=(t>=a)&(t<a+.5);d=np.abs(np.diff(o[k],axis=0)).max(0);print(f'{a:4.1f}s zoom/s {o[k,0].mean():.3f} (+-{o[k,0].std():.3f}) x {o[k,1].mean():6.2f} y {o[k,2].mean():6.2f}  biggest step z {d[0]:.3f} x {d[1]:.2f} y {d[2]:.2f}')
