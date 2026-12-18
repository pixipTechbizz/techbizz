'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SITE_INFO } from '@/data/site-config';

type DropdownKey = 'services' | 'gallery' | 'about' | null;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <div className="navbar-wrapper sticky-top" ref={navRef}>
      <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
        <div className="container-fluid">
          <Link className="navbar-brand" href="/">
            <img
              src="/assets/img/logo techbizz.png"
              alt={SITE_INFO.shortName}
              className="logo1"
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarNav"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            className={`collapse navbar-collapse${mobileOpen ? ' show' : ''}`}
            id="navbarNav"
          >
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link
                  className={`nav-link${pathname === '/' ? ' active' : ''}`}
                  href="/"
                >
                  Home
                </Link>
              </li>

              <li className={`nav-item dropdown${openDropdown === 'services' ? ' show' : ''}`}>
                <a
                  className={`nav-link dropdown-toggle${
                    pathname === '/screen' || pathname === '/cctv' ? ' active' : ''
                  }`}
                  href="#services"
                  role="button"
                  aria-expanded={openDropdown === 'services'}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('services');
                  }}
                >
                  Services
                </a>
                <ul
                  className={`dropdown-menu${openDropdown === 'services' ? ' show' : ''}`}
                >
                  <li>
                    <Link className="dropdown-item" href="/screen">
                      LED Display
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/cctv">
                      CCTV Camera
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link
                  className={`nav-link${pathname === '/case' ? ' active' : ''}`}
                  href="/case"
                >
                  Case Study
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" href="/#glimpse">
                  Glimpse
                </Link>
              </li>

              <li className={`nav-item dropdown${openDropdown === 'gallery' ? ' show' : ''}`}>
                <a
                  className={`nav-link dropdown-toggle${
                    pathname === '/led-displays-images' || pathname === '/led-displays-videos'
                      ? ' active'
                      : ''
                  }`}
                  href="#gallery"
                  role="button"
                  aria-expanded={openDropdown === 'gallery'}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('gallery');
                  }}
                >
                  Gallery
                </a>
                <ul
                  className={`dropdown-menu${openDropdown === 'gallery' ? ' show' : ''}`}
                >
                  <li>
                    <Link className="dropdown-item" href="/led-displays-images">
                      Images
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/led-displays-videos">
                      Videos
                    </Link>
                  </li>
                </ul>
              </li>

              <li className={`nav-item dropdown${openDropdown === 'about' ? ' show' : ''}`}>
                <a
                  className={`nav-link dropdown-toggle${
                    pathname === '/about' || pathname === '/certificate' ? ' active' : ''
                  }`}
                  href="#about"
                  role="button"
                  aria-expanded={openDropdown === 'about'}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('about');
                  }}
                >
                  About Us
                </a>
                <ul
                  className={`dropdown-menu${openDropdown === 'about' ? ' show' : ''}`}
                >
                  <li>
                    <Link className="dropdown-item" href="/about">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/certificate">
                      Certifications
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link
                  className={`nav-link${pathname === '/career' ? ' active' : ''}`}
                  href="/career"
                >
                  Careers
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className={`nav-link${pathname === '/contact' ? ' active' : ''}`}
                  href="/contact"
                >
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-2">
              <a
                href={SITE_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm text-white rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1 shadow-sm"
                style={{ background: '#25D366', fontSize: '13px', fontWeight: 600 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.98-.15.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.3-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.62.12.17 1.78 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z" />
                </svg>
                <span>WhatsApp Desk</span>
              </a>
              <Link href="/hr-portal" className="nav-admin-icon" title="HR Admin CMS">
                <i className="bi bi-shield-lock" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
