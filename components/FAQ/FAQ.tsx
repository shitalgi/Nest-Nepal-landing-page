'use client';

import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Is Google Workspace compatible with my current email client?',
      answer: 'Yes, Google Workspace is compatible with most email clients through IMAP and POP protocols. You can access your Gmail through various email applications while still enjoying all the benefits of Google Workspace.'
    },
    {
      question: 'Can I transfer my current Google Workspace account to Nest Nepal?',
      answer: 'Absolutely! We provide a seamless migration process to transfer your existing Google Workspace account to Nest Nepal. Our team will guide you through every step to ensure a smooth transition with no data loss.'
    },
    {
      question: 'Are there any fees for transferring a domain to Nest Nepal?',
      answer: 'Domain transfer fees vary depending on the domain extension and registrar. We\'ll provide you with transparent pricing and handle the technical aspects of the transfer process for you.'
    },
    {
      question: 'Are there any hidden charges for Nest Nepal Customers?',
      answer: 'No, we believe in complete transparency. All our pricing is upfront with no hidden charges. What you see in our pricing plans is what you pay - no surprises.'
    },
    {
      question: 'What does Google productivity suite include?',
      answer: 'Google Workspace includes Gmail for business email, Google Drive for cloud storage, Google Docs, Sheets, and Slides for document creation, Google Meet for video conferencing, Google Calendar, Google Chat, and many other productivity tools - all integrated seamlessly.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions{' '}
            <span className="text-blue-600">(FAQs)</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transform transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 text-gray-600 border-t border-gray-100">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
