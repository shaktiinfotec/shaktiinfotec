import React from 'react';
import { ResilientImage } from './ProductIcons';
import welcomeMobileBanking from '../assets/images/welcome_mobile_banking_1793354020414.jpg';

interface WelcomeLeadershipSectionProps {
  onKnowMore?: () => void;
  isWhoWeArePage?: boolean;
}

export const WelcomeLeadershipSection: React.FC<WelcomeLeadershipSectionProps> = ({
  onKnowMore,
  isWhoWeArePage = false,
}) => {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Row: Exact 2-Column Welcome Layout matching Screenshot 2026-09-20 182606.png */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: ABOUT US + Welcome Heading + Copy + Know more... Pill Button */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                ABOUT US
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#046b76] tracking-tight leading-[1.2]">
              Welcome to Shakti Infotech !
            </h2>

            <div className="mt-6 space-y-5 text-[15px] sm:text-base text-[#4a5568] leading-[1.8]">
              <p>
                Shakti Infotech, a Surat, Gujarat based Company, an authorized software service
                provider engaged in{' '}
                <strong className="font-semibold text-slate-700">
                  Community Banking Software Development
                </strong>{' '}
                with maximum level protection. We take pride in rendering good and protective
                services to bank more than 15 years.
              </p>

              <p>
                Shakti Infotech is constantly evolving and our developers constantly upgrade their
                skills to provide our customers proper software solutions in tune with the latest
                trends and technologies available.
              </p>

              {isWhoWeArePage && (
                <p className="pt-1 text-slate-600">
                  From centralized clearing systems (CTS-2010 and NACH) to RBI-aligned cyber
                  security frameworks and native mobile banking applications, our engineering teams
                  support over 400 partner banks across 23 Indian states from our Digital Valley
                  (Utran) headquarters in Surat.
                </p>
              )}
            </div>

            {!isWhoWeArePage && (
              <div className="mt-9">
                <button
                  type="button"
                  onClick={onKnowMore}
                  className="inline-flex items-center justify-center min-h-[50px] px-8 py-3 rounded-full bg-[#04616d] hover:bg-[#034e58] text-white text-base font-medium border border-[#1c7c89] shadow-[inset_0_2px_4px_rgba(255,255,255,0.22),inset_0_-3px_6px_rgba(0,0,0,0.28),0_4px_10px_rgba(3,45,54,0.18)] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76]"
                >
                  Know more...
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Rounded Mobile Banking Hologram Photo */}
          <div className="md:col-span-5 flex items-center justify-center md:justify-end">
            <div className="w-full max-w-[460px] rounded-[28px] overflow-hidden shadow-sm border border-slate-200/60">
              <ResilientImage
                src={welcomeMobileBanking}
                alt="Hands using mobile banking smartphone with glowing bank, credit card, home, and payment icons"
                fallbackTitle="Community Banking Software Development"
                fallbackSubtitle="Secure digital banking solutions with maximum protection"
                className="w-full aspect-[4/4.2] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Founder & Co-Founder Leadership Profiles (Home only) */}
        {!isWhoWeArePage && (
          <div className="mt-16 pt-14 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <article className="group bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex items-center">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
                <div className="md:col-span-4 lg:col-span-12 xl:col-span-4">
                  <div className="w-full max-w-[220px] md:max-w-none lg:max-w-[220px] xl:max-w-none mx-auto aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-white">
                    <ResilientImage
                      src="/assets/aistudio/Gemini_Generated_Image_ke7blske7blske7b_9984bbe1.png"
                      alt="Mr. Harsh Pawar — Founder of Shakti Infotech"
                      fallbackTitle="HP"
                      className="w-full h-full object-cover object-top scale-[1.22] origin-[50%_6%] transition-transform duration-300 group-hover:scale-[1.26]"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 lg:col-span-12 xl:col-span-8">
                  <div className="pb-3 border-b border-slate-200">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Mr. Harsh Pawar
                    </h3>
                    <p className="text-xs font-semibold text-[#046b76] mt-0.5">Founder</p>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
                    An accomplished master degree of information technology &amp; doctorate degree in
                    cyber security in banking with a strong flair in systems design, development
                    methodology &amp; database architecture.
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
                    With his dynamism, discipline, visionary acumen &amp; unparalleled hard work, he
                    has led Shakti Infotech to become a well-recognized, highly trusted &amp; a
                    premier IT Solutions &amp; Services hub.
                  </p>
                </div>
              </div>
            </article>

            <article className="group bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex items-center">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
                <div className="md:col-span-4 lg:col-span-12 xl:col-span-4">
                  <div className="w-full max-w-[220px] md:max-w-none lg:max-w-[220px] xl:max-w-none mx-auto aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-white">
                    <ResilientImage
                      src="/assets/aistudio/Gemini_Generated_Image_25ytyy25ytyy25yt_f952da74.png"
                      alt="Mr. Hement Pawar — Co-Founder of Shakti Infotech"
                      fallbackTitle="HP"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 lg:col-span-12 xl:col-span-8">
                  <div className="pb-3 border-b border-slate-200">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Mr. Hement Pawar
                    </h3>
                    <p className="text-xs font-semibold text-[#046b76] mt-0.5">Co-Founder</p>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
                    A talented &amp; passionate B.Tech in Information Technology.
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#4a5568] leading-relaxed">
                    With his strategic inputs, technology specialist, expert analytics &amp; energetic
                    &lsquo;out-of-box&rsquo; approaches, he guides Shakti Infotech in Market Strategy,
                    Business Development &amp; Relations.
                  </p>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};
