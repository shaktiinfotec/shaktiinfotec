import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  onNavigate: (target: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Who we are', target: 'who-we-are' },
  { label: 'Our Products', target: 'products' },
  { label: 'Services', target: 'services' },
  { label: 'Client', target: 'clients' },
  { label: 'Career', target: 'careers' },
  { label: 'Get in Touch', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 sm:px-6 min-h-[70px] py-2.5">
        {/* Official Shakti Infotech Logo & Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center gap-2.5 lg:gap-3 font-display text-base lg:text-lg font-bold tracking-tight text-slate-900 hover:text-[#046b76] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#046b76]"
        >
          {!logoError && (
            <img
              src="/assets/aistudio/Shakti_Infotech_Logo_49cb0e29.png"
              alt="Shakti Infotech Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 lg:h-11 w-auto object-contain shrink-0"
            />
          )}
          <span>Shakti Infotech</span>
        </a>

        {/* Primary 7-Item Horizontal Navigation Menu (Visible from 560px+ including split-pane preview) */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-[560px]:flex flex-wrap items-center gap-x-4 md:gap-x-5 lg:gap-x-7 gap-y-1.5 text-[13.5px] lg:text-[15px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.target;
            return (
              <a
                key={link.target}
                href={`#${link.target}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.target)}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:bg-[#046b76] after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#046b76] ${
                  isActive
                    ? 'text-[#046b76] font-semibold after:w-full'
                    : 'text-slate-700 hover:text-[#046b76] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (< 560px) */}
        <div className="flex min-[560px]:hidden items-center shrink-0">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-slate-700 hover:bg-slate-100 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#046b76]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (< 560px) */}
      {mobileMenuOpen && (
        <div className="min-[560px]:hidden border-t border-slate-200 bg-white px-6 py-3">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.target;
              return (
                <a
                  key={link.target}
                  href={`#${link.target}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  className={`min-h-[44px] flex items-center text-sm border-b border-slate-100 last:border-b-0 whitespace-nowrap ${
                    isActive
                      ? 'font-semibold text-[#046b76]'
                      : 'font-medium text-slate-700 hover:text-[#046b76]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
