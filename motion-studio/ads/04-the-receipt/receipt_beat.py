# Ad 04 'The Receipt' variant of kit/audio/beat.py: adds thermal-printer ticks on 16ths during
# print windows, a paper 'chunk' on each line-item beat and a tear/rip at the drop (beat 23).
# 120 BPM, 15 s club-style beat with a Greek (phrygian dominant) hook. Beat n = frame 15n at 30 fps.
import numpy as np, wave, sys
SR=44100; BPM=120; B=60/BPM; DUR=15.0; N=int(SR*DUR)
out=np.zeros(N)
def add(sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); 
    if i<N: out[i:j]+=g*sig[:j-i]
def env(n,a=0.002,d=0.2):
    t=np.arange(n)/SR; e=np.exp(-t/d); k=int(a*SR); e[:k]*=np.linspace(0,1,k) if k else 1; return e
def kick(d=0.45):
    t=np.arange(int(SR*d))/SR; f=45+110*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/SR
    return np.tanh(2.5*np.sin(ph)*np.exp(-t*7))
def boom(): 
    t=np.arange(int(SR*1.4))/SR; f=38+80*np.exp(-t*8); return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2))
rng=np.random.default_rng(7)
def noise(n): return rng.standard_normal(n)
def hp(x,a=0.85): y=np.copy(x); y[1:]=x[1:]-a*x[:-1]; return y
def clap():
    n=int(SR*.25); x=hp(noise(n),0.6)*env(n,0.001,0.06); 
    for o in (0.01,0.02): x[int(o*SR):]+=0.6*hp(noise(n-int(o*SR)),0.6)*env(n-int(o*SR),0.001,0.02)
    return x*0.5
def hat(open_=False): n=int(SR*(0.25 if open_ else .05)); return hp(noise(n),0.95)*env(n,0.0005,0.08 if open_ else 0.012)*0.35
def crash(): n=int(SR*2); return hp(noise(n),0.9)*env(n,0.001,0.6)*0.35
def tone(freq,d,kind='saw',dec=0.25,g=1):
    n=int(SR*d); t=np.arange(n)/SR
    if kind=='saw': s=2*((t*freq)%1)-1; s=s+0.5*(2*((t*freq*1.007)%1)-1)
    else: s=np.sin(2*np.pi*freq*t)
    return g*s*env(n,0.004,dec)
def riser(d):
    n=int(SR*d); t=np.arange(n)/SR; x=hp(noise(n),0.9)*(t/d)**2*0.5
    f=200+1800*(t/d)**2; x+=0.15*np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d); return x
A=55.0; note=lambda s: A*2**(s/12)
# intro hits on words
for b in (0,1,2): add(kick(),b*B,1.0); add(hat(True),b*B,0.6)
add(boom(),3*B,1.0); add(crash(),3*B,1.0)
bass=[0,0,1,0, 0,0,4,3]           # A A Bb A | A A C# C  (phrygian dominant flavour)
lead=[12,13,16,17,19,17,16,13]     # A Bb C# D E D C# Bb
for b in range(4,30):
    t=b*B; drop = b>=23
    if b in (21,22): pass
    add(kick(),t,1.0 if b<27 else 0.8)
    if b%2==1: add(clap(),t,1.0)
    for k in range(4 if (b>=8 and b<27) else 2):
        add(hat(k==2 and b%2==0), t+k*B/ (4 if (b>=8 and b<27) else 2), 1.0 if k%2 else 0.6)
    if b<27 or b==27:
        s=bass[b%8]; add(tone(note(s),B*0.9,'saw',0.18,0.32), t+B/2)  # offbeat bass
    if (8<=b<21) or (23<=b<27):
        add(tone(note(lead[b%8]+12),B*0.45,'saw',0.12,0.09), t); add(tone(note(lead[(b+3)%8]+12),B*0.45,'saw',0.12,0.07), t+B/2)
add(riser(2*B),21*B,1.0)
add(boom(),23*B,1.2); add(crash(),23*B,1.0)
add(boom(),27*B,0.9); add(crash(),27*B,0.7)
# end chord
for s in (12,16,19,24): add(tone(note(s),2.5,'saw',1.0,0.05),27*B)

# ---- receipt printer layer ----
def tick():
    n=int(SR*0.018); x=hp(noise(n),0.97)*env(n,0.0003,0.004)
    t=np.arange(n)/SR; x+=0.5*np.sin(2*np.pi*3200*t)*env(n,0.0003,0.003); return x*0.5
def chunk():
    n=int(SR*0.09); t=np.arange(n)/SR; x=hp(noise(n),0.8)*env(n,0.001,0.02)*0.6
    x+=0.7*np.sin(2*np.pi*(900-500*t/0.09)*t)*env(n,0.001,0.03); return x*0.6
def rip():
    n=int(SR*0.45); t=np.arange(n)/SR; x=hp(noise(n),0.7)
    am=0.6+0.4*np.sign(np.sin(2*np.pi*(90-60*t/0.45)*t)); return x*am*env(n,0.002,0.12)*0.9
F=1/30
wins=[(2,45)]+[(15*(5+4*k)-15,15*(5+4*k)) for k in range(4)]+[(270,300),(303,330)]
for a,b in wins:
    k=0
    while a+k*3.75<b-0.5:
        add(tick(),(a+k*3.75)*F,0.55); k+=1
for b in (5,9,13,17,20): add(chunk(),b*B,0.8)
add(rip(),23*B-0.04,1.0)
# master
out=np.tanh(out*0.9); fade=int(SR*0.6); out[-fade:]*=np.linspace(1,0,fade)
out/=np.max(np.abs(out))*1.05
st=np.stack([out,out],1); st=(st*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
