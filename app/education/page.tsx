// app/education/page.tsx
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import config from '../../config.js';

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Education</h1>
          <p className="text-xl text-gray-600">My academic background and qualifications</p>
        </div>

        {/* Two-column: Academic & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Academic Qualifications */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              <GraduationCap className="inline w-8 h-8 mr-2 text-blue-600" />
              Academic Qualifications
            </h2>
            <div className="space-y-6">
              {config.education.map((edu, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-6">
                  <div className="flex items-center mb-2">
                    <BookOpen className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
                  </div>
                  <p className="text-lg text-gray-700 mb-1">{edu.school}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{edu.year}</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Certifications */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              <Award className="inline w-8 h-8 mr-2 text-green-600" />
              Professional Certifications
            </h2>
            <ul className="space-y-4">
              {config.certifications.map((cert, idx) => (
                <li key={idx}>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-900 font-medium">{cert.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Optional educational philosophy */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">Educational Philosophy</h2>
          <p className="text-lg leading-relaxed">
            {config.educationalPhilosophy}
          </p>
        </div>
      </div>
    </div>
  );
}
