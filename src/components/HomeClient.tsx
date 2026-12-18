'use client';

import AOS from 'aos';
import Link from 'next/link';
import { useEffect } from 'react';
import { GlimpseSection } from '@/components/GlimpseSection';
import { SITE_INFO } from '@/data/site-config';

const DISPLAY_GALLERY_IMAGES = [
  { src: '/assets/img/abpv.jpeg', alt: 'Broadcast Studio LED Display' },
  { src: '/assets/img/outdoor.jpg', alt: 'Outdoor LED Screen' },
  { src: '/assets/img/republic new.jpeg', alt: 'Republic Media LED Installation' },
  { src: '/assets/img/pune airport.jpg', alt: 'Pune Airport LED Display' },
  { src: '/assets/img/tredance.jpeg', alt: 'Commercial LED Screen' },
  { src: '/assets/img/bandbox.jpg', alt: 'Bandbox Retail LED Display' },
];

const CORE_ELEMENTS = [
  {
    icon: 'ri-user-smile-line',
    title: 'Customer Focus',
    description:
      'Your satisfaction drives everything we do — delivering tailored solutions that exceed expectations.',
    delay: 200,
  },
  {
    icon: 'ri-macbook-line',
    title: 'Innovation & Tech',
    description:
      'We stay at the forefront of LED & security tech, adapting rapidly to drive smart, modern solutions.',
    delay: 300,
  },
  {
    icon: 'ri-team-line',
    title: 'Talented People',
    description:
      'Driven by passionate experts who bring creativity, skill, and dedication to every project.',
    delay: 400,
  },
  {
    icon: 'ri-hand-heart-line',
    title: 'Enduring Bonds',
    description:
      'We build lasting relationships through trust, transparency, and exceptional service delivery.',
    delay: 500,
  },
];

const PROUD_INSTALLATIONS = [
  {
    img: '/assets/img/4kfinal.jpg',
    alt: '4K LED Video Wall',
    highlight: '4K',
    label: 'LED Video Wall',
    delay: 100,
  },
  {
    img: '/assets/img/picture100.png',
    alt: 'Largest Outdoor LED Video Wall',
    highlight: 'Largest',
    label: 'Outdoor LED Video Wall',
    delay: 200,
  },
  {
    img: '/assets/img/outdoor.jpeg',
    alt: 'Tallest Outdoor LED Video Wall',
    highlight: 'Tallest',
    label: 'Outdoor LED Video Wall',
    delay: 300,
  },
  {
    img: '/assets/img/aboutwow.jpeg',
    alt: 'Curved LED Video Wall',
    highlight: 'Curved',
    label: 'LED Video Wall',
    delay: 400,
  },
];

