# Ad 06 boarding-pass, Holiday Edition: original arrangement of "God Rest Ye Merry Gentlemen"
# (traditional English carol, public domain), E minor, 120 BPM, on bouzouki-style plucked strings
# (octave-paired courses, tremolo on long notes) over sleigh bells and a Greek 3+3+2 groove.
# Duration = TOTAL/30 s (TOTAL=795 frames -> 26.5 s). Beat n = frame 15n.
# Hit map (frames): hook words 0/8/15/23 (E E B B), pass rises 42, stamp 75, tear 92, burst 105 (beat 7),
# dish cuts 150/270/390/510 (beats 10/18/26/34), board exit 621, CTA drop 630 (beat 42),
# "ALL OUT!!" 645 (beat 43), end card 720 (beat 48).
# Usage: python3 greek-boarding.py greek-boarding.wav
import numpy as np, wave, sys
TOTAL=795
SR=44100; B=0.5; N=int(SR*TOTAL/30); out=np.zeros(N)
rng=np.random.default_rng(3)
fr=lambda f:f/30.0
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
def ks(freq,dur,bright=0.5,decay=0.996):
    """Exact-pitch plucked string: additive harmonics, higher partials die faster, pick click."""
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    base=0.08+(decay-0.98)*40
    for k in range(1,16):
        fk=freq*k*(1+0.0004*k*k)
        if fk>SR/2.2: break
        a=(1/k**(1.25-0.6*bright))
        s+=a*np.sin(2*np.pi*fk*t+rng.uniform(0,6.28))*np.exp(-t/(base/k**0.6))
    m=min(n,int(0.004*SR)); s[:m]+=0.15*rng.standard_normal(m)*np.linspace(1,0,m)
    s[:30]*=np.linspace(0,1,30); return s/3
D3=146.83
def bouz(semi,dur,g=1.0,trem=False):
    f=D3*2**(semi/12)   # D3 = 0, played an octave up with a paired course two octaves up
    if not trem:
        s=ks(f*2,dur+0.3,0.7,0.995)+0.55*ks(f*4*1.003,dur+0.3,0.8,0.993)
        return g*s
    s=np.zeros(int(SR*(dur+0.3))); step=1/14
    for k in range(int(dur/step)):
        p=ks(f*2,0.25,0.75,0.99)+0.5*ks(f*4*1.003,0.25,0.8,0.99)
        i=int(k*step*SR); j=min(len(s),i+len(p)); s[i:j]+=p[:j-i]*(0.7 if k%2 else 1.0)
    return g*s*0.8
def chord(root,minor=False,g=0.5,dur=0.22):
    iv=[0,3,7] if minor else [0,4,7]; s=None
    for k,v in enumerate(iv+[12]):
        p=ks(D3*2**((root+v)/12),dur,0.6,0.985)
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
def strum(root,minor=False,g=1.0):
    return chord(root,minor,g,1.2)+0.6*chord(root+12,minor,g*0.6,1.2)
def lp(x,a=0.98):
    y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=a*acc+(1-a)*x[i]; y[i]=acc
    return y
def sine(f,d,g=0.3,dec=1.0):
    t=np.arange(int(SR*d))/SR; s=np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*2*f*t)+0.12*np.sin(2*np.pi*3.01*f*t)
    a=np.minimum(1,t/0.004)*np.exp(-t/dec); return g*s*a
# ---- sleigh bells: a few pre-made jingles (inharmonic metal partials + bright noise, micro-flam)
def _jingle(seed):
    r=np.random.default_rng(seed); n=int(SR*0.22); t=np.arange(n)/SR; s=np.zeros(n)
    for hit in range(3):
        o=int(r.uniform(0,0.018)*SR); tt=t[:n-o]
        part=np.zeros(n-o)
        for _ in range(7):
            f=r.uniform(3200,9500); part+=np.sin(2*np.pi*f*tt+r.uniform(0,6.28))*np.exp(-tt/r.uniform(0.03,0.08))
        part+=0.6*hp(r.standard_normal(n-o),0.95)*np.exp(-tt/0.02)
        s[o:]+=part*(1.0 if hit==0 else 0.6)
    return s/np.max(np.abs(s))
JING=[_jingle(s) for s in (11,12,13,14,15,16)]
_jc=[0]
def bell(t,g=0.12):
    _jc[0]+=1; add(JING[_jc[0]%len(JING)],t,g)
