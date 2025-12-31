import React from 'react';
import { Check } from 'lucide-react';

export const WhatYouGet: React.FC = () => {
  const benefits = [
    "ATS Optimized Resume",
    "Professional Formatting",
    "Keyword Optimization",
    "PDF + Editable Word File",
    "Unlimited Readability",
    "24 Hour Delivery"
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 bg-gray-900 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Everything you need to get hired</h3>
              <p className="text-gray-400 mb-8">Stop guessing and start applying with confidence. We handle the technical details so you can focus on the interview.</p>
              <div className="text-5xl font-bold text-green-400">₹199 <span className="text-lg text-gray-500 font-normal line-through">₹1,499</span></div>
              <p className="text-sm text-gray-500 mt-2">Limited time offer</p>
            </div>
            <div className="p-8 md:p-12">
              <h4 className="text-lg font-bold text-gray-900 mb-6 uppercase tracking-wider">What's Included:</h4>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
