// src/components/PricingSection.tsx
import React, { useState, useEffect, useMemo } from 'react';
import {
  getSheetArtworks,
  getSheetPrices,
  getSheetYCH,
  type ArtPiece,
  type PricingTier,
  type YCHPiece,
} from '../data/sheets';
import YCHSlider from './YCHSlider';
import PricingCarousel from './PricingCarousel';
import PaymentMethods from './PaymentMethods';
import { getTranslations, type Locale } from '../i18n/translations';

export default function PricingSection({ lang }: { lang: Locale }) {
  const t = getTranslations(lang);
  const [artworks, setArtworks] = useState<ArtPiece[]>([]);
  const [prices, setPrices] = useState<PricingTier[]>([]);
  const [ychData, setYchData] = useState<YCHPiece[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [artData, priceData, ych] = await Promise.all([getSheetArtworks(), getSheetPrices(), getSheetYCH()]);
      setArtworks(artData);
      setPrices(priceData);
      setYchData(ych);
      setLoading(false);
    }
    loadData();
  }, []);

  const groupedPrices = useMemo(() => {
    const groups: Record<string, PricingTier[]> = {};
    prices.forEach((p) => {
      const tierName = p.tier.toUpperCase();
      if (!groups[tierName]) groups[tierName] = [];
      groups[tierName].push(p);
    });
    return groups;
  }, [prices]);

  const tierExamples = useMemo(() => {
    const examples: Record<string, string> = {};
    Object.keys(groupedPrices).forEach((tierName) => {
      const matchingArt = artworks.filter((art) => art.category.toUpperCase() === tierName);
      if (matchingArt.length > 0) {
        const randomIndex = Math.floor(Math.random() * matchingArt.length);
        examples[tierName] = matchingArt[randomIndex].filename;
      }
    });
    return examples;
  }, [artworks, groupedPrices]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 border border-brand-red/10 bg-[#050000] rounded-2xl">
        <p className="text-brand-red/60 font-mono text-xs uppercase tracking-[0.5em] animate-pulse">
          {t.pricing.loading}
        </p>
      </div>
    );
  }

  const tiers = Object.entries(groupedPrices);

  return (
    <div className="space-y-32 animate-in fade-in duration-1000 pb-16">
      {/* 1. PRECIOS BASE */}
      <PricingCarousel tiers={tiers} tierExamples={tierExamples} lang={lang} />

      {/* 4. YCH SLIDER */}
      {ychData.length > 0 && (
        <div id="ych" className="mt-8 mb-16">
          <div className="flex flex-col mb-8 px-4 md:px-8">
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-white font-black text-3xl md:text-4xl uppercase italic tracking-tighter break-words">
                {t.pricing.ychTitle}<span className="text-brand-red">{t.pricing.ychTitleAccent}</span>
              </h3>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-brand-red/50 to-transparent"></div>
            </div>

            {/* NUEVO PÁRRAFO YCH: Amable, útil y directo */}
            <p className="text-brand-light/70 text-sm md:text-base max-w-3xl leading-relaxed">
              {t.pricing.ychDescription}
            </p>
          </div>
          <YCHSlider lang={lang} />
        </div>
      )}

      {/* ---> MEDIOS DE PAGO LIMPIOS <--- */}
      <div className="border-t border-brand-red/10 relative px-4 text-center">
        <div className="mb-10 inline-block bg-black/40 border border-white/5 px-4 py-2 rounded-xl backdrop-blur-sm shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]">
          <p className="text-brand-light/60 font-mono text-[9px] md:text-xs uppercase tracking-[0.2em] font-normal flex items-center gap-2 justify-center">
            <span className="text-lg animate-pulse text-brand-red">⚠️</span>
            {t.pricing.paymentWarning}
            <span className="text-lg animate-pulse text-brand-red">⚠️</span>
          </p>
        </div>

        {/* Renderiza tu componente de pagos */}
        <PaymentMethods lang={lang} />
      </div>
    </div>
  );
}
