import React from 'react';
import { Bot, FileCheck, UserCheck, Sparkles } from 'lucide-react';

export const Solution: React.FC = () => {
  const features = [
    {
      icon: <Bot className="w-6 h-6 text-green-600" />,
      title: "AI Rewrite",
      desc: "Our AI analyzes job descriptions to rewrite your summary and bullets."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-green-600" />,
      title: "Keyword Injection",
      desc: "We strategically place high-value keywords that ATS bots scan for."
    },
    {
      icon: <FileCheck className="w-6 h-6 text-green-600" />,
      title: "ATS Formatting",
      desc: "Clean, parser-friendly layout that guarantees 100% readability."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-green-600" />,
      title: "Human Review",
      desc: "A real expert reviews every resume to ensure it makes sense to humans too."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How We Fix It</h2>
          <p className="text-lg text-gray-600">We bridge the gap between your skills and the interview call.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
