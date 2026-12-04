# Ad 04 'The Receipt' (Holiday Edition): original upbeat arrangement of "Deck the Halls"
# (traditional Welsh melody, public domain) in F major: bell + pluck lead, piano stabs, offbeat synth bass,
# four-on-the-floor kick, claps, sleigh bells, plus the thermal-printer layer (ticks, paper chunks, tear rip).
# 120 BPM, beat n = frame 15n at 30 fps. Length = TOTAL/30 s.
# Hit map (frames): intro words 0/15/30, big hit 45, dish cards land 60/195/330/465 (beats 4/13/22/31),
# dish exits 171/306/441/576 (whoosh), TOTAL hit 615 (b41), riser 645-675, tear/drop 675 (b45),
# end card 690 (b46), stamp + final chord 750 (b50).
import numpy as np, wave, sys
SR=44100; B=0.5; TOTAL=780; N=int(SR*TOTAL/30); out=np.zeros(N); rng=np.random.default_rng(1225)
F=1/30
def add(sig,t,g=1.0):
    i=int(round(t*SR)); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
mf=lambda m: 440*2**((m-69)/12)
def env(n,a=0.002,d=0.2):
    t=np.arange(n)/SR; e=np.exp(-t/d); k=int(a*SR)
    if k: e[:k]*=np.linspace(0,1,k)
    return e
def partials(freq,dur,parts,attack=0.002):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    for ratio,amp,dec in parts:
        if freq*ratio<SR/2.2: s+=amp*np.sin(2*np.pi*freq*ratio*t)*np.exp(-t/dec)
    k=int(attack*SR); s[:k]*=np.linspace(0,1,k); return s
def bell(m,dur=1.0,g=1.0): return g*partials(mf(m),dur,[(1,1,.7),(2.0,.4,.3),(3.01,.2,.15),(4.2,.12,.08),(5.4,.08,.05)])
def pluck(m,dur=0.5,g=1.0):   # bright plucked lead (Karplus-ish via decaying harmonics)
    return g*partials(mf(m),dur,[(1,1,.35),(2,.6,.2),(3,.4,.12),(4,.25,.08),(5,.15,.05),(6,.1,.04)],0.001)
def piano(m,dur=0.5,g=1.0): return g*partials(mf(m),dur,[(1,1,.5),(2,.5,.3),(3,.25,.18),(4,.12,.1)],0.003)
def hp(x,a=0.95): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def noise(n): return rng.standard_normal(n)
def kick(g=1.0):
    t=np.arange(int(SR*.4))/SR; f=45+110*np.exp(-t*30); return g*np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7))
def clap(g=1.0):
    n=int(SR*.25); x=hp(noise(n),0.6)*env(n,0.001,0.06)
    for o in (0.01,0.02): x[int(o*SR):]+=0.6*hp(noise(n-int(o*SR)),0.6)*env(n-int(o*SR),0.001,0.02)
    return g*x*0.5
def boom(g=1.0): t=np.arange(int(SR*1.3))/SR; f=38+80*np.exp(-t*8); return g*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.3))
def crash(g=1.0): n=int(SR*2); return g*hp(noise(n),0.9)*env(n,0.001,0.6)*0.35
def jingle(g=0.25):
    n=int(SR*0.18); t=np.arange(n)/SR; s=0.4*hp(noise(n),0.97)*np.exp(-t/0.03)
    for _ in range(6):
        fq=rng.uniform(4500,9000); d=int(rng.uniform(0,0.03)*SR)
        p=np.sin(2*np.pi*fq*t)*np.exp(-t/0.05); s[d:]+=0.25*p[:n-d]
    return g*s
def shake_roll(d,g=0.2):
    s=np.zeros(int(SR*d)+int(SR*.2)); K=int(d/0.04)
    for k in range(K): p=jingle(g*(0.4+0.6*k/max(1,K))); i=int(k*0.04*SR); s[i:i+len(p)]+=p[:len(s)-i]
    return s
def riser(d,g=0.5):
    n=int(SR*d); t=np.arange(n)/SR; x=hp(noise(n),0.9)*(t/d)**2*0.5
    f=200+1800*(t/d)**2; x+=0.15*np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d); return g*x
def whoosh(d=0.3,g=0.35):
    n=int(SR*d); t=np.arange(n)/SR; x=hp(noise(n),0.8)*np.sin(np.pi*t/d)**2; return g*x
def sbass(m,d,g=1.0):
    n=int(SR*d); t=np.arange(n)/SR; fr=mf(m); s=2*((t*fr)%1)-1; s=0.6*s+0.8*np.sin(2*np.pi*fr*t)
    return g*np.tanh(1.5*s)*env(n,0.004,0.16)

CH={'F':[65,69,72],'Bb':[65,70,74],'C7':[64,67,70,72],'C':[64,67,72],'Dm':[65,69,74],'Am':[64,69,72],'Gm':[67,70,74]}
ROOT={'F':41,'Bb':46,'C7':48,'C':48,'Dm':50,'Am':45,'Gm':43}
def stab(name,t,g=0.18,dur=0.35):
    for k,m in enumerate(CH[name]): add(piano(m,dur,g),t+k*0.006)

