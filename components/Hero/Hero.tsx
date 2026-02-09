'use client';

import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 40,
    seconds: 35,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-gradient-to-br from-pink-50 via-blue-50 to-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Countdown Timer */}
          <div className="flex justify-center items-center space-x-2 mb-8">
            <div className="flex space-x-1 bg-white rounded-lg shadow-md px-3 py-2">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                  {String(timeLeft.days).padStart(2, '0')}
                </div>
                <div className="text-xs text-gray-500">Days</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-blue-600 px-1">:</div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-xs text-gray-500">Hrs</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-blue-600 px-1">:</div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-xs text-gray-500">Min</div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-blue-600 px-1">:</div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-xs text-gray-500">Sec</div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-gray-800">Google Workspace</span>
            <br />
            <span className="text-blue-600">किन केही Businesses efficiently</span>{' '}
            <span className="text-gray-800">सहयोग गर्छ रे</span>
            <br />
            <span className="text-gray-800">daily operations मा struggle गर्दैछन्?</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Reason you just haven't met the <span className="font-semibold">Master of hyper-efficient</span> without high tools.
          </p>

          {/* Discount Badges */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
            <div className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-6 py-3 rounded-full shadow-lg">
              <div className="text-sm">UPTO</div>
              <div className="text-3xl font-bold">20%</div>
              <div className="text-sm">Discount</div>
            </div>
            <div className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-6 py-3 rounded-full shadow-lg">
              <div className="text-sm">Only at</div>
              <div className="text-3xl font-bold">₹499</div>
            </div>
          </div>

          {/* CTA Text */}
          <p className="text-gray-700 mb-6 text-sm md:text-base">
            Everything Your Business Needs In Want Started. A complete Google
            <br className="hidden md:block" />
            Workspace subscription at the right fit for Nest Nepal
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105">
              Get Started
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-3 rounded-full font-semibold border-2 border-gray-300 shadow-md transition">
              Whatsapp
            </button>
          </div>

          {/* Video Placeholder */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-purple-100 border-4 border-purple-400 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <svg
                    className="w-8 h-8 text-purple-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
                <p className="text-gray-600 text-sm">Get a Free 15 Min Demo - See if it fits your business</p>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8">
            <p className="text-sm text-gray-600 mb-4">
              Trusted by 1,000+ Nepali businesses on their
              <br />
              growth journey. हामीसंगै जोडिन आउनुभएको छैन तर हुनुहोस्!
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 opacity-60">
              {/* Placeholder for company logos */}
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
              <div className="w-20 h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
