# Packs an encoded H.264 stream (out/<name>.h264 + .json from the bake page) into a plain MP4 that starts playing at once.
import json,struct,sys
U=lambda *v:struct.pack('>%dI'%len(v),*v)
def box(t,*p): b=b''.join(p);return U(len(b)+8)+t.encode()+b
full=lambda t,*p,v=0,f=0:box(t,U(v<<24|f),*p)
MAT=U(0x10000,0,0,0,0x10000,0,0,0,0x40000000)
def mux(src,dst):
    m=json.load(open(src+'.json'));data=open(src+'.h264','rb').read()
    assert m['order'],'frames out of order'
    n=len(m['sizes']);ts=m['fps']*256;dur=n*256;w,h=m['w'],m['h'];assert sum(m['sizes'])==len(data)
    c=m.get('color') or {}
    code={'bt709':1,'smpte170m':6,'bt470bg':5,'iec61966-2-1':13,'rgb':0}
    colr=box('colr',b'nclx',struct.pack('>HHHB',code.get(c.get('primaries'),1),code.get(c.get('transfer'),1),code.get(c.get('matrix'),1),0x80 if c.get('fullRange') else 0))
    avc1=box('avc1',b'\0'*6,struct.pack('>H',1),b'\0'*16,struct.pack('>HH',w,h),U(0x480000,0x480000,0),struct.pack('>H',1),b'\0'*32,struct.pack('>Hh',24,-1),box('avcC',bytes(m['avcc'])),colr)
    per=m['fps']//2
    ftyp=box('ftyp',b'isom',U(512),b'isomiso2avc1mp41')
    def moov(base):
        off=[];at=base
        for i,s in enumerate(m['sizes']):
            if i%per==0: off.append(at)
            at+=s
        stsc=[(1,per,1)]
        if n%per: stsc.append((len(off),n%per,1))
        stbl=box('stbl',full('stsd',U(1),avc1),full('stts',U(1,n,256)),full('stss',U(len(m['keys'])),U(*[k+1 for k in m['keys']])),
            full('stsc',U(len(stsc)),*[U(*x) for x in stsc]),full('stsz',U(0,n),U(*m['sizes'])),full('stco',U(len(off)),U(*off)))
        minf=box('minf',full('vmhd',b'\0'*8,f=1),box('dinf',full('dref',U(1),full('url ',f=1))),stbl)
        mdia=box('mdia',full('mdhd',U(0,0,ts,dur),struct.pack('>HH',0x55C4,0)),full('hdlr',U(0),b'vide',U(0,0,0),b'Walk\0'),minf)
        trak=box('trak',full('tkhd',U(0,0,1,0,dur,0,0,0,0),MAT,U(w<<16,h<<16),f=3),mdia)
        return box('moov',full('mvhd',U(0,0,ts,dur,0x10000,0x01000000,0,0),MAT,b'\0'*24,U(2)),trak)
    head=len(ftyp)+len(moov(0))+8
    open(dst,'wb').write(ftyp+moov(head)+U(len(data)+8)+b'mdat'+data)
    print(dst,n,'frames',round((head+len(data))/1e6,2),'MB',c,'keys',len(m['keys']))
if __name__=='__main__': mux(sys.argv[1],sys.argv[2])
