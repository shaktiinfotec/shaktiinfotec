import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, Landmark, ArrowRight, Star } from 'lucide-react';
import {
  CLIENT_BANKS,
  INITIAL_TESTIMONIALS,
  Testimonial,
} from '../data/bankingData';

interface ClientsAndTestimonialsSectionProps {
  onOpenClientsPage: () => void;
}

const QuoteIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="w-12 h-12 text-[#057078] mb-3 shrink-0"
  >
    <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 9 7.558V11a1 1 0 0 0 1 1h2Zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 3 7.558V11a1 1 0 0 0 1 1h2Z" />
  </svg>
);

const ReviewerAvatar: React.FC<{ name: string; avatarUrl?: string }> = ({
  name,
  avatarUrl,
}) => (
  <div
    aria-label={name}
    className="w-[60px] h-[60px] rounded-full border-4 border-[#057078] bg-[#e8f1f3] overflow-hidden shrink-0 flex items-end justify-center"
  >
    {avatarUrl ? (
      <img
        src={avatarUrl}
        alt={name}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-top"
      />
    ) : (
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="w-full h-full"
      >
        <circle cx="32" cy="23" r="11.5" fill="#057078" />
        <path
          d="M12 58c0-11.046 8.954-20 20-20s20 8.954 20 20"
          fill="#057078"
        />
      </svg>
    )}
  </div>
);

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [allReviewsModalOpen, setAllReviewsModalOpen] = useState(false);

  // Testimonial Carousel State
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  // Review Form State
  const [authorName, setAuthorName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [bankName, setBankName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Responsive items count matching reference (Desktop: 3, Tablet/Split: 2, Mobile: 1)
  useEffect(() => {
    const updateVisibleCount = () => {
      const w = window.innerWidth;
      if (w >= 1024) {
        setVisibleCount(3);
      } else if (w >= 650) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const maxSlide = Math.max(0, testimonials.length - visibleCount);

  useEffect(() => {
    setCurrentSlide((prev) => Math.min(prev, maxSlide));
  }, [maxSlide]);

  // Auto-play slider
  useEffect(() => {
    if (isCarouselPaused || reviewModalOpen || allReviewsModalOpen || maxSlide === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused, reviewModalOpen, allReviewsModalOpen, maxSlide]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');

    if (
      authorName.trim().length < 2 ||
      roleTitle.trim().length < 2 ||
      bankName.trim().length < 3 ||
      reviewText.trim().length < 20
    ) {
      setReviewError(
        'Please complete your full name, designation, bank/institution name, and a review of at least 20 characters.'
      );
      return;
    }

    const newEntry: Testimonial = {
      id: `review-${Date.now()}`,
      author: authorName.trim(),
      role: roleTitle.trim(),
      organization: bankName.trim(),
      quote: reviewText.trim(),
    };

    setTestimonials((prev) => [newEntry, ...prev]);
    setCurrentSlide(0);
    setReviewSuccess(true);
    setAuthorName('');
    setRoleTitle('');
    setBankName('');
    setReviewText('');
  };

  return (
    <>
      {/* Section 2: TESTIMONIALS (#dfe6ea Slate-Blue Band matching reference layout) */}
      <section className="bg-[#dfe6ea] py-20 lg:py-28 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          {/* Reference Diamond-Line Header: TESTIMONIALS */}
          <div className="flex items-center gap-2.5">
            <span className="text-sm sm:text-[15px] font-medium tracking-wide text-[#231f20] uppercase">
              TESTIMONIALS
            </span>
            <div className="kicker-line-track" aria-hidden="true">
              <span className="w-full h-[2px] bg-[#231f20] block" />
              <span className="kicker-square-runner" />
            </div>
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
            What&rsquo;s our Trusted
            <br />
            Client think.
          </h2>

          {/* Auto-Sliding Multi-Card Carousel */}
          <div
            className="mt-12 relative"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
              setIsCarouselPaused(true);
            }}
            onTouchEnd={(e) => {
              const startX = touchStartX.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              if (startX !== null && endX !== null) {
                const diff = startX - endX;
                if (diff > 45) {
                  setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
                } else if (diff < -45) {
                  setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
                }
              }
              touchStartX.current = null;
              setIsCarouselPaused(false);
            }}
          >
            <div className="overflow-hidden -mx-3">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentSlide * (100 / visibleCount)}%)`,
                }}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="shrink-0 px-3"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <article className="bg-white rounded-[20px] p-7 sm:p-8 pb-10 min-h-[470px] h-full flex flex-col justify-between">
                      <div>
                        <QuoteIcon />
                        <p className="text-[15px] text-[#505c5b] font-medium leading-[1.78] text-justify">
                          {item.quote}
                        </p>
                      </div>

                      <div className="mt-8">
                        {/* 4 Gold Stars matching reference .testimonials_reivew */}
                        <div
                          className="flex items-center gap-1"
                          aria-label="Rated highly by banking client"
                        >
                          <Star className="w-5 h-5 fill-[#f9bc15] text-[#f9bc15]" />
                          <Star className="w-5 h-5 fill-[#f9bc15] text-[#f9bc15]" />
                          <Star className="w-5 h-5 fill-[#f9bc15] text-[#f9bc15]" />
                          <Star className="w-5 h-5 fill-[#f9bc15] text-[#f9bc15]" />
                        </div>

                        {/* Reviewer Avatar + Name + Bank */}
                        <div className="mt-6 flex items-center gap-3.5">
                          <ReviewerAvatar name={item.author} avatarUrl={item.avatarUrl} />
                          <div className="min-w-0">
                            <div className="font-display text-base font-medium text-[#057078] leading-snug">
                              {item.author}
                            </div>
                            <div className="text-[13px] font-normal text-[#505c5b] mt-0.5 leading-snug">
                              {item.role}, {item.organization}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* White Pagination Dots matching .owl-pagination */}
            {maxSlide > 0 && (
              <div
                role="tablist"
                aria-label="Testimonial slides"
                className="mt-9 flex items-center justify-center gap-2.5"
              >
                {Array.from({ length: maxSlide + 1 }).map((_, dotIdx) => {
                  const isActive = currentSlide === dotIdx;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show testimonial slide ${dotIdx + 1}`}
                      onClick={() => setCurrentSlide(dotIdx)}
                      className="p-1.5 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#057078] rounded-full"
                    >
                      <span
                        className={`block rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-3 h-3 bg-white'
                            : 'w-2.5 h-2.5 bg-white/55 hover:bg-white'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Review Link + "View All Reviews" 3D Pill Button */}
          <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <button
                type="button"
                onClick={() => {
                  setReviewSuccess(false);
                  setReviewError('');
                  setReviewModalOpen(true);
                }}
                className="inline-flex items-center gap-2 text-base sm:text-[19px] font-medium text-[#057078] hover:text-[#231f20] border-b-2 border-[#057078] hover:border-[#231f20] pb-2 transition-colors duration-300 cursor-pointer text-left"
              >
                <span>Write your amazing review about Shakti Infotech products</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setAllReviewsModalOpen(true)}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#057078] hover:bg-[#231f20] text-white text-base sm:text-[17px] font-medium shadow-[inset_-2px_-2px_5px_1px_rgba(0,0,0,0.31)] hover:shadow-none transition-all duration-300 whitespace-nowrap cursor-pointer"
              >
                View All Reviews
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Write a Review Modal */}
      {reviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[1px]"
          onClick={() => setReviewModalOpen(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h3
                  id="review-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  Write Your Review About Shakti Infotech Products
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Feedback from EDP Managers, General Managers, and Institutional Partners
                </p>
              </div>
              <button
                type="button"
                aria-label="Close review form"
                onClick={() => setReviewModalOpen(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reviewSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#057078] mx-auto" />
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Thank You for Your Review!
                </h4>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  Your testimonial has been added to our Trusted Client slider.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="min-h-[40px] px-5 py-2 text-sm font-semibold text-white bg-[#057078] rounded-full hover:bg-[#034c57] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4" noValidate>
                {reviewError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
                  >
                    {reviewError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="review-author"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Mr. Rajesh Desai"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#057078]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-role"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Designation / Department *
                    </label>
                    <input
                      id="review-role"
                      type="text"
                      value={roleTitle}
                      onChange={(e) => setRoleTitle(e.target.value)}
                      placeholder="e.g. EDP / Asst. General Manager"
                      className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#057078]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-bank"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Bank or Institution Name *
                  </label>
                  <input
                    id="review-bank"
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g. Urban Co-op. Bank Ltd."
                    className="w-full min-h-[40px] px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#057078]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-quote"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Your Experience with Shakti Infotech *
                  </label>
                  <textarea
                    id="review-quote"
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share how Cheque Printing, CTS, Mobile Banking, or our support team helped your operations..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#057078]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="min-h-[40px] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg whitespace-nowrap cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] px-6 py-2 text-sm font-semibold text-white bg-[#057078] rounded-full hover:bg-[#034c57] whitespace-nowrap cursor-pointer"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* View All Reviews Modal */}
      {allReviewsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-reviews-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[1px]"
          onClick={() => setAllReviewsModalOpen(false)}
        >
          <div
            className="bg-[#dfe6ea] border border-slate-300 rounded-2xl max-w-5xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-300">
              <div>
                <h3
                  id="all-reviews-modal-title"
                  className="font-display text-2xl font-bold text-[#057078]"
                >
                  All Trusted Client Reviews ({testimonials.length})
                </h3>
                <p className="text-sm text-[#505c5b] mt-1">
                  Verified feedback from partner Banks &amp; Institutions across India
                </p>
              </div>
              <button
                type="button"
                aria-label="Close all reviews"
                onClick={() => setAllReviewsModalOpen(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-white text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-[20px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <QuoteIcon />
                    <p className="text-[15px] text-[#505c5b] font-medium leading-[1.75] text-justify">
                      {item.quote}
                    </p>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#f9bc15] text-[#f9bc15]" />
                      <Star className="w-4 h-4 fill-[#f9bc15] text-[#f9bc15]" />
                      <Star className="w-4 h-4 fill-[#f9bc15] text-[#f9bc15]" />
                      <Star className="w-4 h-4 fill-[#f9bc15] text-[#f9bc15]" />
                    </div>
                    <div className="mt-4 flex items-center gap-3.5">
                      <ReviewerAvatar name={item.author} avatarUrl={item.avatarUrl} />
                      <div>
                        <div className="font-display text-base font-medium text-[#057078]">
                          {item.author}
                        </div>
                        <div className="text-[13px] text-[#505c5b]">
                          {item.role}, {item.organization}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const ValuableClientsSection: React.FC<ClientsAndTestimonialsSectionProps> = ({
  onOpenClientsPage,
}) => {
  const [isGridInView, setIsGridInView] = useState(false);
  const [openBookCardId, setOpenBookCardId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visibleClients = CLIENT_BANKS.filter((bank) => bank.featured);

  // Observe Client Grid for 3D Book-Flip Scroll Open/Close
  useEffect(() => {
    const node = gridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsGridInView(entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2.5">
          <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
            OUR VALUABLE CLIENTS
          </span>
          <div className="kicker-line-track" aria-hidden="true">
            <span className="w-full h-[2px] bg-slate-900 block" />
            <span className="kicker-square-runner" />
          </div>
        </div>

        <div className="mt-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#046b76] tracking-tight leading-[1.2]">
            There&apos;s a reason to
            <br />
            Shakti Infotech have amazing clients.
          </h2>
        </div>

        <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#4a5568] leading-[1.8]">
          <p>
            Shakti Infotech is guided by the encouragement of our client Banks. We truly believe
            in continuous improvement and this is reflected in our business system, quality
            management system, Software Development methodology and human resource and
            infrastructure management.
          </p>
          <p>Some of our valued client Banks are shown to the below.</p>
        </div>

        {/* Client Bank Cards Grid with 3D Book-Flip Scroll + 3D Dual-Flap Book Hover/Tap */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
        >
          {visibleClients.map((bank, idx) => {
            const flipDurationMs = 400 + idx * 140;
            const isBookOpen = openBookCardId === bank.id;
            return (
              <div
                key={bank.id}
                style={{ transitionDuration: `${flipDurationMs}ms` }}
                className={`client-flip-item ${isGridInView ? 'is-flipped-open' : ''}`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`${bank.name} (${bank.location})`}
                  title={`${bank.name} — ${bank.location}`}
                  onClick={() =>
                    setOpenBookCardId((prev) => (prev === bank.id ? null : bank.id))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenBookCardId((prev) => (prev === bank.id ? null : bank.id));
                    }
                  }}
                  className={`client-book-card cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76] ${
                    isBookOpen ? 'is-book-open' : ''
                  }`}
                >
                  {bank.logoUrl ? (
                    <img
                      src={bank.logoUrl}
                      alt={bank.name}
                      referrerPolicy="no-referrer"
                      className="client-logo-img"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center px-1">
                      <div className="w-11 h-11 rounded-lg bg-[#f0f7f8] border border-slate-200 flex flex-col items-center justify-center mb-2">
                        <Landmark className="w-4 h-4 text-[#046b76]" />
                      </div>
                      <h3 className="font-display text-xs font-bold text-slate-900 leading-snug">
                        {bank.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-[#046b76]">
                        {bank.location}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* 15th Card: "View all Amazing Client’s" */}
          <div
            style={{ transitionDuration: `${400 + visibleClients.length * 140}ms` }}
            className={`col-span-2 md:col-span-1 client-flip-item ${
              isGridInView ? 'is-flipped-open' : ''
            }`}
          >
            <button
              type="button"
              onClick={onOpenClientsPage}
              className="client-book-card client-book-card-cta group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76]"
            >
              <div className="flex flex-col items-center justify-center text-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 24"
                  fill="none"
                  className="w-11 h-7 text-white mb-2 transition-transform duration-200 group-hover:translate-x-1.5"
                >
                  <path
                    d="M4 12H35M26 4L35 12L26 20"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-display text-base sm:text-[17px] font-medium text-white leading-[1.35]">
                  View all
                  <br />
                  Amazing Client&rsquo;s
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Legal Trademark Disclaimer */}
        <p className="mt-6 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
          <strong className="font-bold text-slate-800">Note: </strong>
          This list is not exhaustive and highlights just some of our valued clients. The logos
          and trademarks presented on our website belong to their respective companies and/or
          entities. Nothing herein shall be construed as an endorsement, warranty, sponsorship or
          recommendation by Shakti Infotech of these companies and/or entities, nor an
          endorsement, warranty, sponsorship or recommendation of Shakti Infotech by these
          entities.
        </p>
      </div>
    </section>
  );
};

export const ClientsAndTestimonialsSection: React.FC<ClientsAndTestimonialsSectionProps> = ({
  onOpenClientsPage,
}) => {
  return (
    <div id="clients">
      {/* Section 1: OUR VALUABLE CLIENTS (White Band) */}
      <ValuableClientsSection onOpenClientsPage={onOpenClientsPage} />

      <TestimonialsSection />
    </div>
  );
};
