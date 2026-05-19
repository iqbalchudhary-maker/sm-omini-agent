"use client";
import React from 'react';
import { Phone, Activity, Languages, ExternalLink } from 'lucide-react';

interface NavbarProps {
  lang?: string;
  isTranslating?: boolean;
  onTranslateChange?: (targetLang: string) => void;
}

export default function Navbar({ 
  lang = 'en', 
  isTranslating = false, 
  onTranslateChange 
}: NavbarProps) {
  
  return (
    <nav className="flex justify-between items-center p-6 bg-[#0b202d] border-b border-sky-100/10 sticky top-0 z-50 gap-4">
      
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

      {/* CENTER: AGENT STATUS SECTION */}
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

      {/* RIGHT: ACTIONS & CONTROLS SECTION */}
      <div className="flex items-center gap-3 shrink-0 ml-auto md:ml-0">
        
        {/* VISIT MAIN PAGE LINK */}
        <a 
          href="https://www.smtechaisolutions.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 border border-sky-500/30 bg-sky-500/10 px-4 py-2 rounded-full text-xs font-bold text-sky-400 hover:bg-sky-500/20 hover:text-sky-300 transition-all active:scale-95"
        >
          <span>Visit our main page</span>
          <ExternalLink size={12} />
        </a>

        {/* TRANSLATION BUTTON / DROPDOWN CONTAINER */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-full px-3 py-2 shadow-xl backdrop-blur-md focus-within:border-sky-500/50 transition-all">
          <Languages size={14} className={`text-slate-400 ${isTranslating ? 'animate-spin text-sky-400' : ''}`} />
          <select
            value={lang}
            disabled={isTranslating}
            onChange={(e) => onTranslateChange && onTranslateChange(e.target.value)}
            className="bg-transparent text-slate-300 text-[11px] font-black tracking-wider uppercase outline-none border-none cursor-pointer pr-1 disabled:opacity-50 font-sans"
          >
            <option value="en" className="bg-slate-950 text-white">English (EN)</option>
            <option value="ur" className="bg-slate-950 text-white">Urdu (اردو)</option>
            <option value="ar" className="bg-slate-950 text-white">Arabic (العربية)</option>
            <option value="fr" className="bg-slate-950 text-white">French (FR)</option>
            <option value="ja" className="bg-slate-950 text-white">Japanese (日本語)</option>
            <option value="de" className="bg-slate-950 text-white">German (DE)</option>
            <option value="es" className="bg-slate-950 text-white">Spanish (ES)</option>
            <option value="zh" className="bg-slate-950 text-white">Chinese (中文)</option>
          </select>
        </div>

        {/* SUPPORT BUTTON */}
        <a 
          href={`https://wa.me/${process.env.NEXT_PUBLIC_CEO_PHONE}`}
          className="flex items-center gap-2 bg-sky-500 px-4 py-2 rounded-full text-xs font-bold text-white hover:bg-sky-600 shadow-lg shadow-sky-500/20 transition-all active:scale-95"
        >
          <Phone size={14} /> 
          <span>Support</span>
        </a>
      </div>
    </nav>
  );
}