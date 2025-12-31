import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, XCircle, CheckCircle2, AlertTriangle, ScanLine, FileCheck } from 'lucide-react';

export const Demo: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Difference is Clear</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See what happens when you switch to an ATS-optimized format.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 relative">
            
            {/* Left Side: ATS Bot View */}
            <motion.div 
              className="w-full max-w-md"
              whileHover={{ x: [0, -2, 2, -2, 2, 0], transition: { duration: 0.4 } }}
            >
              <div className="bg-red-50/50 rounded-2xl border border-red-100 p-1 shadow-sm overflow-hidden group">
                {/* Header */}
                <div className="bg-red-100/80 px-4 py-3 flex items-center justify-between rounded-t-xl border-b border-red-200">
                  <div className="flex items-center gap-2 text-red-800 font-bold text-sm tracking-wider uppercase">
                    <ScanLine className="w-4 h-4" />
                    ATS Bot View
                  </div>
                  <div className="px-2 py-0.5 bg-red-200 text-red-800 text-[10px] font-bold rounded uppercase tracking-wide">
                    System Reject
                  </div>
                </div>

                {/* Resume Content */}
                <div className="relative bg-white/50 p-6 md:p-8 min-h-[420px] flex flex-col items-center justify-center">
                  {/* Glitch Effect Overlay */}
                  <div className="absolute inset-0 bg-red-500/5 mix-blend-multiply pointer-events-none"></div>
                  
                  <div className="w-full space-y-4 opacity-40 blur-[1px] grayscale">
                    <div className="flex gap-4 mb-8">
                      <div className="w-20 h-20 bg-slate-300 rounded-full"></div>
                      <div className="flex-1 space-y-2 pt-2">
                        <div className="h-4 bg-slate-400 w-3/4 rounded"></div>
                        <div className="h-3 bg-slate-300 w-1/2 rounded"></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-32 bg-slate-200 rounded"></div>
                      <div className="h-32 bg-slate-200 rounded"></div>
                    </div>
                    
                    <div className="h-2 bg-slate-300 w-full rounded"></div>
                    <div className="h-2 bg-slate-300 w-full rounded"></div>
                    <div className="h-2 bg-slate-300 w-5/6 rounded"></div>
                  </div>

                  {/* Failure Badge Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-red-100 transform rotate-3 transition-transform group-hover:rotate-0 text-center max-w-[200px]">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 text-red-600">
                        <XCircle className="w-6 h-6" />
                      </div>
                      <div className="text-red-600 font-black text-xl uppercase tracking-widest mb-1 border-2 border-red-600 px-2 py-1 rounded inline-block">
                        Rejected
                      </div>
                      <div className="flex items-center justify-center gap-1 text-xs text-red-500 font-medium mt-2">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Parsing Error</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Caption */}
              <div className="mt-4 text-center">
                <p className="text-red-900/60 text-sm font-medium flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  Missing keywords
                  <span className="text-red-300">•</span>
                  Wrong structure
                  <span className="text-red-300">•</span>
                  Invisible
                </p>
              </div>
            </motion.div>

            {/* Transition Arrow */}
            <div className="hidden md:flex items-center justify-center relative z-10">
              <div className="w-12 h-12 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center text-slate-400">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            {/* Right Side: HireProof AI Version */}
            <motion.div 
              className="w-full max-w-md"
              whileHover={{ 
                y: -5,
                boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.15)"
              }}
            >
              <div className="bg-white rounded-2xl border border-emerald-100/50 p-1 shadow-xl shadow-emerald-900/5 overflow-hidden group relative">
                {/* Glow Effect */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                {/* Header */}
                <div className="bg-emerald-50/80 px-4 py-3 flex items-center justify-between rounded-t-xl border-b border-emerald-100">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm tracking-wider uppercase">
                    <FileCheck className="w-4 h-4" />
                    HireProof AI Version
                  </div>
                  <div className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wide flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live
                  </div>
                </div>

                {/* Resume Content */}
                <div className="relative bg-white p-6 md:p-8 min-h-[420px] flex flex-col">
                  {/* Structured Content */}
                  <div className="w-full space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                      <div className="h-6 bg-slate-800 w-2/3 rounded mb-2"></div>
                      <div className="flex gap-2">
                        <div className="h-3 bg-slate-100 w-1/4 rounded"></div>
                        <div className="h-3 bg-slate-100 w-1/4 rounded"></div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                        <div className="h-4 bg-slate-200 w-1/3 rounded"></div>
                      </div>
                      <div className="space-y-2 pl-3 border-l border-slate-50">
                        <div className="h-2.5 bg-slate-100 w-full rounded"></div>
                        <div className="h-2.5 bg-slate-100 w-11/12 rounded"></div>
                        <div className="h-2.5 bg-slate-100 w-full rounded"></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                        <div className="h-4 bg-slate-200 w-1/4 rounded"></div>
                      </div>
                      <div className="flex flex-wrap gap-2 pl-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="h-6 bg-slate-50 border border-slate-100 rounded px-2 w-16"></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Success Badge Overlay */}
                  <div className="absolute bottom-6 right-6 z-10">
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg shadow-emerald-600/20 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-bold text-sm tracking-wide">Interview-Ready</span>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Caption */}
              <div className="mt-4 text-center">
                <p className="text-emerald-800/70 text-sm font-medium flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Keyword optimized
                  <span className="text-emerald-300">•</span>
                  ATS compliant
                  <span className="text-emerald-300">•</span>
                  Readable
                </p>
              </div>
            </motion.div>

          </div>

          {/* Bottom Statement */}
          <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm md:text-base font-bold tracking-wide uppercase">
              Same person. Same experience. <span className="text-red-500 line-through decoration-2 decoration-red-200">One gets ignored.</span> <span className="text-emerald-600 border-b-2 border-emerald-200">One gets interviews.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
