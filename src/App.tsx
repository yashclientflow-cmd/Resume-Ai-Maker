import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { PainPoints } from './components/PainPoints';
import { ATSExplanation } from './components/ATSExplanation';
import { Solution } from './components/Solution';
import { Demo } from './components/Demo';
import { HowItWorks } from './components/HowItWorks';
import { WhatYouGet } from './components/WhatYouGet';
import { ResumeForm } from './components/ResumeForm';
import { ThankYou } from './components/ThankYou';
import { Footer } from './components/Footer';
import { ShieldCheck } from 'lucide-react';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const scrollToForm = () => {
    const formElement = document.getElementById('resume-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return <ThankYou />;
  }

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 transition-all">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight text-gray-900 flex items-center gap-1">
            HireProof<span className="text-blue-600">AI</span>
          </div>
          <button 
            onClick={scrollToForm}
            className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main>
        <Hero scrollToForm={scrollToForm} />
        <SocialProof />
        <PainPoints />
        <ATSExplanation />
        <Solution />
        <Demo />
        <HowItWorks />
        <WhatYouGet />
        
        {/* Guarantee Section */}
        <section className="py-12 bg-white border-y border-gray-100">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full text-green-800 font-medium mb-4">
              <ShieldCheck className="w-5 h-5" />
              <span>100% Satisfaction Guarantee</span>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              If you’re not satisfied with your resume, we will revise it for free until you are happy. No questions asked.
            </p>
          </div>
        </section>

        <ResumeForm onSuccess={() => setIsSubmitted(true)} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
