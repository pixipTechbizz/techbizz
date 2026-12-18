import type { Metadata, Viewport } from 'next';
import '@/styles/pages/hr-portal.css';

export const metadata: Metadata = {
  title: 'HR Careers CMS & Job Manager | Techbizz Integrators',
  description: 'Techbizz Integrators HR Recruitment & Job Portal',
  manifest: '/manifest-hr.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Techbizz HR',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#ffffff',
};

export default function HrPortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="hr-portal-shell">{children}</div>;
}
