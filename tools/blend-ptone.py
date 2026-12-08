# BLEND (2026-12-08): used for the /p/ clip after the owner heard the first one as /t/ (tools/blend-audio.js SOUNDS.p)
# ptone.py in.wav out.wav fc asp_ms : a cut stop (cut.py output) with its high band rolled off above fc Hz (FFT, a smooth 12 dB/octave
# slope: a /p/ burst is low and flat, a /t/ burst is high) and its aspiration kept to asp_ms (0: as cut), then the same level and pads
# as cut.py (RMS -20 dBFS, peak at most -1 dBFS, 20 ms before, 250 ms after, 10 ms fade out)
import sys, wave, numpy as np
a=sys.argv; w=wave.open(a[1]); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float64)/32768
nz=np.nonzero(np.abs(x)>1e-3)[0]; x=x[nz[0]:nz[-1]+1].copy()
fc=float(a[3]); asp=int(a[4])
if asp: x=x[:int(asp*sr/1000)].copy()
if fc>0:
    n=len(x); N=1<<int(np.ceil(np.log2(n*2))); X=np.fft.rfft(x,N); f=np.fft.rfftfreq(N,1/sr)
    g=np.where(f<=fc,1.0,(fc/np.maximum(f,1))**2); x=np.fft.irfft(X*g,N)[:n]
k=int(.01*sr); x[-k:]*=np.linspace(1,0,k)
act=x[np.abs(x)>np.abs(x).max()*0.02]; rms=np.sqrt(np.mean(act**2)); x=x*min(10**(-20/20)/rms,10**(-1/20)/np.abs(x).max())
y=np.concatenate([np.zeros(int(.02*sr)),x,np.zeros(int(.25*sr))])
o=wave.open(a[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
