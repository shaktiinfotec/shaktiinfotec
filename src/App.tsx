import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HomeProductsSection } from './components/HomeProductsSection';
import { ServicesAndTechSection } from './components/ServicesAndTechSection';
import { HomeServicesSection } from './components/HomeServicesSection';
import { WelcomeLeadershipSection } from './components/WelcomeLeadershipSection';
import { ClientsAndTestimonialsSection } from './components/ClientsAndTestimonialsSection';
import { CareersAndContactSection } from './components/CareersAndContactSection';
import { ClientsPage } from './components/ClientsPage';
import { ProductsPage } from './components/ProductsPage';
import { ServicesPage } from './components/ServicesPage';
import { WhoWeArePage } from './components/WhoWeArePage';
import { Footer } from './components/Footer';
import { ResilientImage } from './components/ProductIcons';
import bankingServicesBanner from './assets/images/banking_services_banner_1793353122112.jpg';

type ActivePage =
  | 'home'
  | 'who-we-are'
  | 'products'
  | 'services'
  | 'clients'
  | 'careers'
  | 'contact';

const VALID_PAGES = new Set<ActivePage>([
  'home',
  'who-we-are',
  'products',
  'services',
  'clients',
  'careers',
  'contact',
]);

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductInquiry, setSelectedProductInquiry] = useState<string>('');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const navigateTo = (target: string) => {
    const nextPage: ActivePage = VALID_PAGES.has(target as ActivePage)
      ? (target as ActivePage)
      : 'home';
    setActivePage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireProduct = (productTitle: string) => {
    setSelectedProductInquiry(productTitle);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {gmpQuotaExceeded && (
        <div
          role="alert"
          className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-xs sm:text-sm text-amber-900"
        >
          Google Maps Platform demo quota reached for this preview key.{' '}
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline hover:text-amber-700"
          >
            Learn how to connect your own Maps API key
          </a>
          .
        </div>
      )}

      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'who-we-are' && (
          <WhoWeArePage
            onBackHome={() => navigateTo('home')}
            onOpenClientsPage={() => navigateTo('clients')}
            onOpenServicesPage={() => navigateTo('services')}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            onBackHome={() => navigateTo('home')}
            onInquireProduct={handleInquireProduct}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onBackHome={() => navigateTo('home')}
            onOpenClientsPage={() => navigateTo('clients')}
            onOpenProductsPage={() => navigateTo('products')}
          />
        )}

        {activePage === 'clients' && (
          <ClientsPage onBackHome={() => navigateTo('home')} />
        )}

        {activePage === 'careers' && (
          <CareersAndContactSection
            mode="careers-only"
            onBackHome={() => navigateTo('home')}
          />
        )}

        {activePage === 'contact' && (
          <CareersAndContactSection
            mode="contact-only"
            selectedProductInquiry={selectedProductInquiry}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {activePage === 'home' && (
          <>
            <HeroSection
              onExploreProducts={() => navigateTo('products')}
              onContact={() => navigateTo('contact')}
            />

            <AboutSection onOpenClientsPage={() => navigateTo('clients')} />

            <HomeProductsSection
              onViewAllProducts={() => navigateTo('products')}
              onInquireProduct={handleInquireProduct}
            />

            {/* Full-Width Banking Services Banner */}
            <section aria-label="Our Banking Solutions Banner" className="w-full bg-slate-900">
              <ResilientImage
                src={bankingServicesBanner}
                alt="Shakti Infotech enterprise banking services and financial solutions"
                fallbackTitle="Shakti Infotech Banking Services"
                className="w-full max-h-[420px] object-cover block"
              />
            </section>

            <ServicesAndTechSection onKnowMore={() => navigateTo('services')} />

            <WelcomeLeadershipSection onKnowMore={() => navigateTo('who-we-are')} />

            <ClientsAndTestimonialsSection onOpenClientsPage={() => navigateTo('clients')} />

            <HomeServicesSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
