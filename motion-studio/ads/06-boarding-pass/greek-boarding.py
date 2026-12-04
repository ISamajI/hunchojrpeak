# Ad 06 boarding-pass: adapted from kit/audio/greek.py. Cold wintry intro (wind, glassy plucks, PA chime,
# stamp thud, paper tear), then the bouzouki kicks in when the pass tears (beat 9). Original melody, D Hijaz, 120 BPM.
# Beat n = frame 15n at 30 fps, so hits line up with the reel's cuts.
import numpy as np, wave, sys
SR=44100; B=0.5; N=int(SR*15.0); out=np.zeros(N)
rng=np.random.default_rng(3)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
def ks(freq,dur,bright=0.5,decay=0.996):
    """Exact-pitch plucked string: additive harmonics, higher partials die faster, pick click."""
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    base=0.08+ (decay-0.98)*40        # longer ring for higher 'decay'
    for k in range(1,16):
        fk=freq*k*(1+0.0004*k*k)      # slight metallic inharmonicity
        if fk>SR/2.2: break
        a=(1/k**(1.25-0.6*bright))
        s+=a*np.sin(2*np.pi*fk*t+rng.uniform(0,6.28))*np.exp(-t/(base/k**0.6))
    m=min(n,int(0.004*SR)); s[:m]+=0.15*rng.standard_normal(m)*np.linspace(1,0,m)
    s[:30]*=np.linspace(0,1,30); return s/3
def bouz(semi,dur,g=1.0,trem=False):
    f=146.83*2**(semi/12)   # D3 = 0
    if not trem:
        s=ks(f*2,dur+0.3,0.7,0.995)+0.55*ks(f*4*1.003,dur+0.3,0.8,0.993)   # octave-paired course
        return g*s
    s=np.zeros(int(SR*(dur+0.3))); step=1/14
    for k in range(int(dur/step)):
        p=ks(f*2,0.25,0.75,0.99)+0.5*ks(f*4*1.003,0.25,0.8,0.99)
        i=int(k*step*SR); j=min(len(s),i+len(p)); s[i:j]+=p[:j-i]*(0.7 if k%2 else 1.0)
    return g*s*0.8
def chord(root,minor=False,g=0.5,dur=0.22):
    iv=[0,3,7] if minor else [0,4,7]; s=None
    for k,v in enumerate(iv+[12]):
        p=ks(146.83*2**((root+v)/12),dur,0.6,0.985)
        p=np.concatenate([np.zeros(int(k*0.006*SR)),p])[:int(SR*dur)]
        s=p if s is None else s+p
    return g*s
def bass(root,g=0.9): return g*ks(73.42*2**(root/12),0.45,0.4,0.993)
def env(n,d): return np.exp(-np.arange(n)/SR/d)
def hp(x,a=0.9): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def tamb(g=0.25): n=int(SR*0.12); return g*hp(rng.standard_normal(n),0.97)*env(n,0.03)
def kick(g=0.6):
    t=np.arange(int(SR*0.3))/SR; f=50+70*np.exp(-t*25); return g*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def boom(g=1.0):
    t=np.arange(int(SR*1.2))/SR; f=40+60*np.exp(-t*8); return g*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.5))
def roll(d,g=0.2):
    n=int(SR*d); x=hp(rng.standard_normal(n),0.97)*np.linspace(0.2,1,n); m=(np.sin(np.arange(n)/SR*2*np.pi*24)>0)*0.6+0.4
    return g*x*m
def strum(root,minor=False,g=1.0): # big hit strum
    return chord(root,minor,g,1.2)+0.6*chord(root+12,minor,g*0.6,1.2)


def lp(x,a=0.98):
    y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=a*acc+(1-a)*x[i]; y[i]=acc
    return y
def sine(f,d,g=0.3,dec=1.0):
    t=np.arange(int(SR*d))/SR; s=np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*2*f*t)
    a=np.minimum(1,t/0.005)*np.exp(-t/dec); return g*s*a
