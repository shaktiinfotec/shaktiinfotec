import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { ResilientImage } from './ProductIcons';

const LEFT_BANK_TYPES = [
  { label: 'Government Banks' },
  { label: 'Private Banks' },
  { label: 'District Central Co-Op Banks' },
];

const RIGHT_BANK_TYPES = [
  { label: 'Urban Central Co-Op Banks' },
  { label: 'Financial Institute' },
  { label: 'Apex Banks', sub: '(State Cooperative Bank)' },
];

interface AboutSectionProps {
  onOpenClientsPage: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenClientsPage }) => {
  return (
    <section id="who-we-are" className="bg-white py-16 lg:py-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Exact Typography, Star List, and Slash-Separated States */}
          <div className="md:col-span-7">
            {/* ABOUT US + Teal Diamond + Horizontal Line */}
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                ABOUT US
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>

            {/* Heading */}
            <h2 className="mt-4 font-display text-3xl sm:text-[2.6rem] font-bold text-[#046b76] tracking-tight leading-tight">
              Who We Are
            </h2>

            {/* Body Copy */}
            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#4a5568] leading-[1.75]">
              <p>
                The Shakti Infotech is a place where you can find the best solutions for your
                professional software needs, such as Banking Software, Web designs, UI/UX, Web
                development, and Windows development.
              </p>

              <p>
                Our company was established in 2008 and began offering a wide range of Web design
                and development services, Banking Software and Solutions.
              </p>

              <p className="pt-1 text-[#374151]">
                In the banking sector, we have the most reliable banking software and solutions
              </p>
            </div>

            {/* 2-Column Teal Star List */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-[#4a5568]">
              <ul className="space-y-2.5">
                {LEFT_BANK_TYPES.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <Star
                      aria-hidden="true"
                      className="w-4 h-4 text-[#046b76] fill-[#046b76] shrink-0"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>

              <ul className="space-y-2.5">
                {RIGHT_BANK_TYPES.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <Star
                      aria-hidden="true"
                      className="w-4 h-4 text-[#046b76] fill-[#046b76] shrink-0"
                    />
                    <span>
                      {item.label}{' '}
                      {item.sub && (
                        <span className="text-[13px] text-[#4a5568]">{item.sub}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reputed Banks & States Paragraph */}
            <div className="mt-6 space-y-3.5 text-[15px] text-[#4a5568] leading-[1.8]">
              <p className="text-[#374151]">
                We have a number of reputed banks as clients across India, including the following
                states.
              </p>

              <p>
                Andhra Pradesh / Assam / Bihar / Chhattisgarh / Delhi / Noida / Gujarat / Haryana /
                Himachal Pradesh / Jammu &amp; Kashmir / Jharkhand / Karnataka / Kerala / Madhya
                Pradesh / Maharashtra / Meghalaya / Mizoram / Rajasthan / Tamil Nadu / Telangana /
                Uttar Pradesh / Uttarakhand / West Bengal
              </p>

              <div className="pt-3 flex items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenClientsPage}
                  className="group inline-flex items-center gap-2 text-left font-display text-[13.5px] sm:text-[15px] lg:text-[16.5px] font-bold text-[#046b76] hover:text-[#034e58] transition-colors duration-150 sm:whitespace-nowrap cursor-pointer"
                >
                  <span>400+ Bank is glad to utilize our product</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-5 h-5 text-[#046b76] stroke-[2.25] shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </button>
                <button
                  type="button"
                  onClick={onOpenClientsPage}
                  className="inline-flex items-center justify-center min-h-[44px] lg:min-h-[48px] px-5 lg:px-6 py-2 lg:py-2.5 rounded-full bg-[#04616d] hover:bg-[#034e58] text-white text-sm lg:text-base font-medium border border-[#0b7280] shadow-[inset_0_3px_5px_rgba(255,255,255,0.22),inset_0_-4px_6px_rgba(0,0,0,0.32),0_3px_8px_rgba(3,45,54,0.16)] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76]"
                >
                  across India
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Seamless Composite BANK + Online Banking Laptop Graphic */}
          <div className="md:col-span-5 flex items-center justify-center md:justify-end">
            <ResilientImage
              src="/assets/aistudio/who_we_are_57e37f8b.png"
              alt="Bank building and online banking laptop interface"
              fallbackTitle="Reliable Banking Software & Solutions"
              fallbackSubtitle="Trusted by 400+ banks across India since 2008"
              className="w-full max-w-[600px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
