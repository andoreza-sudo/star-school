# BLEND: the cutter tools/blend-audio.js describes (how each speech-sound clip was cut out of a text-to-speech recording). Kept for the record;
# the shipped clips are final and never re-made by a build. Needs python3 with numpy, and ffmpeg.
# cut.py in.wav out.wav method [n]  -- cut one speech sound out of a TTS recording (24 kHz mono 16-bit WAV)
#  whole      the voice, silence trimmed           head N   its first N ms         tail N   its last N ms
#  pre        start to just before voicing begins (a voiceless sound at the start of a word: p t k ch th f s sh h)
#  vowel      from the voicing onset to the energy drop of the closure (a vowel between voiceless sounds: h_t, p_t)
#  cons N     start to the vowel's loudness rise + N ms (b d g j w y at the start of a word)
#  coda       from the energy dip after the vowel's peak to the end (a voiced sound at the end of a word: m n ng l v z th)
# Then: fade in (2 ms for a stop burst, else 10 ms), 30 ms fade out, a vowel shorter than 230 ms stretched (pitch kept) to 230 ms,
# RMS of the sound -20 dBFS with the peak at most -1 dBFS, 20 ms of silence before and 40 ms after. Prints start and end in ms.
import sys, wave, numpy as np, subprocess, os, tempfile
def rd(p):
    w=wave.open(p); sr=w.getframerate(); ch=w.getnchannels(); b=w.readframes(w.getnframes())
    x=np.frombuffer(b,dtype=np.int16).astype(np.float64)/32768
    if ch>1: x=x.reshape(-1,ch).mean(1)
    return x,sr
def wr(p,y,sr):
    w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def yin(f,sr):
    W=len(f)//2; lo,hi=sr//450,sr//70
    d=np.array([np.sum((f[:W]-f[t:t+W])**2) for t in range(hi+1)])
    c=d[1:]*np.arange(1,hi+1)/np.maximum(np.cumsum(d[1:]),1e-12)
    return c[lo-1:hi].min()
def wsola(x,sr,out_len):
    # time-stretch (pitch kept): waveform-similarity overlap-add, 30 ms windows, 15 ms hop, +-8 ms search
    N=int(.03*sr); H=N//2; tol=int(.008*sr); w=np.hanning(N); a=len(x)/out_len
    x=np.concatenate([np.zeros(tol),x,np.zeros(N+tol)]); y=np.zeros(out_len+N); norm=np.zeros(out_len+N); prev=None; k=0
    while k*H<out_len:
        c=int(k*H*a)+tol
        if prev is None: d=0
        else:
            best=-1e9;d=0
            for o in range(-tol,tol+1,2):
                seg=x[c+o:c+o+N]; v=np.dot(seg[:H],prev)
                if v>best: best=v;d=o
        seg=x[c+d:c+d+N]; y[k*H:k*H+N]+=seg*w; norm[k*H:k*H+N]+=w; prev=x[c+d+H:c+d+H+H]; k+=1
    return (y/np.maximum(norm,1e-3))[:out_len]
def feats(x,sr):
    win=int(.04*sr); hop=int(.005*sr); F=[]; pk=max(1e-6,np.abs(x).max())
    for i in range(0,len(x)-win,hop):
        f=x[i:i+win]; f0=f-f.mean(); e=np.sqrt(np.mean(f0*f0)); db=20*np.log10(e/pk+1e-9)
        F.append((i+win//2,db,(yin(f0,sr) if db>-30 else 9)<0.35))
    return F,win
def cut(x,sr,m,n=0):
    F,win=feats(x,sr); ms=lambda s:int(s*sr/1000); mx=max(f[1] for f in F)
    act=[f for f in F if f[1]>-40]; s0=act[0][0]-win//2; s1=act[-1][0]+win//2
    R=[];st=None
    for k,f in enumerate(F+[(0,-99,False)]):
        if f[2] and st is None: st=k
        if not f[2] and st is not None:
            if k-st>=4: R.append((st,k))
            st=None
    if m=='whole': a0,a1=s0,s1
    elif m=='head': a0,a1=s0,s0+ms(n)
    elif m=='tail': a0,a1=s1-ms(n),s1
    elif m=='pre': a0=s0; a1=F[R[0][0]][0]-ms(10) if R else s1
    elif m=='vowel':
        st=R[0][0]; a0=F[st][0]; en=next((k for k in range(st,len(F)) if F[k][1]<mx-15),len(F)-1); a1=F[en][0]
    elif m=='cons':
        vs=R[0][0] if R else 0; a0=s0; a1=next(F[k][0] for k in range(vs,len(F)) if F[k][1]>mx-6)+ms(n)
    elif m=='upto':
        vs=R[0][0] if R else 0; rise=next(F[k][0] for k in range(vs,len(F)) if F[k][1]>mx-6); a1=rise-ms(10); a0=max(s0,a1-ms(n))
    elif m=='coda':
        kp=max(range(len(F)),key=lambda k:F[k][1]); a0=next(F[k][0] for k in range(kp,len(F)) if F[k][1]<mx-(n or 8)); a1=s1
    return max(0,a0-ms(4)),min(len(x),a1)
def main():
    a=sys.argv; x,sr=rd(a[1]); m=a[3]; n=float(a[4]) if len(a)>4 else 0; st=float(a[5]) if len(a)>5 else 0
    a0,a1=cut(x,sr,m,n); ms=lambda s:int(s*sr/1000)
    y=x[a0:a1].copy()
    if st and len(y)<ms(st):
        y=wsola(y,sr,ms(st))
    if m=='vowel' and len(y)<ms(230):
        y=wsola(y,sr,ms(230))
    fi=ms(2) if m in('pre','cons') else ms(10); fi=min(len(y)//4,fi); fo=min(len(y)//3,ms(30))
    y[:fi]*=np.linspace(0,1,fi); y[len(y)-fo:]*=np.linspace(1,0,fo)
    act=y[np.abs(y)>np.abs(y).max()*0.02]; rms=np.sqrt(np.mean(act**2)) if len(act) else 1
    g=min(10**(-20/20)/max(rms,1e-6), 10**(-1/20)/max(np.abs(y).max(),1e-6)); y=y*g
    wr(a[2],np.concatenate([np.zeros(ms(20)),y,np.zeros(ms(250))]),sr)
    print(round(a0*1000/sr),round(a1*1000/sr),round(len(y)*1000/sr))
main()
