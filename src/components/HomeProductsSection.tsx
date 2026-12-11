import React, { useState, useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';
import { BANKING_PRODUCTS, BankingProduct } from '../data/bankingData';
import { ProductIcon } from './ProductIcons';

interface HomeProductsSectionProps {
  onViewAllProducts: () => void;
  onInquireProduct: (productTitle: string) => void;
}

const FEATURED_HOME_PRODUCT_IDS = [
  'ocms',
  'cyber-security',
  'atm-recon',
  'whatsapp-banking',
  'ims',
  'mis',
  'cts-2010',
  'aml-kyc',
  'easy-print',
  'ekyc-ckyc',
  'delivery-tracking',
  'nach-mms',
  'pdf-signer',
  'nach-edt',
] as const;

const CARD_DISPLAY_COPY: Record<string, { title: string; subtitle: string }> = {
  ocms: {
    title: 'Online Complaint Management System',
    subtitle: 'Complaint Logging, Ticketing and Tracking, Workflow Management...',
  },
  'cyber-security': {
    title: 'Comprehensive Cyber Security Framework',
    subtitle: 'As per RBI Guideline',
  },
  'atm-recon': {
    title: 'ATM Reconciliation',
    subtitle: 'IMPS,POS,ATM,UPI,NEFT,RTGS',
  },
  'whatsapp-banking': {
    title: 'Whatsapp chatbot',
    subtitle: 'for bank',
  },
  ims: {
    title: 'Insurance management system',
    subtitle: 'IMS',
  },
  mis: {
    title: 'Management Information System in Banking Sector',
    subtitle: 'MIS',
  },
  'cts-2010': {
    title: 'Cheque Truncation System (CTS) - 2010',
    subtitle: 'Virtual Clearing System',
  },
  'aml-kyc': {
    title: 'Anti Money Laundering AND KYC',
    subtitle: 'AML AND KYC',
  },
  'easy-print': {
    title: 'Personalized cheque books Printing',
    subtitle: 'Easy Print',
  },
  'ekyc-ckyc': {
    title: 'E-KYC and C-KYC',
    subtitle: 'system',
  },
  'delivery-tracking': {
    title: 'Cheque Book Delivery Tracking / ATM Pin / ATM Card',
    subtitle: 'system',
  },
  'nach-mms': {
    title: 'NACH - Mandate Management System',
    subtitle: 'NACH - MMS',
  },
  'pdf-signer': {
    title: 'PDF Signer Tools',
    subtitle: 'system',
  },
  'nach-edt': {
    title: 'NACH Encryption Decryption Tools',
    subtitle: 'NACH - EDT',
  },
};

export const HomeProductsSection: React.FC<HomeProductsSectionProps> = ({
  onViewAllProducts,
  onInquireProduct,
}) => {
  const [activeProduct, setActiveProduct] = useState<BankingProduct | null>(null);
  const [isGridInView, setIsGridInView] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const featuredProducts = FEATURED_HOME_PRODUCT_IDS.map((id) =>
    BANKING_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is BankingProduct => Boolean(p));

  // Observe Products Grid for 3D Book-Flip Scroll Open/Close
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
    <section id="products" className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Kicker: PRODUCTS + Rotated Teal Diamond + Horizontal Black Line */}
        <div className="flex items-center gap-2.5">
          <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
            PRODUCTS
          </span>
          <div className="kicker-line-track" aria-hidden="true">
            <span className="w-full h-[2px] bg-slate-900 block" />
            <span className="kicker-square-runner" />
          </div>
        </div>

        {/* Heading + Right-Side "View all products" Pill Button */}
        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#046b76] tracking-tight leading-[1.2] max-w-4xl">
            We are the specialists in Banking Software and Solutions like
          </h2>

          <div className="shrink-0 md:mb-1">
            <button
              type="button"
              onClick={onViewAllProducts}
              className="inline-flex items-center justify-center min-h-[50px] px-8 py-3 rounded-full bg-[#04616d] hover:bg-[#034e58] text-white text-base font-medium border border-[#1c7c89] shadow-[inset_0_2px_4px_rgba(255,255,255,0.22),inset_0_-3px_6px_rgba(0,0,0,0.28),0_4px_10px_rgba(3,45,54,0.18)] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76]"
            >
              View all products
            </button>
          </div>
        </div>

        {/* Subtitle Paragraph */}
        <p className="mt-7 text-[15px] sm:text-base text-[#4a5568] leading-[1.75]">
          Our technology team is perfectly complemented by domain experts who understand the
          command-and-control structure of the Banking. These experts build systems that are
          flexible to the wide-ranging requirements of Banking. See below some of our Banking
          Software Product across the country
        </p>

        {/* 3D Book-Animated Featured Products Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredProducts.map((product, idx) => {
            const copy = CARD_DISPLAY_COPY[product.id] ?? {
              title: product.title,
              subtitle: product.subtitle,
            };
            const flipDurationMs = 400 + (idx % 6) * 140;

            return (
              <div
                key={product.id}
                style={{ transitionDuration: `${flipDurationMs}ms` }}
                className={`client-flip-item ${isGridInView ? 'is-flipped-open' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProduct(product)}
                  className="product-book-card group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#046b76]"
                >
                  <div className="product-book-content">
                    <div className="shrink-0">
                      <ProductIcon
                        iconKey={product.iconKey}
                        className="w-11 h-11 text-[#046b76] stroke-[1.5]"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-[17px] font-bold text-[#4a5568] group-hover:text-[#046b76] transition-colors duration-150 leading-snug line-clamp-2">
                        {copy.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#5a6577] leading-relaxed line-clamp-2">
                        {copy.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom-Left Solid Teal Indicator Bar */}
                  <span aria-hidden="true" className="product-book-bar" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Product Detail Modal on Card Click */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[1px]"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#f0f7f8] shrink-0">
                  <ProductIcon
                    iconKey={activeProduct.iconKey}
                    className="w-7 h-7 text-[#046b76] stroke-[1.75]"
                  />
                </div>
                <div>
                  <h3
                    id="home-product-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-slate-900"
                  >
                    {activeProduct.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">{activeProduct.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close product dialog"
                onClick={() => setActiveProduct(null)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeProduct.summary}
              </p>

              <div>
                <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2">
                  {activeProduct.keyCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-[#046b76] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="min-h-[40px] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeProduct.title;
                  setActiveProduct(null);
                  onInquireProduct(title);
                }}
                className="min-h-[40px] px-5 py-2 text-sm font-semibold text-white bg-[#046b76] rounded-lg hover:bg-[#034e58] cursor-pointer"
              >
                Inquire About Product
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
