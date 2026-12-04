# Holiday soundtrack for 01-group-chat: original arrangement of "We Wish You a Merry Christmas"
# (traditional English carol, public domain), in G, 3/4 at 120 BPM: celesta/glock lead doubled on piano,
# sleigh bells on 8ths, a light pop kit (kick/clap/hats) and bass. Hits land on the reel's cut points.
# 1 beat = 0.5 s = 15 frames. Length = TOTAL/30 s (TOTAL = 780 frames -> 26 s).
# Usage: python3 music.py music.wav
import numpy as np, wave, sys
TOTAL=780; SR=44100; B=0.5; N=int(SR*TOTAL/30); out=np.zeros(N); rng=np.random.default_rng(1225)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
mf=lambda m: 440*2**((m-69)/12)
def partials(freq,dur,parts,attack=0.002):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    for ratio,amp,dec in parts:
        if freq*ratio<SR/2.2: s+=amp*np.sin(2*np.pi*freq*ratio*t)*np.exp(-t/dec)
    k=int(attack*SR); s[:k]*=np.linspace(0,1,k); return s
def celesta(m,dur=1.0,g=1.0): return g*partials(mf(m),dur,[(1,1,.7),(2,.45,.3),(3.98,.18,.1),(6.2,.06,.05)])
def glock(m,dur=1.0,g=1.0): return g*partials(mf(m),dur,[(1,1,.9),(2.76,.35,.25),(5.4,.15,.08)])
def piano(m,dur=0.9,g=1.0): return g*partials(mf(m),dur,[(1,1,.6),(2,.5,.35),(3,.25,.2),(4,.12,.12),(5,.06,.08)],0.003)
def bass(m,dur=0.45,g=1.0): return g*np.tanh(1.4*partials(mf(m),dur,[(1,1,.4),(2,.4,.18),(3,.12,.08)],0.004))
def hp(x,a=0.95): y=x.copy(); y[1:]=x[1:]-a*x[:-1]; return y
def jingle(g=0.25):
    n=int(SR*0.18); t=np.arange(n)/SR; s=0.4*hp(rng.standard_normal(n),0.97)*np.exp(-t/0.03)
    for _ in range(6):
        f=rng.uniform(4500,9000); d=int(rng.uniform(0,0.03)*SR)
        p=np.sin(2*np.pi*f*t)*np.exp(-t/0.05); s[d:]+=0.25*p[:n-d]
    return g*s
def kick(g=0.6): t=np.arange(int(SR*.3))/SR; f=50+80*np.exp(-t*28); return g*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def clap(g=0.3):
    n=int(SR*.25); t=np.arange(n)/SR; e=np.exp(-t/0.06)
    for d in (0.0,0.01,0.02): k=int(d*SR); e[k:]+=0.6*np.exp(-np.arange(n-k)/SR/0.006)
    return g*hp(rng.standard_normal(n),0.5)*e*0.6
def hat(g=0.08): n=int(SR*.05); t=np.arange(n)/SR; return g*hp(rng.standard_normal(n),0.99)*np.exp(-t/0.012)
def crash(g=0.25): n=int(SR*1.4); t=np.arange(n)/SR; return g*hp(rng.standard_normal(n),0.98)*np.exp(-t/0.4)
def boom(g=1.0): t=np.arange(int(SR*1.2))/SR; f=40+60*np.exp(-t*8); return g*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.5))
def shake_roll(d,g=0.2):
    s=np.zeros(int(SR*d)+int(SR*.2))
    for k in range(int(d/0.04)): p=jingle(g*(0.4+0.6*k/(d/0.04))); i=int(k*0.04*SR); s[i:i+len(p)]+=p[:len(s)-i]
    return s
def riser(d,g=0.4): n=int(SR*d); t=np.arange(n)/SR; return g*hp(rng.standard_normal(n),0.9)*(t/d)**2
CH={'G':[59,62,67],'C':[60,64,67],'D':[57,62,66],'A7':[57,61,64,67],'Em':[59,64,67],'Am':[57,60,64],'D7':[57,60,62,66]}
ROOT={'G':43,'C':36,'D':38,'A7':45,'Em':40,'Am':45,'D7':38}
def chord(name,t,g=0.2,dur=0.5):
    for k,m in enumerate(CH[name]): add(piano(m,dur,g),t+k*0.006)

