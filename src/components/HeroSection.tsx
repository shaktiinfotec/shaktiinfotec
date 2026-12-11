import React from 'react';
import { ResilientImage } from './ProductIcons';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onContact,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_75%_58%_at_50%_28%,#538bc8_0%,#397cb3_48%,#0c6a77_100%)] text-white"
    >
      <div className="max-w-5xl mx-auto px-6 pt-10 pb-16 sm:pt-12 sm:pb-20 flex flex-col items-center text-center">
        {/* Top (Uper): Isometric Banking Ecosystem Image */}
        <div className="w-full max-w-[420px] sm:max-w-[480px] overflow-hidden rounded-2xl mb-8 sm:mb-10">
          <ResilientImage
            src="/assets/aistudio/Screenshot_2026-09-19_163732_07a47ef9.png"
            alt="Banking software ecosystem illustration"
            fallbackTitle="Banking Software & Digital Solutions"
            fallbackSubtitle="Core clearing, ATM/POS reconciliation, mobile banking, and card services"
            className="w-full h-auto object-contain mx-auto scale-[1.015] [mask-image:radial-gradient(ellipse_95%_93%_at_50%_50%,#000_80%,transparent_100%)]"
          />
        </div>

        {/* Bottom (Nicha): Headline, Description, and Dual Action Buttons */}
        <div className="z-10 max-w-3xl flex flex-col items-center">
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.2] tracking-tight">
            We specialize in all types of banking software and solutions...
          </h1>

          <p className="mt-5 text-base sm:text-[17px] text-white/95 leading-[1.68] max-w-2xl font-normal">
            As a leading provider of Banking Software and Solutions, Web designs, UI/UX, Web
            development, and Windows development solutions, Shakti Infotech is a place where you
            can find the best solutions for creating professional software.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center justify-center min-h-[50px] px-9 py-3 rounded-full bg-[#04616d] hover:bg-[#034e58] text-white text-base font-medium border border-[#1c7c89] shadow-[inset_0_2px_4px_rgba(255,255,255,0.22),inset_0_-3px_6px_rgba(0,0,0,0.28),0_6px_14px_rgba(3,45,54,0.24)] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={onExploreProducts}
              className="inline-flex items-center justify-center min-h-[50px] px-9 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-base font-medium border border-white shadow-[inset_0_-3px_6px_rgba(15,23,42,0.12),0_6px_14px_rgba(3,45,54,0.18)] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Banking Software
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
