# Mikonos ad 03 "The Holiday Issue": original arrangement of "O Christmas Tree" (O Tannenbaum,
# traditional German carol, public domain), written out note by note.
# Greek plucked-string / bouzouki timbre (Karplus-Strong + tremolo on long notes) over a soft string pad,
# harp waltz accompaniment and sleigh bells. Key of D, 3/4.
# Tempo: one 3/4 bar = 2.0 s = 60 frames = 4 grid beats (quarter note = 20 frames, 90 BPM),
# so every bar downbeat lands on the edit's 120 BPM grid.
# Edit / hit map (frames): 0 cover, 12 "Issue.", 30 lemon, 45 slice, 60 garlic, 74 garlic lands,
# 90 olive oil, 105 olives, 120/240/360/480 the four dish plates, 600 CTA, 606 "all out!!",
# 690 end card. TOTAL = 780 frames = 26.0 s.
import numpy as np, wave, sys
TOTAL=780
SR=44100; N=int(SR*TOTAL/30); out=np.zeros(N)
rng=np.random.default_rng(1224)
FR=lambda f: f/30.0               # frames -> seconds
Q=20                              # quarter note in frames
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
    """bouzouki-like double course: fundamental an octave up + a slightly detuned octave course"""
    f=hz(semi)
    if not trem: return g*(ks(f*2,dur+0.6,0.55,0.997)+0.45*ks(f*4*1.003,dur+0.6,0.6,0.995))
    s=np.zeros(int(SR*(dur+0.4))); step=1/13
    for k in range(max(1,int(dur/step))):
        p=ks(f*2,0.3,0.6,0.99)+0.4*ks(f*4*1.003,0.3,0.6,0.99)
        sw=0.6+0.4*np.sin(np.pi*min(1,k*step/dur))
        i=int(k*step*SR); j=min(len(s),i+len(p)); s[i:j]+=p[:j-i]*(0.72 if k%2 else 1.0)*sw
    return g*s*0.7
def harp(semi,g=0.3,dur=1.2): return g*ks(hz(semi),dur,0.35,0.997)
def bassp(semi,g=0.4,dur=1.6): return g*ks(hz(semi),dur,0.25,0.998)
def bell(semi,g=0.35,dur=2.4):
    f=hz(semi,D3*4); t=np.arange(int(SR*dur))/SR; s=np.zeros_like(t)
    for r,a,d in ((1,1,1.2),(2.0,0.45,0.7),(2.76,0.3,0.45),(5.4,0.15,0.2)):
        s+=a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d)
    s[:60]*=np.linspace(0,1,60); return g*s/2
def strings(semis,dur,g=0.1,att=0.5,rel=0.6):
    """soft string section: band-limited saw per voice, two detuned players, gentle vibrato"""
    t=np.arange(int(SR*(dur+rel)))/SR; s=np.zeros_like(t)
    vib=1+0.003*np.sin(2*np.pi*5.2*t)
    for v in semis:
        f=hz(v)
        for det in (-0.004,0.004):
            ph=2*np.pi*f*(1+det)*np.cumsum(vib)/SR
            for k in range(1,9): s+=np.sin(k*ph)/k**1.6
    e=np.minimum(1,t/att)*np.clip((dur+rel-t)/rel,0,1)
    return g*s*e/len(semis)
def env(n,d): return np.exp(-np.arange(n)/SR/d)
def hp(x,a=0.9): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def jingle(g=0.2):   # one sleigh-bell shake: tiny metallic pings + noise
    n=int(SR*0.18); t=np.arange(n)/SR; s=0.4*hp(rng.standard_normal(n),0.97)*np.exp(-t/0.03)
    for _ in range(6):
        f=rng.uniform(4500,9000); d=int(rng.uniform(0,0.03)*SR)
        p=np.sin(2*np.pi*f*t)*np.exp(-t/0.05); s[d:]+=0.25*p[:n-d]
    return g*s
def shake_roll(d,g=0.15,up=True):
    s=np.zeros(int(SR*d)+int(SR*.2)); K=int(d/0.045)
    for k in range(K):
        a=(0.3+0.7*k/K) if up else (1-0.8*k/K)
        p=jingle(g*a); i=int(k*0.045*SR); s[i:i+len(p)]+=p[:len(s)-i]
    return s
def boom(g=0.6):
    t=np.arange(int(SR*1.6))/SR; f=38+45*np.exp(-t*7); return g*np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2))
def swish(d=0.35,g=0.18,rise=False):
    n=int(SR*d); x=hp(rng.standard_normal(n),0.98); e=np.linspace(0,1,n)**2 if rise else np.exp(-np.arange(n)/SR/0.06)
    return g*x*e
CH={'D':[-5,0,4],'G':[-7,-3,0],'A7':[-5,-1,2,5]}
ROOT={'D':-12,'G':-7,'A7':-5}
def strum(name,t,g=0.35,dur=1.6):
    for k,v in enumerate(CH[name]): add(harp(v+12,g,dur),t+k*0.022)

