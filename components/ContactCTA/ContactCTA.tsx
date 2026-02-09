'use client';

import React from 'react';

const ContactCTA: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Column - Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex space-x-2 mb-6">
                {/* Google Workspace Icons */}
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📧</span>
                </div>
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">💾</span>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📊</span>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📹</span>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📝</span>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📄</span>
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Prefer to talk to sales directly?
              </h2>
              <p className="text-gray-600 mb-6">
                साँग company का unique requirements discuss गरेर effective solution र
                <br className="hidden md:block" />
                efficient collaboration maximize गर्ने?
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Schedule a WhatsApp
                </button>
                <div className="flex items-center">
                  <span className="text-gray-700 font-medium">
                    Call: +977-9851337277
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 p-8 flex items-center justify-center relative overflow-hidden">
              <div className="relative z-10">
                {/* Placeholder for sales person image */}
                <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <div className="text-6xl mb-2">👋</div>
                    <p className="text-sm font-medium text-gray-700">Sales Team</p>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-green-200 rounded-full opacity-50 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
