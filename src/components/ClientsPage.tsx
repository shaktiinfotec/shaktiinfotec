import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ChevronRight, Search, Landmark } from 'lucide-react';
import { CLIENT_BANKS } from '../data/bankingData';
import { ResilientImage } from './ProductIcons';
import { TestimonialsSection } from './ClientsAndTestimonialsSection';
import { HomeServicesSection } from './HomeServicesSection';

interface ClientsPageProps {
  onBackHome: () => void;
}

type BankFilter =
  | 'All Banks'
  | 'Commercial & Rural'
  | 'Apex State Co-Op'
  | 'District Central Co-Op'
  | 'Urban Co-Op';

const BANK_FILTERS: BankFilter[] = [
  'All Banks',
  'Commercial & Rural',
  'Apex State Co-Op',
  'District Central Co-Op',
  'Urban Co-Op',
];

export const ClientsPage: React.FC<ClientsPageProps> = ({
  onBackHome,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<BankFilter>('All Banks');
  const [searchTerm, setSearchTerm] = useState('');
  const [isGridInView, setIsGridInView] = useState(false);
  const [openBookCardId, setOpenBookCardId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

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
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [selectedFilter, searchTerm]);

  const filteredBanks = useMemo(() => {
    return CLIENT_BANKS.filter((bank) => {
      const cat = bank.category.toLowerCase();
      let matchesType = true;
      if (selectedFilter === 'Commercial & Rural') {
        matchesType =
          cat.includes('private') ||
          cat.includes('commercial') ||
          cat.includes('gramin') ||
          cat.includes('rural') ||
          cat.includes('institution');
      } else if (selectedFilter === 'Apex State Co-Op') {
        matchesType = cat.includes('apex');
      } else if (selectedFilter === 'District Central Co-Op') {
        matchesType = cat.includes('district');
      } else if (selectedFilter === 'Urban Co-Op') {
        matchesType = cat.includes('urban') || cat.includes('multi-state');
      }

      const q = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !q ||
        bank.name.toLowerCase().includes(q) ||
        bank.location.toLowerCase().includes(q) ||
        bank.shortCode.toLowerCase().includes(q) ||
        bank.category.toLowerCase().includes(q);

      return matchesType && matchesQuery;
    });
  }, [selectedFilter, searchTerm]);

  return (
    <div className="bg-white min-h-screen">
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

          {/* Breadcrumb: Home > Client */}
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
            <span>Client</span>
          </nav>
        </div>
      </section>

      {/* Main Client Directory */}
      <section className="py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          {/* OUR VALUABLE CLIENTS Diamond-Line Header */}
          <div className="pb-8 border-b border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                    OUR VALUABLE CLIENTS
                  </span>
                  <div className="kicker-line-track" aria-hidden="true">
                    <span className="w-full h-[2px] bg-slate-900 block" />
                    <span className="kicker-square-runner" />
                  </div>
                </div>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#046b76] tracking-tight leading-[1.2]">
                  There&apos;s a reason to
                  <br />
                  Shakti Infotech have amazing clients.
                </h2>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80 lg:mb-1">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search bank name, state, or city..."
                  aria-label="Search client banks"
                  className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#046b76]"
                />
              </div>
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
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter client banks by institution type"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {BANK_FILTERS.map((tab) => {
                const active = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-500">
              Showing{' '}
              <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                {filteredBanks.length}
              </strong>{' '}
              highlighted institutions from our{' '}
              <strong className="font-mono font-semibold text-[#046b76] tabular-nums">400+</strong>{' '}
              bank network
            </div>
          </div>

          {/* Client Bank Cards Grid */}
          {filteredBanks.length === 0 ? (
            <div className="mt-8 p-12 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <p className="font-display text-base font-semibold text-slate-900">
                No matching client banks found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search filter to view all highlighted partner banks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('All Banks');
                  setSearchTerm('');
                }}
                className="mt-4 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#046b76] rounded-lg hover:bg-[#034e58] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
            >
              {filteredBanks.map((bank, idx) => {
                const flipDurationMs = Math.min(400 + idx * 100, 1800);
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
                          <div className="w-10 h-10 rounded-lg bg-[#f0f7f8] border border-slate-200 flex items-center justify-center mb-2 shrink-0">
                            <Landmark className="w-4 h-4 text-[#046b76]" />
                          </div>
                          <h3 className="font-display text-xs font-bold text-slate-900 leading-snug">
                            {bank.name}
                          </h3>
                          <p className="mt-1 text-[11px] font-medium text-[#046b76]">
                            {bank.location}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS Band with "Write your amazing review..." & "View All Reviews" */}
      <TestimonialsSection />

      {/* SERVICES Section */}
      <HomeServicesSection />
    </div>
  );
};
