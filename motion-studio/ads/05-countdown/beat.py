# Ad 05 "countdown" (Holiday Edition): original energetic arrangement of
# "Up on the Housetop" (Benjamin Hanby, 1864, public domain) in G major, 120 BPM.
# Glockenspiel + bright saw lead, sleigh bells, four-on-the-floor kick, clap/snare, pumping bass.
# Beat n = frame 15n at 30 fps. Length = TOTAL/30 s (TOTAL = 765 frames = 25.5 s = 51 beats).
# Hit map (beats -> frames):
#   hook stabs on half-beats 0..3.5 ("Ho ho ho, who wouldn't go"), big hit 4 (f60, PLATES)
#   number slams: 5 (#4, f75), 13 (#3, f195), 21 (#2, f315), DROP 29 (#1, f435)
#   one verse line per dish: "Up on the housetop..." / "Out jumps..." / "Down through the chimney..." / "All for the little ones..."
#   risers into every number: 4.3-5, 11-13, 19-21, 26-29 (big, with snare roll), 36-38 (into finale)
#   finale "Ho ho ho" stabs 38 (f570), 38.5 (f577.5), big hit 39 (f585, OUT!!)
#   end card hit 44 (f660), resolve 47, ring out + 0.5 s fade to 51
import numpy as np, wave, sys
SR=44100; B=0.5; TOTAL=765; N=int(SR*TOTAL/30)
out=np.zeros(N); rng=np.random.default_rng(1864)
def add(sig,t,g=1.0):
    i=int(round(t*SR)); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
mf=lambda m: 440*2**((m-69)/12)
def env(n,a=0.002,d=0.2):
    t=np.arange(n)/SR; e=np.exp(-t/d); k=int(a*SR)
    if k: e[:k]*=np.linspace(0,1,k)
    return e
def noise(n): return rng.standard_normal(n)
def hp(x,a=0.85): y=np.copy(x); y[1:]=x[1:]-a*x[:-1]; return y
def partials(freq,dur,parts,attack=0.002):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    for ratio,amp,dec in parts:
        if freq*ratio<SR/2.2: s+=amp*np.sin(2*np.pi*freq*ratio*t)*np.exp(-t/dec)
    k=int(attack*SR); s[:k]*=np.linspace(0,1,k); return s
def glock(m,dur=1.0,g=1.0): return g*partials(mf(m),dur,[(1,1,.8),(2.76,.35,.22),(5.4,.15,.07),(8.9,.06,.035)])
def saw(m,dur,g=1.0,dec=0.18):   # bright detuned saw pluck (lead / chord stabs)
    n=int(SR*dur); t=np.arange(n)/SR; f=mf(m); s=np.zeros(n)
    for dt in (1.0,1.006,0.994): s+=2*((t*f*dt)%1)-1
    s=hp(s/3,0.3)
    return g*np.tanh(1.6*s)*env(n,0.003,dec)
def chordstab(ms,t,g=0.10,dur=0.3,dec=0.12):
    for m in ms: add(saw(m,dur,g,dec),t)
def bass(m,dur=0.24,g=1.0):
    n=int(SR*dur); t=np.arange(n)/SR; f=mf(m)
    s=np.sin(2*np.pi*f*t)+0.35*np.sin(4*np.pi*f*t)+0.25*(2*((t*f)%1)-1)
    return g*np.tanh(1.4*s)*env(n,0.004,0.12)
def kick(g=1.0,d=0.38):
    t=np.arange(int(SR*d))/SR; f=46+150*np.exp(-t*36); ph=2*np.pi*np.cumsum(f)/SR
    return g*(np.tanh(3.5*np.sin(ph)*np.exp(-t*8))+hp(noise(len(t)),0.5)*np.exp(-t*400)*0.35)
def snare(g=1.0):
    n=int(SR*.26); t=np.arange(n)/SR
    x=hp(noise(n),0.5)*env(n,0.001,0.08)+np.sin(2*np.pi*190*t)*np.exp(-t*30)*0.6
    return g*np.tanh(2*x)*0.5
def clap(g=1.0):
    n=int(SR*.25); s=np.zeros(n); base=hp(noise(n),0.7)
    for d in (0,0.008,0.017): k=int(d*SR); s[k:]+=base[:n-k]*env(n-k,0.0005,0.012)
    return g*0.35*(s+base*env(n,0.001,0.07)*0.5)
