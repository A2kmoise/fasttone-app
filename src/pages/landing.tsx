import React from 'react';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 bg-[url('https://images.unsplash.com/photo-1598653222000-6b7b7a552625?q=80&w=2070&auto=format&fit=crop')] brightness-50 contrast-125"
      />
      {/* Cinematic Color Grading Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      <div className="absolute inset-0 z-0 bg-red-900/30 mix-blend-overlay" />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 md:px-12 md:py-12 max-w-[1800px] mx-auto">
        
        {/* Top Header */}
        <header className="flex justify-between items-center w-full text-xs font-semibold tracking-[0.15em] uppercase">
          <Link to="/" className="text-xl md:text-2xl font-black tracking-[0.2em] flex items-start gap-1">
            VOICEART<span className="text-[10px] leading-none mt-1">™</span>
          </Link>
          
          <nav className="hidden md:flex gap-10">
            <Link to="/process" className="hover:text-primary transition-colors">Process</Link>
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/work" className="hover:text-primary transition-colors">Work</Link>
            <Link to="/studio" className="hover:text-primary transition-colors">Studio</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </nav>
          <Menu className="w-6 h-6 md:hidden cursor-pointer hover:text-primary transition-colors" />
        </header>

        {/* Sub Header Indicators */}
        <div className="flex justify-between items-center w-full mt-16 text-[10px] md:text-xs font-medium tracking-widest text-gray-400 uppercase">
          <div className="w-1/3 text-left">Vocal Analysis</div>
          <div className="w-1/3 text-center border-t border-gray-600/30 pt-2 md:border-none md:pt-0">Est. 2026</div>
          <div className="w-1/3 text-right">Global / Digital</div>
        </div>

        {/* Massive Center Typography */}
        <div className="flex-1 flex items-center justify-center w-full my-12">
          <h1 className="font-black text-white text-center select-none text-[clamp(80px,20vw,320px)] leading-[0.8] tracking-[-0.04em] drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)] scale-y-95">
            voiceart
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-end w-full gap-12 mt-auto pb-4">
          <p className="max-w-md text-sm md:text-base text-gray-300 leading-relaxed font-light tracking-wide">
            Sonic architecture for the modern artist. We blend studio-grade AI with digital precision to craft voices that stand the test of time.
          </p>

          <Link to="/demo" className="group flex items-center gap-6 text-xs md:text-sm font-semibold tracking-[0.15em] uppercase hover:text-primary transition-colors">
            START PROJECT
            <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-primary bg-black/20 backdrop-blur-sm transition-all duration-300">
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 text-white group-hover:text-primary">
                <path d="M1 11L11 1M11 1H3.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/>
              </svg>
            </div>
          </Link>
        </div>

      </div>
    </div>
  );
};
