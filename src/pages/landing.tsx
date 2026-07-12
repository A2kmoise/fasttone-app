import React from 'react';
import { Hero } from '../components/hero';
import { Footer } from '../components/footer';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container py-8 flex justify-between items-center w-full">
        <Link to="/" className="font-bold text-xl tracking-widest hover:text-primary transition-colors text-on-background decoration-transparent">
          VOICEART
        </Link>
        <Menu className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
      </header>
      
      <main className="flex-1 flex flex-col w-full relative z-10">
        <Hero />
        
        <section className="container mt-24 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <div className="w-4 h-4 bg-primary rounded-full animate-pulse"></div>
              </div>
              <h3 className="headline-lg text-xl mb-4">Real-Time Analysis</h3>
              <p className="body-md text-secondary">
                Instantly track your pitch, stability, and timbre as you sing. No delays, just pure data.
              </p>
            </div>
            
            <div className="glass-panel p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <div className="w-6 h-1 bg-primary rounded-full"></div>
              </div>
              <h3 className="headline-lg text-xl mb-4">Vocal Classification</h3>
              <p className="body-md text-secondary">
                Are you a Baritone, Tenor, or Soprano? Discover your exact vocal category and comfortable range.
              </p>
            </div>

            <div className="glass-panel p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <div className="w-4 h-6 border-2 border-primary rounded-full"></div>
              </div>
              <h3 className="headline-lg text-xl mb-4">Professional Insights</h3>
              <p className="body-md text-secondary">
                Get dynamic range dB scores and resonance mapping used by professional studio engineers.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
