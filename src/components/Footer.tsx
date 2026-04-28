"use client";
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MessageCircle, Globe, Users, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#122a58] border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-75 h-75 bg-green-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          
          {/* Column 1: Brand Identity */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-14 h-14 relative shrink-0 bg-white/5 border border-white/10 rounded-2xl p-2 shadow-2xl group-hover:scale-105 transition-all duration-500 group-hover:border-blue-500/50">
  <Image 
    src="/logo.png" 
    alt="SM Technology Logo" 
    fill 
    sizes="56px" // Ye line add karein (w-14 = 56px hota hai)
    className="object-contain p-1.5"
    priority
  />
</div>
               <div>
                 <h3 className="text-xl font-black tracking-tight text-white uppercase italic leading-none">SM Technology</h3>
                 <p className="text-[10px] text-blue-500 font-bold tracking-[0.3em] uppercase mt-1">AI Orchestrators</p>
               </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-medium max-w-xs">
              Engineering autonomous digital workforces and smart ecosystems for the next generation of global enterprises.
            </p>
            
            {/* Social Intelligence Links */}
            <div className="flex gap-3">
               {[
                 { icon: Globe, href: "https://web.facebook.com/smtechaisolutions" },
                 { icon: Users, href: "https://www.linkedin.com/company/113085902/" },
                 { icon: MessageCircle, href: "https://www.reddit.com/user/smtechaisolutions" }
               ].map((social, i) => (
                 <Link key={i} href={social.href} target="_blank" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-green-500 hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300">
                    <social.icon size={18} />
                 </Link>
               ))}
            </div>
          </div>

          {/* Column 2: Digital Hub */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-[0.2em] flex items-center gap-2">
              <span className="w-5 h-px bg-green-500"></span> Digital Hub
            </h4>
            <div className="space-y-4">
              <Link href="https://smtechaisolutions.com" target="_blank" className="group flex flex-col p-4 rounded-2xl bg-white/3 border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all">
                <span className="text-[10px] text-slate-500 uppercase font-bold mb-1 group-hover:text-blue-400">Official Website</span>
                <span className="text-sm text-slate-200 font-bold flex items-center justify-between">
                  smtechaisolutions.com
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                </span>
              </Link>
              <div className="text-[10px] text-slate-500 font-medium px-2 italic">
                Registered Partnership No. 2747 <br />
                Govt. of Punjab, Pakistan
              </div>
            </div>
          </div>

          {/* Column 3: Regional Presence */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-[0.2em] flex items-center gap-2">
              <span className="w-5 h-px bg-green-500"></span> Presence
            </h4>
            <div className="space-y-6 text-sm">
              <div className="group">
                <span className="text-green-500 font-black text-[10px] uppercase block mb-2 tracking-tighter">HQ / Lahore</span>
                <p className="text-slate-400 group-hover:text-slate-200 transition-colors">2nd Floor, Shoukat Plaza, Temple Road, Lahore.</p>
              </div>
              <div className="group border-t border-white/5 pt-4">
                <span className="text-green-500 font-black text-[10px] uppercase block mb-2 tracking-tighter">Regional / Chiniot</span>
                <p className="text-slate-400 group-hover:text-slate-200 transition-colors">1st Floor, USWA College, Chiniot, Punjab.</p>
              </div>
            </div>
          </div>

          {/* Column 4: Instant Support */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-[0.2em] flex items-center gap-2">
              <span className="w-5 h-px bg-green-500"></span> Support
            </h4>
            <div className="space-y-4">
                <Link 
                  href="https://wa.me/923010637955" 
                  target="_blank" 
                  className="relative overflow-hidden group flex items-center justify-center gap-3 w-full py-4 bg-green-500 text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-green-400 transition-all active:scale-95"
                >
                  <span className="absolute inset-0 bg-white/20 'group-hover:translate-x-full  transition-transform duration-700"></span>
                  <MessageCircle size={16} fill="black" />
                  WhatsApp
                </Link>
                
                <Link 
                  href="mailto:smtechsolutions@gmail.com" 
                  className="flex items-center gap-3 w-full py-4 px-4 bg-white/5 border border-white/10 text-slate-300 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all text-center justify-center"
                >
                  <Mail size={16} className="text-green-500" />
                  Email Agent
                </Link>
                <p className="text-[9px] text-center text-slate-600 uppercase font-bold tracking-widest">Available 24/7 for AI Consultation</p>
            </div>
          </div>

        </div>

        {/* Bottom Footer Section */}
        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center text-center">
            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">
              © 2026 SM Technology. All Rights Reserved.
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
}