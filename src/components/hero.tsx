import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './button';
import { Play, Apple } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="container mt-12 md:mt-32 text-center relative z-10">
      <h1 className="display-xl mb-8 max-w-5xl mx-auto font-extrabold tracking-tight" style={{ fontSize: 'clamp(48px, 8vw, 84px)', lineHeight: '1.1' }}>
        Discover the true potential of your <span className="silk-text">voice</span>.
      </h1>
      <p className="body-md text-secondary mb-12 max-w-2xl mx-auto text-lg md:text-xl">
        VOICEART uses studio-grade AI to analyze your vocal range, timbre, and stability in real-time. Know exactly where your voice sits and how to improve it.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link to="/demo">
          <Button variant="primary" className="w-full sm:w-auto px-8 py-4 text-base">
            TRY THE LIVE DEMO
          </Button>
        </Link>
        <div className="flex gap-4 justify-center">
          <Button variant="secondary" className="px-4 py-3">
            <Apple className="w-5 h-5" />
            <span className="sr-only">App Store</span>
          </Button>
          <Button variant="secondary" className="px-4 py-3">
            <Play className="w-5 h-5" />
            <span className="sr-only">Google Play</span>
          </Button>
        </div>
      </div>
    </section>
  );
};
