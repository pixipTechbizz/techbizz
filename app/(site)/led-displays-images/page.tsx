import type { Metadata } from 'next';
import Link from 'next/link';
import { ImageGalleryGrid } from '@/components/ImageGalleryGrid';
import '@/styles/pages/images.css';

export const metadata: Metadata = {
  title: 'LED Display Showcase | Ultra HD Video Walls & Digital Signage | TechBizz',
  description:
    "Explore TechBizz's LED Display Showcase featuring Ultra HD video walls, digital billboards, and large-format LED screens. See cutting-edge LED technology in action for retail, corporate, and outdoor applications.",
};

export default function LedDisplaysImagesPage() {
  return (
    <div className="page-images">
      <header className="header">
        <div className="header-overlay" />
        <h1>Our LED Display Installations</h1>
      </header>

      <ImageGalleryGrid />

      <section className="contact-section">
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
