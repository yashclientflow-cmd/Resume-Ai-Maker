import React from 'react';

export const SocialProof: React.FC = () => {
  const stats = [
    { value: "1,200+", label: "Resumes Created" },
    { value: "340+", label: "Interview Calls" },
    { value: "87%", label: "ATS Pass Rate" },
  ];

  return (
    <section className="py-8 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 gap-4 md:gap-12 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
