import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const ATSExplanation: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-500/20 text-yellow-500 mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">It’s Not You. It’s The ATS.</h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
            “90% of companies use software that <span className="text-white font-bold border-b-2 border-yellow-500">rejects resumes</span> before humans ever see them.”
          </p>
          <div className="mt-10 p-6 bg-gray-800 rounded-xl border border-gray-700">
            <p className="text-gray-400">
              If your resume isn't formatted for Applicant Tracking Systems (ATS), you are invisible. No matter how skilled you are.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
