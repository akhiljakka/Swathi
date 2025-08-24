// app/projects/page.tsx
import { FolderOpen, Trophy, Calendar, Star } from 'lucide-react';
import config from '../../config.js';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Projects & Achievements</h1>
          <p className="text-xl text-gray-600">My notable accomplishments and key projects</p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {config.achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="ml-4 text-lg font-semibold text-gray-900">
                  {achievement}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Key Projects */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            <FolderOpen className="inline w-8 h-8 mr-2 text-blue-600" />
            Key Projects
          </h2>
          
          <div className="space-y-12">
            {config.projects.map((project, idx) => (
              <div key={idx} className="border-l-4 pl-6" style={{ borderColor: project.borderColor }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>

                {project.period && (
                  <div className="flex items-center text-gray-600 mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{project.period}</span>
                  </div>
                )}

                <p className="text-gray-700 mb-4">{project.description}</p>

                {project.monetization && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Monetization:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {project.monetization.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.addOns && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Add-ons:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {project.addOns.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
}
