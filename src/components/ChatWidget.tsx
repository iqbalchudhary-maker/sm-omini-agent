"use client";
import React from 'react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatProps {
  data: any;
}

export default function ChatWidget({ data }: ChatProps) {
  const [isOpen, setIsOpen] = React.useState(true);
  const report = data?.report || {};

  // Professional Formatted Message Logic
  const agentMessage = report.chat_message || "";

  // Function to format the plain text into numbered bold points
  const formatMessage = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.trim() === "") return <br key={index} />;
      return (
        <p key={index} className="mb-2">
          {line.split('**').map((part, i) => (
            i % 2 === 1 ? <strong key={i} className="font-bold text-blue-700">{part}</strong> : part
          ))}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          // Size fixed to avoid covering the whole screen
          className="w-[350px] md:w-[400px] max-h-[600px] bg-white shadow-2xl rounded-2xl border border-blue-100 overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-4 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse border border-white"></div>
              <div className="flex flex-col">
                <span className="font-bold tracking-wide text-sm leading-none">SM-OmniAgent</span>
                <span className="text-[10px] text-blue-100 opacity-90 uppercase font-bold mt-1">AI Business Auditor</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-lg p-1.5 transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Chat Body - Scrollable and Size Limited */}
          <div className="p-4 overflow-y-auto bg-slate-50 custom-scrollbar" style={{ height: '350px' }}>
            <div className="flex gap-2">
               <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 shadow-sm">
                 SM
               </div>
               <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none text-[13px] leading-relaxed shadow-sm text-slate-800">
                {/* Intro Line */}
                <p className="font-bold text-blue-800 mb-3 border-b pb-2">Analysis Complete ✅</p>
                
                {/* AI Points with Formatting */}
                <div className="space-y-1">
                   {formatMessage(agentMessage)}
                </div>
               </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-4 bg-white border-t border-slate-100 flex flex-col gap-2">
            <a 
              href="https://wa.me/923010637955"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95 group"
            >
              <MessageCircle size={18} className="group-hover:rotate-12 transition-transform" /> 
              Consult with CEO
            </a>
            
            <div className="flex justify-between items-center px-1">
                <a href="https://www.smtechaisolutions.com" target="_blank" className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 font-bold">
                   Our Expertise <ExternalLink size={10} />
                </a>
                <p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                  SM TECH AI SOLUTIONS
                </p>
            </div>
          </div>
        </motion.div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-700 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-3 border-2 border-white"
        >
          <div className="relative">
            <MessageCircle size={24} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-ping"></span>
          </div>
          <span className="font-bold pr-2">Check Audit Report</span>
        </button>
      )}
    </div>
  );
}