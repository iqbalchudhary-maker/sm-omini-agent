import React from 'react';
import { Phone, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-[#0b202d] border-b border-sky-100/10 sticky top-0 z-50">
      
      {/* LEFT: LOGO SECTION */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
          <img 
            src="/logo.png" 
            alt="SM Tech Logo" 
            className="w-full h-full object-contain animate-[spin_10s_linear_infinite]" 
          />
        </div>
        <h2 className="text-xl font-black tracking-tighter uppercase shrink-0">
          <span className="text-slate-100 inline-block">SM</span>
          <span className="text-sky-500 inline-block ml-1">Technology</span>
        </h2>
      </div>

      {/* CENTER: AGENT STATUS SECTION (NEW) */}
      <div className="hidden md:flex items-center gap-3 px-4 py-1.5 bg-sky-500/5 border border-sky-500/20 rounded-full">
        {/* Pulsing Status Icon */}
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
        </div>
        
        {/* Agentic Sentence */}
        <p className="text-[10px] lg:text-xs font-bold tracking-widest uppercase italic text-sky-100/80">
          SM Omni Agent: <span className="text-sky-400">Active 24/7</span> • Processing Intelligence
        </p>
        
        <Activity size={12} className="text-sky-500/50 animate-pulse" />
      </div>

      {/* RIGHT: SUPPORT BUTTON */}
      <a 
        href={`https://wa.me/${process.env.NEXT_PUBLIC_CEO_PHONE}`}
        className="flex items-center gap-2 bg-sky-500 px-5 py-2.5 rounded-full text-sm font-bold text-white hover:bg-sky-600 shadow-lg shadow-sky-500/20 transition-all active:scale-95 shrink-0"
      >
        <Phone size={16} /> 
        <span>Support</span>
      </a>
    </nav>
  );
}