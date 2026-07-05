import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const PrivacyPolicyPage: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [content, setContent] = useState(defaultContent.privacy);

  useEffect(() => {
    getPageContent('privacy').then((c) => {
      setContent(c);
      setIsLoaded(true);
    });
  }, []);

  return <div className={`min-h-screen bg-gray-50 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Seo data={content.seo} defaultTitle="Privacy Policy" />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{content.title}</h1>
            <p className="text-lg text-gray-600">
              {content.subtitle}
            </p>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="prose prose-lg max-w-none">
            {content.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-2 mt-12">{section.title}</h2>
                <p className="text-gray-700 leading-relaxed mb-6">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              Questions About This Privacy Policy?
            </h3>
            <p className="text-blue-800 mb-4">
              If you have any questions about this Privacy Policy or our data practices,
              please don't hesitate to contact us.
            </p>
            <Link to="/contact" className="inline-block bg-brand-navy text-white px-6 py-3 rounded-lg font-medium  transition-colors">
                Get a Quote
              </Link>
          </div>

          <div className="mt-8 text-sm text-gray-500 text-center">
            Last updated: {content.lastUpdated}
          </div>
        </div>
      </main>

      <Footer />
    </div>;
};
export default PrivacyPolicyPage;
