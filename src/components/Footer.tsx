import React, { useState } from 'react';
import { X } from 'lucide-react';
import { BANKING_PRODUCTS } from '../data/bankingData';
import { ProductIcon, ResilientImage } from './ProductIcons';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const SERVICES_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Who we are', target: 'who-we-are' },
  { label: 'Our Products', target: 'products' },
  { label: 'Process', target: 'services' },
  { label: 'Client', target: 'clients' },
];

const UPDATES_LINKS = [
  { label: 'Blog', target: 'services' },
  { label: 'News', target: 'clients' },
  { label: 'Career', target: 'careers' },
  { label: 'Get in Touch', target: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [logoError, setLogoError] = useState(false);
  const [productsDrawerOpen, setProductsDrawerOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative overflow-hidden bg-[#057078] text-white pt-16 pb-36 sm:pt-20 sm:pb-40 lg:pt-[80px] lg:pb-[155px]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-8 justify-between items-start">
            {/* Column 1: Brand Mark & Summary */}
            <div className="sm:col-span-12 lg:col-span-3 space-y-4">
              <a
                href="#home"
                onClick={(e) => handleNav(e, 'home')}
                className="inline-flex flex-col items-start gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {!logoError && (
                  <img
                    src="/assets/aistudio/Shakti_Infotech_Logo_49cb0e29.png"
                    alt="Shakti Infotech Logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-20 w-auto object-contain bg-white p-1 rounded-xs"
                  />
                )}
                <span className="font-display text-xl font-bold tracking-wider text-white">
                  Shakti Infotech
                </span>
              </a>

              <p className="text-[15px] leading-[1.7] text-white/95 pt-1">
                We specialize in all types of banking software and solutions...
              </p>

              <p className="text-[15px] leading-[1.7] text-white/95">
                As a leading provider of Banking Software and Solutions, Web designs, UI/UX, Web
                development, and Windows development solutions, Shakti Infotech is a place where you
                can find the best solutions for creating professional software.
              </p>
            </div>

            {/* Column 2: Services, Updates, Social Media & Leadership */}
            <div className="sm:col-span-6 lg:col-span-5 lg:px-4">
              <div className="grid grid-cols-2 gap-6">
                {/* Services Menu */}
                <div>
                  <h3 className="font-display text-[1.3rem] sm:text-[1.35rem] font-bold text-white mb-3.5">
                    Services
                  </h3>
                  <ul className="space-y-1.5 text-[15px]">
                    {SERVICES_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={`#${item.target}`}
                          onClick={(e) => handleNav(e, item.target)}
                          className="footer-nav-link py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Updates Menu */}
                <div>
                  <h3 className="font-display text-[1.3rem] sm:text-[1.35rem] font-bold text-white mb-3.5">
                    Updates
                  </h3>
                  <ul className="space-y-1.5 text-[15px]">
                    {UPDATES_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={`#${item.target}`}
                          onClick={(e) => handleNav(e, item.target)}
                          className="footer-nav-link py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Follow on Social Media */}
              <div className="mt-7">
                <h3 className="font-display text-[1.3rem] sm:text-[1.35rem] font-bold text-white mb-3.5">
                  Follow on Social Media
                </h3>
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/profile.php?id=61591804050613"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shakti Infotech on Facebook"
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>

                  {/* Twitter */}
                  <a
                    href="#contact"
                    aria-label="Shakti Infotech on Twitter"
                    onClick={(e) => handleNav(e, 'contact')}
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a
                    href="#contact"
                    aria-label="Shakti Infotech on YouTube"
                    onClick={(e) => handleNav(e, 'contact')}
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="tel:+918734081492"
                    aria-label="Call or WhatsApp Shakti Infotech (+91 87340 81492)"
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.474 1.332 4.988L2 22l5.188-1.361a9.93 9.93 0 0 0 4.843 1.258h.004c5.515 0 9.965-4.453 9.965-9.969 0-2.664-1.037-5.168-2.92-7.051A9.905 9.905 0 0 0 12.031 2zm5.822 14.277c-.246.693-1.434 1.326-1.977 1.408-.506.076-1.146.108-1.85-.115-.427-.136-.975-.317-1.678-.621-2.952-1.274-4.881-4.246-5.028-4.442-.147-.196-1.2-1.596-1.2-3.045 0-1.449.759-2.162 1.029-2.457.27-.295.589-.369.785-.369.196 0 .393.002.564.01.181.009.424-.069.663.506.246.59 0.835 2.039.908 2.186.074.147.123.319.025.515-.098.196-.147.319-.295.491-.147.172-.31.384-.442.515-.147.147-.301.307-.129.602.172.295.764 1.26 1.64 2.041 1.127 1.005 2.077 1.316 2.372 1.464.295.147.467.123.639-.074.172-.196.737-.86 0.933-1.155.196-.295.393-.246.663-.147.27.098 1.719.811 2.014.958.295.147.491.221.564.344.074.123.074.712-.172 1.405z" />
                    </svg>
                  </a>

                  {/* Telegram */}
                  <a
                    href="#contact"
                    aria-label="Shakti Infotech on Telegram"
                    onClick={(e) => handleNav(e, 'contact')}
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="#contact"
                    aria-label="Shakti Infotech on Instagram"
                    onClick={(e) => handleNav(e, 'contact')}
                    className="group w-[35px] h-[35px] rounded-full bg-white inline-flex items-center justify-center shadow-[inset_-2px_-2px_3px_1px_rgba(0,0,0,0.38)] text-[#057078] hover:text-[#231f20] transition-colors duration-300"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Leadership Avatars */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-center gap-3">
                  <div className="w-[50px] h-[50px] rounded-full bg-white border-[3px] border-black/55 overflow-hidden shrink-0">
                    <img
                      src="/assets/aistudio/Gemini_Generated_Image_ke7blske7blske7b_9984bbe1.png"
                      alt="Mr. Harsh Pawar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top scale-[1.5] origin-[50%_6%]"
                    />
                  </div>
                  <div className="text-left leading-snug">
                    <div className="font-medium text-base text-white">Mr. Harsh Pawar</div>
                    <div className="text-[0.88rem] text-white/90">Founder</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-[50px] h-[50px] rounded-full bg-white border-[3px] border-black/55 overflow-hidden shrink-0">
                    <img
                      src="/assets/aistudio/Gemini_Generated_Image_25ytyy25ytyy25yt_f952da74.png"
                      alt="Mr. Hement Pawar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top scale-[1.28] origin-[50%_8%]"
                    />
                  </div>
                  <div className="text-left leading-snug">
                    <div className="font-medium text-base text-white">Mr. Hement Pawar</div>
                    <div className="text-[0.88rem] text-white/90">Co-Founder</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Contact Us */}
            <div className="sm:col-span-6 lg:col-span-4">
              <h3 className="font-display text-[1.3rem] sm:text-[1.35rem] font-bold text-white mb-4">
                Contact Us
              </h3>

              <div className="space-y-4">
                {/* Head Quarters */}
                <div className="flex items-start gap-4">
                  <div className="w-[30px] h-[30px] shrink-0 mt-0.5">
                    <img
                      src="/assets/footer/location_icon.webp"
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-[1.1rem] font-semibold text-white">
                      Head Quarters
                    </h4>
                    <a
                      href="#contact"
                      onClick={(e) => handleNav(e, 'contact')}
                      className="footer-nav-link text-[15px] leading-[1.6] mt-0.5"
                    >
                      403, Shri Sai Complex, Sanstha Vasahat, Raopura
                    </a>
                  </div>
                </div>

                {/* General Inquiries */}
                <div className="flex items-start gap-4">
                  <div className="w-[30px] h-[30px] shrink-0 mt-0.5">
                    <img
                      src="/assets/footer/general_inquiries.webp"
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-[1.1rem] font-semibold text-white">
                      General Inquiries
                    </h4>
                    <div className="text-[15px] leading-[1.65] mt-0.5">
                      <a href="mailto:info@shaktiinfotech.com" className="footer-nav-link">
                        info@shaktiinfotech.com
                      </a>
                      <br />
                      <a href="mailto:shaktiinfotech@gmail.com" className="footer-nav-link">
                        shaktiinfotech@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Customer Support */}
                <div className="flex items-start gap-4">
                  <div className="w-[30px] h-[30px] shrink-0 mt-0.5">
                    <img
                      src="/assets/footer/phone_support.webp"
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-[1.1rem] font-semibold text-white">
                      Customer Support
                    </h4>
                    <div className="text-[15px] leading-[1.65] mt-0.5 tabular-nums">
                      <a href="tel:+918734081492" className="footer-nav-link">
                        +91 87340 81492
                      </a>{' '}
                      /{' '}
                      <a href="tel:+919825605331" className="footer-nav-link">
                        +91 98256 05331
                      </a>
                      <br />
                      <a href="tel:+916354802360" className="footer-nav-link">
                        +91 63548 02360
                      </a>{' '}
                      /{' '}
                      <a href="tel:+919558044072" className="footer-nav-link">
                        +91 95580 44072
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Right Curved Arch: Scroll-to-Top Arrow + "View all Products" Drawer Trigger */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-[14%] lg:right-[18%] footer-arch-float select-none">
          <div className="relative w-[300px] sm:w-[360px] lg:w-[380px]">
            <ResilientImage
              src="/assets/footer/footer_product_back.webp"
              alt="View all Products"
              fallbackTitle="View all Products"
              className="w-full h-auto block pointer-events-none"
            />
            {/* Top Arrow Circle Hotspot */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            />
            {/* Bottom White Arch Button Hotspot */}
            <button
              type="button"
              onClick={() => setProductsDrawerOpen(true)}
              className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 text-[15px] sm:text-base font-semibold text-[#231f20] hover:text-[#057078] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#057078]"
            >
              View all Products
            </button>
          </div>
        </div>
      </footer>

      {/* Darker Teal Copyright Bar (.copyrights) */}
      <section className="bg-[#085657] text-white py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm sm:text-[15px]">
          <p className="text-center sm:text-left">
            Copyright © {new Date().getFullYear()} Shakti Infotech | Powered by Shakti Infotech
          </p>
          <span className="text-white/95 whitespace-nowrap">
            Design By Dassys
          </span>
        </div>
      </section>

      {/* Slide-Up All Banking Products Drawer (.footer_products) */}
      {productsDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Shakti Infotech Banking Software Products"
          className="fixed inset-x-0 bottom-0 z-50 max-h-[82vh] overflow-y-auto bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.35)] border-t border-slate-200 py-8 px-6"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between pb-5 border-b border-slate-200">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#057078]">
                All Banking Software &amp; Solutions
              </h3>
              <button
                type="button"
                onClick={() => setProductsDrawerOpen(false)}
                aria-label="Close products drawer"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#057078] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {BANKING_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setProductsDrawerOpen(false);
                    onNavigate('products');
                  }}
                  className="group flex items-center gap-4 p-4 rounded-xl border border-[#dae4eb] hover:border-[#057078] bg-white hover:bg-[#f4f9fa] text-left transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                    <ProductIcon
                      iconKey={product.iconKey}
                      className="w-10 h-10 text-[#057078] stroke-[1.5]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm sm:text-[15px] text-[#231f20] group-hover:text-[#057078] transition-colors">
                      {product.title}
                    </div>
                    <div className="text-xs text-[#505c5b] mt-0.5 line-clamp-1">
                      {product.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right "Question? Talk to Our Experts" Button (.que_box) */}
      <button
        type="button"
        onClick={() => onNavigate('contact')}
        aria-label="Question? Talk to Our Experts"
        className="expert-que-box group fixed bottom-8 right-0 hover:right-2.5 z-40 bg-white flex items-center gap-3.5 px-5 py-3.5 shadow-[0_4px_18px_rgba(0,0,0,0.18)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#057078]"
      >
        <div className="w-[44px] sm:w-[50px] shrink-0">
          <img
            src="/assets/footer/question_icon.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="hidden group-hover:block group-focus-visible:block pr-1 leading-tight whitespace-nowrap">
          <span className="text-base sm:text-lg text-[#231f20] block">Question?</span>
          <span className="text-base sm:text-lg font-extrabold text-[#057078] block">
            Talk to Our Experts
          </span>
        </div>
      </button>
    </>
  );
};
