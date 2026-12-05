import math,struct,zlib,os
def png(path,N,orb,bg,circle):
    raw=bytearray()
    for y in range(N):
        raw.append(0)
        for x in range(N):
            dx=(x+.5)/N*2-1;dy=(y+.5)/N*2-1;d=math.hypot(dx,dy)
            base=(6,26,20);ba=1.0 if bg else 0.0
            t=d/orb
            if t<1:
                c=[int(255-165*t),int(240+15*t),int(150+20*t)];oa=1.0
                h=max(0,1-math.hypot(dx+.25*orb,dy+.25*orb)/(.55*orb))
                c=[int(v+(255-v)*h*.8) for v in c]
            else:
                c=[80,255,170];oa=max(0,1-(t-1)*2.0)*.55
            a=oa+ba*(1-oa)
            col=[int((c[i]*oa+base[i]*ba*(1-oa))/a) for i in range(3)] if a>0 else [0,0,0]
            if circle and d>1:a=0
            raw+=bytes(col)+bytes([int(a*255)])
    def ch(t,d):
        return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    data=b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',N,N,8,6,0,0,0))+ch(b'IDAT',zlib.compress(bytes(raw),9))+ch(b'IEND',b'')
    open(path,'wb').write(data)
res='android/app/src/main/res'
for dn,(a,f) in {'mdpi':(48,108),'hdpi':(72,162),'xhdpi':(96,216),'xxhdpi':(144,324),'xxxhdpi':(192,432)}.items():
    d=f'{res}/mipmap-{dn}';os.makedirs(d,exist_ok=True)
    png(f'{d}/ic_launcher.png',a,.62,True,False)
    png(f'{d}/ic_launcher_round.png',a,.62,True,True)
    png(f'{d}/ic_launcher_foreground.png',f,.48,False,False)
os.makedirs(f'{res}/values',exist_ok=True)
open(f'{res}/values/ic_launcher_background.xml','w').write('<?xml version="1.0" encoding="utf-8"?><resources><color name="ic_launcher_background">#061A14</color></resources>')
os.makedirs(f'{res}/mipmap-anydpi-v26',exist_ok=True)
xml='<?xml version="1.0" encoding="utf-8"?><adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>'
for n in ('ic_launcher','ic_launcher_round'):
    open(f'{res}/mipmap-anydpi-v26/{n}.xml','w').write(xml)
print('icons ok')
