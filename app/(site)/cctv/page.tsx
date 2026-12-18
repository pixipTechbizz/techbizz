import type { Metadata } from 'next';
import { ContactCtaBanner } from '@/components/ContactCtaBanner';
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion';
import '@/styles/pages/cctv.css';

export const metadata: Metadata = {
  title: 'Best CCTV Camera Solutions | Installation & Security Services - Techbizz',
  description:
    'Discover top-quality CCTV camera solutions by TechBizz Integrators. We offer professional installation, maintenance, and security services for homes, offices, and commercial spaces.',
};

const CCTV_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'High-Definition Video Quality',
    imageSrc: '/assets/img/faq4.webp',
    paragraph:
      'CCTV cameras are equipped with advanced imaging technology that delivers sharp and clear visuals in HD or 4K resolution. This ensures that every detail, from license plates to facial features, is captured with precision. High-quality video output is essential for both real-time monitoring and reviewing recorded footage for security purposes.',
  },
  {
    id: 'faq2',
    question: 'Night Vision Capability',
    imageSrc: '/assets/img/night vision.jpg',
    paragraph:
      'Night vision-enabled cameras use infrared (IR) technology to record clear footage in low-light or completely dark environments. This feature is particularly useful for outdoor areas, parking lots, and nighttime security, allowing uninterrupted surveillance 24/7.',
  },
  {
    id: 'faq3',
    question: 'Motion Detection',
    imageSrc: '/assets/img/motion detection.jpg',
    paragraph:
      'Our CCTV cameras come with built-in motion sensors that trigger recording or alerts only when movement is detected. This not only conserves storage space but also ensures that any unusual activity is flagged immediately, helping you respond to potential threats in real-time.',
  },
  {
    id: 'faq4',
    question: 'Remote Monitoring',
    imageSrc: '/assets/img/remote montoring.webp',
    paragraph:
      'With remote monitoring, users can access live feeds or playback recordings from their CCTV cameras through a smartphone app, computer, or tablet. Whether you are at home, in the office, or traveling, this feature provides peace of mind by keeping you connected to your property at all times.',
  },
];