def hat(open_=False,g=1.0): n=int(SR*(0.2 if open_ else .04)); return g*hp(noise(n),0.96)*env(n,0.0005,0.06 if open_ else 0.01)*0.3
def jingle(g=0.25):   # sleigh-bell shake
    n=int(SR*0.18); t=np.arange(n)/SR; s=0.4*hp(noise(n),0.97)*np.exp(-t/0.03)
    for _ in range(6):
        f=rng.uniform(4500,9000); d=int(rng.uniform(0,0.03)*SR)
        p=np.sin(2*np.pi*f*t)*np.exp(-t/0.05); s[d:]+=0.25*p[:n-d]
    return g*s
def shake_roll(d,g=0.2):
    s=np.zeros(int(SR*d)+int(SR*.2))
    for k in range(int(d/0.04)):
        p=jingle(g*(0.4+0.6*k/(d/0.04))); i=int(k*0.04*SR); s[i:i+len(p)]+=p[:len(s)-i]
    return s
def boom(g=1.0,d=1.4):
    t=np.arange(int(SR*d))/SR; f=34+110*np.exp(-t*9); return g*np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2))
def crash(g=1.0): n=int(SR*2.0); return g*hp(noise(n),0.9)*env(n,0.001,0.65)*0.3
def impact(g=1.0):
    n=int(SR*0.8); t=np.arange(n)/SR
    return g*(hp(noise(n),0.7)*np.exp(-t*7)*0.45+(np.sin(2*np.pi*1568*t)+0.6*np.sin(2*np.pi*2349*t))*np.exp(-t*8)*0.08)
def riser(d,g=1.0):
    n=int(SR*d); t=np.arange(n)/SR; u=t/d
    x=hp(noise(n),0.9)*u**2*0.5; f=220+2600*u**2.2; x+=0.15*np.sin(2*np.pi*np.cumsum(f)/SR)*u
    return g*x
def rev_cym(d=0.5,g=1.0): return g*crash()[:int(SR*d)][::-1]*1.3
def hit(b,g=1.0):   # the standard "number slam"
    add(boom(1.0*g),b*B); add(crash(.8*g),b*B); add(impact(g),b*B); add(rev_cym(0.45,0.8*g),b*B-0.45)

CH={'G':[55,59,62],'C':[55,60,64],'D':[54,57,62],'D7':[54,57,60,62]}
ROOT={'G':43,'C':48,'D':50,'D7':50}
harm={}
def seth(b0,seq):
    for k,c in enumerate(seq): harm[b0+k]=c
seth(5, 'G G G G C C G G'.split())          # line 1
seth(13,'C C G G D D D D'.split())          # line 2
seth(21,'G G G G C C G G'.split())          # line 3
seth(29,'C C G G D D G G G'.split())        # line 4
seth(38,'C C G G D7 D7'.split())            # chorus
seth(44,'D7 D7 D G G G G'.split())          # end card

# ---- HOOK: "Ho ho ho, who wouldn't go" on the 8 word slams (half beats), big hit on 4
hook=[(72,'C'),(72,'C'),(76,'C'),(74,'G'),(74,'G'),(74,'G'),(71,'G'),(69,'D')]
for i,(m,c) in enumerate(hook):
    t=i*0.5*B
    add(kick(0.75,0.3),t); chordstab(CH[c],t,0.09); add(glock(m+12,0.7,0.7),t); add(saw(m,0.25,0.12),t); add(jingle(.35),t)
    if i%2: add(clap(0.8),t)
add(boom(1.1),4*B); add(crash(1.0),4*B); add(impact(1.0),4*B); chordstab([55,59,62,67],4*B,0.12,0.6,0.25)
add(glock(79,1.4,1.0),4*B); add(glock(83,1.4,.5),4*B); add(shake_roll(0.4,.25),4*B)
add(riser(0.35,0.7),4.3*B); add(rev_cym(0.35,0.7),5*B-0.35)

# ---- GROOVE beats 5..44
for b in range(5,44):
    t=b*B; h=harm[b]; drop=b>=29
    build=b in (27,28)            # snare-roll build into #1
    if not build: add(kick(1.0),t)
    if b%2==0 and not build: add(clap(1.0),t); add(snare(0.45),t)
    for k in range(4): add(hat(k==2,1.0 if k%2 else 0.6),t+k*B/4)
    add(bass(ROOT[h],0.22,0.55),t); add(bass(ROOT[h]+12,0.2,0.45),t+B/2)
    chordstab(CH[h],t+B/2,0.055,0.22,0.08)          # off-beat stab: housetop "bounce"
    add(jingle(.24),t); add(jingle(.17),t+B/2)
    if drop or b>=38: add(jingle(.12),t+B/4); add(jingle(.12),t+3*B/4)
