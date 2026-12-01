# Ad 02 "Holiday Unwrap" (adapted copy of kit/audio/xmas.py): adds lid-pop hits on beats 6,10,14,18,
# box-landing thuds on beats 4,8,12,16. Original:
# Christmas soundtrack: "Jingle Bells" (1857, public domain) on glockenspiel + piano, sleigh bells, bass.
# 120 BPM, 15 s. Beat n = frame 15n at 30 fps so hits land on the reel's cuts.
import numpy as np, wave, sys
SR=44100; B=0.5; N=int(SR*15.0); out=np.zeros(N); rng=np.random.default_rng(11)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
mf=lambda m: 440*2**((m-69)/12)
def partials(freq,dur,parts,attack=0.002):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    for ratio,amp,dec in parts:
        if freq*ratio<SR/2.2: s+=amp*np.sin(2*np.pi*freq*ratio*t)*np.exp(-t/dec)
    k=int(attack*SR); s[:k]*=np.linspace(0,1,k); return s
def glock(m,dur=1.2,g=1.0): return g*partials(mf(m),dur,[(1,1,.9),(2.76,.35,.25),(5.4,.15,.08),(8.9,.06,.04)])
def piano(m,dur=0.9,g=1.0): return g*partials(mf(m),dur,[(1,1,.6),(2,.5,.35),(3,.25,.2),(4,.12,.12),(5,.06,.08)],0.003)
def bass(m,dur=0.45,g=1.0): return g*partials(mf(m),dur,[(1,1,.35),(2,.35,.15),(3,.1,.08)],0.004)
def hp(x,a=0.95): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def jingle(g=0.25):   # one sleigh-bell shake: cluster of tiny metallic pings + noise
    n=int(SR*0.18); t=np.arange(n)/SR; s=0.4*hp(rng.standard_normal(n),0.97)*np.exp(-t/0.03)
    for _ in range(6):
        f=rng.uniform(4500,9000); d=int(rng.uniform(0,0.03)*SR)
        p=np.sin(2*np.pi*f*t)*np.exp(-t/0.05); s[d:]+=0.25*p[:n-d]
    return g*s
def kick(g=0.6): t=np.arange(int(SR*.3))/SR; f=50+70*np.exp(-t*25); return g*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def snare(g=0.3): n=int(SR*.2); t=np.arange(n)/SR; return g*(hp(rng.standard_normal(n),0.6)*np.exp(-t/0.05)+0.5*np.sin(2*np.pi*190*t)*np.exp(-t/0.04))
def boom(g=1.0): t=np.arange(int(SR*1.2))/SR; f=40+60*np.exp(-t*8); return g*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.5))
def shake_roll(d,g=0.2):
    s=np.zeros(int(SR*d)+int(SR*.2))
    for k in range(int(d/0.04)): p=jingle(g*(0.4+0.6*k/(d/0.04))); i=int(k*0.04*SR); s[i:i+len(p)]+=p[:len(s)-i]
    return s
def riser(d,g=0.4):
    n=int(SR*d); t=np.arange(n)/SR; x=hp(rng.standard_normal(n),0.9)*(t/d)**2; return g*x
CH={'C':[60,64,67],'F':[60,65,69],'G7':[59,62,65,67],'Am':[60,64,69]}
ROOT={'C':36,'F':41,'G7':43,'Am':45}
def chord(name,t,g=0.22,dur=0.9):
    for k,m in enumerate(CH[name]): add(piano(m,dur,g),t+k*0.008)

# ---- intro: glock + chord stab per word (C, F, G7), big hit on SPECIALS
for b,(c,top) in enumerate([('C',76),('F',77),('G7',79)]):
    add(boom(.6),b*B); add(glock(top,1.0,.9),b*B); add(glock(top+12,0.8,.35),b*B); chord(c,b*B,.3); add(jingle(.4),b*B)
add(boom(1.0),3*B); chord('C',3*B,.4,1.6); add(glock(84,1.6,1.0),3*B); add(glock(72,1.6,.6),3*B); add(shake_roll(0.5,.25),3*B)

# ---- groove beats 4-26
harm={}
for b in range(4,12): harm[b]='C'
for b in (12,13): harm[b]='C'
for b in (14,15): harm[b]='G7'
for b in range(16,20): harm[b]='C'
harm.update({20:'F',21:'F',22:'G7',23:'C',24:'C',25:'F',26:'G7'})
for b in range(4,27):
    t=b*B; h=harm[b]
    add(kick(.5),t)
    if b%2==1: add(snare(.28),t)
    add(bass(ROOT[h] if b%2==0 else ROOT[h]+7,0.45,.8),t)
    chord(h,t+B/2,.16,.45)                       # off-beat piano "oom-pah"
    add(jingle(.22),t); add(jingle(.16),t+B/2)    # sleigh bells on 8ths
    if b>=23: add(jingle(.12),t+B/4); add(jingle(.12),t+3*B/4)

# ---- melody: Jingle Bells chorus, first line (beats 4-19), glockenspiel doubled an octave down on piano
E,G,C5,D,F=76,79,72,74,77
line=[(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C5,1.5),(D,.5),(E,4)]
t=4*B
for m,d in line: add(glock(m,max(1.0,d*B+.4),.85),t); add(piano(m-12,d*B+.3,.25),t); t+=d*B
# build beats 20-22: "Oh what fun" F F F + bell run up
for k,m in enumerate([F,F,F]): add(glock(m,.8,.8),(20+k)*B) if k<2 else None
run=[72,74,76,77,79,81,83,84]
for k,m in enumerate(run): add(glock(m,.6,.5+.4*k/7),21*B+k*B/4)
add(riser(2*B,.35),21*B); add(shake_roll(2*B,.18),21*B)
# drop beat 23 ("ALL OUT!!"): "jin-gle all the way" up an octave, big hits
add(boom(1.1),23*B); chord('C',23*B,.35,1.0)
t=23*B
for m,d in [(E+12,1),(G+12,1),(C5+12,1.5),(D+12,.5)]: add(glock(m,1.0,.9),t); add(glock(m-12,1.0,.45),t); t+=d*B
# end beat 27: final E over big C chord, bell roll, fade
add(boom(.8),27*B); chord('C',27*B,.35,2.6); add(glock(E+12,2.6,1.0),27*B); add(glock(C5+12,2.6,.6),27*B); add(bass(36,2.0,.9),27*B)
add(shake_roll(1.0,.15),27*B)

# ---- ad 02 additions: gift-box landings (beats 4,8,12,16) and lid pops (beats 6,10,14,18)
def pop(g=0.7):   # cork-style pop: fast pitch-drop sine + click
    n=int(SR*.12); t=np.arange(n)/SR; f=900*np.exp(-t*40)+180
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*35); s[:200]+=hp(rng.standard_normal(200),0.5)*np.linspace(1,0,200)
    return g*s
for b in (4,8,12,16): add(boom(.45),b*B)
for k,b in enumerate((6,10,14,18)):
    t=b*B; add(pop(.8),t); add(boom(.5),t); add(shake_roll(0.3,.2),t)
    for j,m in enumerate([84,88,91,96]): add(glock(m,.7,.45-.06*j),t+j*0.045)
out=np.tanh(out*0.9); f=int(SR*.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
