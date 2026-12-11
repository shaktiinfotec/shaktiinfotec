import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ResilientImage } from './ProductIcons';
import { ClientsAndTestimonialsSection } from './ClientsAndTestimonialsSection';
import { TechnologiesShowcaseSection } from './ServicesAndTechSection';
import { HomeServicesSection } from './HomeServicesSection';

interface WhoWeArePageProps {
  onBackHome: () => void;
  onOpenClientsPage: () => void;
  onOpenServicesPage: () => void;
}

const STATS_COUNTERS = [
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

const GOALS_LIST = [
  {
    title: 'Develop High-Quality Software:',
    body: 'Our goal is to consistently deliver high-quality banking software that is secure, scalable, and user-friendly, meeting the stringent requirements and standards of the financial industry.',
  },
  {
    title: 'Customer Success:',
    body: "We are committed to understanding our customers' needs and challenges, and providing tailored solutions that help them achieve their business objectives. Our goal is to foster long-term partnerships with our clients, supporting their growth and success.",
  },
  {
    title: 'Innovation and Technology Leadership:',
    body: 'We strive to be at the forefront of technological advancements in the banking sector. Our goal is to continuously innovate and offer state-of-the-art solutions that enable banks to leverage emerging technologies such as artificial intelligence, data analytics, and cloud computing to drive digital transformation.',
  },
  {
    title: 'Industry Thought Leadership:',
    body: 'We aim to be recognized as a trusted advisor and industry thought leader in the banking software domain. Our goal is to actively contribute to industry discussions, share insights, and provide thought leadership through research, whitepapers, and participation in industry events.',
  },
  {
    title: 'Global Reach:',
    body: 'We aspire to expand our presence globally, serving banks and financial institutions across different markets. Our goal is to build a strong international footprint, partnering with clients around the world and contributing to the advancement of the global banking industry.',
  },
];

export const WhoWeArePage: React.FC<WhoWeArePageProps> = ({
  onBackHome,
  onOpenClientsPage,
  onOpenServicesPage,
}) => {
  return (
    <div className="bg-white">
      {/* Top Teal Quote Header Banner (.back_menu) */}
      <section className="bg-[#057078] text-white pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="lg:ml-auto lg:max-w-4xl text-left lg:text-right">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-[1.35] tracking-tight text-white">
              The strength of the team is each individual member
              <br className="hidden sm:inline" /> The strength of each member is the team
            </h1>

            <div className="mt-6 flex items-center justify-start lg:justify-end gap-4">
              <div className="text-left lg:text-right">
                <div className="font-display text-base sm:text-lg font-semibold text-white">
                  Mr. Hement Pawar
                </div>
                <div className="text-sm text-white/85">Co-Founder</div>
              </div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 bg-white shrink-0">
                <ResilientImage
                  src="/assets/aistudio/Gemini_Generated_Image_25ytyy25ytyy25yt_f952da74.png"
                  alt="Mr. Hement Pawar — Co-Founder"
                  fallbackTitle="HP"
                  className="w-full h-full object-cover object-top scale-[1.28] origin-[50%_8%]"
                />
              </div>
            </div>
          </div>

          {/* Breadcrumb: Home > About Us */}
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
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* Section 1: ABOUT US — Good team is easy to recognize */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-[15px] font-medium tracking-wide text-[#231f20] uppercase">
                  ABOUT US
                </span>
                <div className="kicker-line-track" aria-hidden="true">
                  <span className="w-full h-[2px] bg-[#231f20] block" />
                  <span className="kicker-square-runner" />
                </div>
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
                Good team is easy to
                <br />
                recognize
              </h2>

              <div className="mt-6 space-y-5 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                <p>
                  Shakti Infotech is an efficient and competent provider of software services,
                  mobility solutions (Android &amp; iOS) and IT consulting services based in India
                  providing high quality and innovative solutions to customers worldwide. Our team
                  comprises of technically highly competent resources who know their subject very
                  well and know what it takes to deliver a high-quality system. We at Shakti
                  Infotech comprise a group of passionate and experienced professionals who share a
                  common philosophy – Enable to experience Measurable and Tangible Results.
                </p>

                <p>
                  Shakti Infotech specializes in providing INNOVATIVE, INVIGORATING and SUSTAINABLE
                  software services &amp; mobility solutions which not only provides a valuable edge
                  in your business, but enables our customers to forge way ahead of competition by
                  ideating, defining and implementing key business solutions well in time. This
                  enables customers to achieve ROI as per the defined business plan.
                </p>

                <p>
                  We all know that technologies are changing at a fast pace and thus are throwing
                  ever increasing challenges to IT teams worldwide. We at Shakti Infotech have been
                  keeping pace with this fast-paced evolution. This ability of ours not only lets us
                  stay ahead of our competition but also enables us to provide to our customers the
                  right technology solution.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <ResilientImage
                src="/assets/about/who_we_are.png"
                alt="Shakti Infotech banking software and online banking systems"
                fallbackTitle="Shakti Infotech Banking Solutions"
                className="w-full max-w-[580px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Teal Banking Metrics Band (.count_area) */}
      <section className="bg-[#057078] py-20 lg:py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 justify-items-center">
            {STATS_COUNTERS.map((counter) => (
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

      {/* Section 2: Vision */}
      <section className="py-20 lg:py-24 overflow-x-clip border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="kicker-line-track" aria-hidden="true">
                  <span className="w-full h-[2px] bg-[#231f20] block" />
                  <span className="kicker-square-runner" />
                </div>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
                Vision
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                We envision a future where banks and financial institutions leverage cutting-edge
                technology to deliver seamless and personalized banking experiences, while staying
                ahead of evolving industry trends and regulatory requirements.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center w-[140px] h-[140px] rounded-full bg-white shadow-md absolute top-1/2 -translate-y-1/2 -left-[70px] z-10"
                >
                  <img
                    src="/assets/about/vision.webp"
                    alt=""
                    className="w-1/2 h-auto object-contain"
                  />
                </div>
                <ResilientImage
                  src="/assets/about/vision_image.webp"
                  alt="Shakti Infotech Vision"
                  fallbackTitle="Our Vision"
                  className="w-full h-auto rounded-[28px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Mission */}
      <section className="py-20 lg:py-24 overflow-x-clip border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center w-[140px] h-[140px] rounded-full bg-white shadow-md absolute top-1/2 -translate-y-1/2 -right-[70px] z-10"
                >
                  <img
                    src="/assets/about/mission.webp"
                    alt=""
                    className="w-1/2 h-auto object-contain"
                  />
                </div>
                <ResilientImage
                  src="/assets/about/mission_image.webp"
                  alt="Shakti Infotech Mission"
                  fallbackTitle="Our Mission"
                  className="w-full h-auto rounded-[28px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2 lg:text-right">
              <div className="flex items-center justify-start lg:justify-end gap-2.5">
                <div className="kicker-line-track" aria-hidden="true">
                  <span className="w-full h-[2px] bg-[#231f20] block" />
                  <span className="kicker-square-runner" />
                </div>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
                Mission
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                Our mission is to empower financial institutions with innovative and reliable banking
                software solutions that drive operational efficiency, enhance customer experience, and
                enable sustainable growth in the digital era.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Goals */}
      <section className="py-20 lg:py-24 overflow-x-clip border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center justify-between">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="kicker-line-track" aria-hidden="true">
                  <span className="w-full h-[2px] bg-[#231f20] block" />
                  <span className="kicker-square-runner" />
                </div>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
                Goals
              </h2>
              <div className="mt-5 space-y-4 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
                {GOALS_LIST.map((goal) => (
                  <p key={goal.title}>
                    <strong className="font-semibold text-[#231f20]">{goal.title}</strong>{' '}
                    {goal.body}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center w-[140px] h-[140px] rounded-full bg-white shadow-md absolute top-1/2 -translate-y-1/2 -left-[70px] z-10"
                >
                  <img
                    src="/assets/about/goals_icon.png"
                    alt=""
                    className="w-1/2 h-auto object-contain"
                  />
                </div>
                <ResilientImage
                  src="/assets/about/goals.png"
                  alt="Shakti Infotech Goals"
                  fallbackTitle="Our Goals"
                  className="w-full h-auto rounded-[28px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients & Testimonials */}
      <ClientsAndTestimonialsSection onOpenClientsPage={onOpenClientsPage} />

      {/* TECHNOLOGIES */}
      <TechnologiesShowcaseSection onKnowMore={onOpenServicesPage} />

      {/* SERVICES */}
      <HomeServicesSection />
    </div>
  );
};