export function HomeClient() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <>
      {/* Header Section */}
      <section className="home-hero-section px-4 px-md-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <p className="text-uppercase text-secondary mb-2 fw-bold">Welcome to</p>
              <h1 className="display-4 fw-bold text-info">Techbizz Integrators</h1>
              <p className="lead mt-3">
                Delivering next-gen <strong>LED video wall displays</strong> and intelligent{' '}
                <strong>CCTV security systems</strong> to elevate your business visibility and
                protection — from smart retail spaces to high-end corporate environments.
              </p>
              <Link href="/about" className="btn btn-info btn-lg mt-4 px-4">
                Learn More
              </Link>
            </div>

            <div className="col-lg-6 text-center" data-aos="fade-left">
              <div className="img-container shadow-lg">
                <img
                  src="/assets/img/new header.jpeg"
                  alt="Techbizz LED Screen"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="home-about-section" id="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 about-image" data-aos="fade-up" data-aos-delay="100">
              <img src="/assets/img/aboutnw.jpg" alt="TechBizz LED Screen" />
            </div>

            <div className="col-md-6" data-aos="fade-left" data-aos-delay="200">
              <h6 className="text-uppercase fw-semibold">About Us</h6>
              <h2 className="about-heading mb-3">
                Welcome to the <span className="about-highlight">Techbizz Integrators</span>
              </h2>
              <p className="about-description">
                Established in 2013 under the visionary leadership of Shri Narender Kumar Garg,
                TechBizz Integrators has evolved into a prominent player in the{' '}
                <strong>Audio Visual &amp; Security Solutions</strong> industry. We specialize in{' '}
                <strong>LED display screens, digital signage systems, video walls, CCTV cameras</strong>
                , and end-to-end <strong>security and surveillance solutions</strong>.
              </p>
              <p className="about-description">
                With a robust portfolio including{' '}
                <strong>indoor and outdoor active LED video walls</strong>,{' '}
                <strong>conference room solutions</strong>, <strong>access control systems</strong>,{' '}
                <strong>parking management solutions</strong>, and{' '}
                <strong>intrusion detection alarms</strong>, we deliver cutting-edge, scalable and
                energy-efficient installations across industries.
              </p>
              <p className="about-description">
                At TechBizz Integrators, we are driven by{' '}
                <strong>innovation, reliability and client satisfaction</strong>. Our
                customer-centric approach ensures long-term partnerships by delivering{' '}
                <strong>cost-effective smart technology solutions</strong> tailored to your specific
                business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Elements Section */}
      <section className="core-elements" id="core-elements">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up">
            Our Core Elements of Business
          </h2>
          <p className="section-subtext" data-aos="fade-up" data-aos-delay="100">
            Powering growth through customer-first values, technology innovation, and strategic
            collaboration.
          </p>

          <div className="row gy-4">
            {CORE_ELEMENTS.map((item) => (
              <div
                className="col-md-6 col-lg-3"
                data-aos="fade-up"
                data-aos-delay={item.delay}
                key={item.title}
              >
                <div className="core-box">
                  <div className="core-icon">
                    <i className={item.icon} />
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Display Section */}
      <section className="dark-section mt">
        <div className="container">
          <h1>Discover Our Wide Variety of Display Options</h1>
          <p>
            Discover a wide range of LED display solutions with Techbizz Integrators, designed to
            cater to diverse needs, including public spaces, outdoor settings, commercial areas,
            conferences, professional environments, personal events, marketing campaigns, and more.
            Trust in our energy-efficient products that deliver exceptional performance wherever they
            are utilized.
          </p>
          <div className="images-row">
            {DISPLAY_GALLERY_IMAGES.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} />
            ))}
          </div>
        </div>
      </section>

      {/* Product / Services Section */}
      <section className="products-section animated-section">
        <div className="container text-center">
          <h1>Our Services</h1>
          <div className="row justify-content-center">
            <div className="col-md-4">
              <div className="card product-card">
                <img src="/assets/img/led card.jpg" alt="LED Screen" />
                <div className="card-body">
                  <h5 className="card-title">LED Screen</h5>
                  <p className="card-text">
                    Discover our state-of-the-art LED screens for vibrant and dynamic displays.
                  </p>
                  <Link href="/screen" className="custom-btn">
                    Learn More <i className="bi bi-arrow-right" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card product-card">
                <img src="/assets/img/cctv.jpg" alt="CCTV" />
                <div className="card-body">
                  <h5 className="card-title">CCTV</h5>
                  <p className="card-text">
                    Secure your property with our high-quality CCTV camera installation services.
                  </p>
                  <Link href="/cctv" className="custom-btn">
                    Learn More <i className="bi bi-arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proud Installations Section */}
      <section className="dark-section mt">
        <div className="container">
          <h1 className="text-center mb-4" data-aos="fade-up">
            We Are Proud To Have Installed
          </h1>
          <div className="row g-4">
            {PROUD_INSTALLATIONS.map((item) => (
              <div
                className="col-sm-6 col-md-3"
                data-aos="fade-up"
                data-aos-delay={item.delay}
                key={item.alt}
              >
                <div className="card">
                  <img src={item.img} className="card-img-top" alt={item.alt} />
                  <div className="card-body">
                    <h3 className="card-title">
                      <b style={{ fontSize: '1.5em' }}>{item.highlight}</b> {item.label}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Glimpse Section */}
      <GlimpseSection withAos />

      {/* Demo / Contact Strip */}
      <div className="container-fluid">
        <div className="row contact-section">
          <div className="col-md-4">
            <h3>Email Us</h3>
            <p>
              <a href={`mailto:${SITE_INFO.infoEmail}`} className="email-link">
                {SITE_INFO.infoEmail}
              </a>
              <a href={`mailto:${SITE_INFO.salesEmail}`} className="email-link">
                {SITE_INFO.salesEmail}
              </a>
            </p>
          </div>
          <div className="col-md-4">
            <h3>Looking for Expert Advice?</h3>
            <Link href="/demo" className="contact-btn">
              Schedule a Demo
            </Link>
            <Link href="/contact" className="contact-btn">
              Contact Us
            </Link>
          </div>
          <div className="col-md-4">
            <h3>Call Us</h3>
            <p>{SITE_INFO.phone}</p>
          </div>
        </div>
      </div>
    </>
  );
}
