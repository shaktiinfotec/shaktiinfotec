import React from 'react';
import { Star, ChevronRight } from 'lucide-react';
import { ResilientImage } from './ProductIcons';
import { ValuableClientsSection, TestimonialsSection } from './ClientsAndTestimonialsSection';
import { TechnologiesShowcaseSection } from './ServicesAndTechSection';
import { HomeServicesSection } from './HomeServicesSection';

interface ServicesPageProps {
  onBackHome: () => void;
  onOpenClientsPage: () => void;
  onOpenProductsPage: () => void;
}

const PLATFORM_HIGHLIGHTS = [
  'Transaction switch independent',
  'Vendor agnostic',
  'Easily adaptable to all custom, packaged and industry-specific applications',
  'Scalable across all core banking and self-service banking channels with zero overhead',
  'Currently deployed in physical, hosted, virtual and Cloud-based production environments',
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onBackHome,
  onOpenClientsPage,
  onOpenProductsPage,
}) => {
  return (
    <div className="bg-white">
      {/* Top Teal Quote Header Banner (.back_menu) */}
      <section className="bg-[#057078] text-white pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="lg:ml-auto lg:max-w-5xl">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-[1.35] tracking-tight text-white">
              Instead of using technology to automate processes, think about using technology to
              enhance human interaction.
            </h1>

            <div className="mt-6 flex items-center justify-end gap-4 text-right">
              <div>
                <div className="font-display text-base sm:text-lg font-semibold text-white">
                  Mr. Harsh Pawar
                </div>
                <div className="text-sm text-white/85">Founder</div>
              </div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 bg-white shrink-0">
                <ResilientImage
                  src="/assets/aistudio/Gemini_Generated_Image_ke7blske7blske7b_9984bbe1.png"
                  alt="Mr. Harsh Pawar — Founder"
                  fallbackTitle="HP"
                  className="w-full h-full object-cover object-top scale-[1.48] origin-[50%_6%]"
                />
              </div>
            </div>
          </div>

          {/* Breadcrumb: Home > Services */}
          <nav
            aria-label="Breadcrumb"
            className="mt-8 pt-5 border-t border-white/20 flex items-center gap-1.5 text-sm text-white/90"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:underline font-medium text-white cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
            <span>Services</span>
          </nav>
        </div>
      </section>

      {/* Section 1: How does Shakti Infotech work? */}
      <section className="py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-[15px] font-medium tracking-wide text-[#231f20] uppercase">
                  SERVICES
                </span>
                <div className="kicker-line-track" aria-hidden="true">
                  <span className="w-full h-[2px] bg-[#231f20] block" />
                  <span className="kicker-square-runner" />
                </div>
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
                How does
                <br />
                Shakti Infotech work?
              </h2>

              <p className="mt-6 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                Shakti Infotech is designed to be the easiest, most non-invasive way for you to gain
                timely access to actionable transaction data. Quickly isolate the heart of
                transaction issues that reduce revenues, strain operational resources, and frustrate
                customers. It is the only real-time transaction monitoring and data streaming
                software platform that is:
              </p>

              <ul className="mt-6 space-y-3 text-[15px] sm:text-base text-[#505c5b]">
                {PLATFORM_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Star
                      aria-hidden="true"
                      className="w-4 h-4 text-[#057078] fill-[#057078] shrink-0 mt-1.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src="/assets/services/how_it_works.webp"
                alt="How Shakti Infotech banking software team works"
                fallbackTitle="How Shakti Infotech Works"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Holistically monitor across all banking channels */}
      <section className="py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-5">
              <ResilientImage
                src="/assets/services/holistically_monitor.webp"
                alt="Holistically monitor across all banking channels"
                fallbackTitle="Omni-Channel Transaction Monitoring"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:text-right">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#057078] tracking-tight leading-[1.25]">
                Holistically monitor across all
                <br className="hidden sm:inline" /> banking channels
              </h2>

              <p className="mt-5 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                Establish an end-to-end operations view into all banking applications and customer
                transactions. Gain a one-stop view into all your banking channels, endpoints and
                multi-vendor applications. Decode every transaction message, and receive real-time
                alerts to anomalies within fields such as response codes, transaction types and
                status.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Reduce operational support costs */}
      <section className="py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#057078] tracking-tight leading-[1.25]">
                Reduce operational support
                <br className="hidden sm:inline" /> costs
              </h2>

              <p className="mt-5 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                Establish a centralized view into all customer interactions. Resolve transaction
                slowdowns, time outs and failures 65-75% faster. Improve first call resolution rates
                and reduce service dispatches.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src="/assets/services/reduce_operational.webp"
                alt="Reduce operational support costs with banking analytics"
                fallbackTitle="Reduce Operational Support Costs"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Deliver an amazing omni-channel customer experience */}
      <section className="py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-5">
              <ResilientImage
                src="/assets/services/deliver_an_amazing.webp"
                alt="Deliver an amazing omni-channel banking customer experience"
                fallbackTitle="Omni-Channel Banking Experience"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:text-right">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#057078] tracking-tight leading-[1.25]">
                Deliver an amazing omni-channel customer experience
              </h2>

              <div className="mt-5 space-y-2 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                <p>Reduce failed consumer interactions by up to 26%</p>
                <p>Improve uptime and availability across all self-service devices.</p>
                <p>
                  Stream transaction data into Core Banking for analysis of customer behavior across
                  all banking channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 5: OUR VALUABLE CLIENTS */}
      <ValuableClientsSection onOpenClientsPage={onOpenClientsPage} />

      {/* Section 6: TESTIMONIALS */}
      <TestimonialsSection />

      {/* Section 7: TECHNOLOGIES */}
      <TechnologiesShowcaseSection onKnowMore={onOpenProductsPage} />

      {/* Section 8: SERVICES (2-Ring Customer Support & 3 Development Pillars) */}
      <HomeServicesSection />
    </div>
  );
};
