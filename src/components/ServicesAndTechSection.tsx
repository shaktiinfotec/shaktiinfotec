import React, { useEffect, useRef, useState } from 'react';

interface ServicesAndTechSectionProps {
  onKnowMore?: () => void;
}

const TECH_LOGOS = [
  { id: 'tec-01', name: 'Visual Studio', src: '/assets/tech/tec_01.webp' },
  { id: 'tec-02', name: 'Linux', src: '/assets/tech/tec_02.webp' },
  { id: 'tec-03', name: 'Slack Collaboration', src: '/assets/tech/tec_03.webp' },
  { id: 'tec-04', name: 'Ceylon', src: '/assets/tech/tec_04.webp' },
  { id: 'tec-05', name: 'CakePHP', src: '/assets/tech/tec_05.webp' },
  { id: 'tec-06', name: 'React & Atom Ecosystem', src: '/assets/tech/tec_06.webp' },
  { id: 'tec-07', name: 'Swift iOS', src: '/assets/tech/tec_07.webp' },
  { id: 'tec-08', name: 'UI/UX Sketch Design', src: '/assets/tech/tec_08.webp' },
  { id: 'tec-09', name: 'GitHub', src: '/assets/tech/tec_09.png' },
];

const TECH_COUNTERS = [
  {
    id: 'experience',
    value: '16+',
    line1: 'Years of industry',
    line2: 'Experience',
    iconSrc: '/assets/tech/year_experiance.png',
    iconAlt: 'Years of industry experience',
  },
  {
    id: 'clients',
    value: '400+',
    line1: 'Our happy bank',
    line2: 'client',
    iconSrc: '/assets/tech/client.png',
    iconAlt: 'Our happy bank client',
  },
  {
    id: 'transactions',
    value: '20,00,000+',
    line1: 'Transaction handled',
    line2: 'per day',
    iconSrc: '/assets/tech/our_happy_client.webp',
    iconAlt: 'Transactions handled per day',
  },
];

export const TechnologiesShowcaseSection: React.FC<ServicesAndTechSectionProps> = ({
  onKnowMore,
}) => {
  const [isGridVisible, setIsGridVisible] = useState(false);
  const techGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = techGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsGridVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsGridVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start justify-between">
          {/* Left Column (5 cols): TECHNOLOGIES Copy + Know more >> */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-[#231f20] uppercase">
                TECHNOLOGIES
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-[#231f20] block" />
                <span className="kicker-square-runner" />
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
              We are working on much more technology
            </h2>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
              <p>
                Years of experience in the banking software industry, high-quality customer data
                aggregation and enrichment, and a Gartner-leading API platform for innovative use
                cases
              </p>

              <p>
                We provide an API-first, component-based banking solution, available as custom or
                ready-to-use, in collaboration with much more technology. Regardless of your
                system, join us and accelerate your digital transformation.
              </p>

              <p>
                Combine our banking and financing platforms with our solutions to quickly build
                one-of-a-kind products that will delight banking customers. Browse our marketplace
                and be inspired whether you are a retail bank, corporate bank, or Co operative
                bank.
              </p>
            </div>

            {onKnowMore && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onKnowMore}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#057078] hover:bg-[#231f20] text-white text-base sm:text-[17px] font-medium shadow-[inset_-2px_-2px_5px_1px_rgba(0,0,0,0.31)] hover:shadow-none transition-all duration-300 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057078]"
                >
                  Know more &gt;&gt;
                </button>
              </div>
            )}
          </div>

          {/* Right Column (6 cols): 3x3 Technology Logo Grid with Diagonal Hover Slide-In */}
          <div ref={techGridRef} className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {TECH_LOGOS.map((logo, idx) => (
                <div
                  key={logo.id}
                  style={{ transitionDuration: `${400 + idx * 140}ms` }}
                  className={`tech-zoom-item ${isGridVisible ? 'is-tech-visible' : ''}`}
                >
                  <div className="tec-logo-card" title={logo.name}>
                    <img
                      src={logo.src}
                      alt={logo.name}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ServicesAndTechSection: React.FC<ServicesAndTechSectionProps> = ({
  onKnowMore,
}) => {
  return (
    <div id="technologies">
      {/* TECHNOLOGIES Section */}
      <TechnologiesShowcaseSection onKnowMore={onKnowMore} />

      {/* Full-Width Teal Banking Metrics Band (.count_area) */}
      <section className="bg-[#057078] py-20 lg:py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 justify-items-center">
            {TECH_COUNTERS.map((counter) => (
              <div
                key={counter.id}
                className="flex items-center justify-center gap-6 sm:gap-7"
              >
                <div className="w-[64px] h-[64px] sm:w-[70px] sm:h-[70px] shrink-0 flex items-center justify-center">
                  <img
                    src={counter.iconSrc}
                    alt={counter.iconAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="leading-[1.45]">
                  <span className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight tabular-nums block leading-tight">
                    {counter.value}
                  </span>
                  <span className="text-[15px] sm:text-base text-white/95 block mt-1">
                    {counter.line1}
                    <br />
                    {counter.line2}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
