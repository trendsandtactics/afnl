import React, { useEffect, useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from 'framer-motion';
import { FileCheck, ShieldCheck, Lightbulb } from "lucide-react";
import { Link } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  FileCheck: <FileCheck className="h-16 w-16 text-white" />,
  ShieldCheck: <ShieldCheck className="h-16 w-16 text-white" />,
  Lightbulb: <Lightbulb className="h-16 w-16 text-white" />,
};

const ICON_BG: Record<string, string> = {
  FileCheck: "from-primary to-green-600",
  ShieldCheck: "from-green-500 to-green-600",
  Lightbulb: "from-amber-500 to-amber-600",
};

const CustomsClearance = () => {
  const [content, setContent] = useState(defaultContent.customsClearance);

  useEffect(() => {
    getPageContent('customsClearance').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col">
      <Seo data={content.seo} defaultTitle="Customs Clearance Services" />
      <Header />

      <main className="flex-grow pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-green-100 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/2">
                <motion.h1 initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5
              }} className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                  {content.hero.title}
                </motion.h1>
                <motion.p initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: 0.1
              }} className="text-lg text-gray-700 mb-6">
                  {content.hero.subtitle}
                </motion.p>
                <motion.div initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: 0.2
              }}>
                  <Link to="/contact" className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-brand-navy font-medium rounded-md shadow-md transition-all opacity-100">
                    Get a Quote
                  </Link>
                </motion.div>
              </div>
              <div className="md:w-1/2">
                <motion.div initial={{
                opacity: 0,
                scale: 0.95
              }} animate={{
                opacity: 1,
                scale: 1
              }} transition={{
                duration: 0.5
              }} className="rounded-xl overflow-hidden shadow-xl">
                  <img alt="Customs Clearance Service" className="w-full h-auto object-cover" src={content.hero.image} />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
                {content.main.title}
              </h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>
              <p className="text-gray-700 mb-6 text-justify">
                {content.main.description1}
              </p>
              <p className="text-gray-700 text-justify">
                {content.main.description2}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {content.features.map((feature, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} viewport={{
              once: true
            }} className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-100">
                <div className={`h-48 bg-gradient-to-br ${ICON_BG[feature.icon]} flex items-center justify-center`}>
                  {ICONS[feature.icon]}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 text-justify">
                    {feature.description}
                  </p>
                </div>
              </motion.div>)}
            </div>

            {/* CTA Section */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }} viewport={{
            once: true
          }} className="bg-gradient-to-r from-primary to-green-700 rounded-xl text-white p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-slate-50">{content.cta.title}</h3>
              <p className="mb-6 text-green-50">
                {content.cta.description}
              </p>
              <Link to="/contact" className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors">
                Get a Quote
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default CustomsClearance;
