import React from 'react';
import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-[#0b202d] border-b border-sky-100 sticky top-0 z-50">
      <div className="flex items-center gap-3">
  {/* Actual Rotatable Logo */}
  <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
    <img 
      src="/logo.png" 
      alt="SM Tech Logo" 
      className="w-full h-full object-contain animate-[spin_10s_linear_infinite]" 
    />
  </div>
  
  {/* Text Section - Added flex-shrink-0 and explicit colors */}
  <h2 className="text-xl font-black tracking-tighter uppercase flex-shrink-0">
    <span className="text-slate-100 inline-block">SM</span>
    <span className="text-sky-500 inline-block ml-1">Technology</span>
  </h2>
</div>

      <a 
        href={`https://wa.me/${process.env.NEXT_PUBLIC_CEO_PHONE}`}
        className="flex items-center gap-2 bg-sky-500 px-5 py-2.5 rounded-full text-sm font-bold text-white hover:bg-sky-600 shadow-md shadow-sky-200 transition-all active:scale-95"
      >
        <Phone size={16} /> 
        <span>Support</span>
      </a>
    </nav>
  );
}