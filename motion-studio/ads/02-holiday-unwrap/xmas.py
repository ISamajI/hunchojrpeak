# Ad 02 "Holiday Unwrap", Holiday Edition re-cut (adapted copy of kit/audio/xmas.py).
# Length = TOTAL/30 s (TOTAL=915 -> 30.5 s, 61 beats). Hit map (beat n = frame 15n):
#   intro words 0,1,2; big hit 3 (kicker); box landings 5,15,25,35; lid pops 7,17,27,37;
#   outro words 45,46,47 (riser 46-47); drop 48 ("all out!!"); end hit 55; fade last 0.5 s.
# Melody: full Jingle Bells chorus lines 1-2 across the dish section, then line 3 into the build. Original:
# Christmas soundtrack: "Jingle Bells" (1857, public domain) on glockenspiel + piano, sleigh bells, bass.
# 120 BPM, 15 s. Beat n = frame 15n at 30 fps so hits land on the reel's cuts.
import numpy as np, wave, sys
SR=44100; B=0.5; TOTAL=915; N=int(SR*TOTAL/30); out=np.zeros(N); rng=np.random.default_rng(11)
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

# ---- intro: glock + chord stab per word (C, F, G7), big hit on SPECIALS / kicker (beat 3)
for b,(c,top) in enumerate([('C',76),('F',77),('G7',79)]):
    add(boom(.6),b*B); add(glock(top,1.0,.9),b*B); add(glock(top+12,0.8,.35),b*B); chord(c,b*B,.3); add(jingle(.4),b*B)
add(boom(1.0),3*B); chord('C',3*B,.4,1.6); add(glock(84,1.6,1.0),3*B); add(glock(72,1.6,.6),3*B); add(shake_roll(0.5,.25),3*B)

CH['D7']=[60,62,66,69]; ROOT['D7']=38
# ---- harmony per beat, groove beats 4-54
harm={4:'C'}
for b in range(5,21): harm[b]='C'                     # line 1
for b in range(21,25): harm[b]='F'                    # line 2: F C D7 G7
for b in range(25,29): harm[b]='C'
for b in range(29,33): harm[b]='D7'
for b in range(33,37): harm[b]='G7'
for b in range(37,45): harm[b]='C'                    # line 3 (first half)
harm.update({45:'F',46:'F',47:'G7',48:'C',49:'C',50:'F',51:'G7',52:'C',53:'C',54:'G7'})
LANDS=(5,15,25,35); POPS=(7,17,27,37)
for b in range(4,55):
    t=b*B; h=harm[b]
    add(kick(.5),t)
    if b%2==1: add(snare(.28),t)
    add(bass(ROOT[h] if b%2==0 else ROOT[h]+7,0.45,.8),t)
    chord(h,t+B/2,.16,.45)
    add(jingle(.22),t); add(jingle(.16),t+B/2)
    if b>=48: add(jingle(.12),t+B/4); add(jingle(.12),t+3*B/4)
# fills into each box landing (the card exits on the half-beat before)
for L in LANDS[1:]:
    for k in range(4): add(snare(.12+.05*k),(L-1)*B+B/2+k*B/8)
    add(riser(B,.18),(L-1)*B)

# ---- melody: Jingle Bells chorus, glockenspiel doubled an octave down on piano
E,G,C5,D,F=76,79,72,74,77
def play(line,t,g=.85):
    for m,d in line: add(glock(m,max(1.0,d*B+.4),g),t); add(piano(m-12,d*B+.3,.25),t); t+=d*B
    return t
L1=[(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C5,1.5),(D,.5),(E,4)]
L2=[(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(E,1),(D,1),(D,1),(E,1),(D,2),(G,2)]
L3a=[(E,1),(E,1),(E,2),(E,1),(E,1),(E,2)]
play(L1,5*B); play(L2,21*B); play(L3a,37*B,.8)
# build beats 45-47: "Oh what fun" + bell run up into the drop
for k,m in enumerate([F,F]): add(glock(m,.8,.8),(45+k)*B)
run=[72,74,76,77,79,81,83,84]
for k,m in enumerate(run): add(glock(m,.6,.5+.4*k/7),46*B+k*B/4)
add(riser(2*B,.35),46*B); add(shake_roll(2*B,.18),46*B)
# drop beat 48 ("ALL OUT!!"): "jin-gle all the way" up an octave, held "way" to the end hit
add(boom(1.1),48*B); chord('C',48*B,.35,1.0)
t=48*B
for m,d in [(E+12,1),(G+12,1),(C5+12,1.5),(D+12,.5),(E+12,3)]: add(glock(m,max(1.0,d*B+.3),.9),t); add(glock(m-12,max(1.0,d*B+.3),.45),t); t+=d*B
for k,m in enumerate([79,81,83,84]): add(glock(m,.5,.35+.1*k),54*B+k*B/4)
# end hit beat 55: final E over big C chord, bell roll, soft sleigh tail, fade
add(boom(.8),55*B); chord('C',55*B,.35,3.4); add(glock(E+12,3.2,1.0),55*B); add(glock(C5+12,3.2,.6),55*B); add(bass(36,2.6,.9),55*B)
add(shake_roll(1.0,.15),55*B)
for k in range(8): add(jingle(.14*(1-k/8)),(56+k*0.5)*B)
add(glock(G+12,2.0,.35),57*B); add(glock(C5+24,2.0,.3),58*B)

# ---- ad 02 additions: gift-box landings and lid pops
def pop(g=0.7):   # cork-style pop: fast pitch-drop sine + click
    n=int(SR*.12); t=np.arange(n)/SR; f=900*np.exp(-t*40)+180
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*35); s[:200]+=hp(rng.standard_normal(200),0.5)*np.linspace(1,0,200)
    return g*s
for b in LANDS: add(boom(.45),b*B)
for b in POPS:
    t=b*B; add(pop(.8),t); add(boom(.5),t); add(shake_roll(0.3,.2),t)
    for j,m in enumerate([84,88,91,96]): add(glock(m,.7,.45-.06*j),t+j*0.045)
out=np.tanh(out*0.9); f=int(SR*.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
