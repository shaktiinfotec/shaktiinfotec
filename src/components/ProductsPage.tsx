import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, X, Check, ArrowRight } from 'lucide-react';
import { BANKING_PRODUCTS, BankingProduct } from '../data/bankingData';
import { ProductIcon, ResilientImage } from './ProductIcons';
import { HomeServicesSection } from './HomeServicesSection';

interface ProductsPageProps {
  onBackHome: () => void;
  onInquireProduct: (productTitle: string) => void;
}

interface ProductShowcaseMeta {
  title: string;
  subtitle: string;
  description: string;
}

const PRODUCT_SHOWCASE_META: Record<string, ProductShowcaseMeta> = {
  ocms: {
    title: 'Online Complaint Management System',
    subtitle: 'Complaint Logging, Ticketing and Tracking, Workflow Management...',
    description:
      'Sophisticated software solution designed to streamline and enhance the process of handling customer complaints and resolving issues.',
  },
  'cyber-security': {
    title: 'Comprehensive Cyber Security Framework',
    subtitle: 'As per RBI Guideline',
    description:
      'The Reserve Bank of India (RBI) has issued guidelines on cyber security frameworks for banks and financial institutions to ensure the security of digital banking systems.',
  },
  'atm-recon': {
    title: 'ATM Reconciliation',
    subtitle: 'IMPS,POS,ATM,UPI,NEFT,RTGS',
    description:
      'ATM reconciliation is a crucial process for ensuring the accuracy and consistency of transactions performed at automated teller machines (ATMs).',
  },
  'whatsapp-banking': {
    title: 'Whatsapp chatbot',
    subtitle: 'for bank',
    description:
      'A WhatsApp chatbot for a bank is a virtual assistant or automated system that interacts with customers through WhatsApp, providing them with instant banking information.',
  },
  ims: {
    title: 'Insurance management',
    subtitle: 'system (IMS)',
    description:
      'An Insurance Management System (IMS) is a software solution designed to streamline and automate various processes involved in the management and tracking of policies.',
  },
  mis: {
    title: 'Management Information',
    subtitle: 'System',
    description:
      'MIS means Management Information System—used to manage information systems that revitalize business processes, improve decision making with technology, and gain competitive advantage.',
  },
  'cts-2010': {
    title: 'Virtual Clearing System',
    subtitle: '(CTS-2010)',
    description:
      'CTS is basically an image-based cheque clearing system where cheque images and Magnetic Ink Character Recognition (MICR) data are captured at the collecting bank branch and transmitted electronically.',
  },
  'aml-kyc': {
    title: 'Anti Money Laundering',
    subtitle: 'AML AND KYC',
    description:
      'Anti-Money Laundering software applications monitor bank customer transactions on a daily basis using historical information and account profile data to provide a whole picture to bank management.',
  },
  'easy-print': {
    title: 'Personalized',
    subtitle: 'Cheque Books',
    description:
      'Shakti Infotech offers end-to-end support and services from data generation, cheque series maintenance, cheque book printing and logistics as well as reverse feed files for CBS updating.',
  },
  'ekyc-ckyc': {
    title: 'E - KYC',
    subtitle: 'Know Your Customer',
    description:
      'KYC (Know Your Customer) via in-person or documentary verification is mandatory in many Government, Semi-government, and Public sector institutions along with all Banking & Finance activities in India.',
  },
  'delivery-tracking': {
    title: 'Cheque book delivery tracking',
    subtitle: 'ATM Pin / ATM Card',
    description:
      'Bank can deliver cheque book, ATM card, and ATM PIN in a confidential and secure way. In this system, customers get mobile SMS alerts at every stage.',
  },
  'nach-mms': {
    title: 'Mandate Management System',
    subtitle: 'NACH - MMS',
    description:
      'NACH, which stands for National Automated Clearing House, is an electronic funds transfer and mandate management system used in India.',
  },
  'pdf-signer': {
    title: 'PDF Signer Tools',
    subtitle: 'system',
    description:
      'PDF Signer Tools is a software tool designed to simplify and automate the process of digitally signing and working with banking PDF documents.',
  },
  'nach-edt': {
    title: 'National Automated Clearing',
    subtitle: 'House (NACH)',
    description:
      'Automated Clearing House (ACH) payments system was designed to allow corporations and consumers eliminate the use of paper cheques to make routine payments securely.',
  },
  dms: {
    title: 'Document Management Software',
    subtitle: '(DMS)',
    description:
      'Document Management Software (DMS) is a computer program or system designed to manage and organize digital documents and files, facilitating secure document storage and retrieval.',
  },
  'sms-share': {
    title: 'Share Management System',
    subtitle: '(SMS)',
    description:
      'This system provides issue certificates, transfer certificates, and buyback shareholder information. It also calculates dividends and handles share certificate printing.',
  },
  'mobile-banking': {
    title: 'Mobile Banking',
    subtitle: 'iOS & Android',
    description:
      'Mobile banking is a system that allows customers of a financial institution to conduct a number of financial transactions through a mobile device such as a mobile phone or tablet.',
  },
  'internet-banking': {
    title: 'Internet Banking',
    subtitle: 'system',
    description:
      'Internet banking, also known as online banking or e-banking, refers to the process of conducting banking activities and financial transactions securely over the internet.',
  },
};

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onBackHome,
  onInquireProduct,
}) => {
  const [activeProduct, setActiveProduct] = useState<BankingProduct | null>(null);
  const [isProductsGridInView, setIsProductsGridInView] = useState(false);
  const [openProductBookId, setOpenProductBookId] = useState<string | null>(null);
  const productsGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = productsGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsProductsGridInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsProductsGridInView(entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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

          {/* Breadcrumb: Home > Our Products */}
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
            <span>Our Products</span>
          </nav>
        </div>
      </section>

      {/* Main Products Showcase Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* PRODUCTS + Teal Diamond + Horizontal Line */}
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-[15px] font-medium tracking-wide text-slate-900 uppercase">
                PRODUCTS
              </span>
              <div className="kicker-line-track" aria-hidden="true">
                <span className="w-full h-[2px] bg-slate-900 block" />
                <span className="kicker-square-runner" />
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
              We are the specialists in Banking Products like
            </h2>
          </div>

          {/* 3-Column 3D Book-Animated Banking Product Cards with View Product Action */}
          <div
            ref={productsGridRef}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {BANKING_PRODUCTS.map((product, idx) => {
              const meta = PRODUCT_SHOWCASE_META[product.id] ?? {
                title: product.title,
                subtitle: product.subtitle,
                description: product.summary,
              };
              const flipDurationMs = 400 + (idx % 6) * 140;
              const isBookOpen = openProductBookId === product.id;

              return (
                <div
                  key={product.id}
                  style={{ transitionDuration: `${flipDurationMs}ms` }}
                  className={`client-flip-item ${isProductsGridInView ? 'is-flipped-open' : ''}`}
                >
                  <article
                    onClick={() =>
                      setOpenProductBookId((prev) => (prev === product.id ? null : product.id))
                    }
                    className={`career-book-card group cursor-pointer ${
                      isBookOpen ? 'is-book-open' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#f0f7f8] border border-[#d7eaec] flex items-center justify-center shrink-0">
                          <ProductIcon
                            iconKey={product.iconKey}
                            className="w-8 h-8 text-[#057078] stroke-[1.5]"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-bold text-[#057078] leading-snug">
                            {meta.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#231f20]/80 leading-snug">
                            {meta.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 text-[15px] text-[#505c5b] leading-[1.75]">
                        {meta.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProduct(product);
                        }}
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#057078] hover:bg-[#231f20] text-white text-sm font-medium shadow-[inset_-2px_-2px_5px_1px_rgba(0,0,0,0.28)] hover:shadow-none transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057078]"
                      >
                        <span>View Product</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES Section (2-Ring Customer Support & 3 Development Pillars) */}
      <HomeServicesSection />

      {/* Product Specification Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-page-modal-title"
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
                    id="product-page-modal-title"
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
    </div>
  );
};
