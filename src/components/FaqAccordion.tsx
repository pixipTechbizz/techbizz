'use client';

import { useState } from 'react';

export interface FaqItem {
  id: string;
  question: string;
  imageSrc: string;
  imageAlt?: string;
  bullets?: string[];
  paragraph?: string;
}

interface FaqAccordionProps {
  title: string;
  items: FaqItem[];
}

export function FaqAccordion({ title, items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      className="faq-section py-5"
      style={{
        backgroundImage:
          "url('https://demo.casethemes.net/aimo/wp-content/uploads/2024/11/bg-faq-h1.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container text-center">
        <h2 className="mb-4 fw-bold display-4">{title}</h2>
        <div className="accordion" id="faqAccordion">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div className="accordion-item mb-3" key={item.id}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button${isOpen ? '' : ' collapsed'}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={item.id}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    {item.question}
                  </button>
                </h2>
                <div
                  id={item.id}
                  className={`accordion-collapse collapse${isOpen ? ' show' : ''}`}
                >
                  <div className="accordion-body d-flex flex-column flex-md-row align-items-start gap-4 text-start">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt || 'FAQ Illustration'}
                      className="img-fluid rounded"
                      style={{ maxWidth: '200px' }}
                    />
                    <div className="m-0">
                      {item.bullets && (
                        <ul>
                          {item.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {item.paragraph && <p className="m-2">{item.paragraph}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
