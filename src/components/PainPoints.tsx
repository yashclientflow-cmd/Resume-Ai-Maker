import React from 'react';
import { XCircle, Search, UserX, MailWarning } from 'lucide-react';

export const PainPoints: React.FC = () => {
  const pains = [
    {
      icon: <Search className="w-8 h-8 text-red-500" />,
      title: "Applying to 100+ jobs?",
      desc: "Spending hours filling applications every single day with zero results."
    },
    {
      icon: <MailWarning className="w-8 h-8 text-red-500" />,
      title: "Getting Zero Replies",
      desc: "Checking your email constantly only to find rejection letters or silence."
    },
    {
      icon: <UserX className="w-8 h-8 text-red-500" />,
      title: "Being Ghosted",
      desc: "Recruiters show interest and then disappear forever without feedback."
    },
    {
      icon: <XCircle className="w-8 h-8 text-red-500" />,
      title: "Feeling Invisible",
      desc: "Watching less qualified friends get jobs while you struggle."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Does this sound familiar?</h2>
          <p className="text-lg text-gray-600">The job market is tough, but your resume might be making it impossible.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {pains.map((pain, index) => (
            <div key={index} className="p-6 rounded-2xl bg-red-50 border border-red-100 hover:shadow-lg transition-shadow">
              <div className="mb-4 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mx-auto md:mx-0">
                {pain.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center md:text-left">{pain.title}</h3>
              <p className="text-gray-600 text-center md:text-left">{pain.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
