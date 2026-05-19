"use client";
import { useState } from "react";
import { Zap, Globe, Loader2, ShieldCheck, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar"; 
import AuditReport from "@/components/AuditReport";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // TRANSLATION & DATA STATES
  const [rawOriginalData, setRawOriginalData] = useState<any>(null); 
  const [data, setData] = useState<any>(null); 
  const [lang, setLang] = useState<string>("en");
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError("");
    setData(null);
    setRawOriginalData(null);
    setLang("en"); 

    let finalUrl = url.trim();
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = `https://${finalUrl}`;
    }

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: finalUrl }),
      });
      const result = await response.json();
      if (response.ok) {
        setRawOriginalData(result); 
        setData(result); 
      } else {
        setError(result.error || "Analysis failed. Please check the URL.");
      }
    } catch (err) {
      setError("Network error. SM-OmniAgent cannot reach the server.");
    } finally {
      setLoading(false);
    }
  };

  // GLOBAL PIPELINE: TRANSLATION LOGIC
  const handleGlobalTranslate = async (targetLang: string) => {
    if (!rawOriginalData) return;
    
    if (targetLang === "en") {
      setLang("en");
      setData(rawOriginalData);
      return;
    }

    setIsTranslating(true);
    setLang(targetLang);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          report: rawOriginalData, 
          targetLanguage: targetLang 
        }),
      });

      if (!response.ok) throw new Error("Translation system failed");
      
      const result = await response.json();
      if (result.report) {
        setData(result.report); 
      }
    } catch (err) {
      console.error("Translation engine error:", err);
      setError("Translation processing failed. Keeping original text.");
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* PERFECTLY PLUGGED ONCE WITH TRANSLATION CONTROLS */}
      <Navbar 
        lang={lang} 
        isTranslating={isTranslating} 
        onTranslateChange={handleGlobalTranslate} 
      />

      <main className="grow bg-[#fafafa] relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-125 bg-linear-to-r from-blue-50/50 to-transparent -z-10" />
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl -z-10 animate-pulse" />

        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-600 text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Next-Gen AI Audit Engine v1.0</span>
            </div>
            <h1 className="text-5xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Optimize Your <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 via-blue-600 to-indigo-600 animate-gradient-x">
                Digital Presence
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
              Enter your URL and let <span className="text-slate-900 font-bold">SM-OmniAgent</span> perform a high-speed
              technical audit, benchmarked against
              <span className="text-blue-600 font-semibold"> Current Marketing Trends.</span>
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto mb-20"
          >
            <form onSubmit={handleAnalyze} className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-500 to-indigo-500 rounded-[22px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-focus-within:opacity-50"></div>
              <div className="relative flex items-center bg-white border border-slate-200 p-2 rounded-[20px] shadow-2xl">
                <div className="pl-4 text-slate-400">
                  <Globe size={22} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Enter website URL..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-4 py-4 bg-transparent outline-none text-slate-800 font-medium placeholder:text-slate-300"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all active:scale-95 disabled:opacity-70 shadow-lg"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <>Scan Site <Zap size={18} fill="currentColor" /></>}
                </button>
              </div>
              {error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -bottom-8 left-4 text-red-500 text-sm font-semibold italic">
                  {error}
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Results & Analysis State */}
          <AnimatePresence>
            {data ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="relative"
              >
                {/* Full Analysis Status Tag */}
                <div className="flex flex-col items-center my-12 group">
                  <div className="h-16 w-0.5 bg-slate-200 relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-500 animate-[bounce_2s_infinite] opacity-50" />
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                    <div className="relative flex items-center gap-3 px-6 py-3 bg-white border border-slate-200 rounded-full shadow-xl">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.3em] leading-none mb-1">System Verified</span>
                        <span className="text-sm font-bold text-slate-800 tracking-tight">FULL ANALYSIS GENERATED</span>
                      </div>
                    </div>
                  </div>
                </div>

                <AuditReport data={data} />
                <ChatWidget data={data} />
              </motion.div>
            ) : (
              /* Intro Cards: Only shown when data is null */
              <motion.div
                key="intro-cards"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-7xl mx-auto px-4 py-10"
              >
                <div className="text-center mb-12 flex flex-col items-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50/50 border border-blue-100 rounded-full mb-4 shadow-sm group hover:border-blue-300 transition-colors duration-300">
                    <div className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                    </div>
                    <h3 className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em]">
                      SM Technology AI Engine
                    </h3>
                  </div>

                  <p className="text-slate-900 text-3xl font-extrabold tracking-tight italic">
                    Check what's <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">missing</span>
                  </p>
                  <div className="h-1 w-12 bg-blue-600 rounded-full mt-4 opacity-20" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Security Scan Card */}
                  <div className="group flex flex-col items-center text-center gap-6 p-8 rounded-4xl bg-white border-2 border-slate-100 shadow-sm hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-3 transition-all duration-500">
                    <div className="w-16 h-16 bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      <ShieldCheck size={32} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-xl">Security Scan</h4>
                    <p className="text-sm text-slate-500">Deep analysis of SSL and technical vulnerabilities.</p>
                  </div>

                  {/* Growth Tracking Card */}
                  <div className="group flex flex-col items-center text-center gap-6 p-8 rounded-4xl bg-white border-2 border-slate-100 shadow-sm hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-3 transition-all duration-500">
                    <div className="w-16 h-16 bg-linear-to-r from-indigo-50 to-purple-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                      <BarChart3 size={32} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-xl">Growth Tracking</h4>
                    <p className="text-sm text-slate-500">Competitive benchmarking against industry leaders.</p>
                  </div>

                  {/* Instant Insights Card */}
                  <div className="group flex flex-col items-center text-center gap-6 p-8 rounded-4xl bg-white border-2 border-slate-100 shadow-sm hover:border-sky-500/50 hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-3 transition-all duration-500">
                    <div className="w-16 h-16 bg-linear-to-r from-sky-50 to-blue-50 rounded-2xl flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-500">
                      <Zap size={32} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-xl">Instant Insights</h4>
                    <p className="text-sm text-slate-500">AI-powered suggestions using Groq-speed technology.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}