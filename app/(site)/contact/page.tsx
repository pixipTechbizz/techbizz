import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { SITE_INFO } from '@/data/site-config';
import '@/styles/pages/contact.css';

export const metadata: Metadata = {
  title: 'Contact Techbizz Integrators | LED Display, Digital Signage & CCTV Experts',
  description:
    'Reach out to TechBizz Integrators for top-notch LED display, digital signage, and CCTV solutions. Contact us today for expert consultation and support!',
};

export default function ContactPage() {
  return (
    <div className="page-contact">
      <section className="header-section">
        <div className="header-content">
          <h1 className="header-title">Welcome to TechBizz</h1>
          <p className="header-subtitle">
            Your trusted partner for CCTV and LED screen installations.
          </p>
        </div>
      </section>

      <div className="content-text text-center mt-5 mb-5">
        <p>If You Have Any Query, Feel Free To Contact Us</p>
      </div>

      <section>
        <div className="container-fluid1 py-5" style={{ backgroundColor: '#1e1e2f', margin: '15px' }}>
          <div className="container">
            <h1 className="text-white text-center mt-5 mb-5 fs-40">Contact Us Now</h1>

            <div className="row text-center text-white">
              <div className="col-md-3 col-sm-6 mb-4">
                <div>
                  <i className="fas fa-map-marker-alt fa-3x text-primary mb-3" />
                  <h5 className="text-uppercase">Headquarters</h5>
                  <p>
                    2007, SECTOR 16 A,
                    <br />
                    VASUNDHRA, GHAZIABAD,
                    <br />
                    UTTAR PRADESH 201012 INDIA
                  </p>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div>
                  <i className="fas fa-phone-alt fa-3x text-primary mb-3" />
                  <h5 className="text-uppercase">Phone</h5>
                  <p>{SITE_INFO.phone}</p>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div>
                  <i className="fas fa-envelope fa-3x text-primary mb-3" />
                  <h5 className="text-uppercase">Business &amp; Branding Cooperation</h5>
                  <p>
                    <a href={`mailto:${SITE_INFO.infoEmail}`} className="text-white d-block">
                      {SITE_INFO.infoEmail}
                    </a>
                    <a href={`mailto:${SITE_INFO.salesEmail}`} className="text-white d-block">
                      {SITE_INFO.salesEmail}
                    </a>
                  </p>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-4">
                <div>
                  <i className="fas fa-industry fa-3x text-primary mb-3" />
                  <h5 className="text-uppercase">Warehouse Address</h5>
                  <p>
                    PLOT NO-1250, Gali No-11, Rajeev Colony, SAHIBABAD
                    <br />
                    GHAZIABAD, UP-201001 INDIA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container text-center mb-5">
          <h1>Have questions? Contact us!</h1>
          <h5>Please feel free to leave your message. We will reply to you as soon as possible.</h5>
        </div>

        <ContactForm />
      </section>

      <section className="location-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 location-info">
              <h1 className="mb-4">Our Location</h1>
              <p>Feel free to visit our office for any inquiries or collaborations!</p>
              <p>
                <i className="bi bi-geo-alt-fill" /> <strong>Address:</strong> 2007, SECTOR 16 A,
                VASUNDHRA, GHAZIABAD, UTTAR PRADESH 201012 INDIA
              </p>
              <p>
                <i className="bi bi-telephone-fill" /> <strong>Phone:</strong> {SITE_INFO.phone}
              </p>
            </div>

            <div className="col-md-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.018798834281!2d77.35606107409546!3d28.659155782873782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfba91ac6e0b5%3A0x55fbb1f3c32623e9!2sTECHBIZZ%20INTEGRATORS%20PVT.LTD!5e0!3m2!1sen!2sin!4v1736512025799!5m2!1sen!2sin"
                className="map-container"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Techbizz Integrators Location Map"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
