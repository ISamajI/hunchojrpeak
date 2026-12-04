# Mikonos ad 03 "The Ingredients": slower, elegant arrangement adapted from kit/audio/greek.py.
# Original melody, D Hijaz, 120 BPM grid (beat n = frame 15n), 15 s, but played half-time and sparse:
# drone pad, harp-like bouzouki arpeggio, soft half-time pulse, bell chimes on the edit's hits.
# Hit map (beats): 0 & 1 title lines, 3 lemon in, 5 slice, 6 garlic, 8 oil pour,
# 11/14/17/20 the four dish plates, 23 CTA, 27 end card.
import numpy as np, wave, sys
SR=44100; B=0.5; N=int(SR*15.0); out=np.zeros(N)
rng=np.random.default_rng(7)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
def ks(freq,dur,bright=0.5,decay=0.996):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    base=0.08+(decay-0.98)*40
    for k in range(1,16):
        fk=freq*k*(1+0.0004*k*k)
        if fk>SR/2.2: break
        a=(1/k**(1.25-0.6*bright))
        s+=a*np.sin(2*np.pi*fk*t+rng.uniform(0,6.28))*np.exp(-t/(base/k**0.6))
    m=min(n,int(0.004*SR)); s[:m]+=0.08*rng.standard_normal(m)*np.linspace(1,0,m)
    s[:30]*=np.linspace(0,1,30); return s/3
D3=146.83
def hz(semi,base=D3): return base*2**(semi/12)
def bouz(semi,dur,g=1.0,trem=False):
    f=hz(semi)
    if not trem: return g*(ks(f*2,dur+0.6,0.55,0.997)+0.45*ks(f*4*1.003,dur+0.6,0.6,0.995))
    s=np.zeros(int(SR*(dur+0.4))); step=1/12
    for k in range(int(dur/step)):
        p=ks(f*2,0.3,0.6,0.99)+0.4*ks(f*4*1.003,0.3,0.6,0.99)
        sw=0.55+0.45*np.sin(np.pi*min(1,k*step/dur))   # swell in and out
        i=int(k*step*SR); j=min(len(s),i+len(p)); s[i:j]+=p[:j-i]*(0.75 if k%2 else 1.0)*sw
    return g*s*0.7
def harp(semi,g=0.3): return g*ks(hz(semi),0.9,0.35,0.997)
def bell(semi,g=0.35,dur=2.4):
    f=hz(semi,D3*4); t=np.arange(int(SR*dur))/SR; s=np.zeros_like(t)
    for r,a,d in ((1,1,1.2),(2.0,0.45,0.7),(2.76,0.3,0.45),(5.4,0.15,0.2)):
        s+=a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d)
    s[:60]*=np.linspace(0,1,60); return g*s/2
def pad(semis,dur,g=0.12):
    t=np.arange(int(SR*dur))/SR; s=np.zeros_like(t)
    for v in semis:
        f=hz(v,D3/2)
        for det in (-0.12,0.12): s+=np.sin(2*np.pi*f*(1+det/100)*t)+0.25*np.sin(2*np.pi*2*f*t)
    e=np.minimum(1,t/1.5)*np.minimum(1,(dur-t)/1.0); return g*s*e/len(semis)
def env(n,d): return np.exp(-np.arange(n)/SR/d)
def hp(x,a=0.9): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def tamb(g=0.1): n=int(SR*0.1); return g*hp(rng.standard_normal(n),0.97)*env(n,0.025)
def kick(g=0.45):
    t=np.arange(int(SR*0.35))/SR; f=45+55*np.exp(-t*22); return g*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)
def boom(g=0.6):
    t=np.arange(int(SR*1.6))/SR; f=38+45*np.exp(-t*7); return g*np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2))
def swish(d=0.35,g=0.18,rise=False):
    n=int(SR*d); x=hp(rng.standard_normal(n),0.98); e=np.linspace(0,1,n)**2 if rise else np.exp(-np.arange(n)/SR/0.06)
    return g*x*e
def chord(root,minor=False,g=0.4,dur=1.6):
    iv=[0,3,7,12] if minor else [0,4,7,12]; s=np.zeros(int(SR*dur))
    for k,v in enumerate(iv):
        p=ks(hz(root+v),dur,0.5,0.995); i=int(k*0.025*SR); s[i:]+=p[:len(s)-i]
    return g*s

# drone pad underneath everything
add(pad([0,7,12],15.0,0.10),0)
# opening: two title words
add(chord(0,False,0.55),0); add(bell(12,0.35),0); add(boom(0.45),0)
add(chord(5,True,0.5),1*B); add(bell(7,0.3),1*B); add(boom(0.4),1*B)
# harp arpeggio pulse (8ths) from beat 4 to 26, chord per 2 beats
prog={4:0,6:0,8:5,10:5,12:-2,14:0,16:0,18:5,20:-2,22:0,24:0,26:0}
shape=[0,7,12,16,19,16,12,7]
for b0,r in prog.items():
    minor = r in (5,)
    sh=[0,7,12,15,19,15,12,7] if minor else ([0,7,10,14,17,14,10,7] if r==-2 else [0,7,12,16,19,16,12,7])
    for k in range(8 if b0<26 else 4):
        add(harp(r+sh[k],0.22 if k%2 else 0.3),b0*B+k*B/2)
# half-time pulse: kick every 2 beats, soft tambourine on the off-beats
for b in range(4,27):
    if b%2==0: add(kick(0.42),b*B)
    add(tamb(0.06),b*B+B/2)
# bouzouki melody: sparse, long notes (semitones from D; Hijaz D Eb F# G A Bb C)
mel=[(4,7,1.0,False),(5,8,0.5,False),(5.5,7,0.5,False),(6,12,1.5,True),
     (8,10,1.0,False),(9,8,0.5,False),(9.5,7,0.5,False),(10,5,1.0,True),
     (12,7,0.5,False),(12.5,5,0.5,False),(13,4,1.0,False),(14,1,0.5,False),(14.5,4,0.5,False),
     (15,7,1.8,True),(17,8,1.8,True),(19,10,1.8,True),(21,12,1.8,True),
     (23,12,1.0,False),(24,10,0.5,False),(24.5,8,0.5,False),(25,7,1.0,False),(26,4,0.5,False),(26.5,1,0.5,False)]
for b,s,d,tr in mel: add(bouz(s,d*B,0.55,tr),b*B)
# hits (edit v2: photo plates)
add(bell(7,0.3),3*B); add(boom(0.35),3*B)                                   # lemon in
add(swish(0.3,0.22),5*B); add(bell(16,0.35),5*B); add(boom(0.35),5*B)       # the slice
add(bell(12,0.3),6*B); add(boom(0.35),6*B)                                  # garlic
add(swish(0.5,0.08,True),7*B); add(bell(19,0.3),8*B); add(boom(0.4),8*B)    # the pour
for k,b in enumerate((11,14,17,20)):                                        # the four plates
    add(bell([0,4,7,12][k]+12,0.3),b*B); add(boom(0.4),b*B); add(swish(0.25,0.12),b*B-0.05)
add(swish(1.0,0.08,True),22*B)
add(chord(0,False,0.6,2.0),23*B); add(boom(0.6),23*B); add(bell(12,0.35),23*B)
# ending cadence
add(chord(0,False,0.6,2.4),27*B); add(boom(0.55),27*B); add(bell(24,0.3,3.0),27*B)
add(bouz(12,2.4,0.55,trem=True),27*B)

out=np.tanh(out*0.9); f=int(SR*0.6); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.1
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
