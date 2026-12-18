import { SITE_INFO } from '@/data/site-config';

interface FloatingWhatsAppProps {
  href?: string;
  title?: string;
  compact?: boolean;
}

export function FloatingWhatsApp({
  href = SITE_INFO.whatsappDefaultUrl,
  title = 'Chat with Techbizz on WhatsApp',
  compact = false,
}: FloatingWhatsAppProps) {
  return (
    <div
      className="floating-whatsapp-container"
      style={{ position: 'fixed', bottom: '25px', left: '25px', zIndex: 999999 }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        style={
          compact
            ? {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '56px',
                height: '56px',
                background: '#25D366',
                color: '#ffffff',
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '30px',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
                padding: 0,
              }
            : undefined
        }
        title={title}
      >
        {!compact && <span className="whatsapp-pulse" />}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ display: 'block', flexShrink: 0 }}
        >
          <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.98-.15.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.3-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.62.12.17 1.78 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z" />
        </svg>
        {!compact && <span className="whatsapp-text">Chat on WhatsApp</span>}
      </a>
    </div>
  );
}
