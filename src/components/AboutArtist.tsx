import { useState } from 'react';
import { getTranslations, type Locale } from '../i18n/translations';

const AVATAR_URL = '/avatar.jpg';
const ABOUT_TAB_IDS = ['the-artist', 'the-process', 'the-engineer'];

export default function AboutArtist({ lang }: { lang: Locale }) {
  const [activeTab, setActiveTab] = useState(0);
  const t = getTranslations(lang);

  return (
    <section className="w-full max-w-5xl mx-auto md:pb-36 px-4 md:px-8 relative z-10">
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">
        {/* AVATAR */}
        <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 relative group mx-auto md:mx-0">
          <div className="absolute inset-0 bg-brand-red rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>
          <div className="relative w-full h-full aspect-square rounded-full border border-brand-red/20 overflow-hidden bg-[#050000] z-10">
            <img
              src={AVATAR_URL}
              alt={t.about.avatarAlt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* CONTENIDO INTERACTIVO */}
        <div className="flex-1 w-full flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter mb-4">
            {t.about.heading}
          </h2>

          {/* BOTONES */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-4 justify-center md:justify-start w-full">
            {ABOUT_TAB_IDS.map((tabId, index) => (
              <button
                key={tabId}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-widest rounded-md transition-all duration-300 ${
                  activeTab === index
                    ? 'bg-brand-red/10 text-brand-red border border-brand-red/30'
                    : 'text-brand-light/80 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {t.about.tabs[index]}
              </button>
            ))}
          </div>

          {/* ÁREA DE TEXTO */}
          <div className="min-h-[160px] w-full animate-in fade-in slide-in-from-bottom-2 duration-500" key={activeTab}>
            <h3 className="text-xl text-white font-bold italic mb-4">{t.about.titles[activeTab]}</h3>
            <div className="text-brand-light/70 text-sm md:text-base leading-relaxed space-y-3">
              {t.about.paragraphs[activeTab].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
