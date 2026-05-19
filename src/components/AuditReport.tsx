"use client";
import React from 'react';
import { 
  Layout, Search, Zap, Building2, Cpu, MapPin, Globe, 
  AlertTriangle, Target 
} from 'lucide-react';

interface ReportProps {
  data: any;
}

export default function AuditReport({ data }: ReportProps) {
  // --- EXPERT LOGIC: Har tarah ke data structure ko handle karne ke liye ---
  const report = data?.report || data; 
  
  // Agar bilkul data nahi hai to fallback UI
  if (!report || Object.keys(report).length < 2) {
    return (
      <div className="mt-12 p-10 border-2 border-dashed border-slate-200 rounded-3xl text-center bg-white shadow-sm">
        <p className="text-slate-400 animate-pulse font-sans font-medium">Initializing Neural Analysis Engine...</p>
      </div>
    );
  }

  const formatText = (text: any, isDark: boolean = false) => {
    if (!text) return "Data analysis pending...";
    const content = String(text);
    const withLines = content.replace(/(\d+[\.\-\)])/g, '\n$1');

    return withLines.split('\n').map((line, index) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={index} className="block mb-2 last:mb-0">
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={i} className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {part.replace(/\*\*/g, '')}
                </strong>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <div className="space-y-10 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 select-none max-w-7xl mx-auto px-4">
      
      {/* 1. STRATEGIC IDENTITY CARD (FIXED HEIGHT & AUTO-SCROLL REDESIGN) */}
      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-md border-2 border-slate-100 relative overflow-hidden group transition-all duration-500 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1 h-auto md:h-[240px] flex flex-col justify-between">
        <div className="relative z-10 w-full h-full flex flex-col justify-between">
          
          <div className="flex items-center gap-3 mb-4 text-blue-600 shrink-0">
            <Building2 size={28} className="animate-pulse text-blue-600" />
            <h2 className="text-2xl font-black uppercase tracking-[0.3em] font-sans bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Strategic Intelligence
            </h2>
          </div>

          {/* Grid View wrapper with restricted inner scrolling */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 flex-grow overflow-y-auto pr-2 custom-scrollbar items-start">
            <div className="space-y-1">
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Enterprise Name</p>
              <p className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {report.business_card?.name || "Target Entity Identified"}
              </p>
            </div>
            
            <div className="space-y-1 md:border-l border-slate-200 md:pl-8">
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Industry Niche</p>
              <div className="text-sm font-semibold text-blue-600 italic tracking-wide leading-relaxed">
                {formatText(report.business_card?.business_nature || "Global Enterprise")}
              </div>
            </div>

            <div className="space-y-1 md:border-l border-slate-200 md:pl-8">
              <div className="flex items-center gap-2 text-rose-500">
                <MapPin size={14} className="text-rose-500" />
                <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Global Footprint</p>
              </div>
              <p className="text-lg font-bold text-slate-800 tracking-tight">
                {report.business_card?.location || "Digital Presence"}
              </p>
            </div>
          </div>
        </div>
        <Globe size={200} className="absolute -top-10 -right-10 opacity-5 text-blue-600 group-hover:rotate-45 transition-transform duration-[3s] pointer-events-none" />
      </div>

      {/* CORE ANALYSIS GRID - FIXED HEIGHT EQUALIZATION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* 2. SEO - THE DIGITAL X-RAY */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 hover:border-emerald-500 hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group flex flex-col justify-between h-[580px]">
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 text-emerald-600 font-black uppercase tracking-widest text-sm">
                <Search size={24} />
                <h3>Search Performance</h3>
              </div>

              {/* Scrollable Content Container */}
              <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-[11px] text-emerald-300 leading-relaxed shadow-inner">
                  <p className="opacity-50 mb-1">// Metadata Analysis</p>
                  <div className="italic font-medium">
                    {report.seo_audit?.detected_tags || "Analysis in progress..."}
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Growth Keywords</p>
                  <div className="text-xs text-slate-700 font-semibold leading-relaxed border-l-4 border-emerald-500 pl-3">
                    {formatText(report.seo_audit?.suggested_tags)}
                  </div>
                </div>
              </div>
            </div>

            {/* Locked Bottom Element */}
            {report.seo_audit?.growth_forecast && (
              <div className="bg-emerald-600 p-4 rounded-2xl text-white shadow-md transform group-hover:scale-[1.01] transition-transform text-center border border-emerald-500 mt-4">
                <p className="text-[9px] font-black uppercase mb-1 opacity-90 tracking-widest border-b border-emerald-400/50 pb-1">Revenue Forecast</p>
                <p className="text-[11px] font-semibold italic leading-relaxed max-h-[60px] overflow-y-auto custom-scrollbar">
                  {report.seo_audit.growth_forecast}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 3. DESIGN - EXPERIENCE ARCHITECTURE */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 hover:border-orange-500 hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col justify-between h-[580px]">
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6 text-orange-600 font-black uppercase tracking-widest text-sm">
              <Layout size={24} />
              <h3>UI/UX Architecture</h3>
            </div>
            
            {/* Height-matched Scroll Container */}
            <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
              <div className="text-slate-800 text-xs leading-relaxed font-semibold bg-orange-50/50 p-5 rounded-2xl border border-orange-100 shadow-sm italic">
                {formatText(report.design_automation || report.design_audit)}
              </div>
            </div>
          </div>
        </div>

        {/* 4. AUTOMATION - AI SCALE LOGIC */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 hover:border-indigo-600 hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col justify-between h-[580px]">
          <div className="flex flex-col h-full justify-between">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-3 mb-6 text-indigo-600 font-black uppercase tracking-widest text-sm">
                <Cpu size={24} />
                <h3>AI Transformation</h3>
              </div>

              {/* Scroll Container for Internal Flows */}
              <div className="space-y-4 max-h-[340px] overflow-y-auto pr-2 custom-scrollbar flex-grow">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 group-hover:bg-white transition-colors">
                  <p className="text-[10px] font-black text-indigo-500 uppercase mb-1 tracking-widest italic">AI Maturity:</p>
                  <div className="text-[11px] text-slate-700 leading-relaxed font-bold italic">
                    {formatText(report.automation_exclusive?.status_check)}
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl shadow-xl border border-slate-800 transform group-hover:translate-x-1 transition-all duration-300">
                  <p className="text-[10px] font-black text-indigo-400 uppercase mb-2 tracking-[0.2em] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                    Deployment Package
                  </p>

                  <div className="text-[11px] text-slate-950 font-black leading-relaxed bg-white p-3 rounded-lg border border-slate-200 shadow-inner max-h-[160px] overflow-y-auto custom-scrollbar">
                    {(() => {
                      const getRawItems = (field: any): string[] => {
                        if (!field) return [];
                        if (Array.isArray(field)) return field.map(item => typeof item === 'string' ? item : JSON.stringify(item));
                        if (typeof field === 'string') {
                          if (field.trim().startsWith('[') && field.trim().endsWith(']')) {
                            try {
                              const parsed = JSON.parse(field);
                              if (Array.isArray(parsed)) return parsed.map(String);
                            } catch (e) { }
                          }
                          return [field];
                        }
                        if (typeof field === 'object') {
                          const val = field.summary || field.description || field.text || field.overview;
                          return val ? [val] : [JSON.stringify(field)];
                        }
                        return [String(field)];
                      };

                      const toolsItems = getRawItems(report.automation_exclusive?.required_tools);
                      const agentsItems = getRawItems(report.automation_exclusive?.required_agents);
                      const allItems = [...toolsItems, ...agentsItems];
                      const uniqueItems: string[] = [];

                      allItems.forEach(item => {
                        const trimmed = item.trim().replace(/^["'\[]+|["'\]]+$/g, '');
                        if (!trimmed) return;
                        const isDup = uniqueItems.some(existing => 
                          existing.toLowerCase().includes(trimmed.toLowerCase()) || 
                          trimmed.toLowerCase().includes(existing.toLowerCase())
                        );
                        if (!isDup) uniqueItems.push(trimmed);
                      });

                      if (uniqueItems.length === 0) {
                        return <p className="text-slate-500 italic font-medium text-[11px]">Systems analysis pending deployment pipeline activation...</p>;
                      }

                      return uniqueItems.map((item, index) => {
                        let processedItem = item;
                        const techKeywords = ['Next.js', 'React', 'LLMs', 'LangGraph', 'Inflight Entertainment Content Management System', 'AI-powered Customer Onboarding and Support Platform', 'Automated Reporting and Analytics Dashboard'];
                        
                        techKeywords.forEach(keyword => {
                          const regex = new RegExp(`(?<!\\*\\*)${keyword}(?!\\*\\*)`, 'g');
                          processedItem = processedItem.replace(regex, `**${keyword}**`);
                        });

                        const parts = processedItem.split(/(\*\*.*?\*\*)/g);

                        return (
                          <div key={index} className="mb-2 last:mb-0 pb-1.5 last:pb-0 last:border-none border-b border-slate-100 tracking-wide text-slate-800 font-medium text-[11.5px]">
                            <span className="inline-block text-indigo-600 mr-1.5 font-black">•</span>
                            {parts.map((part, i) => {
                              if (part.startsWith('**') && part.endsWith('**')) {
                                return (
                                  <strong key={i} className="font-black tracking-tight text-slate-950 block sm:inline mt-0.5 sm:mt-0 text-[12px]">
                                    {part.replace(/\*\*/g, '')}
                                  </strong>
                                );
                              }
                              return part;
                            })}
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>
              </div>
            </div>

            {/* Locked Bottom ROI Tag */}
            <div className="bg-indigo-700 p-4 rounded-2xl text-white shadow-md relative overflow-hidden border border-indigo-600/50 mt-4">
              <div className="relative z-10 text-center">
                <p className="text-[9px] font-black uppercase opacity-80 mb-1 tracking-widest border-b border-indigo-400/30 pb-1">ROI Forecast</p>
                <div className="text-[11px] font-black italic tracking-tight leading-relaxed text-indigo-50 max-h-[55px] overflow-y-auto custom-scrollbar">
                  {formatText(report.automation_exclusive?.roi_forecast, true)}
                </div>
              </div>
              <Zap className="absolute -bottom-2 -right-2 opacity-10 rotate-12 scale-150 text-white" size={50} />
            </div>
          </div>
        </div>

        {/* 5. COMPETITOR & CONTEXTUAL OVERVIEW */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 hover:border-rose-600 hover:shadow-rose-500/10 hover:-translate-y-2 transition-all duration-500 lg:col-span-3 relative overflow-hidden group">
          <div className="flex items-center gap-3 mb-6 text-rose-600 font-black uppercase tracking-[0.2em] text-sm">
            <AlertTriangle size={24} className="animate-pulse" />
            <h3>Market Survival Intelligence</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-4">
              <div className="bg-slate-950 p-6 rounded-3xl border-t-4 border-slate-800 shadow-2xl transition-all duration-500 group-hover:shadow-rose-900/20 border-x border-b border-slate-800 h-[280px] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-rose-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Encrypted Spy Feed</span>
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed font-bold italic h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                    {formatText(report.competitor_spy, true)}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 h-[280px]">
              <div className="p-5 bg-rose-50 rounded-3xl border border-rose-100 shadow-sm transition-all duration-500 flex-grow overflow-y-auto custom-scrollbar">
                <h4 className="text-[10px] font-black text-rose-700 uppercase mb-2 flex items-center gap-2">
                  <Zap size={14} fill="currentColor" /> Strategic Vulnerability
                </h4>
                <p className="text-slate-900 text-xs font-black leading-relaxed">
                  {report.vulnerability_message || "Critical gaps detected in automated lead processing and real-time response architecture."}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 w-full shrink-0">
                <div className="flex justify-center w-full">
                  <span className="text-rose-600 font-black text-lg tracking-tighter underline decoration-rose-200 text-center block">
                    "Let's connect  for   more    information"
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Target size={280} className="absolute -bottom-20 -right-20 text-slate-100/40 group-hover:text-rose-50 group-hover:scale-110 transition-all duration-1000 rotate-12 pointer-events-none" />
        </div>

      </div>

      {/* Embedded Global CSS Tooltips for Scrollbars styling */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}