import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { TawkToWidget } from '@/components/TawkToWidget';

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="site-shell">
      <Navbar />
      {children}
      <Footer />
      <FloatingWhatsApp />
      <TawkToWidget />
    </div>
  );
}
