import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-4 text-lg font-semibold text-white">HireProof AI</p>
        <p className="text-sm mb-8">Helping job seekers get hired since 2023.</p>
        <div className="flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Contact Support</a>
        </div>
        <p className="mt-8 text-xs text-gray-600">© {new Date().getFullYear()} HireProof AI. All rights reserved.</p>
      </div>
    </footer>
  );
};
