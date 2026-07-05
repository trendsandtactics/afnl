import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const TermsOfUsePage: React.FC = () => {
  const [content, setContent] = useState(defaultContent.terms);

  useEffect(() => {
    getPageContent('terms').then(setContent);
  }, []);

  return (
    <>
      <Seo data={content.seo} defaultTitle="Terms of Use" />
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <h1 className="text-3xl font-bold mb-6 text-center">{content.title}</h1>

        {content.sections.map((section, i) => (
          <div key={i}>
            <h2 className="text-xl font-semibold mt-6 mb-2">{section.title}</h2>
            <p className="mb-4">{section.content}</p>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
};

export default TermsOfUsePage;
