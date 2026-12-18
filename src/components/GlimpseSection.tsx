'use client';

import { useState } from 'react';
import { CLIENT_PARTNER_LOGOS, GLIMPSE_SECTORS, SITE_INFO } from '@/data/site-config';

interface GlimpseSectionProps {
  withAos?: boolean;
  className?: string;
}

export function GlimpseSection({ withAos = false, className = '' }: GlimpseSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const aosAttr = (animation: string, delay?: number) =>
    withAos
      ? {
          'data-aos': animation,
          ...(delay !== undefined ? { 'data-aos-delay': delay } : {}),
        }
      : {};

  return (
    <>
      <section className={`glimpse-section animated-section ${className}`} id="glimpse">
        <div className="container">
          {/* Top Pill & Header */}
          <div className="text-center mb-5" {...aosAttr('fade-up')}>
            <span className="glimpse-badge">
              <i className="ri-sparkling-fill" /> A Glimpse of TechBizz
            </span>
            <h2 className="glimpse-title">Trusted by India&apos;s Leading Brands</h2>
            <p className="glimpse-subtitle">
              From national broadcast studios and Fortune 500 boardrooms to premier transit
              networks and high-street luxury retail — a glimpse into the diverse organizations
              that trust TechBizz turnkey integration and display solutions.
            </p>
          </div>

          {/* Impact Numbers Strip */}
          <div
            className="row g-3 mb-5 justify-content-center"
            {...aosAttr('fade-up', 100)}
          >
            <div className="col-6 col-md-3">
              <div className="glimpse-stat-card">
                <div className="stat-number">150+</div>
                <div className="stat-label">Trusted Enterprises</div>
                <div className="stat-desc">Leading National &amp; Global Brands</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="glimpse-stat-card">
                <div className="stat-number">10+ Yrs</div>
                <div className="stat-label">Industry Leadership</div>
                <div className="stat-desc">Delivering Excellence Since 2013</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="glimpse-stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Screens Deployed</div>
                <div className="stat-desc">MicroLED, 4K Video Walls &amp; DOOH</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="glimpse-stat-card">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Mission Uptime</div>
                <div className="stat-desc">24/7 Enterprise-Grade Reliability</div>
              </div>
            </div>
          </div>

          {/* Centerpiece: Brand Wall Showcase Frame */}
          <div
            className="glimpse-showcase-wrapper"
            {...aosAttr('zoom-in', 150)}
          >
            <div className="glimpse-frame-header">
              <div className="frame-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
                <span className="frame-label d-none d-sm-inline">
                  TechBizz Hall of Trust &bull; 150+ Enterprise Partners
                </span>
              </div>
              <div className="frame-actions">
                <span className="badge-inhouse d-none d-md-inline-flex">
                  <i className="ri-checkbox-circle-fill" /> 100% Commissioned In-House
                </span>
                <button
                  type="button"
                  className="btn-enlarge"
                  onClick={() => setModalOpen(true)}
                >
                  <i className="ri-fullscreen-line" /> <span>Enlarge Wall</span>
                </button>
              </div>
            </div>

            <div
              className="glimpse-img-box"
              onClick={() => setModalOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setModalOpen(true);
              }}
              title="Click to view full-resolution brand collage"
            >
              <div className="img-overlay-hint">
                <span>
                  <i className="ri-zoom-in-line" /> Click to inspect all 150+ brand logos
                </span>
              </div>
              <img
                src="/assets/img/glimpse-trusted-brands.png"
                alt="TechBizz Integrators - Trusted by Leading Brands"
                className="img-fluid glimpse-main-img"
              />
            </div>

            <div className="glimpse-frame-footer">
              <div className="d-flex align-items-center gap-2">
                <span className="live-dot" />
                <span>
                  Includes{' '}
                  <strong>
                    Google, Reliance, Adani, Delhi Metro (DMRC), IDFC First Bank, Deloitte,
                    Tata Tanishq, Republic Media
                  </strong>{' '}
                  and more.
                </span>
              </div>
              <span className="text-muted fst-italic">
                Sahibabad Assembly Unit &bull; Vasundhara HQ
              </span>
            </div>
          </div>

          {/* Industry Sectors Grid */}
          <div className="row g-4 mt-4" {...aosAttr('fade-up', 200)}>
            {GLIMPSE_SECTORS.map((sector) => (
              <div className="col-md-6 col-lg-3" key={sector.title}>
                <div className="glimpse-sector-card">
                  <div>
                    <div className={`sector-icon ${sector.iconBgClass}`}>
                      <i className={sector.iconClass} />
                    </div>
                    <h5>{sector.title}</h5>
                    <p>{sector.description}</p>
                  </div>
                  <div className="sector-brands">
                    {sector.brands.map((brand) => (
                      <span key={brand}>{brand}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Continuous Logo Slider Ribbon */}
          <div className="mt-5 pt-3 text-center" {...aosAttr('fade-up', 250)}>
            <h6
              className="text-uppercase text-secondary fw-bold mb-3"
              style={{ letterSpacing: '2px', fontSize: '12px' }}
            >
              Continuous Client Partners Ribbon
            </h6>
            <div className="slider-container">
              <div className="slider-track">
                {CLIENT_PARTNER_LOGOS.map((logo, idx) => (
                  <img key={`orig-${idx}`} src={logo.src} alt={logo.alt} />
                ))}
                {CLIENT_PARTNER_LOGOS.map((logo, idx) => (
                  <img key={`dup-${idx}`} src={logo.src} alt={logo.alt} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* React Lightbox Modal */}
      {modalOpen && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="glimpseModalLabel"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="modal-dialog modal-dialog-centered glimpse-modal-dialog"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content glimpse-modal-content">
                <div className="modal-header">
                  <div>
                    <h5 className="modal-title fw-bold text-white mb-0" id="glimpseModalLabel">
                      Trusted by Leading Brands
                      <span
                        className="badge bg-info text-dark ms-2"
                        style={{ fontSize: '11px' }}
                      >
                        150+ Clients
                      </span>
                    </h5>
                    <small className="text-muted">
                      TechBizz Integrators &bull; Official Brand Trust Collage
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    aria-label="Close"
                    onClick={() => setModalOpen(false)}
                  />
                </div>
                <div className="modal-body p-3 p-md-4">
                  <img
                    src="/assets/img/glimpse-trusted-brands.png"
                    alt="TechBizz Integrators - Trusted by Leading Brands Collage"
                    className="img-fluid rounded"
                  />
                </div>
                <div className="modal-footer d-flex justify-content-between align-items-center py-2 px-3 border-secondary">
                  <span className="text-muted small">
                    Sahibabad Facility &bull; Vasundhara Corporate HQ
                  </span>
                  <a
                    href={SITE_INFO.whatsappCollageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-success rounded-pill px-3"
                  >
                    <i className="ri-whatsapp-line me-1" /> Connect on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setModalOpen(false)} />
        </>
      )}
    </>
  );
}
