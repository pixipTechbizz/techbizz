import type { Metadata } from 'next';
import Link from 'next/link';
import { DemoForm } from '@/components/DemoForm';
import { SITE_INFO } from '@/data/site-config';
import '@/styles/pages/demo.css';

export const metadata: Metadata = {
  title: 'Experience Center & Live Demo | Techbizz LED Display & Digital Signage',
  description:
    'Visit the TechBizz Experience Center for a live demo of LED displays, digital signage, and CCTV solutions. See our products in action before making a decision!',
};

export default function DemoPage() {
  return (
    <div className="page-demo">
      <section className="experience-center">
        <div>
          <h1 className="section-title">Experience Center</h1>
          <p className="section-description">
            Kindly fill in your requirements in the form or call on{' '}
            <span style={{ color: 'rgb(224, 60, 23)', fontWeight: 'bold' }}>
              {SITE_INFO.phone}
            </span>{' '}
            to get direct guidance from our experts.
          </p>
          <Link href="/contact" className="btn btn-primary mt-3">
            Visit Us
          </Link>
        </div>
      </section>

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="contact-form">
              <DemoForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
