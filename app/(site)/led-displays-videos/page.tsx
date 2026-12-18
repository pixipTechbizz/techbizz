import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages/videos.css';

export const metadata: Metadata = {
  title: 'LED Display Videos | 4K MicroLED & Smart Digital Signage Showcase | TechBizz',
  description:
    'Watch high-resolution LED Display videos featuring 4K MicroLED walls, Smart Digital Signage, and interactive video boards by TechBizz. Explore our advanced LED technology for retail, corporate, and outdoor applications.',
};

export default function LedDisplaysVideosPage() {
  return (
    <div className="page-videos">
      <header className="header">
        <div className="header-overlay" />
        <h1>Our LED Display Installations</h1>
      </header>

      <section className="section mt-5">
        <div className="video-wrapper">
          <video src="/assets/video/bandboxv.mp4" controls muted playsInline />
        </div>
        <div className="content">
          <h1>Bandbox</h1>
          <p>
            At Bandbox, we installed our ULW LED display, designed for sleek aesthetics and
            effortless front access. The high-brightness screen ensures excellent visibility, making
            it ideal for premium retail environments.
          </p>
        </div>
      </section>

      <section className="led-installation-section py-5 px-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="section-title mb-3">Republic Media News LED Installation</h1>
              <p className="section-description">
                Techbizz Integrators proudly executed the LED screen installation at Republic Media
                News with utmost precision. The process involved structural setup, seamless module
                fitting, and final calibration to meet high broadcast standards.
              </p>
              <ul className="list-unstyled process-list">
                <li>✔ Structural frame setup</li>
                <li>✔ Module alignment and fixing</li>
                <li>✔ Power and data cabling</li>
                <li>✔ Final testing and calibration</li>
              </ul>
            </div>

            <div className="col-lg-6 d-flex justify-content-center">
              <div className="video-wrapper-4by3">
                <video id="ledVideo" controls>
                  <source src="/assets/video/video1 (1).mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="republic-gallery-section py-5 px-3">
        <div className="container">
          <h2 className="gallery-title text-center mb-4">Republic Media Site After Installation</h2>
          <div className="row g-4">
            <div className="col-sm-6 col-lg-4">
              <div className="gallery-img-wrapper">
                <img
                  src="/assets/img/image 9.jpg"
                  className="img-fluid gallery-img"
                  alt="Republic Media LED View 1"
                />
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div className="gallery-img-wrapper">
                <img
                  src="/assets/img/reovid1.jpg"
                  className="img-fluid gallery-img"
                  alt="Republic Media LED View 2"
                />
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div className="gallery-img-wrapper">
                <img
                  src="/assets/img/repvid3.jpg"
                  className="img-fluid gallery-img"
                  alt="Republic Media LED View 3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section mt-5">
        <div className="video-wrapper">
          <video src="/assets/video/westside.mp4" controls muted playsInline />
        </div>
        <div className="content">
          <h1 className="text-center">Westside LED Display Installation</h1>
          <p style={{ textAlign: 'justify' }}>
            At Westside, TechBizz installed its cutting-edge ULW LED display — engineered for
            ultra-slim aesthetics and seamless front access. Designed specifically for high-end
            retail environments, this high-brightness screen ensures exceptional clarity and
            visibility, even in brightly lit areas. The sleek integration enhances the store&apos;s
            premium visual identity while offering reliable performance for dynamic promotional
            content.
          </p>
        </div>
      </section>

      <section className="contact-section mt-5">
        <div className="container">
          <h2 className="contact-heading">Get in Touch with TechBizz Integrators</h2>
          <p className="contact-text">
            Looking for high-quality, custom LED display solutions for your business? Our expert
            team is ready to transform your vision into reality. Reach out today and let&apos;s
            create something spectacular together!
          </p>
          <Link href="/contact" className="btn contact-btn">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