# ---- melody (G major, 3/4). Pickup on beat 4 (Elena's hero bubble), bar 1 on beat 5 (first dish card).
D4,E4,Fs,G4,A4,B4,C5,D5=62,64,66,67,69,71,72,74
bars=[ [(G4,1),(G4,.5),(A4,.5),(G4,.5),(Fs,.5)], [(E4,1),(E4,1),(E4,1)],
       [(A4,1),(A4,.5),(B4,.5),(A4,.5),(G4,.5)], [(Fs,1),(D4,1),(D4,1)],
       [(B4,1),(B4,.5),(C5,.5),(B4,.5),(A4,.5)], [(G4,1),(E4,1),(D4,.5),(D4,.5)],
       [(E4,1),(A4,1),(Fs,1)],                    [(G4,2),(D4,1)],
       [(G4,1),(G4,1),(G4,1)],                    [(Fs,2),(Fs,1)],
       [(G4,1),(Fs,1),(E4,1)],                    [(D4,2),(A4,1)],
       [(B4,1),(A4,.5),(A4,.5),(G4,.5),(G4,.5)],  [(D5,1),(D4,1),(D4,.5),(D4,.5)],
       [(E4,1),(A4,1),(Fs,1)],                    [(G4,3)] ]
harm=['G','C','A7','D','Em','C',('Am','D7'),'G','G','D','A7','D','G','G',('C','D7'),'G']
BAR0=5  # bar n (0-based) starts at beat 5+3n; bar 13 (high D) = beat 44 = end card
def bar_t(n): return (BAR0+3*n)*B
add(celesta(D4+12,0.9,.8),4*B); add(piano(D4,0.8,.25),4*B)   # pickup "We"
for n,notes in enumerate(bars):
    t=bar_t(n); loud=1.15 if n>=13 else 1.0
    for m,d in notes:
        add(celesta(m+12,max(.8,d*B+.35),.75*loud),t); add(piano(m,d*B+.3,.28*loud),t)
        if n>=13: add(glock(m+24,.8,.3),t)
        t+=d*B
    # harmony, bass, kit
    h=harm[n]; hs=(h,h,h) if isinstance(h,str) else (h[0],h[0],h[1])
    for k in range(3):
        bt=bar_t(n)+k*B; c=hs[k]
        if n==15 and k>0: break
        add(bass(ROOT[c] if k==0 else ROOT[c]+7,0.42,.75),bt) if k!=1 else None
        if k>0: chord(c,bt,.15,.4)
        add(kick(.55 if k==0 else .3),bt) if k!=1 else None
        if k==1: add(clap(.32),bt)
        add(jingle(.2),bt); add(jingle(.14),bt+B/2); add(hat(),bt+B/2)
        if n>=13: add(jingle(.1),bt+B/4); add(jingle(.1),bt+3*B/4)

# ---- intro (beats 0-4): chat pops, "not pizza again" hit (beat 2), Elena typing, hero (beat 4)
for b,(c,top) in enumerate([('G',79),('C',81)]):
    add(celesta(top,0.8,.6),b*B); chord(c,b*B,.22,.5); add(jingle(.3),b*B); add(kick(.35),b*B)
add(boom(.8),2*B); chord('D',2*B,.3,.9); add(glock(86,1.0,.7),2*B); add(crash(.15),2*B)
add(shake_roll(1.0,.12),3*B)
add(boom(.5),4*B); chord('G',4*B,.25,.5)

# ---- hits on the cut points (frames 75, 195, 315, 435, 555 = beats 5, 13, 21, 29, 37)
for b in (5,13,21,29):
    add(boom(.75),b*B); add(crash(.16),b*B); add(glock(91,1.2,.45),b*B); add(shake_roll(.5,.14),b*B)
add(boom(1.0),37*B); add(crash(.22),37*B); add(glock(86,1.2,.6),37*B)       # SAY LESS
for b,g in ((42,.4),(42.53,.5),(43,.6),(43.47,.7)): add(boom(g),b*B)        # the shouts (630/638/645/652)
add(riser(4*B,.35),40*B); add(shake_roll(4*B,.15),40*B)
# drop beat 44 (end card, frame 660)
add(boom(1.1),44*B); add(crash(.3),44*B); chord('G',44*B,.35,1.2)
# CTA beat 45 / phone-number pulse beat 48
add(boom(.5),45*B); add(boom(.6),48*B); add(crash(.14),48*B)
# final chord beat 50 with bell roll, fade over last 0.5 s
add(boom(.8),50*B); chord('G',50*B,.35,1.2); add(bass(31,1.0,.8),50*B); add(glock(79,1.0,.6),50*B); add(shake_roll(.9,.14),50*B)

out=np.tanh(out*0.9); f=int(SR*.5); out[-f:]*=np.linspace(1,0,f); out/=np.max(np.abs(out))*1.08
st=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1] if len(sys.argv)>1 else 'music.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
