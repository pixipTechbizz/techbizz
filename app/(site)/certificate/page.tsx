import type { Metadata } from 'next';
import { ContactCtaBanner } from '@/components/ContactCtaBanner';
import '@/styles/pages/certificate.css';

export const metadata: Metadata = {
  title: 'Techbizz Certifications & Awards | Industry Recognition & Excellence',
  description:
    'TechBizz Integrators is recognized for excellence with industry-leading certifications and awards. Explore our achievements that highlight our expertise and quality work.',
};

const CERTIFICATES = [
  {
    img: '/assets/img/certi3.png',
    alt: 'ISO 9001 Certificate',
    title: 'ISO 9001 Certified',
    description:
      'TechBizz is proud to be ISO 9001 Certified, a testament to our unwavering commitment to quality, efficiency, and customer satisfaction. This certification signifies that our LED display solutions and CCTV security systems meet international standards of excellence in design, development, and service delivery.',
  },
  {
    img: '/assets/img/certi1.png',
    alt: 'CE Certificate',
    title: 'Conformité Européenne (CE) certification',
    description:
      'Techbizz is CE Certified, ensuring that our LED display solutions and CCTV security systems comply with European safety, health, and environmental standards. This certification demonstrates our commitment to delivering high-quality, safe, and eco-friendly digital solutions that meet global regulatory requirements.',
  },
  {
    img: '/assets/img/certi2.png',
    alt: 'FCC Certificate',
    title: "Federal Communications Commission's (FCC) certification",
    description:
      'TechBizz is FCC Certified, signifying our LED display solutions and CCTV security systems comply with stringent Federal Communications Commission (FCC) regulations for electromagnetic interference (EMI) and radio frequency (RF) emissions. This certification ensures that our products meet U.S. safety and operational standards, making them reliable and secure for diverse applications.',
  },
  {
    img: '/assets/img/rohs-compliance-certificate.jpg',
    alt: 'RoHS Compliance Certificate',
    title: 'RoHS Restriction of Hazardous Substances Certificate',
    description:
      'TechBizz is proud to be RoHS Certified, ensuring that our LED display solutions and CCTV security systems comply with the Restriction of Hazardous Substances (RoHS) directive. This certification guarantees that our products are manufactured without harmful substances, making them safe, environmentally friendly, and sustainable. Eco-Friendly Manufacturing — Free from hazardous materials like lead, mercury, cadmium, and other toxic substances.',
  },
  {
    img: '/assets/img/certi5.jpg',
    alt: 'Certificate of Incorporation',
    title: 'Certificate of incorporation',
    description:
      'TechBizz is officially incorporated, marking our legitimate presence as a trusted provider of LED display solutions and CCTV security systems. Our Certificate of Incorporation signifies our legal foundation, enabling us to operate as a recognized business entity committed to innovation, quality, and excellence in digital display and security solutions.',
  },
];

export default function CertificatePage() {
  return (
    <div className="page-certificate">
      <section className="certificate-section">
        <div className="container">
          <h1 className="text-center mb-4">Certifications</h1>
          <div className="row justify-content-center">
            {CERTIFICATES.map((cert) => (
              <div className="col-md-5 m-2" key={cert.title}>
                <div className="certificate-card">
                  <img src={cert.img} alt={cert.alt} />
                  <div className="certificate-title">{cert.title}</div>
                  <p className="certificate-description">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner />
    </div>
  );
}