def shake(t,d=0.5,g=0.14):   # sustained sleigh-bell shake
    k=0
    while k*0.045<d: bell(t+k*0.045,g*(0.55+0.45*np.sin(np.pi*k*0.045/d))); k+=1
def swish(t,d=0.24,g=0.22):  # window-shade whoosh into a cut
    n=int(SR*d); x=hp(rng.standard_normal(n),0.5); x*=np.linspace(0,1,n)**2; add(x*g,t-d)

# ================= INTRO: cold hook + boarding pass (0 - 3.5 s) =================
n=int(SR*3.5); w=lp(rng.standard_normal(n),0.985)
t=np.arange(n)/SR; w*=(0.6+0.4*np.sin(2*np.pi*0.35*t))*np.minimum(1,t/0.3)*np.clip((3.5-t)/0.3,0,1)
add(w/np.max(np.abs(w))*0.28,0)
dr=np.zeros(n)
for f0 in (82.41,123.47,164.81): dr+=np.sin(2*np.pi*f0*t)*0.07
dr*=np.minimum(1,t/0.8)*np.clip((3.5-t)/0.2,0,1); add(dr,0)
# hook words land on the carol's first four notes: E E B B ("God rest ye mer-")
for fr_,s,bg in ((0,14,0.3),(8,14,0.3),(15,21,0.35),(23,21,0.6)):
    add(ks(D3*2**(s/12)*2,1.4,0.9,0.997)*1.1+0.5*ks(D3*2**(s/12),1.4,0.8,0.996),fr(fr_)); add(boom(bg),fr(fr_)); bell(fr(fr_),0.08)
add(ks(D3*2**(17/12)*2,1.2,0.9,0.997)*0.6,fr(23))        # G under the last B: Em colour
# pass rises: two-tone chime (B5 -> G5) + bells start
add(sine(987.77,1.2,0.2,0.6),fr(42)); add(sine(783.99,1.4,0.2,0.7),fr(42)+0.28)
shake(fr(42),0.4,0.07)
for k in range(8): add(tamb(0.09),fr(50)+k*B/4)                # fields print
for k in range(6): bell(fr(52)+k*B/2,0.06)
add(kick(0.3),fr(60))
# STAMP (beat 5)
add(kick(1.0),fr(75)); add(boom(0.9),fr(75)); add(tamb(0.5),fr(75)); bell(fr(75),0.15)
# TEAR: anticipation then ripped paper rising into the burst
n2=int(SR*0.42); tr=hp(rng.standard_normal(n2),0.6); tt=np.arange(n2)/SR
crack=(rng.random(n2)<0.004+0.02*tt/0.42)*rng.standard_normal(n2)*3
tr=(tr*0.5+crack)*np.linspace(0.2,1,n2); add(tr*0.35,fr(92))
add(roll(0.5,0.1),fr(90)); shake(fr(90),0.5,0.08)

# ================= BURST beat 7 (3.5 s): Greek sun =================
add(strum(2,True,1.2),7*B); add(boom(1.1),7*B); add(bouz(9,1.0,0.8,trem=True),7*B); add(roll(0.4,0.16),7*B); shake(7*B,0.6,0.2)
for fr_ in (110,114,118): add(tamb(0.2),fr(fr_))                # "Mikonos / is in / Ewing."
add(bass(2,0.9),8*B); add(chord(2,True,0.4),8*B+B/2); add(chord(2,True,0.4),9*B+B/2)

