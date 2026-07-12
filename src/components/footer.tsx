import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 mt-12 py-10 bg-surface-container-lowest">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-6 label-caps text-secondary">
        <div className="flex flex-col items-center md:items-start">
           <span className="font-bold tracking-widest text-on-surface mb-1">VOICEART</span>
           <span className="text-[10px]">AUDIO</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-primary transition-colors">PRIVACY</a>
          <a href="#" className="hover:text-primary transition-colors">TERMS</a>
          <a href="#" className="hover:text-primary transition-colors">CONTACT</a>
        </div>
        <div className="text-[10px] opacity-70">© 2024 VOICEART AUDIO. ALL RIGHTS RESERVED.</div>
      </div>
    </footer>
  );
};