# ---- COLD intro (beats 0-8): wind, glassy plucks on the words, low drone
n=int(SR*4.5); w=rng.standard_normal(n); w=lp(w,0.985)
t=np.arange(n)/SR; w*=(0.6+0.4*np.sin(2*np.pi*0.35*t))*np.minimum(1,t/0.4)*np.clip((4.5-t)/0.3,0,1)
add(w/np.max(np.abs(w))*0.32,0)
dr=np.zeros(n)
for f0 in (73.42,110.0,146.83*0.5*2):
    dr+=np.sin(2*np.pi*f0*t)*0.08
dr*=np.minimum(1,t/1.0)*np.clip((4.5-t)/0.2,0,1); add(dr,0)
for b,s in ((0,12),(1,15),(2,19)): add(ks(146.83*2**(s/12)*2,1.4,0.9,0.997)*1.1,b*B); add(boom(0.35),b*B)
add(ks(146.83*2**(10/12)*2,1.4,0.9,0.997)*1.1+ks(146.83*2**(15/12)*2,1.4,0.9,0.997)*0.8,3*B); add(boom(0.6),3*B)
# PA-style two-tone chime when the pass slides up (beat 4)
add(sine(880,1.2,0.22,0.6),4*B); add(sine(698.46,1.4,0.22,0.7),4*B+0.28)
# soft ticks as fields print (beats 4.5-6.5)
for k in range(8): add(tamb(0.10),4.5*B+k*B/4)
add(kick(0.35),5*B); add(kick(0.35),6*B)
# STAMP (beat 7)
add(kick(1.0),7*B); add(boom(0.9),7*B); add(tamb(0.5),7*B)
# TEAR (beat 8 -> 9): rising ripped-paper noise
n2=int(SR*0.5); tr=hp(rng.standard_normal(n2),0.6)
tt=np.arange(n2)/SR; crack=(rng.random(n2)<0.004+0.02*tt/0.5)*rng.standard_normal(n2)*3
tr=(tr*0.5+crack)*np.linspace(0.2,1,n2); add(tr*0.35,8*B)
# ---- BURST at beat 9: big strum, boom, tremolo
add(strum(0,g=1.2),9*B); add(boom(1.1),9*B); add(bouz(12,1.0,0.9,trem=True),9*B); add(roll(0.4,0.18),9*B)
# ---- groove beats 10-26
harm={**{b:(0,False) for b in range(10,13)},13:(5,True),14:(5,True),15:(10,True),16:(10,True),
      **{b:(0,False) for b in range(17,25)},25:(5,True),26:(0,False)}
for b in range(10,27):
    r,mn=harm[b]; t0=b*B
    add(bass(r-12 if r>5 else r),t0); add(kick(0.55),t0)
    add(chord(r,mn,0.45),t0+B/2)
    add(tamb(0.18),t0); add(tamb(0.28),t0+B/2)
    if b>=23: add(tamb(0.15),t0+B/4); add(tamb(0.15),t0+3*B/4)
# flap clatter on board rows (beats 15,17,19,21)
for b in (14,16,18,20):
    for k in range(10): add(tamb(0.06),b*B+k*0.028)
E=B/2; S=B/4
mel=[7,7,8,7,5,4,5,7, 8,10,12,10,8,7,5,7, 5,4,1,0]
for k,s in enumerate(mel): add(bouz(s,E,0.75),10*B+k*E)
add(bouz(0,E,0.75),20*B); add(bouz(4,E,0.75),20*B+E)
run=[0,1,4,5,7,8,10,12,12,13,16,17,19,20,22,24]
for k,s in enumerate(run): add(bouz(s,S,0.5+0.4*k/15),21*B+k*S)
add(roll(2*B,0.12),21*B)
add(strum(0,g=1.1),23*B); add(boom(1.1),23*B)
drop=[19,19,20,19,17,16,17,19,20,22,24,22,20,19,17,16]
for k,s in enumerate(drop): add(bouz(s,S,0.8),23*B+k*S)
add(bouz(19,E,0.8),25*B); add(bouz(17,E,0.8),25*B+E)
for k,s in enumerate([16,13,12,13]): add(bouz(s,S,0.8),26*B+k*S)
add(strum(0,g=1.0),27*B); add(boom(0.8),27*B)
add(bouz(12,2.6,0.8,trem=True),27*B); add(bass(0,1.0),27*B)
add(roll(0.6,0.12),27*B)

out=np.tanh(out*0.8); f=int(SR*0.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
