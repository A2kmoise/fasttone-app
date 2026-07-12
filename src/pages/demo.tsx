import React, { useState, useEffect } from 'react';
import { Menu, Mic, Square, ArrowLeft } from 'lucide-react';
import { Waveform } from '../components/Waveform';
import { Button } from '../components/button';
import { Link } from 'react-router-dom';

export const DemoPage: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [frequency, setFrequency] = useState('0.0 Hz');

  // Simulate frequency changes during analysis
  useEffect(() => {
    let interval: number;
    if (isRecording) {
      interval = window.setInterval(() => {
        setFrequency((100 + Math.random() * 40).toFixed(1) + ' Hz');
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      setHasRecorded(true);
    } else {
      setIsRecording(true);
      setHasRecorded(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container py-8 flex justify-between items-center w-full">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-secondary hover:text-primary transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="font-bold text-xl tracking-widest">VOICEART</div>
        </div>
        <Menu className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
      </header>

      <main className="flex-1 flex flex-col w-full relative pt-12">
        <section className="container text-center mb-8">
          <h2 className="headline-lg mb-2">Live Analysis</h2>
          <p className="body-md text-secondary">
            Sing a continuous note for 3 seconds.
          </p>
        </section>

        <section className="w-full relative mt-8 mb-16 flex-1 flex flex-col justify-center">
          <div className="absolute top-0 left-0 w-full flex justify-center z-10 pointer-events-none transition-opacity duration-500" style={{ opacity: isRecording ? 1 : 0 }}>
             <div className="text-center">
                <div className="data-lg text-primary">{frequency}</div>
                <div className="label-caps text-secondary mt-2">CURRENT FREQUENCY</div>
             </div>
          </div>
          <Waveform isActive={isRecording} />
          
          <div className="flex justify-center mt-12 z-20">
            <Button 
              variant="primary" 
              className={`rounded-full w-20 h-20 shadow-2xl transition-all duration-300 ${isRecording ? 'active-pulse scale-110 bg-error' : ''}`}
              onClick={handleRecordToggle}
              style={{ backgroundColor: isRecording ? 'var(--error)' : 'var(--primary)' }}
            >
              {isRecording ? <Square fill="currentColor" className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </Button>
          </div>
          <div className="text-center mt-4 label-caps text-secondary">
            {isRecording ? 'TAP TO STOP' : 'TAP TO RECORD'}
          </div>
        </section>

        {/* Results Modal/Popup */}
        {hasRecorded && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 animate-fade-in">
            <div className="glass-panel p-8 md:p-12 max-w-lg w-full text-center relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
              
              <div className="label-caps mb-4 text-secondary">DETECTED CLASSIFICATION</div>
              <div className="display-xl text-primary mb-8 uppercase tracking-tight" style={{ fontSize: '48px', lineHeight: '1' }}>Baritone</div>
              
              <div className="flex w-full justify-around mb-8 border-t border-b border-white/5 py-4">
                 <div className="text-center">
                    <div className="headline-lg">E2 - G4</div>
                    <div className="label-caps text-secondary mt-1">ESTIMATED RANGE</div>
                 </div>
                 <div className="text-center">
                    <div className="headline-lg">88.5%</div>
                    <div className="label-caps text-secondary mt-1">STABILITY</div>
                 </div>
              </div>

              <div className="flex gap-2 flex-wrap justify-center mb-8">
                <span className="chip active">RESONANT</span>
                <span className="chip">STABLE</span>
                <span className="chip active">WARM PHRASE</span>
              </div>

              <Button variant="secondary" className="w-full" onClick={() => setHasRecorded(false)}>
                ANALYZE AGAIN
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
