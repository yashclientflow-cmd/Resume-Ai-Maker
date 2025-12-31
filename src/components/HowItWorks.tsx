import React from 'react';
import { FileText, CreditCard, Send } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <FileText className="w-8 h-8 text-white" />,
      title: "Step 1: Fill Form",
      desc: "Upload your old resume and tell us your target job role."
    },
    {
      icon: <CreditCard className="w-8 h-8 text-white" />,
      title: "Step 2: Pay ₹199",
      desc: "Secure payment via UPI or Card. 100% money-back guarantee."
    },
    {
      icon: <Send className="w-8 h-8 text-white" />,
      title: "Step 3: Receive",
      desc: "Get your polished, ATS-ready resume on WhatsApp & Email in 24h."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-10"></div>
              )}
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-6 shadow-lg">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
