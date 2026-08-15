import { useState, useRef, useCallback } from 'react';
import { YIN } from 'pitchfinder';

export const usePitchDetection = (durationMs: number = 30000) => {
  const [status, setStatus] = useState<'IDLE' | 'RECORDING' | 'FINISHED'>('IDLE');
  const [liveHz, setLiveHz] = useState<number>(0);
  const [finalCategory, setFinalCategory] = useState<string>('');
  const [audioData, setAudioData] = useState<Uint8Array>(new Uint8Array(20));

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const pitchesRecordedRef = useRef<number[]>([]);
  const timeoutRef = useRef<number | null>(null);
  const animationRef = useRef<number | null>(null);

  const determineVoiceCategory = (averageHz: number) => {
    if (averageHz >= 82 && averageHz < 130) return 'BASS';
    if (averageHz >= 130 && averageHz < 174) return 'TENOR';
    if (averageHz >= 174 && averageHz < 261) return 'ALTO';
    if (averageHz >= 261 && averageHz <= 1046) return 'SOPRANO';
    return 'TENOR/ALTO MIX';f
     // Fallback for edge ranges
  };

  const stopAnalysis = useCallback(() => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
    }
    if (audioContextRef.current) {
      if (audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setStatus('FINISHED');

    const validPitches = pitchesRecordedRef.current;
    if (validPitches.length > 0) {
      const averageHz = validPitches.reduce((a, b) => a + b, 0) / validPitches.length;
      setFinalCategory(determineVoiceCategory(averageHz));
      setLiveHz(Math.round(averageHz)); // Set average as final liveHz for display
    } else {
      setFinalCategory('COULD NOT DETECT');
      setLiveHz(0);
    }
  }, []);

  const startAnalysis = async () => {
    try {
      setStatus('RECORDING');
      pitchesRecordedRef.current = [];
      setLiveHz(0);
      setFinalCategory('');
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;

      // Initialize the YIN detector with the actual sample rate
      const detectPitchYIN = YIN({ sampleRate: audioContext.sampleRate });

      const source = audioContext.createMediaStreamSource(stream);
      
      // Use analyser for the visualizer fallback
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;
      
      const processor = audioContext.createScriptProcessor(2048, 1, 1);
      processorRef.current = processor;

      source.connect(analyser);
      analyser.connect(processor);
      processor.connect(audioContext.destination);

      processor.onaudioprocess = (audioProcessingEvent) => {
        const inputBuffer = audioProcessingEvent.inputBuffer;
        const float32Data = inputBuffer.getChannelData(0);
        
        const pitch = detectPitchYIN(float32Data);

        if (pitch !== null && pitch > 50 && pitch < 1200) {
          const roundedPitch = Math.round(pitch);
          setLiveHz(roundedPitch);
          pitchesRecordedRef.current.push(roundedPitch);
        }
      };

      const updateVizData = () => {
        if (!analyserRef.current) return;
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        setAudioData(new Uint8Array(dataArray.slice(0, 20)));
        animationRef.current = requestAnimationFrame(updateVizData);
      };
      
      updateVizData();

      timeoutRef.current = window.setTimeout(() => {
        stopAnalysis();
      }, durationMs);

    } catch (err) {
      console.error("Microphone access denied or error:", err);
      setStatus('IDLE');
    }
  };

  const reset = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    setStatus('IDLE');
    setLiveHz(0);
    setFinalCategory('');
    setAudioData(new Uint8Array(20));
  }, []);

  return {
    status,
    liveHz,
    finalCategory,
    audioData,
    startAnalysis,
    stopAnalysis,
    reset
  };
};
