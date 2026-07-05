import React, { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import { Seo } from '@/components/common/Seo';
import { getPageContent, defaultContent } from '@/pages/api';

const About = () => {
  const [content, setContent] = useState(defaultContent.about);

  useEffect(() => {
    getPageContent('about').then(setContent);
  }, []);

  return <div className="min-h-screen flex flex-col bg-gray-50">
      <Seo data={content.seo} defaultTitle="About Us" />
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-brand-navy to-brand-navy/90 text-white px-6 mt-16">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-slate-50">
                {content.hero.title} <span className="text-secondary-foreground">Us</span>
              </h1>
              <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-slate-50">
                {content.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main About Content */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.8
            }} viewport={{
              once: true
            }}>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  {content.mainSection.title}
                </h2>

                <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  {content.mainSection.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.8
            }} viewport={{
              once: true
            }} className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    alt={content.mainSection.title || "Arabian Future Net Logistics"}
                    className="w-full h-[500px] object-cover"
                    src={content.mainSection.image}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-white px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8
            }} viewport={{
              once: true
            }} className="bg-brand-navy p-8 rounded-xl text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-8 h-8 text-white" />
                  <h3 className="text-2xl font-bold text-primary-foreground">{content.vision.title}</h3>
                </div>
                <p className="text-white/90">
                  {content.vision.content}
                </p>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.1
            }} viewport={{
              once: true
            }} className="bg-brand-green p-8 rounded-xl text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-8 h-8 text-white" />
                  <h3 className="text-2xl font-bold text-primary-foreground">{content.mission.title}</h3>
                </div>
                <p className="text-white/90">
                  {content.mission.content}
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default About;