# ---------------- intro (frames 0-120): rubato, hits on every cut ----------------
add(strings([0,4,7,12],FR(120)+0.3,0.09,att=0.25),0)
add(boom(0.5),0); strum('D',0,0.45); add(bell(12,0.36),0); add(jingle(.35),0)          # cover
add(bell(16,0.3),FR(12)); add(jingle(.25),FR(12))                                        # "Issue."
add(boom(0.35),FR(30)); add(bell(19,0.3),FR(30)); add(jingle(.25),FR(30))               # lemon
add(swish(0.3,0.22),FR(45)); add(bell(24,0.32),FR(45)); add(boom(0.3),FR(45))           # the slice
add(boom(0.35),FR(60)); add(bell(14,0.3),FR(60)); strum('G',FR(60),0.35)                 # garlic
add(boom(0.25),FR(74))                                                                   # garlic lands
add(swish(0.45,0.08,True),FR(76)); add(bell(21,0.3),FR(90)); add(boom(0.35),FR(90)); strum('A7',FR(90),0.35)  # oil
add(bell(16,0.22),FR(105)); add(jingle(.2),FR(105))                                      # olives
add(shake_roll(FR(60),0.13),FR(60))                                                      # sleigh bells swell into the song

# ---------------- the carol (from frame 100) ----------------
# melody in semitones from D4 (bouz() plays an octave above hz()). (start_frame, semi, length in quarters)
mel=[]
def phrase(start,notes):
    f=start
    for s,q in notes:
        if s is not None: mel.append((f,s,q))
        f+=q*Q
A3,D,E,Fs,G,A,B,Cs=-5,0,2,4,5,7,9,-1
mel.append((100,A3,1))                                                       # "O"
phrase(120,[(D,.75),(D,.25),(D,1.5),(E,.5),(Fs,.75),(Fs,.25),(Fs,1.5),(Fs,.5)])   # Christmas tree, O Christmas tree, how
phrase(240,[(E,.5),(Fs,.5),(G,1),(Cs,1),(E,1),(D,1)])                              # lovely are thy branches
mel.append((340,A3,1))                                                             # (pickup)
phrase(360,[(A,.5),(Fs,.5),(B,1.5),(A,.5),(A,.5),(G,.5),(G,1.5),(G,.5)])           # bridge
phrase(480,[(G,.5),(E,.5),(A,1.5),(G,.5),(G,.5),(Fs,.5),(Fs,2)])
phrase(600,[(E,.5),(Fs,.5),(G,1),(Cs,1)])                                          # CTA: lovely are thy
mel.append((660,E,1.4))                                                            # branch- (ritardando)
for f,s,q in mel:
    d=FR(q*Q); add(bouz(s,d,0.55,trem=(q>=1.5)),FR(f))
# final note lands on the end card, tremolo
add(bouz(D,2.6,0.6,trem=True),FR(690)); add(bouz(D+12,2.6,0.22,trem=True),FR(690))

# accompaniment: one chord per half bar / bar. (start_frame, chord, quarters)
harmony=[(120,'D',3),(180,'D',3),(240,'G',2),(280,'A7',1),(300,'A7',1),(320,'D',2),
         (360,'D',3),(420,'A7',3),(480,'A7',3),(540,'D',3),(600,'G',2),(640,'A7',2.5)]
for f,c,q in harmony:
    add(strings([v+12 for v in CH[c]],FR(q*Q)+0.1,0.075,att=0.35),FR(f))
    for k in range(int(round(q))):
        t=FR(f+k*Q); first=((f+k*Q-120)%60==0)
        if first: add(bassp(ROOT[c],0.42),t)                       # oom
        else: strum(c,t,0.17,1.0)                                  # pah-pah
# sleigh bells: every quarter, soft eighths in between
for f in range(120,690,Q//2):
    add(jingle(.16 if (f-120)%Q==0 else .09),FR(f))
# hits on the plates
for k,f in enumerate((120,240,360,480)):
    add(boom(0.42),FR(f)); add(bell([0,4,7,12][k]+12,0.28),FR(f)); add(swish(0.25,0.12),FR(f)-0.05)
# CTA
add(boom(0.5),FR(600)); add(bell(12,0.3),FR(600))
add(bell(19,0.32),FR(606)); add(jingle(.3),FR(606))
add(shake_roll(FR(80),0.12),FR(610))
# end card
add(boom(0.55),FR(690)); strum('D',FR(690),0.5,3.0); add(bassp(-12,0.5,3.0),FR(690))
add(strings([0,4,7,12],FR(90),0.1,att=0.15,rel=0.8),FR(690))
for k,s in enumerate([12,16,19,24]): add(bell(s,0.24,2.6),FR(690)+k*0.12)
add(shake_roll(1.4,0.12,up=False),FR(692))

# master: soft-saturate to a loudness close to the sibling ads (RMS ~0.28), fade the last 0.5 s
out/=np.max(np.abs(out)); drive=1.0
while np.sqrt(np.mean((np.tanh(out*drive)/np.tanh(drive)*0.92)**2))<0.28 and drive<6: drive+=0.1
out=np.tanh(out*drive)/np.tanh(drive)*0.92; f=int(SR*0.5); out[-f:]*=np.linspace(1,0,f)
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
