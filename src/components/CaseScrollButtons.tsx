'use client';

interface CaseTargetButton {
  target: string;
  label: string;
  featured?: boolean;
}

const BUTTONS: CaseTargetButton[] = [
  { target: 'glimpse', label: 'Glimpse of TechBizz', featured: true },
  { target: 'dooh', label: 'DOOH' },
  { target: 'corporate', label: 'Corporate' },
  { target: 'retail', label: 'Retail' },
  { target: 'broadcast', label: 'Broadcast' },
  { target: 'transportation', label: 'Transportation' },
];

export function CaseScrollButtons() {
  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 text-center">
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {BUTTONS.map((btn) => (
              <button
                key={btn.target}
                type="button"
                className="custom-btn01 scroll-btn"
                onClick={() => scrollToSection(btn.target)}
                style={
                  btn.featured
                    ? {
                        background: 'linear-gradient(135deg, #00d2ff, #8f6cf6)',
                        color: '#fff',
                        fontWeight: 700,
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(0, 210, 255, 0.4)',
                      }
                    : undefined
                }
              >
                {btn.featured && <i className="ri-sparkling-fill me-1" />}
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
