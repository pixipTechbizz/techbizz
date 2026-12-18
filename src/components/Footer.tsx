import Link from 'next/link';
import { SITE_INFO } from '@/data/site-config';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4">
          {/* Logo Section */}
          <div className="col-lg-3 col-md-6 text-center text-md-start">
            <div className="logo">
              <img
                src="/assets/img/logo techbizz.png"
                alt={SITE_INFO.shortName}
                className="img-fluid"
                style={{ maxHeight: '70px' }}
              />
            </div>
            <p className="mt-2" style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
              {SITE_INFO.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h3>Quick Links</h3>
            <ul className="list-unstyled">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/screen">LED Displays</Link>
              </li>
              <li>
                <Link href="/cctv">CCTV Systems</Link>
              </li>
              <li>
                <Link href="/case">Case Studies</Link>
              </li>
              <li>
                <Link href="/career">Careers</Link>
              </li>
              <li>
                <Link href="/hr-portal">
                  <i className="bi bi-shield-lock me-1 text-warning" /> HR Portal
                </Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="col-lg-3 col-md-6">
            <h3>Contact Us</h3>
            <p style={{ fontSize: '0.88rem' }}>
              <i className="bi bi-geo-alt me-1" />
              <strong>Regd. Office:</strong> {SITE_INFO.regdOffice}
            </p>
            <p style={{ fontSize: '0.88rem' }}>
              <i className="bi bi-building me-1" />
              <strong>Works:</strong> {SITE_INFO.worksAddress}
            </p>
            <p style={{ fontSize: '0.88rem' }}>
              <i className="bi bi-envelope me-1" />
              <a href={`mailto:${SITE_INFO.infoEmail}`}>{SITE_INFO.infoEmail}</a>
              <br />
              <i className="bi bi-envelope me-1" />
              <a href={`mailto:${SITE_INFO.salesEmail}`}>{SITE_INFO.salesEmail}</a>
            </p>
            <p style={{ fontSize: '0.88rem' }}>
              <i className="bi bi-telephone me-1" />
              <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a> /{' '}
              <a href={SITE_INFO.mobileHref}>{SITE_INFO.mobile}</a>
            </p>
          </div>

          {/* Social Media */}
          <div className="col-lg-3 col-md-6 text-center text-md-start">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>
              <a
                href={SITE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin" />
              </a>
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fab fa-youtube" />
              </a>
            </div>
            <div className="mt-3">
              <a
                href={SITE_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm text-white px-3 py-2 rounded-pill d-inline-flex align-items-center gap-2"
                style={{ background: '#25D366', fontWeight: 600 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.98-.15.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.3-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.62.12.17 1.78 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z" />
                </svg>
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {SITE_INFO.companyName} 2026. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
