import React, { useState, useRef } from 'react';
import { Sun, Moon, Waves, Mic, ChevronDown, ChevronUp, Play } from 'lucide-react';

const Confetti = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
      {Array.from({ length: 70 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-6 opacity-90 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `fall ${2 + Math.random() * 3}s linear forwards`,
            animationDelay: `${Math.random() * 0.5}s`,
            backgroundColor: ['#FF007F', '#A855F7', '#3B82F6', '#FBBF24', '#10B981'][Math.floor(Math.random() * 5)]
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(110vh) rotate(720deg);
          }
        }
      `}</style>
    </div>
  );
};

export const DemoPage: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [status, setStatus] = useState<'IDLE' | 'RECORDING' | 'FINISHED'>('IDLE');
  const [frequency, setFrequency] = useState<number>(0);
  const [category, setCategory] = useState<string>('');
  const [showDetails, setShowDetails] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const [audioData, setAudioData] = useState<Uint8Array>(new Uint8Array(20));

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const playTadaSound = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playNote = (freq: number, startTime: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    const now = ctx.currentTime;
    playNote(261.63, now, 0.4); // C4
    playNote(329.63, now + 0.1, 0.4); // E4
    playNote(392.00, now + 0.2, 0.6); // G4
    playNote(523.25, now + 0.3, 1.5); // C5
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      setStatus('RECORDING');
      setShowDetails(false);
      
      const updateData = () => {
        if (!analyserRef.current) return;
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        setAudioData(new Uint8Array(dataArray.slice(0, 20)));
        
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setFrequency(Math.floor(80 + avg * 2));
        
        animationRef.current = requestAnimationFrame(updateData);
      };
      
      updateData();

      // Stop after 30 seconds
      timeoutRef.current = window.setTimeout(() => stopRecording(), 30000);

    } catch (err) {
      console.error("Mic access denied or error:", err);
      // Fallback if no mic
      setStatus('RECORDING');
      setShowDetails(false);
      let ticks = 0;
      const fallbackInterval = setInterval(() => {
        setFrequency(Math.floor(100 + Math.random() * 150));
        setAudioData(new Uint8Array(Array.from({length: 20}, () => Math.random() * 200)));
        ticks++;
        if (ticks >= 300) { // 30 seconds (100ms * 300)
          clearInterval(fallbackInterval);
          stopRecording();
        }
      }, 100);
      timeoutRef.current = window.setTimeout(() => {
        clearInterval(fallbackInterval);
      }, 30000);
    }
  };

  const stopRecording = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    if (audioContextRef.current) audioContextRef.current.close();
    
    setStatus('FINISHED');
    setFrequency(110);
    setCategory(Math.random() > 0.5 ? 'BARITONE' : 'ALTO');
    playTadaSound();
  };

  const reset = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus('IDLE');
    setShowDetails(false);
  };

  return (
    <div className={`${theme} min-h-screen font-sans overflow-hidden transition-colors duration-500`}>
      {status === 'FINISHED' && <Confetti />}
      
      {/* Background Container */}
      <div className="relative min-h-screen bg-slate-50 dark:bg-[#0A0A0C] text-slate-800 dark:text-slate-200 transition-colors duration-500 flex flex-col items-center p-6 sm:p-12 overflow-hidden z-0">
        
        {/* Dynamic Ambient Background Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#FF007F]/20 dark:bg-[#FF007F]/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] animate-pulse pointer-events-none -z-10"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[150px] pointer-events-none -z-10"></div>

        {/* Header */}
        <header className="w-full max-w-5xl flex justify-between items-center mb-12 sm:mb-20 z-10 relative">
          <div className="text-2xl font-black tracking-widest uppercase text-slate-900 dark:text-white flex items-center gap-2">
            <Waves className="w-8 h-8 text-[#FF007F]" />
            VOICE<span className="text-[#FF007F]">ART</span>
          </div>
          <button 
            onClick={toggleTheme}
            className="p-3 rounded-2xl bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-all border border-slate-200/50 dark:border-white/10 shadow-sm backdrop-blur-md hover:scale-105"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-slate-900" />}
          </button>
        </header>

        {/* Main Content Area */}
        <div className="w-full max-w-2xl flex flex-col items-center justify-center flex-1 text-center z-10 relative">
          <h2 className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-12 text-slate-500 dark:text-zinc-400">
            Analyze your vocal range
          </h2>

          <div className="min-h-[200px] w-full flex flex-col items-center justify-center relative">
            
            {status === 'IDLE' && (
              <div className="flex items-center gap-6 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400">
                  <Mic className="w-8 h-8" />
                </div>
                <button 
                  onClick={startRecording}
                  className="w-16 h-16 rounded-full flex items-center justify-center bg-[#FF007F] text-white hover:bg-[#e60073] shadow-[0_0_20px_rgba(255,0,127,0.4)] hover:shadow-[0_0_30px_rgba(255,0,127,0.6)] transition-all hover:scale-105"
                >
                  <Play className="w-8 h-8 ml-1 fill-current" />
                </button>
              </div>
            )}

            {status === 'RECORDING' && (
              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
                <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                  {/* Glowing/Pulsating Circle Ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-[#FF007F] animate-ping opacity-75"></div>
                  <div className="absolute inset-[-10px] rounded-full border border-[#FF007F]/50 animate-spin" style={{ animationDuration: '3s' }}></div>
                  <div className="absolute inset-[-20px] rounded-full border border-[#FF007F]/20 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                  
                  <div className="w-16 h-16 rounded-full bg-[#FF007F] flex items-center justify-center text-white z-10 shadow-[0_0_30px_rgba(255,0,127,0.5)]">
                    <Mic className="w-8 h-8 animate-pulse" />
                  </div>
                </div>
                <div className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF007F] animate-pulse">
                  Analyzing Voice...
                </div>
                <div className="text-[10px] tracking-widest text-slate-500 dark:text-zinc-400 mt-2">
                  Please sing for 30 seconds
                </div>
              </div>
            )}

            {status === 'FINISHED' && (
               <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700">
                 <div className="text-[10px] tracking-[0.4em] font-bold uppercase mb-4 text-slate-400 dark:text-zinc-500">Classification</div>
                 <div className="text-6xl sm:text-7xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-purple-500 tracking-widest drop-shadow-[0_0_30px_rgba(255,0,127,0.3)] hover:scale-105 transition-transform duration-500 cursor-default">
                   {category}
                 </div>
                 <button 
                   onClick={reset}
                   className="mt-12 text-xs font-bold tracking-widest uppercase border-b border-slate-300 dark:border-zinc-700 text-slate-500 hover:text-[#FF007F] hover:border-[#FF007F] transition-colors pb-1"
                 >
                   Analyze Again
                 </button>
               </div>
            )}
          </div>

          {/* Details Toggle Area (Hidden by default) */}
          {(status === 'RECORDING' || status === 'FINISHED') && (
            <div className="w-full mt-12 flex flex-col items-center border-t border-slate-200/50 dark:border-white/10 pt-6">
              <button 
                onClick={() => setShowDetails(!showDetails)}
                className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-slate-400 hover:text-[#FF007F] transition-colors mb-6"
              >
                {showDetails ? 'Hide Details' : 'Show Details'}
                {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showDetails && (
                <div className="w-full animate-in fade-in slide-in-from-top-4 duration-300 flex flex-col items-center">
                  <div className="h-24 w-full flex items-end justify-center gap-1.5 sm:gap-2 mb-8">
                    {Array.from(audioData).map((val, i) => (
                      <div 
                        key={i}
                        className={`w-3 rounded-t-full transition-all duration-100 ${status === 'RECORDING' ? 'bg-gradient-to-t from-[#FF007F] to-purple-500 shadow-[0_0_15px_rgba(255,0,127,0.4)]' : 'bg-slate-300 dark:bg-zinc-800'}`}
                        style={{ height: status === 'RECORDING' ? `${Math.max(10, (val / 255) * 100)}%` : '10%' }}
                      />
                    ))}
                  </div>
                  {status === 'RECORDING' && (
                    <div className="flex flex-col items-center">
                      <div className="text-[#FF007F] font-mono text-3xl font-light tracking-tighter">{frequency} <span className="text-sm">Hz</span></div>
                      <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-slate-400 dark:text-zinc-500 mt-1">Live Frequency</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
