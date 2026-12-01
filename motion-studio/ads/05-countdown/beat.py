# Ad 05 "countdown": harder 120 BPM variant of kit/audio/beat.py (original melody, phrygian dominant).
# Beat n = frame 15n at 30 fps. Hit map (beats):
#   hook word stabs on half-beats 0..3.5, big hit 4 (GONE)
#   rank slams 5 (#4), 9 (#3), 13 (#2), riser 15-17, DROP 17 (#1)
#   finale stabs 22 (BEFORE), 22.5 (IT'S ALL), big hit 23 (OUT!!), end hit 25 (end card)
import numpy as np, wave, sys
SR=44100; BPM=120; B=60/BPM; DUR=15.0; N=int(SR*DUR)
out=np.zeros(N)
def add(sig,t,g=1.0):
    i=int(round(t*SR)); j=min(N,i+len(sig))
    if 0<=i<N: out[i:j]+=g*sig[:j-i]
def env(n,a=0.002,d=0.2):
    t=np.arange(n)/SR; e=np.exp(-t/d); k=int(a*SR)
    if k: e[:k]*=np.linspace(0,1,k)
    return e
rng=np.random.default_rng(5)
def noise(n): return rng.standard_normal(n)
def hp(x,a=0.85): y=np.copy(x); y[1:]=x[1:]-a*x[:-1]; return y
def kick(d=0.42,drive=4.0):
    t=np.arange(int(SR*d))/SR; f=48+160*np.exp(-t*38); ph=2*np.pi*np.cumsum(f)/SR
    click=hp(noise(len(t)),0.5)*np.exp(-t*400)*0.4
    return np.tanh(drive*np.sin(ph)*np.exp(-t*7.5))+click
def boom(d=1.6):
    t=np.arange(int(SR*d))/SR; f=34+120*np.exp(-t*9); return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.0))
def snare():
    n=int(SR*.28); t=np.arange(n)/SR
    body=np.sin(2*np.pi*190*t)*np.exp(-t*30)*0.6
    x=hp(noise(n),0.5)*env(n,0.001,0.09)+body
    return np.tanh(2*x)*0.55
def hat(open_=False): n=int(SR*(0.22 if open_ else .045)); return hp(noise(n),0.96)*env(n,0.0005,0.07 if open_ else 0.01)*0.33
def crash(): n=int(SR*2.2); return hp(noise(n),0.9)*env(n,0.001,0.7)*0.33
def impact():  # metallic broadcast "whoosh-hit"
    n=int(SR*0.9); t=np.arange(n)/SR
    sweep=hp(noise(n),0.7)*np.exp(-t*7)*0.5
    ring=(np.sin(2*np.pi*880*t)+0.6*np.sin(2*np.pi*1318*t))*np.exp(-t*9)*0.12
    return sweep+ring
def stab(freqs,d=0.35,g=0.12):
    n=int(SR*d); t=np.arange(n)/SR; s=np.zeros(n)
    for fq in freqs:
        for dt in (1.0,1.008,0.993): s+=2*((t*fq*dt)%1)-1
    return np.tanh(1.5*s/len(freqs))*env(n,0.002,0.12)*g
def tone(freq,d,dec=0.25,g=1):
    n=int(SR*d); t=np.arange(n)/SR
    s=2*((t*freq)%1)-1; s=s+0.5*(2*((t*freq*1.007)%1)-1)
    return g*np.tanh(1.8*s)*env(n,0.003,dec)
def riser(d):
    n=int(SR*d); t=np.arange(n)/SR; x=hp(noise(n),0.9)*(t/d)**2*0.55
    f=180+2400*(t/d)**2.2; x+=0.18*np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d); return x
def rev_cym(d=0.5):
    return crash()[:int(SR*d)][::-1]*1.4
A=55.0; note=lambda s: A*2**(s/12)
# --- HOOK: word stabs on half beats, building
for i,h in enumerate(np.arange(0,4,0.5)):
    t=h*B; add(kick(0.3,3),t,0.9); add(stab([note(24),note(25+ (i%2)*3)]),t,1.0)
    if i%2: add(snare(),t,0.6)
add(rev_cym(0.5),4*B-0.5)
add(boom(),4*B,1.0); add(crash(),4*B,1.0); add(impact(),4*B,0.9); add(stab([note(24),note(28),note(31)],0.6,0.16),4*B)
# --- COUNTDOWN groove beats 5..21
bass=[0,0,1,0, 0,0,4,3]
lead=[12,13,16,17,19,17,16,13]
for b in range(5,22):
    t=b*B
    if b in (15,16):   # riser bars: kick rolls double
        add(kick(),t,0.9); add(kick(0.25,3),t+B/2,0.7)
    else:
        add(kick(),t,1.0)
    if b%2==0: add(snare(),t,1.0)
    for k in range(4): add(hat(k==2), t+k*B/4, 1.0 if k%2 else 0.55)
    s=bass[b%8]; add(tone(note(s),B*0.45,0.12,0.36), t+B/2); add(tone(note(s),B*0.2,0.06,0.25), t+3*B/4)
    if b>=17: add(tone(note(lead[b%8]+12),B*0.45,0.12,0.09), t); add(tone(note(lead[(b+3)%8]+12),B*0.45,0.12,0.075), t+B/2)
for b in (5,9,13):
    add(boom(1.1),b*B,0.85); add(impact(),b*B,1.0); add(crash(),b*B,0.6); add(rev_cym(0.4),b*B-0.4,0.8)
add(riser(2*B),15*B,1.1)
add(boom(),17*B,1.25); add(crash(),17*B,1.1); add(impact(),17*B,1.1)
# --- FINALE
add(rev_cym(0.5),22*B-0.5,0.8)
for h in (22,22.5): add(kick(0.3,4),h*B,1.0); add(snare(),h*B,0.8); add(stab([note(24),note(28)],0.3,0.14),h*B)
add(boom(),23*B,1.2); add(crash(),23*B,1.0); add(impact(),23*B,1.0); add(stab([note(24),note(28),note(31)],0.6,0.16),23*B)
for b in (24,): add(kick(),b*B,0.9); add(hat(True),b*B+B/2,0.8)
add(boom(),25*B,1.0); add(crash(),25*B,0.8)
for s in (12,16,19,24): add(tone(note(s),4.0,1.4,0.05),25*B)
out=np.tanh(out*0.95); fade=int(SR*0.8); out[-fade:]*=np.linspace(1,0,fade)
out/=np.max(np.abs(out))*1.05
st=np.stack([out,out],1); st=(st*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
