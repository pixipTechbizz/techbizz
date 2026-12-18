import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';

export const metadata: Metadata = {
  title: 'Techbizz Integrators | LED Display, Digital Signage & CCTV Solutions',
  description:
    'TechBizz Integrators offers professional LED display installation, digital signage, and CCTV camera solutions for retail, corporate, and commercial spaces. Get a quote today!',
};

export default function HomePage() {
  return <HomeClient />;
}
