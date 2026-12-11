import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  X,
  ArrowUpRight,
  ChevronRight,
  CalendarDays,
  CalendarCheck2,
  HeartPulse,
  Clock,
  Sparkles,
  GraduationCap,
  Sun,
  TrendingUp,
} from 'lucide-react';
import {
  CAREER_OPENINGS,
  CareerOpening,
} from '../data/bankingData';
import { ResilientImage } from './ProductIcons';
import { VadodaraOfficeMap } from './VadodaraOfficeMap';

const TEAM_CARE_PERKS = [
  { id: 'five-days', line1: '5-Days', line2: 'Working', Icon: CalendarDays },
  { id: 'paid-leaves', line1: 'Paid', line2: 'Leaves', Icon: CalendarCheck2 },
  { id: 'health-insurance', line1: 'Health', line2: 'Insurance', Icon: HeartPulse },
  { id: 'overtime-pay', line1: 'Overtime', line2: 'Pay', Icon: Clock },
  { id: 'fun-activities', line1: 'Fun', line2: 'Activities', Icon: Sparkles },
  { id: 'employee-training', line1: 'Employee', line2: 'Training', Icon: GraduationCap },
  { id: 'positive-env', line1: 'Positive Work', line2: 'Environment', Icon: Sun },
  { id: 'prof-dev', line1: 'Professional', line2: 'Developments', Icon: TrendingUp },
];

interface CareersAndContactSectionProps {
  selectedProductInquiry?: string;
  mode?: 'both' | 'careers-only' | 'contact-only';
  onBackHome?: () => void;
}

