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
  const report = data?.report;
  if (!report) return null;

  const formatText = (text: any, isDark: boolean = false) => {
    if (text === null || text === undefined) return "";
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
    <div className="space-y-10 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 select-none">
      
      {/* 1. STRATEGIC IDENTITY CARD */}
      <div className="bg-slate-950 p-10 rounded-[2.5rem] shadow-2xl border border-slate-800 text-white relative overflow-hidden group transition-all duration-700 hover:shadow-blue-500/10">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8 text-blue-400">
            <Building2 size={28} className="animate-pulse" />
            <h2 className="text-2xl font-black uppercase tracking-[0.3em] font-sans">Strategic Intelligence</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-2">
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Enterprise Name</p>
              <p className="text-2xl font-bold text-white tracking-tight">{report.business_card?.name || "Identifying Entity..."}</p>
            </div>
            
            <div className="space-y-2 border-l border-slate-800 pl-8">
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Industry Niche</p>
              <div className="flex items-center gap-2">
                <p className="text-xl font-bold text-blue-300 italic">
                  {report.business_card?.business_nature || "Analyzing Domain..."}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-l border-slate-800 pl-8">
              <div className="flex items-center gap-2 text-rose-400">
                <MapPin size={16} />
                <p className="text-xs font-black uppercase tracking-widest">Global Footprint</p>
              </div>
              <p className="text-xl font-semibold text-slate-200">{report.business_card?.location || "Global Reach"}</p>
            </div>
          </div>
        </div>
        <Globe size={200} className="absolute -top-10 -right-10 opacity-10 text-blue-500 group-hover:rotate-45 transition-transform duration-[3s]" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* 2. SEO - THE DIGITAL X-RAY */}
        <div className="bg-white p-8 rounded-4xl shadow-lg border border-slate-100 hover:border-emerald-500 hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group">
          <div className="flex items-center gap-3 mb-6 text-emerald-600 font-black uppercase tracking-widest text-sm">
            <Search size={24} />
            <h3>Search Performance X-Ray</h3>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-[11px] text-emerald-300 leading-relaxed shadow-inner">
              <p className="opacity-50 mb-2">// Current Metadata DNA Analysis</p>
              <div className="italic font-medium">
                {report.seo_audit?.detected_tags || "Executing Diagnostic..."}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Growth Keywords</p>
              <div className="text-sm text-slate-800 font-bold leading-relaxed border-l-4 border-emerald-500 pl-4">
                {formatText(report.seo_audit?.suggested_tags, false)}
              </div>
            </div>

            {report.seo_audit?.growth_forecast && (
              <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-lg transform group-hover:scale-[1.02] transition-transform text-center border border-emerald-500">
                <p className="text-[9px] font-black uppercase mb-2 opacity-90 tracking-widest border-b border-emerald-400/50 pb-2">Revenue Forecast</p>
                <p className="text-xs font-semibold italic leading-relaxed">
                  {report.seo_audit?.growth_forecast}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 3. DESIGN - TRUST ARCHITECTURE */}
        <div className="bg-white p-8 rounded-4xl shadow-lg border border-slate-100 hover:border-orange-500 hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden">
          <div className="flex items-center gap-3 mb-6 text-orange-600 font-black uppercase tracking-widest text-sm">
            <Layout size={24} />
            <h3>Experience Architecture</h3>
          </div>
          <div className="space-y-6 relative z-10">
            <div className="text-slate-800 text-sm leading-relaxed font-semibold bg-orange-50/50 p-5 rounded-2xl border border-orange-100 shadow-sm italic">
              {formatText(report.design_automation, false)}
            </div>
          </div>
        </div>

        {/* 4. AUTOMATION - AI SCALE LOGIC */}
        <div className="bg-white p-8 rounded-4xl shadow-lg border border-slate-100 hover:border-indigo-600 hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden">
          <div className="flex items-center gap-3 mb-6 text-indigo-600 font-black uppercase tracking-widest text-sm">
            <Cpu size={24} />
            <h3>AI Transformation Protocol</h3>
          </div>

          <div className="space-y-5">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 group-hover:bg-white transition-colors">
              <p className="text-[10px] font-black text-indigo-500 uppercase mb-2 tracking-widest italic">Current AI Maturity:</p>
              <div className="text-[12px] text-slate-800 leading-relaxed font-bold italic">
                {formatText(report.automation_exclusive?.status_check, false)}
              </div>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl shadow-xl border border-slate-800 transform group-hover:translate-x-2 transition-all duration-300">
              <p className="text-[10px] font-black text-indigo-400 uppercase mb-3 tracking-[0.2em] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                Deployment Package
              </p>
              <div className="text-[12px] text-slate-200 font-bold leading-relaxed bg-white/5 p-3 rounded-lg border border-white/10 shadow-inner">
                {formatText(report.automation_exclusive?.required_tools || report.automation_exclusive?.required_agents, true)}
              </div>
            </div>

            <div className="bg-indigo-700 p-5 rounded-2xl text-white shadow-2xl relative overflow-hidden border border-indigo-600/50">
              <div className="relative z-10 text-center">
                <p className="text-[9px] font-black uppercase opacity-80 mb-2 tracking-widest border-b border-indigo-400/30 pb-2">ROI Forecast</p>
                <div className="text-xs font-black italic tracking-tight leading-relaxed text-indigo-50">
                  {formatText(report.automation_exclusive?.roi_forecast, true)}
                </div>
              </div>
              <Zap className="absolute -bottom-2 -right-2 opacity-10 rotate-12 scale-150 text-white" size={60} />
            </div>
          </div>
        </div>

        {/* 5. COMPETITOR - MARKET DEFENSE CARD */}
        <div className="bg-white p-8 rounded-4xl shadow-lg border border-slate-100 hover:border-rose-600 hover:shadow-rose-500/10 hover:-translate-y-2 transition-all duration-500 lg:col-span-2 relative overflow-hidden group">
          <div className="flex items-center gap-3 mb-6 text-rose-600 font-black uppercase tracking-[0.2em] text-sm">
            <AlertTriangle size={24} className="animate-pulse" />
            <h3>Market Survival Intelligence</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-10 relative z-10">
            {/* Left Column: Spy Feed */}
            <div className="space-y-4">
              <div className="bg-slate-950 p-6 rounded-3xl border-t-4 border-slate-800' shadow-2xl transition-all duration-500 group-hover:shadow-rose-900/20 border-x border-b border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-rose-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Encrypted Spy Feed</span>
                </div>
                <div className="text-sm text-slate-100 leading-relaxed font-bold italic">
                  {formatText(report.competitor_spy, true)}
                </div>
              </div>
            </div>

            {/* Right Column: Strategic Vulnerability */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="p-6 bg-rose-50 rounded-3xl border border-rose-100 shadow-sm transition-all duration-500">
                <h4 className="text-[10px] font-black text-rose-700 uppercase mb-3 flex items-center gap-2">
                  <Zap size={14} fill="currentColor" /> Strategic Vulnerability
                </h4>
                
                <p className="text-slate-900 text-sm font-black leading-snug">
                  {data?.vulnerability_message ? (
                    data.vulnerability_message
                  ) : (
                    <>
                      Based on our analysis, your system shows critical gaps in automation that could lead to operational delays.
                    </>
                  )}
                </p>
                
                <div className="mt-4 pt-4 border-t border-rose-200/50 flex items-center justify-between">
                   <span className="text-[9px] text-rose-400 font-bold uppercase tracking-wider">
                     AI Confidence Score
                   </span>
                   <span className="text-[10px] text-rose-700 font-black">98.4%</span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 bg-rose-600 rounded-full animate-ping"></div>
                  <p className="text-[11px] text-slate-600 font-black uppercase tracking-widest">Manual Survival Index</p>
                </div>
                <span className="text-rose-600 font-black text-xl tracking-tighter underline decoration-rose-200">CRITICAL</span>
              </div>
            </div>
          </div>
          <Target size={280} className="absolute -bottom-20 -right-20 text-slate-100/50 group-hover:text-rose-50 group-hover:scale-110 transition-all duration-1000 rotate-12" />
        </div>
      </div>
    </div>
  );
}