

import React from 'react';

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: '499',
      originalPrice: '560',
      period: 'Per User/Month',
      description: 'Turbo-charge with Paid',
      features: {
        storage: [
          { icon: '📧', name: 'Gmail', value: 'Gmail Powered business mail' }
        ],
        communication: [
          { icon: '💬', name: 'Chat', value: 'Secure Chats with Guest' },
          { icon: '📹', name: 'Meet', value: '100 Participant Video Call' }
        ],
        productivity: [
          { icon: '📝', name: 'Docs', value: '30 Hours Security with Cloud' },
          { icon: '📊', name: 'Sheets', value: 'Admin Security and Admin Control' }
        ],
        control: [
          { icon: '🛡️', name: 'Admin', value: 'Basic endpoint Admin Control' },
          { icon: '🔒', name: 'Vault', value: 'Data region for Google Drive' },
          { icon: '🌐', name: 'Sites', value: 'Shared Drives with Admin Control' },
          { icon: '📋', name: 'Forms', value: 'Website endpoint to Google Cloud' }
        ]
      },
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            के <span className="text-blue-400">Google Workspace तपाईंको</span>
            <br />
            business growth <span className="text-blue-400">को लागि best fit हो?</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Tailored Plans लगाएर Unique Challenges मा होप्नुभएको
            <br />
            Elevate Z Empower लाई
          </p>
          <div className="flex justify-center items-center space-x-3 mt-4">
            {/* Google Workspace Icons */}
            <div className="flex space-x-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-xl">📧</span>
              </div>
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-xl">💬</span>
              </div>
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-xl">📅</span>
              </div>
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-xl">📊</span>
              </div>
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-xl">🔒</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              {/* Left Column - Pricing */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Starter</h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-sm text-gray-400">Rs.</span>
                  <span className="text-5xl font-bold">499</span>
                  <span className="text-2xl text-gray-400 line-through ml-2">560</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">
                  Per User/Month
                  <br />
                  Turbo-charge with Paid
                </p>
                <button className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white py-3 rounded-lg font-semibold transition transform hover:scale-105">
                  Get Started
                </button>
              </div>

              {/* Right Column - Features */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-blue-400 mb-3">Storage</h4>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <span className="mr-2">📧</span>
                      <div>
                        <div className="font-medium">Gmail Powered business mail</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-400 mb-3">Communication</h4>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <span className="mr-2">💬</span>
                      <div className="text-sm">Secure Chats with Guest</div>
                    </div>
                    <div className="flex items-start">
                      <span className="mr-2">📹</span>
                      <div className="text-sm">100 Participant Video Call</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-400 mb-3">Productivity</h4>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <span className="mr-2">📝</span>
                      <div className="text-sm">30 Hours Security with Cloud</div>
                    </div>
                    <div className="flex items-start">
                      <span className="mr-2">📊</span>
                      <div className="text-sm">Admin Security and Admin Control</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-400 mb-3">Control</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center">
                      <span className="mr-2">🛡️</span>
                      <span>Basic Endpoint & More Control</span>
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">🔒</span>
                      <span>Third Party App Management</span>
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">🌐</span>
                      <span>Shared Drives with Admin</span>
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">📋</span>
                      <span>Add Ons</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl md:text-4xl font-bold mb-8">
            सबै Tools एउटै Platform मा
            <br />
            <span className="text-blue-400">Google Workspace</span>
          </h3>
          
         <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-800 rounded-xl p-6">
              <h4 className="font-bold text-xl mb-3">Shared, not siloed</h4>
              <p className="text-gray-400 text-sm">
                Do your best work faster with the Gmail-Drive, Realtime to your content, tools that are designed to real-time.
              </p>
            </div>
            <div className="bg-gray-800 rounded-xl p-6">
              <h4 className="font-bold text-xl mb-3">Tools built for the Cloud</h4>
              <p className="text-gray-400 text-sm">
                Collaborate on real-time. Internally and with third-parties knowing that your data is designed to do-to-date.
              </p>
            </div>
            <div className="bg-gray-800 rounded-xl p-6">
              <h4 className="font-bold text-xl mb-3">Enterprise-grade security</h4>
              <p className="text-gray-400 text-sm">
                Industry-leading Teams, Workflows to control and manage to compliance controls.
              </p>
            </div>
          </div>
          <br/>

         <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto mb-12">
            {[
              { icon: '📧', name: 'Gmail' },
              { icon: '💬', name: 'Chat' },
              { icon: '📅', name: 'Meet' },
              { icon: '📆', name: 'Calendar' },
              { icon: '💾', name: 'Drive' },
              { icon: '📝', name: 'Docs' },
              { icon: '📊', name: 'Sheets' },
              { icon: '📈', name: 'Slides' },
              { icon: '📋', name: 'Forms' },
              { icon: '🌐', name: 'Sites' },
              { icon: '📔', name: 'Keep' },
              { icon: '⏰', name: 'Tasks' }
            ].map((app, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition">
                <div className="text-3xl mb-2">{app.icon}</div>
                <div className="text-xs text-gray-300">{app.name}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button className="bg-white hover:bg-gray-100 text-gray-800 px-8 py-3 rounded-full font-semibold transition">
              See a question →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

