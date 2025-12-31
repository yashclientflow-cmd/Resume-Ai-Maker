import React, { useState } from 'react';
import axios from 'axios';

interface ResumeFormProps {
  onSuccess: () => void;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    location: '',
    targetRole: '',
    jobDescription: '',
    linkedin: '',
    experience: '',
    skills: '',
    degree: '',
    institution: '',
    certifications: ''
  });
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Construct payload exactly as requested
      const payload = {
        name: formData.fullName,
        email: formData.email,
        whatsapp: formData.whatsapp,
        role: formData.targetRole,
        location: formData.location,
        linkedin: formData.linkedin,
        experience: formData.experience, // Note: File upload would typically need a separate handling mechanism (e.g. FormData object) but we are following the JSON structure request.
        skills: formData.skills,
        education: `${formData.degree} at ${formData.institution}`,
        jobDescription: formData.jobDescription,
        certifications: formData.certifications,
        hasFile: !!file,
        fileName: file ? file.name : ''
      };

      await axios.post('https://yashufo.app.n8n.cloud/webhook/resume-intake', payload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      onSuccess();
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your information. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="resume-form" className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Build Your ATS Resume</h2>
            <p className="text-gray-600">Fill in the details below to generate your interview-ready resume.</p>
          </div>

          <form onSubmit={handleSubmit}>
            
            {/* SECTION 1 — Personal Details */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">1</span> Personal Details
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Current Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="City, Country"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 2 — Job Targeting */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">2</span> Job Targeting
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Target Job Title</label>
                  <input
                    type="text"
                    name="targetRole"
                    value={formData.targetRole}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="e.g. Data Analyst"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Job Description</label>
                  <textarea
                    name="jobDescription"
                    value={formData.jobDescription}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Paste the job description you are applying for (Recommended)"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* SECTION 3 — Professional Profile */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">3</span> Professional Profile
              </h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">LinkedIn / Portfolio URL</label>
                <input
                  type="text"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
            </div>

            {/* SECTION 4 — Experience & Background */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">4</span> Experience & Background
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Experience / Work History</label>
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required={!file}
                    rows={6}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Paste your old resume content, internship details, projects, or describe your experience here..."
                  ></textarea>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Upload Existing Resume (Optional)</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <p className="text-xs text-gray-500 mt-2">If you have a resume file, upload it here. Otherwise, use the text box above.</p>
                </div>
              </div>
            </div>

            {/* SECTION 5 — Skills */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">5</span> Skills
              </h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Primary Skills</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. Excel, SQL, Python, SEO, Marketing"
                />
              </div>
            </div>

            {/* SECTION 6 — Education */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">6</span> Education
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Highest Degree</label>
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="e.g. B.Tech Computer Science"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Institution / College Name</label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="e.g. IIT Delhi"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 7 — Certifications */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">7</span> Certifications (Optional)
              </h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Certifications or Courses</label>
                <input
                  type="text"
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. AWS Certified Solutions Architect, Google Analytics"
                />
              </div>
            </div>

            {/* SUBMIT */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed text-lg"
              >
                {isSubmitting ? 'Generating...' : 'Generate My ATS Resume'}
              </button>
              <p className="text-center text-gray-500 text-sm mt-4">
                Secure. Your data is not shared.
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};
