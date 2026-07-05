import React, { useEffect, useState } from 'react';
import { Users, UserCircle, SearchCode, Ship, Calendar } from 'lucide-react';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  Users: <Users className="w-5 h-5" />,
  UserCircle: <UserCircle className="w-5 h-5" />,
  SearchCode: <SearchCode className="w-5 h-5" />,
  Ship: <Ship className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
};

const Hero: React.FC = () => {
  const [content, setContent] = useState(defaultContent.home.hero);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.hero));
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={content.video}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* BOTTOM BUTTONS */}
      <div className="absolute bottom-20 left-0 right-0 z-[5] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {content.portalLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                <button
                  type="button"
                  className="w-full h-14 flex flex-col items-center justify-center gap-1 bg-white/95 hover:bg-white rounded-lg shadow hover:shadow-md transition"
                >
                  {ICONS[link.icon]}
                  <span className="font-bold text-xs sm:text-sm">
                    {link.title}
                  </span>
                </button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