for k in range(16):   # snare roll beats 27-29, 16ths, crescendo
    add(snare(0.25+0.5*k/15),27*B+k*B/8)

# ---- MELODY: one verse line per dish (glock + saw double; saw goes up an octave on the drop)
lines={5:[(74,.5),(74,.5),(76,.5),(74,1),(71,.5),(67,1),(71,1),(74,2)],          # Up on the housetop, reindeer pause
       13:[(76,.5),(76,.5),(74,.5),(71,.5),(69,1.5),(74,.5),(74,2)],              # Out jumps good old Santa Claus
       21:[(74,.5),(74,.5),(76,.5),(74,1),(71,.5),(69,.5),(67,.5),(71,.5),(74,2)], # Down through the chimney with lots of toys
       29:[(76,.5),(76,.5),(76,.5),(74,1),(74,.5),(71,1),(69,1),(74,1),(67,3)]}    # All for the little ones, Christmas joys
for b0,ln in lines.items():
    t=b0*B
    for m,d in ln:
        add(glock(m+12,max(0.8,d*B+.3),0.75),t); add(saw(m,d*B*0.9,0.13 if b0<29 else 0.15,0.25),t)
        if b0>=29: add(saw(m+12,d*B*0.9,0.07,0.2),t)
        t+=d*B

# ---- RISERS + SLAMS on every number
for b in (13,21): add(riser(2*B,0.9),(b-2)*B); add(shake_roll(2*B,.12),(b-2)*B)
add(riser(3*B,1.15),26*B); add(shake_roll(3*B,.16),26*B)
for b in (5,13,21): hit(b)
hit(29,1.25); chordstab([55,59,62,67],29*B,0.12,0.6,0.25)
add(riser(2*B,1.0),36*B); add(shake_roll(2*B,.14),36*B)

# ---- FINALE: "Ho ho ho (38, 38.5, 39!) who wouldn't go"
cho=[(72,38,.5),(72,38.5,.5),(76,39,1),(74,40,.5),(74,40.5,.5),(74,41,.5),(71,41.5,1.5)]
for m,b,d in cho:
    add(glock(m+12,1.0,0.9),b*B); add(saw(m,d*B*0.9,0.15,0.25),b*B); add(saw(m+12,d*B*0.9,0.07,0.2),b*B)
for b in (38,38.5): add(kick(1.0,0.3),b*B); add(snare(0.7),b*B); chordstab(CH['C'],b*B,0.1)
add(rev_cym(0.45,0.8),38*B-0.45); add(impact(0.8),38*B)
hit(39,1.2); chordstab(CH['C']+[67],39*B,0.12,0.6,0.25)
add(riser(1.5*B,0.7),42.5*B)

# ---- END CARD (44): "Ho ho ho (44, 44.5, 45) who wouldn't go (45.5-47)" resolving to G
hit(44,1.1)
end=[(69,44,.5),(72,44.5,.5),(72,45,.5),(71,45.5,.5),(74,46,.5),(74,46.5,.5),(67,47,4)]
for m,b,d in end:
    add(glock(m+12,max(1.0,min(3.0,d*B+.4)),0.85),b*B); add(saw(m,min(d*B*0.9,2.0),0.13,0.3 if d<2 else 0.9),b*B)
for b in (44,45,46): add(kick(0.9),b*B); add(bass(ROOT[harm[b]],0.22,0.55),b*B); add(bass(ROOT[harm[b]]+12,0.2,0.45),b*B+B/2); add(jingle(.22),b*B); add(jingle(.16),b*B+B/2)
for b in (45,): add(clap(0.9),b*B)
add(boom(1.0,1.6),47*B); add(crash(0.7),47*B); chordstab([43,55,59,62,67],47*B,0.1,2.5,0.9); add(bass(31,2.0,0.6),47*B)
for k,m in enumerate([79,83,86,91]): add(glock(m,1.8,0.6),48*B+k*B/4)
add(shake_roll(1.5,.15),47*B)

out=np.tanh(out*0.9); f=int(SR*.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