export const CareersAndContactSection: React.FC<CareersAndContactSectionProps> = ({
  mode = 'both',
  onBackHome,
}) => {
  // Career Modal State
  const [selectedRole, setSelectedRole] = useState<CareerOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantPortfolio, setApplicantPortfolio] = useState('');
  const [careerError, setCareerError] = useState('');
  const [careerSubmitted, setCareerSubmitted] = useState(false);
  const [isCareersGridInView, setIsCareersGridInView] = useState(false);
  const [openCareerBookId, setOpenCareerBookId] = useState<string | null>(null);
  const careersGridRef = useRef<HTMLDivElement | null>(null);
  const [isCareGridInView, setIsCareGridInView] = useState(false);
  const [openCareBookId, setOpenCareBookId] = useState<string | null>(null);
  const careGridRef = useRef<HTMLDivElement | null>(null);
  const [isReachGridInView, setIsReachGridInView] = useState(false);
  const [openReachBookId, setOpenReachBookId] = useState<string | null>(null);
  const reachGridRef = useRef<HTMLDivElement | null>(null);

  // Observe Careers Grid for 3D Book-Flip Scroll Open/Close
  useEffect(() => {
    const node = careersGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsCareersGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsCareersGridInView(entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  // Observe Care Our Team Grid for 3D Book-Flip Scroll Open/Close
  useEffect(() => {
    const node = careGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsCareGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsCareGridInView(entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  // Observe Reach Us Grid for 3D Book-Flip Scroll Open/Close
  useEffect(() => {
    const node = reachGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsReachGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsReachGridInView(entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const validatePhone = (phone: string) =>
    /^[+\d][\d\s-]{8,16}$/.test(phone.trim());

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCareerError('');

    if (applicantName.trim().length < 2) {
      setCareerError('Please enter your full name.');
      return;
    }
    if (!validateEmail(applicantEmail)) {
      setCareerError('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(applicantPhone)) {
      setCareerError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setCareerSubmitted(true);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantPortfolio('');
  };

  return (
    <>
      {/* Top Teal Quote Header Banner for Career & Get in Touch Pages (.back_menu) */}
      {(mode === 'careers-only' || mode === 'contact-only') && (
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

            {/* Breadcrumb: Home > Career */}
            <nav
              aria-label="Breadcrumb"
              className="mt-8 pt-5 border-t border-white/20 flex items-center gap-1.5 text-sm text-white/90"
            >
              {onBackHome ? (
                <button
                  type="button"
                  onClick={onBackHome}
                  className="hover:underline font-medium text-white cursor-pointer"
                >
                  Home
                </button>
              ) : (
                <span className="font-medium text-white">Home</span>
              )}
              <ChevronRight className="w-4 h-4 text-white/75" aria-hidden="true" />
              <span>{mode === 'careers-only' ? 'Career' : 'Get in Touch'}</span>
            </nav>
          </div>
        </section>
      )}

      {/* Careers Section */}
      {mode !== 'contact-only' && (
      <>
      <section id="careers" className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                CAREERS
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
              Join our crew and form a lively and blasting profession with us
            </h2>
          </div>

          <div
            ref={careersGridRef}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {CAREER_OPENINGS.map((role, idx) => {
              const flipDurationMs = 400 + idx * 140;
              const isBookOpen = openCareerBookId === role.id;

              return (
                <div
                  key={role.id}
                  style={{ transitionDuration: `${flipDurationMs}ms` }}
                  className={`client-flip-item ${isCareersGridInView ? 'is-flipped-open' : ''}`}
                >
                  <article
                    onClick={() =>
                      setOpenCareerBookId((prev) => (prev === role.id ? null : role.id))
                    }
                    className={`career-book-card group cursor-pointer ${
                      isBookOpen ? 'is-book-open' : ''
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#057078] leading-snug">
                        {role.title}
                      </h3>

                      <div className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#231f20]/85">
                        <MapPin className="w-4 h-4 text-[#057078] shrink-0" aria-hidden="true" />
                        <span>{role.location}</span>
                      </div>

                      <dl className="mt-5 pt-4 border-t border-slate-200/80 space-y-2.5 text-[15px]">
                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-[#505c5b]">Openings:</dt>
                          <dd className="font-display font-bold text-[#231f20] tabular-nums">
                            {role.openings}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-[#505c5b]">Experience:</dt>
                          <dd className="font-medium text-[#231f20] tabular-nums">
                            {role.experience}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCareerSubmitted(false);
                          setCareerError('');
                          setSelectedRole(role);
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 rounded-full bg-[#057078] hover:bg-[#231f20] text-white text-sm font-medium shadow-[inset_-2px_-2px_5px_1px_rgba(0,0,0,0.28)] hover:shadow-none transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057078]"
                      >
                        <span>Apply Now</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Career Application Modal */}
        {selectedRole && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[1px]"
            onClick={() => setSelectedRole(null)}
          >
            <div
              className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs text-[#056674] font-semibold">
                    {selectedRole.location} · Experience: {selectedRole.experience}
                  </div>
                  <h3
                    id="career-modal-title"
                    className="mt-0.5 font-display text-xl font-bold text-slate-900"
                  >
                    {selectedRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close application form"
                  onClick={() => setSelectedRole(null)}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {careerSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#056674] mx-auto" />
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    Application Received
                  </h4>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Our HR &amp; Engineering team has logged your profile for{' '}
                    <strong className="text-slate-900">{selectedRole.title}</strong> at{' '}
                    {selectedRole.location} and will reach out within 3 working days.
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole(null)}
                      className="min-h-[40px] px-5 py-2 text-sm font-semibold text-white bg-[#056674] rounded-lg hover:bg-[#034c57] cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCareerSubmit} className="mt-5 space-y-4" noValidate>
                  {careerError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
                    >
                      {careerError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#056674]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="career-email"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#056674]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="career-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#056674]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="career-summary"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Experience Summary / LinkedIn or GitHub URL
                    </label>
                    <textarea
                      id="career-summary"
                      rows={3}
                      value={applicantPortfolio}
                      onChange={(e) => setApplicantPortfolio(e.target.value)}
                      placeholder="Briefly describe your relevant banking or software projects..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#056674]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole(null)}
                      className="min-h-[40px] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg whitespace-nowrap cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="min-h-[40px] px-5 py-2 text-sm font-semibold text-white bg-[#056674] rounded-lg hover:bg-[#034c57] whitespace-nowrap cursor-pointer"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </section>

      {/* CARE OUR TEAM Section with 3D Book-Flip & Dual-Flap Book Cards */}
      <section className="bg-white border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                CARE OUR TEAM
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
              We Care by heart about
              <br />
              Our Team
            </h2>
          </div>

          <div
            ref={careGridRef}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5"
          >
            {TEAM_CARE_PERKS.map((perk, idx) => {
              const flipDurationMs = 400 + idx * 140;
              const isBookOpen = openCareBookId === perk.id;
              const PerkIcon = perk.Icon;

              return (
                <div
                  key={perk.id}
                  style={{ transitionDuration: `${flipDurationMs}ms` }}
                  className={`client-flip-item ${isCareGridInView ? 'is-flipped-open' : ''}`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`${perk.line1} ${perk.line2}`}
                    onClick={() =>
                      setOpenCareBookId((prev) => (prev === perk.id ? null : perk.id))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenCareBookId((prev) => (prev === perk.id ? null : perk.id));
                      }
                    }}
                    className={`client-book-card cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76] ${
                      isBookOpen ? 'is-book-open' : ''
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center text-center px-1">
                      <div className="w-12 h-12 rounded-xl bg-[#f0f7f8] border border-[#d7eaec] flex items-center justify-center mb-3 transition-transform duration-300 client-logo-img-wrap">
                        <PerkIcon className="w-6 h-6 text-[#057078] stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#057078] leading-snug">
                        {perk.line1}
                        <br />
                        {perk.line2}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </>
      )}

      {/* Get in Touch / REACH US Section */}
      {mode !== 'careers-only' && (
      <section id="contact" className="bg-slate-50 border-b border-slate-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* REACH US Header */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                REACH US
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
              How can we are help you
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#505c5b]">
              Direct call me anytime
            </p>
          </div>

          {/* 3D Book-Animated Reach Us Cards */}
          <div
            ref={reachGridRef}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Card 1: General Inquiries */}
            <div
              style={{ transitionDuration: '400ms' }}
              className={`client-flip-item ${isReachGridInView ? 'is-flipped-open' : ''}`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label="General Inquiries"
                onClick={() =>
                  setOpenReachBookId((prev) => (prev === 'general' ? null : 'general'))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenReachBookId((prev) => (prev === 'general' ? null : 'general'));
                  }
                }}
                className={`career-book-card items-center text-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76] ${
                  openReachBookId === 'general' ? 'is-book-open' : ''
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-[#f0f7f8] border border-[#d7eaec] flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-[#057078] stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#057078] leading-snug">
                    General
                    <br />
                    Inquiries
                  </h3>
                  <div className="mt-4 space-y-1.5 text-[15px] text-[#231f20]">
                    <div>
                      <a
                        href="mailto:shaktiinfotech@gmail.com"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078] underline underline-offset-2 break-all"
                      >
                        shaktiinfotech@gmail.com
                      </a>
                    </div>
                    <div>
                      <a
                        href="mailto:info@shaktiinfotech.com"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078] underline underline-offset-2 break-all"
                      >
                        info@shaktiinfotech.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Customer Support */}
            <div
              style={{ transitionDuration: '540ms' }}
              className={`client-flip-item ${isReachGridInView ? 'is-flipped-open' : ''}`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label="Customer Support"
                onClick={() =>
                  setOpenReachBookId((prev) => (prev === 'support' ? null : 'support'))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenReachBookId((prev) => (prev === 'support' ? null : 'support'));
                  }
                }}
                className={`career-book-card items-center text-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76] ${
                  openReachBookId === 'support' ? 'is-book-open' : ''
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-[#f0f7f8] border border-[#d7eaec] flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-[#057078] stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#057078] leading-snug">
                    Customer
                    <br />
                    Support
                  </h3>
                  <div className="mt-4 space-y-1.5 text-[15px] font-medium text-[#231f20] tabular-nums">
                    <div>
                      <a
                        href="tel:+918734081492"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078]"
                      >
                        +91 - 8734081492
                      </a>
                      <span className="text-slate-400 mx-1.5">/</span>
                      <a
                        href="tel:+919825605331"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078]"
                      >
                        +91 - 98256 05331
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+916354802360"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078]"
                      >
                        +91 - 63548 02360
                      </a>
                      <span className="text-slate-400 mx-1.5">/</span>
                      <a
                        href="tel:+919558044072"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#057078]"
                      >
                        +91 - 95580 44072
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Head Quarters */}
            <div
              style={{ transitionDuration: '680ms' }}
              className={`client-flip-item ${isReachGridInView ? 'is-flipped-open' : ''}`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label="Head Quarters"
                onClick={() =>
                  setOpenReachBookId((prev) => (prev === 'hq' ? null : 'hq'))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenReachBookId((prev) => (prev === 'hq' ? null : 'hq'));
                  }
                }}
                className={`career-book-card items-center text-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76] ${
                  openReachBookId === 'hq' ? 'is-book-open' : ''
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-[#f0f7f8] border border-[#d7eaec] flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-[#057078] stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#057078] leading-snug">
                    Head
                    <br />
                    Quarters
                  </h3>
                  <p className="mt-4 text-[15px] text-[#505c5b] leading-relaxed max-w-xs">
                    403, Shri Sai Complex, Sanstha Vasahat, Raopura, Vadodara - 390001, Gujarat, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vadodara Head Quarters Interactive Google Map */}
          <VadodaraOfficeMap />
        </div>
      </section>
      )}
    </>
  );
};
