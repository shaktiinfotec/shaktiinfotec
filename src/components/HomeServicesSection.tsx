import React, { useEffect, useRef, useState } from 'react';
import { ResilientImage } from './ProductIcons';

interface ServiceHighlightCard {
  id: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  durationMs: number;
}

const HOME_SERVICE_CARDS: ServiceHighlightCard[] = [
  {
    id: 'software-product-development',
    titleLine1: 'Software Product',
    titleLine2: 'Development',
    description:
      "On the technical aspects of software development, we are keenly aware of the large Variety of development languages and system architectures. Direct hands-on experience with today's rapid development tools can be confirmed as the only proven method utilized by Shakti Infotech.",
    imageSrc: '/assets/services/software_product.jpg',
    imageAlt: 'Software Product Development',
    durationMs: 700,
  },
  {
    id: 'our-best-technical-strategy',
    titleLine1: 'Our best Technical',
    titleLine2: 'Strategy',
    description:
      'We tend to move away from monolithic software architecture implementation and instead use different languages and technologies based on the nature and anticipated behavior of a particular system.',
    imageSrc: '/assets/services/our_best_technical.jpg',
    imageAlt: 'Our best Technical Strategy',
    durationMs: 950,
  },
  {
    id: 'mobile-app-development',
    titleLine1: 'Mobile App Development',
    titleLine2: 'iOS & Android',
    description:
      'We provide state of art implementation services for user interfaces primarily targeted for software applications of all types. We are not afraid of using latest advancements such as html5, css3, responsive layouts and frameworks such as Angular JS',
    imageSrc: '/assets/services/mobile_app_development.jpg',
    imageAlt: 'Mobile App Development iOS & Android',
    durationMs: 1200,
  },
];

export const HomeServicesSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-white py-20 lg:py-24 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          style={{ transitionDuration: '800ms' }}
          className={`max-w-4xl service-fade-item ${isVisible ? 'is-service-visible' : ''}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-sm sm:text-[15px] font-medium tracking-wide text-[#231f20] uppercase">
              SERVICES
            </span>
            <div className="kicker-line-track" aria-hidden="true">
              <span className="w-full h-[2px] bg-[#231f20] block" />
              <span className="kicker-square-runner" />
            </div>
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#057078] tracking-tight leading-[1.2]">
            Customer service shouldn’t just be a department; it should be the entire company.
          </h2>
        </div>

        {/* 2-Ring Human-First Support Statement */}
        <p className="my-8 text-[15px] sm:text-base text-[#505c5b] leading-[1.8]">
          If bank ever called our number, it would be picked up in less than 2 rings with a friendly
          voice answering; “Shakti Infotech” From 10 am to 6 pm, there always somebody to pick up a
          call in 2 rings. No voice mail system; no routing to different departments. We treated our
          customers like our best friends. You don’t route your best friend’s call to an automated
          system!
        </p>

        {/* 3-Column Service Highlight Cards (.client_box_02) — Single Row from 600px+ */}
        <div className="grid grid-cols-1 min-[600px]:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-stretch">
          {HOME_SERVICE_CARDS.map((card) => (
            <div
              key={card.id}
              style={{ transitionDuration: `${card.durationMs}ms` }}
              className={`h-full service-fade-item ${isVisible ? 'is-service-visible' : ''}`}
            >
              <article className="service-box-card">
                <div className="service-box-card-icon">
                  <ResilientImage
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fallbackTitle={`${card.titleLine1} ${card.titleLine2}`}
                  />
                </div>
                <div className="service-box-card-body">
                  <h3 className="font-display service-box-card-title">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                  <p className="service-box-card-text">{card.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
