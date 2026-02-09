'use client';

import React from 'react';

const Solutions: React.FC = () => {
  const solutions = [
    {
      title: 'For enterprise',
      description: 'Secure collaboration tools for enterprise with advanced AI to enhance cycle, security levels to all other levels to AI charging.',
      icon: '🏢',
      features: ['Gmail', 'Drive', 'Meet', 'Security']
    },
    {
      title: 'For small business',
      description: 'Tools for small businesses. Get high-level tools with everyday tools like onboarding approaches to onboarding marketing.',
      icon: '💼',
      image: true
    },
    {
      title: 'For new business',
      description: 'Even tools to write for new businesses and startups - including business email startups, online file sharing and storage and more.',
      icon: '🚀',
      image: true
    }
  ];

  return (
    <section id="solutions" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Solutions for businesses,<br></br>

            <br/>
            <span className="text-blue-600">साना देखि  ठूला सबैका लागि</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            No matter the task, Google Workspace मा सबाईलै business
            <br className="hidden md:block" />
            को लागि needs छन्
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  {solution.features ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
                        <span className="text-xl">📧</span>
                      </div>
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow">
                        <span className="text-white text-xl">🛡️</span>
                      </div>
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
                        <span className="text-xl">💾</span>
                      </div>
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
                        <span className="text-xl">📹</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-5xl">{solution.icon}</div>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
              <p className="text-gray-600 text-sm mb-6">{solution.description}</p>

              {solution.image && (
                <div className="bg-gray-200 rounded-lg h-32 mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                    <span className="text-4xl">{solution.icon}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Brands Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Brands using Google Workspace to
            <br />
            succeed online, <span className="text-blue-600">कसरी??</span>
          </h2>
          <p className="text-gray-600 mb-8">
            कहाँबाट Teams ले Google Workspace को productivity
            <br className="hidden md:block" />
            सामानीमा हाम्रो समय बचत गर्दै
          </p>

          {/* Google Workspace Apps Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 max-w-4xl mx-auto mb-12">
            {[
              { icon: '📊', name: 'Sheets', color: 'bg-green-100' },
              { icon: '📝', name: 'Docs', color: 'bg-blue-100' },
              { icon: '📧', name: 'Gmail', color: 'bg-red-100' },
              { icon: '💾', name: 'Drive', color: 'bg-yellow-100' },
              { icon: '📅', name: 'Meet', color: 'bg-green-100' },
              { icon: '📈', name: 'Slides', color: 'bg-orange-100' },
              { icon: '📆', name: 'Calendar', color: 'bg-blue-100' },
              { icon: '📋', name: 'Forms', color: 'bg-purple-100' },
              { icon: '🌐', name: 'Sites', color: 'bg-red-100' }
            ].map((app, index) => (
              <div
                key={index}
                className={`${app.color} rounded-xl p-4 hover:scale-110 transition-transform cursor-pointer`}
              >
                <div className="text-3xl mb-1">{app.icon}</div>
                <div className="text-xs font-medium">{app.name}</div>
              </div>
            ))}
          </div>

          {/* Feature List */}
          <div className="bg-gray-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <ul className="space-y-3 text-left">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <span className="font-semibold">Your files, all in one place</span>
                  <p className="text-sm text-gray-600">
                    Search across Google Workspace Apps like Gmail, Microsoft Office files, and Gmail to real-time. Plus, add content to all of the hybrid
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <span className="font-semibold">Anywhere PDFs</span>
                  <p className="text-sm text-gray-600">All powered search</p>
                </div>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <span className="font-semibold">Activity view</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
