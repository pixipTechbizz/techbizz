import type { Metadata } from 'next';
import { CareerPortalClient } from '@/components/CareerPortalClient';
import '@/styles/pages/career.css';

export const metadata: Metadata = {
  title: 'Careers & Opportunities | Techbizz Integrators Private Limited',
  description:
    'Explore exciting career opportunities at Techbizz Integrators. Join our team of LED video wall engineers, AutoCAD designers, and electronic security specialists.',
};

export default function CareerPage() {
  return <CareerPortalClient />;
}