export default function CctvPage() {
  return (
    <div className="page-cctv">
      <section className="header-section">
        <div className="header-content">
          <h1 className="header-title">Secure Your Space with Techbizz CCTV Solutions</h1>
          <p className="header-subtitle">
            At Techbizz, we specialize in providing top-notch CCTV camera installation services for
            homes, offices, and businesses. Our advanced security solutions ensure 24/7
            surveillance, helping you protect what matters most.
          </p>
        </div>
      </section>

      <section id="products">
        <div className="container text-center mt-5">
          <h1>Analog CCTV Camera Solutions by Techbizz</h1>
          <p className="text-center">
            At TechBizz, we specialize in delivering dependable security solutions that ensure the
            safety of your property and assets. Our range of Analog Cameras combines affordability,
            reliability, and performance, making them an excellent choice for various surveillance
            needs.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-text text-md-start text-center">
              <h1>Why Choose Analog Camera?</h1>
              <ul style={{ lineHeight: 1.8 }}>
                <li>
                  <strong style={{ fontSize: '1.2em' }}>Budget-Friendly:</strong> Analog cameras
                  offer excellent value for money.
                </li>
                <li>
                  <strong style={{ fontSize: '1.2em' }}>Easy Installation:</strong> Simple wiring
                  and setup make installation quick.
                </li>
                <li>
                  <strong style={{ fontSize: '1.2em' }}>Reliable Monitoring:</strong> Stable and
                  uninterrupted surveillance.
                </li>
                <li>
                  <strong style={{ fontSize: '1.2em' }}>Compatibility:</strong> Seamless integration
                  with DVRs for enhanced functionality.
                </li>
              </ul>
            </div>
            <div className="col-md-6 content-image">
              <img src="/assets/img/analog1.jpg" alt="Analog CCTV" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light py-5 mt-5">
        <div className="container text-center">
          <h1 className="text-center mb-4">Features of Our Analog Camera</h1>
          <div className="row text-center mt-5">
            <div className="col-md-4">
              <div className="mb-3 feature-icon">
                <i className="bi bi-camera-video-fill" />
              </div>
              <h5>High-Resolution Video</h5>
              <p>Experience crisp and clear footage with advanced analog HD technology.</p>
            </div>
            <div className="col-md-4">
              <div className="mb-3 feature-icon">
                <i className="bi bi-moon-stars-fill" />
              </div>
              <h5>Night Vision</h5>
              <p>Round-the-clock monitoring with infrared technology.</p>
            </div>
            <div className="col-md-4">
              <div className="mb-3 feature-icon">
                <i className="bi bi-shield-fill-check" />
              </div>
              <h5>Durability</h5>
              <p>Weatherproof and vandal-resistant designs for all environments.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="applications-section">
        <h5>Applications of Analog CCTV Cameras</h5>
        <p>
          Analog CCTV cameras have been widely used for decades in various security and surveillance
          applications due to their affordability, ease of installation, and reliability. They
          continue to be a popular choice in different sectors where high-definition video is not a
          primary requirement. Below are some of the key applications of analog CCTV cameras:
        </p>
      </section>

      <div className="container1 py-5">
        <div className="card-scroll-container">
          <div className="application-card2">
            <img src="/assets/img/homecctv.png" alt="Home Security" />
            <h3>Home Security</h3>
            <p>
              Analog CCTV cameras are commonly used in residential areas to monitor entry points,
              backyards, and garages. Homeowners use these cameras for real-time surveillance,
              deterring theft, and keeping an eye on their property when away.
            </p>
          </div>
          <div className="application-card2">
            <img src="/assets/img/bankscctv.png" alt="Banks & Financial Institutions" />
            <h3>Banks &amp; Financial Institutions</h3>
            <p>
              Banks rely on CCTV surveillance to prevent fraud, monitor transactions, and ensure the
              safety of customers and employees. Analog CCTV systems are placed at ATMs, teller
              counters, and vault rooms for continuous surveillance.
            </p>
          </div>
          <div className="application-card2">
            <img src="/assets/img/hospitalcctv.jpg" alt="Hospitals & Healthcare Facilities" />
            <h3>Hospitals &amp; Healthcare Facilities</h3>
            <p>
              Healthcare institutions use analog CCTV cameras for monitoring patient areas,
              securing entry and exit points, and ensuring the safety of staff, visitors, and
              medical equipment.
            </p>
          </div>
          <div className="application-card2">
            <img src="/assets/img/hotelcctv.jpg" alt="Hotels & Restaurants" />
            <h3>Hotels &amp; Restaurants</h3>
            <p>
              Hospitality businesses use CCTV surveillance to improve security, monitor staff
              efficiency, and ensure the safety of guests by keeping an eye on lobbies, hallways,
              and dining areas.
            </p>
          </div>
        </div>
      </div>

      <section>
        <div className="container text-center mt-5">
          <h1 className="text-center">IP-Based CCTV Camera Services</h1>
          <p className="text-center">
            Enhance your security with advanced technology and seamless monitoring solutions from
            TechBizz.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5" style={{ color: '#333' }}>
            Why Choose IP-Based CCTV Cameras?
          </h2>
          <div className="row text-center">
            <div className="col-md-4">
              <div className="card border-light shadow-sm rounded p-4 h-100">
                <i className="bi bi-camera-video display-3 text-primary mb-3" />
                <h4 className="h5">High-Definition Video Quality</h4>
                <p className="text-muted">
                  Crystal-clear footage for detailed monitoring and review.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-light shadow-sm rounded p-4 h-100">
                <i className="bi bi-wifi display-3 text-primary mb-3" />
                <h4 className="h5">Remote Monitoring</h4>
                <p className="text-muted">
                  Access live feeds from anywhere in the world on your devices.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-light shadow-sm rounded p-4 h-100">
                <i className="bi bi-arrows-expand display-3 text-primary mb-3" />
                <h4 className="h5">Scalability</h4>
                <p className="text-muted">Easily add cameras to your system as your needs grow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="applications" className="py-5" style={{ backgroundColor: '#1c1c2e' }}>
        <div className="container">
          <h2 className="section-title text-center mb-5" style={{ color: '#ffd700' }}>
            Applications of IP-Based CCTV Cameras
          </h2>
          <p style={{ color: '#fefdf9' }}>
            IP-based CCTV cameras have revolutionized security monitoring by offering
            high-resolution video, remote access, and smart analytics. They are widely used across
            various industries to enhance safety, prevent unauthorized access, and monitor
            real-time activities. Below are some of the key applications of IP-based CCTV cameras
            in different sectors:
          </p>
        </div>
      </section>

      <section className="container my-5">
        <div className="row application-card">
          <div className="col-md-4">
            <img src="/assets/img/residential.jpg" alt="Residential Security" className="img-fluid" />
          </div>
          <div className="col-md-8">
            <h3>Residential Security</h3>
            <p>
              Homeowners can protect their properties with high-quality surveillance systems that
              offer 24/7 monitoring.
            </p>
            <ul>
              <li>
                <strong>Remote Access:</strong> View live footage from anywhere via mobile apps or
                web browsers.
              </li>
              <li>
                <strong>Motion Detection &amp; Alerts:</strong> Receive instant notifications when
                unusual activity is detected.
              </li>
              <li>
                <strong>Night Vision:</strong> Capture clear footage even in low-light conditions.
              </li>
              <li>
                <strong>Two-Way Audio:</strong> Communicate with visitors or deter intruders
                remotely.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img src="/assets/img/retailscctv.jpg" alt="Retail Stores" className="img-fluid" />
          </div>
          <div className="col-md-8">
            <h3>Retail Stores</h3>
            <p>
              Retail businesses use IP-based CCTV cameras to monitor customer activities, prevent
              theft, and ensure smooth operations.
            </p>
            <ul>
              <li>
                <strong>Theft Prevention:</strong> Identify and deter shoplifters with real-time
                monitoring.
              </li>
              <li>
                <strong>Customer Behavior Analysis:</strong> Understand shopping patterns and
                improve store layout.
              </li>
              <li>
                <strong>Employee Monitoring:</strong> Ensure staff follows standard operating
                procedures.
              </li>
              <li>
                <strong>Loss Prevention:</strong> Reduce shrinkage by keeping track of inventory
                movements.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img src="/assets/img/corporatecctv.jpg" alt="Corporate Offices" className="img-fluid" />
          </div>
          <div className="col-md-8">
            <h3>Corporate Offices</h3>
            <p>
              Businesses rely on IP-based cameras to enhance security and safeguard critical areas.
            </p>
            <ul>
              <li>
                <strong>Access Control:</strong> Monitor entry and exit points to prevent
                unauthorized access.
              </li>
              <li>
                <strong>Workplace Safety:</strong> Ensure employees adhere to safety protocols.
              </li>
              <li>
                <strong>Sensitive Data Protection:</strong> Secure areas containing confidential
                information.
              </li>
              <li>
                <strong>Time &amp; Attendance Monitoring:</strong> Verify employee work hours and
                movements.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img src="/assets/img/industrycctv.jpg" alt="Industrial Sites" className="img-fluid" />
          </div>
          <div className="col-md-8">
            <h3>Industrial Sites</h3>
            <p>
              Manufacturing plants and warehouses benefit from surveillance to maintain safety and
              operational efficiency.
            </p>
            <ul>
              <li>
                <strong>Equipment Monitoring:</strong> Ensure machines operate efficiently and
                detect malfunctions.
              </li>
              <li>
                <strong>Worker Safety Compliance:</strong> Enforce workplace safety rules and
                prevent accidents.
              </li>
              <li>
                <strong>Perimeter Security:</strong> Prevent unauthorized access to restricted
                areas.
              </li>
              <li>
                <strong>Incident Documentation:</strong> Record events for liability protection and
                compliance verification.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img
              src="/assets/img/educational.jpg"
              alt="Educational Institutions"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>Educational Institutions</h3>
            <p>
              Schools, colleges, and universities use IP-based CCTV cameras to create a safe
              environment for students and staff.
            </p>
            <ul>
              <li>
                <strong>Campus Security:</strong> Monitor school premises to prevent intrusions and
                vandalism.
              </li>
              <li>
                <strong>Student Safety:</strong> Ensure the well-being of students in classrooms,
                hallways, and playgrounds.
              </li>
              <li>
                <strong>Exam Surveillance:</strong> Prevent cheating and misconduct during
                examinations.
              </li>
              <li>
                <strong>Emergency Response:</strong> Provide authorities with real-time footage in
                case of emergencies.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="container text-center mt-5">
          <h1 className="text-center">ANPR CCTV Camera Services</h1>
          <p className="text-center">
            At TechBizz, we specialize in delivering state-of-the-art ANPR CCTV camera systems to
            enhance security and efficiency.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-text text-md-start text-center">
              <div className="row g-4">
                <div className="col-md-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title text-primary">Advanced Technology</h5>
                      <p className="card-text text-dark">
                        Our ANPR systems utilize cutting-edge technology for high-speed, accurate
                        license plate detection and recognition.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title text-success">Custom Solutions</h5>
                      <p className="card-text text-dark">
                        We design and implement solutions tailored to your specific objectives,
                        ensuring seamless integration and top performance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title text-info">Commitment to Quality</h5>
                      <p className="card-text text-dark">
                        We provide high-definition video capture, weather-resistant hardware, and
                        reliable data processing for efficient operations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 content-image">
              <img src="/assets/img/anpr1.jpg" alt="ANPR Camera" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>

      <section className="applications-section">
        <h5>Applications of ANPR CCTV Camera</h5>
        <p>
          Automatic Number Plate Recognition (ANPR) CCTV cameras are powerful tools for vehicle
          tracking, security, and automation across various sectors. These cameras use optical
          character recognition (OCR) to read vehicle license plates, process the data in
          real-time, and integrate with various systems for effective management. Below are the key
          applications of ANPR cameras, explained in detail:
        </p>
      </section>

      <div className="container my-5">
        <div className="row application-card1">
          <div className="col-md-6">
            <img
              src="/assets/img/parking cctv.png"
              alt="Parking Management"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6">
            <h2>Parking Management</h2>
            <p className="paragraphp">
              ANPR cameras are extensively used in parking facilities to enhance security and
              efficiency.
            </p>
            <ul>
              <li>
                <i className="fas fa-car" />
                <strong>Automated Entry &amp; Exit:</strong> The system detects vehicle number
                plates, allowing authorized vehicles to enter and exit without manual intervention.
              </li>
              <li>
                <i className="fas fa-credit-card" />
                <strong>Seamless Payment Integration:</strong> Parking fees can be calculated based
                on the duration of stay, eliminating the need for paper tickets.
              </li>
              <li>
                <i className="fas fa-parking" />
                <strong>Space Optimization:</strong> The system can track occupied and available
                spaces, improving parking space utilization.
              </li>
              <li>
                <i className="fas fa-shield-alt" />
                <strong>Security &amp; Monitoring:</strong> Helps identify unauthorized vehicles
                and alerts security personnel in case of suspicious activity.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card1">
          <div className="col-md-6 order-md-2">
            <img
              src="/assets/img/roadcctv.png"
              alt="Traffic Monitoring"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6 order-md-1">
            <h2>Traffic Monitoring</h2>
            <p>ANPR plays a vital role in managing and regulating road traffic effectively.</p>
            <ul>
              <li>
                <i className="fas fa-traffic-light" /> <strong>Traffic Analysis:</strong>{' '}
                Identifies congestion patterns and helps in better traffic flow management.
              </li>
              <li>
                <i className="fas fa-gavel" /> <strong>Enforcing Traffic Laws:</strong> Detects
                violations such as speeding, red-light jumping, or unauthorized lane usage.
              </li>
              <li>
                <i className="fas fa-exclamation-triangle" /> <strong>Incident Reporting:</strong>{' '}
                Captures footage of hit-and-run cases or accidents, aiding law enforcement in
                investigations.
              </li>
              <li>
                <i className="fas fa-search" /> <strong>Vehicle Blacklist Detection:</strong>{' '}
                Instantly identifies stolen or wanted vehicles through a centralized database.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card1">
          <div className="col-md-6">
            <img
              src="/assets/img/accesscctv.jpg"
              alt="Access Control"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6">
            <h2>Access Control</h2>
            <p>
              ANPR enhances security by restricting vehicle access in private or high-security
              areas.
            </p>
            <ul>
              <li>
                <i className="fas fa-home" /> <strong>Secure Gated Communities:</strong> Allows only
                registered vehicles to enter residential or commercial complexes.
              </li>
              <li>
                <i className="fas fa-building" /> <strong>Industrial &amp; Corporate Premises:</strong>{' '}
                Ensures only authorized personnel have access to restricted areas.
              </li>
              <li>
                <i className="fas fa-door-open" /> <strong>Barriers &amp; Gates:</strong> Eliminates
                the need for manual verification, speeding up the entry process.
              </li>
              <li>
                <i className="fas fa-clock" /> <strong>Time-Stamped Entry Records:</strong>{' '}
                Maintains logs of all vehicle movements for security audits.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card1">
          <div className="col-md-6 order-md-2">
            <img
              src="/assets/img/tollcctv.webp"
              alt="Toll Collection"
              className="img-fluid rounded"
            />
          </div>
          <div className="col-md-6 order-md-1">
            <h2>Toll Collection</h2>
            <p>ANPR automates toll collection, reducing congestion and improving efficiency.</p>
            <ul>
              <li>
                <i className="fas fa-money-bill-wave" />{' '}
                <strong>Automatic Toll Deduction:</strong> Links number plates to prepaid accounts,
                allowing seamless toll payments.
              </li>
              <li>
                <i className="fas fa-robot" /> <strong>Reduction in Manual Operations:</strong>{' '}
                Eliminates the need for toll booth staff, reducing operational costs.
              </li>
              <li>
                <i className="fas fa-road" /> <strong>Traffic Decongestion:</strong> Speeds up the
                toll payment process, preventing long queues at toll booths.
              </li>
              <li>
                <i className="fas fa-ban" /> <strong>Fraud Prevention:</strong> Identifies and flags
                vehicles attempting to evade toll payments.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <FaqAccordion title="Key features of CCTV Camera" items={CCTV_FAQ_ITEMS} />

      <ContactCtaBanner />
    </div>
  );
}