# ---- intro: word hits on beats 0,1,2 ("Deck the halls" fragment C Bb A), big F hit on beat 3
for b,(m,c) in enumerate([(72,'F'),(70,'C7'),(69,'F')]):
    add(kick(.9),b*B); add(bell(m+12,1.0,.8),b*B); add(pluck(m,0.6,.6),b*B); stab(c,b*B,.26,.5); add(jingle(.45),b*B)
add(boom(1.0),3*B); add(crash(1.0),3*B); stab('F',3*B,.34,1.2); add(bell(77+12,1.4,.8),3*B); add(bell(77,1.4,.6),3*B); add(shake_roll(0.5,.22),3*B)

# ---- melody: Deck the Halls, verse lines 1, 3, 4 (beats 4-51). (midi, beats)
L1=[(72,1.5),(70,.5),(69,1),(67,1), (65,1),(67,1),(69,1),(65,1), (67,.5),(69,.5),(70,.5),(67,.5),(69,1.5),(67,.5), (65,1),(64,1),(65,2)]
L3=[(67,1.5),(69,.5),(70,1),(67,1), (69,1.5),(70,.5),(72,1),(67,1), (69,.5),(71,.5),(72,1),(74,.5),(76,.5),(77,1), (76,1),(74,1),(72,2)]
L4=[(72,1.5),(70,.5),(69,1),(67,1), (65,1),(67,1),(69,1),(65,1), (74,.5),(74,.5),(74,.5),(74,.5),(72,1.5),(70,.5), (69,1),(67,1),(65,2)]
HARM=['F','F','F','F','C7','F','C7','F',   'C7','C7','F','C','Am','Bb','C','C',   'F','F','F','F','Bb','F','C7','F']  # per half-bar
t=4*B
for line in (L1,L3,L4):
    for m,d in line:
        add(pluck(m,d*B+.25,.55),t); add(bell(m+12,max(.7,d*B+.3),.45),t)
        t+=d*B
def harm(b): return HARM[(b-4)//2]
# ---- groove beats 4-44 + end section
for b in range(4,52):
    tt=b*B; h=harm(b)
    if b in (43,44): continue                         # riser gap before the tear
    if b>=46 and b not in (46,48,50): continue        # end card: sparse hits only
    add(kick(.95 if b<46 else .8),tt)
    if b%2==1 and b<46: add(clap(.9),tt)
    if b<46:
        add(sbass(ROOT[h],B*0.45,.5),tt+B/2)           # offbeat bass
        stab(h,tt+B/2,.12,.3)                          # offbeat piano "skank"
        add(jingle(.24),tt); add(jingle(.17),tt+B/2)   # sleigh bells on 8ths
        if b>=13: add(jingle(.11),tt+B/4); add(jingle(.11),tt+3*B/4)   # 16ths once the dishes roll
# dish card hits (beats 4,13,22,31) + exit whooshes
for f0 in (60,195,330,465):
    add(boom(.85),f0*F); add(crash(.8),f0*F); add(shake_roll(.4,.18),f0*F)
    add(whoosh(.3,.4),(f0+111)*F)
# TOTAL hit beat 41
add(boom(1.0),615*F); add(crash(.9),615*F); stab('F',615*F,.3,1.0); add(bell(89,1.2,.6),615*F)
# riser into the tear (beats 43-44) + drop beat 45
add(riser(2*B,.9),645*F); add(shake_roll(2*B,.2),645*F)
add(boom(1.2),675*F); add(crash(1.0),675*F)
# end card in (beat 46) and stamp / final chord (beat 50)
add(boom(.7),690*F); add(crash(.6),690*F)
add(boom(.9),750*F); add(crash(.7),750*F); stab('F',750*F,.3,1.0); add(sbass(41,1.0,.6),750*F)
for m in (77,81,84): add(bell(m+12,1.0,.35),750*F)
add(shake_roll(.8,.15),750*F)

# ---- receipt printer layer (kept from the original cut, retimed) ----
def tick():
    n=int(SR*0.018); x=hp(noise(n),0.97)*env(n,0.0003,0.004)
    t=np.arange(n)/SR; x+=0.5*np.sin(2*np.pi*3200*t)*env(n,0.0003,0.003); return x*0.5
def chunk():
    n=int(SR*0.09); t=np.arange(n)/SR; x=hp(noise(n),0.8)*env(n,0.001,0.02)*0.6
    x+=0.7*np.sin(2*np.pi*(900-500*t/0.09)*t)*env(n,0.001,0.03); return x*0.6
def rip():
    n=int(SR*0.45); t=np.arange(n)/SR; x=hp(noise(n),0.7)
    am=0.6+0.4*np.sign(np.sin(2*np.pi*(90-60*t/0.45)*t)); return x*am*env(n,0.002,0.12)*0.9
wins=[(2,45),(45,60),(180,195),(315,330),(450,465),(585,615),(618,645)]   # same windows as reel.html WINS
for a,b in wins:
    k=0
    while a+k*3.75<b-0.5:
        add(tick(),(a+k*3.75)*F,0.5); k+=1
for f in (60,195,330,465,615): add(chunk(),f*F,0.8)
add(rip(),675*F-0.04,1.0)

# ---- master: similar loudness to the other ads, 0.5 s fade
out=np.tanh(out*0.75); fd=int(SR*.5); out[-fd:]*=np.linspace(1,0,fd); out/=np.max(np.abs(out))*1.06
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
