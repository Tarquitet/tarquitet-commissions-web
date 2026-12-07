import { useState } from 'react';
import { getTranslations, type Locale } from '../i18n/translations';

const ABOUT_TAB_IDS = ['the-artist', 'the-process', 'the-background'];

export default function AboutArtist({ lang }: { lang: Locale }) {
  const [activeTab, setActiveTab] = useState(0);
  const t = getTranslations(lang);

  return (
    <section className="w-full max-w-5xl mx-auto md:pb-36 px-4 md:px-8 relative z-10">
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6" role="tablist" aria-label={t.about.heading}>
          {ABOUT_TAB_IDS.map((tabId, index) => (
            <button
              key={tabId}
              id={`${tabId}-tab`}
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`${tabId}-panel`}
              onClick={() => setActiveTab(index)}
              className={`w-full px-4 py-3 text-sm font-bold uppercase tracking-widest rounded-md border transition-all duration-300 ${
                activeTab === index
                  ? 'bg-brand-red text-white border-brand-red shadow-[0_0_20px_rgba(220,38,38,0.18)]'
                  : 'bg-white/[0.02] text-brand-light/80 hover:text-white hover:border-brand-red/40 border-white/10'
              }`}
            >
              {t.about.tabs[index]}
            </button>
          ))}
        </div>

        <div
          id={`${ABOUT_TAB_IDS[activeTab]}-panel`}
          role="tabpanel"
          aria-labelledby={`${ABOUT_TAB_IDS[activeTab]}-tab`}
          className="min-h-[160px] w-full rounded-md border border-white/10 bg-[#050000]/80 px-5 py-6 md:px-8 md:py-7 animate-in fade-in slide-in-from-bottom-2 duration-500"
          key={activeTab}
        >
          <h3 className="text-xl md:text-2xl text-white font-bold mb-4">{t.about.titles[activeTab]}</h3>
          <div className="text-brand-light/75 text-sm md:text-base leading-relaxed space-y-3 max-w-3xl">
            {t.about.paragraphs[activeTab].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
