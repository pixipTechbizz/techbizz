import type { Metadata } from 'next';
import Link from 'next/link';
import { AboutStats } from '@/components/AboutStats';
import { ContactCtaBanner } from '@/components/ContactCtaBanner';
import '@/styles/pages/about.css';

export const metadata: Metadata = {
  title: 'About Techbizz Integrators | Experts in LED Displays & CCTV Solutions',
  description:
    'Discover TechBizz Integrators — experts in LED displays, digital signage, and CCTV solutions. Learn about our mission, values, and commitment to delivering top-tier visual and security solutions.',
};

export default function AboutPage() {
  return (
    <div className="page-about">
      <section className="header-section">
        <div className="header-content">
          <h1 className="header-title">Welcome to Techbizz</h1>
          <p className="header-subtitle">
            Your trusted partner for CCTV and LED screen solutions.
          </p>
        </div>
      </section>

      <section className="about-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="/assets/img/cctvab.jpg"
                alt="CCTV Installation"
                className="img-fluid rounded shadow animate-slide-in"
              />
            </div>
            <div className="col-md-6">
              <h2 className="mb-3 animate-fade-in">Who We Are</h2>
              <p className="animate-fade-in">
                At Techbizz, we specialize in providing state-of-the-art CCTV camera and LED
                screen solutions to keep your business and home secure. With years of experience
                and a dedication to quality, we ensure your needs are met with precision and
                reliability.
              </p>
              <ul className="list-group list-group-flush">
                <li className="list-group-item animate-fade-in">
                  <i className="bi bi-shield-check text-primary me-2" />
                  Advanced security solutions
                </li>
                <li className="list-group-item animate-fade-in">
                  <i className="bi bi-camera-video text-primary me-2" />
                  High-quality CCTV cameras
                </li>
                <li className="list-group-item animate-fade-in">
                  <i className="bi bi-display text-primary me-2" />
                  Stunning LED display screens
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <AboutStats />

      <section className="content-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="content-text text-center">
              <h1>What Techbizz Offers</h1>
              <p>
                At Techbizz, we empower businesses and individuals with state-of-the-art solutions
                for CCTV surveillance systems and LED display technology. Our mission is to deliver
                advanced, reliable, and customized solutions that meet your security and
                communication needs while exceeding your expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cctv-section text-center text-md-start mb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1>Innovative CCTV Solutions</h1>
              <p>
                Security is more than just a necessity—it&apos;s peace of mind. At TechBizz, we
                provide comprehensive CCTV solutions that offer:
              </p>
              <ul className="feature-list text-start">
                <li>High-definition video surveillance for crystal-clear monitoring.</li>
                <li>
                  Smart features, including motion detection, facial recognition, and real-time
                  alerts.
                </li>
                <li>
                  Seamless integration with mobile and desktop platforms for remote access anytime,
                  anywhere.
                </li>
              </ul>
              <p>
                Whether safeguarding your home, business, or large-scale facilities, our CCTV
                systems ensure you stay protected around the clock.
              </p>
              <Link href="/cctv" className="btn btn-primary btn-lg">
                Learn More <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="col-md-6">
              <img
                src="/assets/img/aboutcctv.jpg"
                alt="CCTV Solutions"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="cctv-section text-center text-md-start mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="/assets/img/aboutscreen.jpg"
                alt="LED Screen Solutions"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h1>Dynamic LED Screen Solutions</h1>
              <p>
                Our cutting-edge LED screen solutions are designed to captivate and engage. From
                immersive displays to impactful digital signage, we offer:
              </p>
              <ul className="feature-list text-start">
                <li>Custom-sized LED panels for both indoor and outdoor applications.</li>
                <li>High-resolution displays with vibrant colors and unmatched clarity.</li>
                <li>Solutions tailored to advertising, events, presentations, and more.</li>
              </ul>
              <p>
                With our LED technology, we help you create unforgettable visual experiences that
                leave a lasting impression.
              </p>
              <Link href="/screen" className="btn btn-primary btn-lg">
                Learn More <i className="bi bi-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="content-text text-center">
              <h1>Why Choose Us?</h1>
              <p>
                At Techbizz, we&apos;re not just about delivering technology—we&apos;re about
                delivering value, trust, and excellence. Here&apos;s what sets us apart:
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="container">
          <div className="row gy-4">
            <div className="col-md-6 col-lg-3">
              <div className="card feature-card card-expertise shadow-sm text-center p-4">
                <div className="feature-icon">
                  <i className="bi bi-lightbulb-fill" />
                </div>
                <h4>Proven Expertise</h4>
                <p>
                  With extensive experience in the CCTV and LED display industry, we deliver
                  cutting-edge, reliable solutions for every project.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card feature-card card-customized shadow-sm text-center p-4">
                <div className="feature-icon">
                  <i className="bi bi-tools" />
                </div>
                <h4>Customized Solutions</h4>
                <p>
                  We tailor every solution to your unique needs, ensuring seamless integration with
                  your vision and goals.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card feature-card card-support shadow-sm text-center p-4">
                <div className="feature-icon">
                  <i className="bi bi-headset" />
                </div>
                <h4>Unwavering Supports</h4>
                <p>
                  Our support doesn&apos;t stop at delivery. We&apos;re with you through
                  installation, maintenance, and beyond.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card feature-card card-quality shadow-sm text-center p-4">
                <div className="feature-icon">
                  <i className="bi bi-award-fill" />
                </div>
                <h4>Commitment to Quality</h4>
                <p>
                  Excellence is our promise. We ensure top-notch quality in every product and
                  service we provide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section text-center">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="row">
            <div className="col-12 col-md-4">
              <i className="icon fas fa-shield-alt" />
              <h4>Security</h4>
              <p>
                We prioritize your safety with advanced technologies and reliable installations to
                protect your business and assets. Our security solutions are designed to provide
                peace of mind, knowing your data and operations are in safe hands.
              </p>
            </div>
            <div className="col-12 col-md-4">
              <i className="icon fas fa-lightbulb" />
              <h4>Innovation</h4>
              <p>
                Innovation drives us to stay ahead of the curve. We constantly explore new
                technologies, trends, and processes to deliver cutting-edge solutions that address
                your challenges and help you grow.
              </p>
            </div>
            <div className="col-12 col-md-4">
              <i className="icon fas fa-users" />
              <h4>Customer Focus</h4>
              <p>
                Our clients are at the heart of everything we do. We are committed to providing
                exceptional service, support, and custom solutions tailored to your unique needs,
                ensuring long-lasting relationships built on trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container wow-section">
        <div className="row align-items-center">
          <div className="col-lg-6 wow-image">
            <img src="/assets/img/aboutwow.jpeg" alt="Digital Display" />
          </div>
          <div className="col-lg-6 wow-content">
            <h2>Elevating Visual Excellence</h2>
            <p>
              A true &ldquo;WOW&rdquo; factor isn&apos;t just about catching eyes—it&apos;s about
              leaving a lasting impact. At TechBizz, we redefine digital display experiences,
              ensuring every installation captivates, engages, and transforms spaces. Our mission
              is to push the boundaries of innovation, crafting high-performance LED solutions that
              seamlessly blend technology and aesthetics. Whether it&apos;s a retail store, a
              corporate hub, or an outdoor landmark, our displays don&apos;t just show content—they
              create unforgettable brand stories. With simplicity at our core, we deliver
              cutting-edge yet effortless solutions, making digital transformation smooth and
              stunning.
            </p>
          </div>
        </div>
      </section>

      <section className="container wow-section">
        <div className="row align-items-center">
          <div className="col-lg-6 wow-content">
            <h2>Team-Techbizz Integrators</h2>
            <p>
              At TeamTechbizz, we live by one rule—experiment, learn, and innovate. We are
              relentless in our pursuit of excellence, never settling for the status quo but
              shaping the future on our terms. Our team is a blend of visionaries, problem-solvers,
              and trailblazers—each bringing a distinct energy, whether from Earth, the Moon, or
              beyond. Like a masterfully crafted recipe, we combine bold thinkers, fearless doers,
              entrepreneurial minds, and seasoned experts to create something truly extraordinary.
            </p>
          </div>
          <div className="col-lg-6 wow-image">
            <img src="/assets/img/team.jpg" alt="Team Techbizz" />
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <h2 className="mission-heading">Our Mission</h2>
          <p className="mission-content">
            At Techbizz, our mission is to revolutionize <strong>LED screen technology</strong> and{' '}
            <strong>CCTV solutions</strong>, setting new benchmarks in digital innovation and
            security. We strive to be a global leader in{' '}
            <strong>Digital Out-of-Home (DOOH) displays</strong> and{' '}
            <strong>advanced surveillance systems</strong> by continuously innovating, leveraging
            global partnerships, and delivering high-quality, future-ready solutions.
          </p>
          <p className="mission-content">
            Our goal is to enhance brand visibility through{' '}
            <strong>cutting-edge LED displays</strong> and ensure seamless security with{' '}
            <strong>intelligent CCTV solutions</strong>. By integrating technology with creativity,
            we empower businesses with impactful visual communication and reliable security
            infrastructure.
          </p>
        </div>
      </section>

      <ContactCtaBanner />
    </div>
  );
}
