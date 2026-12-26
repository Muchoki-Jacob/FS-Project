import numpy as np, json
c=np.load('walk/cam.npy');n=359
z=np.zeros(n);d=np.zeros((n,2))
for r in c: z[int(r[0])]=r[2];d[int(r[0])]=r[3:5]
# frames where the picture itself is still
z[334:]=0;d[334:]=0
z[180]=z[181];
A,B=100,334
out=np.zeros((n,2))
for ax in (0,1):
    m=B-A;rows=[];rhs=[];wt=[]
    def v(i): # new step into frame i = d_i + c_i-(1+z_i)c_{i-1}
        row=np.zeros(n);row[i]=1;row[i-1]=-(1+z[i]);return row,d[i,ax]
    for i in range(A,B+3):
        r1,k1=v(i);r2,k2=v(i+1);r0,k0=v(i-1)
        rows.append((r2-2*r1+r0)*60);rhs.append(-(k2-2*k1+k0)*60)   # even change of pace
        rows.append((r2-r1)*6);rhs.append(-(k2-k1)*6)
    for i in range(n):
        row=np.zeros(n);row[i]=1 if A<i<B else 1e4;rows.append(row*.10);rhs.append(0)
    out[:,ax]=np.linalg.lstsq(np.array(rows),np.array(rhs),rcond=None)[0]
v=d.copy();v[1:]+=out[1:]-(1+z[1:,None])*out[:-1]
np.save('walk/fix.npy',out)
print('largest move',np.abs(out).max(0));print('old x',np.round(d[150:334:4,0],1));print('new x',np.round(v[150:334:4,0],1));print('new y',np.round(v[150:334:8,1],1));print('corr',np.round(out[120:334:6,0]))
print('biggest change of pace old/new',np.abs(np.diff(d[:,0])).max(),np.abs(np.diff(v[:,0])).max())