# ================= GROOVE beats 8-47: 3+3+2 (dum . . dum . . tek .) =================
# chords per beat (root semis from D3, minor?) following the carol: Em | Em D | Em Am | B  (x2), refrain G C G D B Em
LINE={0:(2,1),1:(2,1),2:(2,1),3:(2,1), 4:(2,1),5:(2,1),6:(0,0),7:(0,0), 8:(2,1),9:(2,1),10:(7,1),11:(7,1), 12:(9,0),13:(9,0),14:(9,0),15:(9,0)}
harm={}
for b in range(8,10): harm[b]=(2,1)
for b in range(10,26): harm[b]=LINE[b-10]
for b in range(26,42): harm[b]=LINE[b-26]
harm.update({42:(5,0),43:(10,0),44:(5,0),45:(0,0),46:(9,0),47:(2,1)})
for b in range(8,48):
    r,mn=harm[b]; t0=b*B; pos=(b-10)%4   # position in bar (bars start at beat 10)
    br=r-12 if r>5 else r
    # bells: steady eighths, accent on the beat
    bell(t0,0.11); bell(t0+B/2,0.06)
    if b>=42: bell(t0+B/4,0.05); bell(t0+3*B/4,0.05)
    # 3+3+2 inside each bar: dum on eighths 0 and 3, tek on 6
    if pos==0: add(kick(0.55),t0); add(bass(br,0.9),t0); add(chord(r,mn,0.42),t0+B/2)
    if pos==1: add(kick(0.45),t0+B/2); add(bass(br,0.75),t0+B/2); add(tamb(0.14),t0)
    if pos==2: add(chord(r,mn,0.42),t0); add(tamb(0.12),t0+B/2)
    if pos==3: add(tamb(0.3),t0); add(chord(r,mn,0.35),t0); add(tamb(0.12),t0+B/2)
    add(tamb(0.08),t0+B/2)

# ================= MELODY: God Rest Ye Merry Gentlemen (E minor) =================
E_,Fs,G_,A_,B_,c_,D_ = 2,4,5,7,9,10,0
def line(b0):   # one sung line, downbeat at beat b0 (pickup E at b0-1 played by caller)
    notes=[E_,B_,B_,A_, G_,Fs,E_,D_, E_,Fs,G_,A_]
    for k,s in enumerate(notes): add(bouz(s,B,0.78),(b0+k)*B)
    add(bouz(B_,3*B,0.8,trem=True),(b0+12)*B)          # "dis-may" held, bouzouki tremolo
add(bouz(E_,B,0.7),9*B)                                  # "God"
line(10)
add(bouz(E_,B,0.7),25*B)                                 # "Re-"
line(26)
add(bouz(G_,B/2,0.7),41*B); add(bouz(A_,B/2,0.75),41*B+B/2)   # into the refrain
# refrain "O ti-dings of com-fort and joy" over the CTA, an octave of extra sparkle on top
ref=[(42,B_,1),(43,c_,.5),(43.5,B_,.5),(44,B_,1),(45,A_,.5),(45.5,G_,.5),(46,Fs,1)]
for b,s,d in ref: add(bouz(s,d*B,0.85),b*B); add(bouz(s+12,d*B,0.25),b*B)
add(bouz(E_,1.0,0.85,trem=True),47*B)                   # "joy" resolves on E just before the end card

# ================= HITS on the cuts =================
for b,(r,mn) in ((10,(2,1)),(18,(2,1)),(26,(2,1)),(34,(2,1))):
    add(strum(r,mn,0.55),b*B); add(boom(0.45 if b>10 else 0.6),b*B); shake(b*B,0.3,0.12)
for st in (270,390,510): swish(fr(st-7)+0.23,0.23,0.18)
swish(fr(621)+0.3,0.3,0.25); add(roll(2*B,0.12),40*B); shake(40*B,1.0,0.1)
# CTA drop (beat 42) and the "ALL OUT!!" slam (beat 43)
add(strum(5,False,1.0),42*B); add(boom(0.8),42*B)
for fr_ in (634,638): add(kick(0.5),fr(fr_)); add(tamb(0.3),fr(fr_))
add(strum(10,False,1.1),fr(645)); add(boom(1.1),fr(645)); add(kick(0.9),fr(645)); shake(fr(645),0.5,0.2)
# END CARD (beat 48): final Em, tremolo, bells, soft echo of "comfort and joy"
add(strum(2,True,1.1),48*B); add(boom(0.9),48*B); add(bass(2,1.0),48*B); add(bass(-10,0.8),48*B)
add(bouz(E_+12,2.2,0.65,trem=True),48*B); add(roll(0.6,0.1),48*B); shake(48*B,0.8,0.16)
for k,(s,d) in enumerate([(G_+12,.5),(Fs+12,.5),(E_+12,.5),(D_+12,.5)]): add(bouz(s,d*B,0.32),(50.5+k*0.5)*B)
add(bouz(E_+12,1.5,0.35),52.5*B); add(chord(2,True,0.25,1.2),52.5*B)
for k in range(10): bell(49*B+k*B/2,0.06*(1-k/12))

out=np.tanh(out*1.1); f=int(SR*0.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
