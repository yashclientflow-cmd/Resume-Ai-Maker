import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

interface HeroProps {
  scrollToForm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToForm }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 md:gap-3 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-xs md:text-sm font-semibold mb-8 shadow-sm">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                ATS Optimized
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Human Reviewed
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="flex items-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                Job-Ready
              </span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              ATS Bots Are <span className="text-red-600 bg-red-50 px-2 rounded-lg decoration-red-200 underline decoration-4 underline-offset-4 decoration-skip-ink">Rejecting</span> Your Resume.
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> HireProof AI</span> Gets You Interviews.
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
              Your resume isn’t bad. It’s <span className="text-slate-900 font-semibold">invisible</span> to hiring software. 
              We rebuild it so recruiters actually see you.
            </p>
            
            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={scrollToForm}
                className="group w-full sm:w-auto px-8 py-5 bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white text-lg md:text-xl font-bold rounded-xl shadow-xl shadow-blue-600/20 transition-all transform hover:scale-[1.02] hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                Build My Interview-Winning Resume
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro-trust */}
            <div className="mt-8 text-sm text-slate-400 font-medium">
              Trusted by job seekers from top companies
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] right-0 w-[40%] h-[40%] rounded-full bg-blue-50 blur-[100px] opacity-60"></div>
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-emerald-50 blur-[100px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>
    </section>
  );
};
