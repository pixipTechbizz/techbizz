import type { Metadata } from 'next';
import { ContactCtaBanner } from '@/components/ContactCtaBanner';
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion';
import '@/styles/pages/screen.css';

export const metadata: Metadata = {
  title: 'LED Screens & Digital Displays | Specifications & Features - Techbizz',
  description:
    "Explore TechBizz's LED screens and digital displays with detailed specifications and features. Perfect for retail, corporate, and commercial applications. Learn more!",
};

const SCREEN_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Superior Image and Video Quality',
    imageSrc: '/assets/img/super (2).webp',
    bullets: [
      'LED screens from Techbizz set a new standard for image quality, delivering breathtaking visuals that captivate and engage audiences.',
      'Whether you are showcasing detailed presentations, vibrant advertisements, or immersive entertainment, our LED screens support HD and 4K resolutions to ensure unparalleled clarity.',
      'Our LED technology incorporates advanced color calibration to produce vivid, true-to-life colors.',
      'High contrast ratios ensure that light and dark areas are perfectly balanced, enhancing the depth and realism of the visuals.',
    ],
  },
  {
    id: 'faq2',
    question: 'Energy Efficiency',
    imageSrc: '/assets/img/energy01 (1).jpg',
    bullets: [
      'Our LED screens are designed with energy efficiency at their core, offering significant cost savings and a smaller environmental footprint.',
      'Unlike traditional display technologies, LEDs consume significantly less power while delivering superior brightness and performance.',
      'By minimizing energy usage, our screens contribute to lower carbon emissions and promote sustainable practices.',
      'Energy-efficient technology not only saves power but also enhances the lifespan of the screens, reducing the need for frequent replacements.',
    ],
  },
  {
    id: 'faq3',
    question: 'Customizable Sizes and Configurations',
    imageSrc: '/assets/img/custmizie01 (1).jpg',
    bullets: [
      'Every project is unique, and we ensure our LED solutions are tailored to meet your specific needs.',
      'Whether you need a compact display for a retail counter or a massive screen for a stadium, we offer LED screens in a wide range of sizes.',
      'Our modular designs allow you to combine multiple panels into creative shapes and layouts, from flat and curved screens to 360-degree displays.',
      'Choose from a variety of pixel pitches to achieve the right resolution for your project, balancing image quality with viewing distance.',
    ],
  },
];

export default function ScreenPage() {
  return (
    <div className="page-screen">
      <section className="header-section">
        <div className="header-content">
          <h1 className="header-title">Unleash the Power of LED Screens</h1>
          <p className="header-subtitle">
            Experience vibrant displays for events, conferences, and advertising.
          </p>
        </div>
      </section>

      <section id="products">
        <div className="container text-center mt-5 mb-5">
          <h1>Our LED Screen Solutions</h1>
          <p className="text-center">
            Discover the ultimate viewing experience with our advanced LED screens. Engineered for
            superior brightness, high resolution, and energy efficiency, they are perfect for both
            indoor and outdoor applications. Whether you&apos;re showcasing dynamic visuals,
            enhancing audience engagement, or creating an immersive environment, our LED screens
            provide unparalleled performance and reliability.
          </p>
        </div>
      </section>

      <section className="content-section mb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-text text-md-start text-center">
              <h1>For Events</h1>
              <p>
                Elevate your events with our high-definition LED screens, designed to make every
                moment unforgettable. Ideal for concerts, conferences, or live broadcasts, these
                screens offer exceptional image clarity and wide viewing angles, ensuring every
                attendee enjoys a front-row experience. With vibrant colors and seamless
                integration, our LED screens are the perfect centerpiece for your next big occasion.
              </p>
              <p>
                With a commitment to excellence and customer satisfaction, Techbizz Integrators is
                your trusted partner for innovative, reliable, and efficient solutions. Whether
                it&apos;s safeguarding your property or creating stunning visual experiences,
                we&apos;re here to help.
              </p>
            </div>
            <div className="col-md-6 content-image">
              <img src="/assets/img/events01.jpg" alt="Events LED Screen" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>

      <section className="content-section mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-image">
              <img src="/assets/img/advertise.jpg" alt="Advertising LED" className="img-fluid" />
            </div>
            <div className="col-md-6 content-text text-md-start text-center">
              <h1>For Advertising</h1>
              <p>
                Boost your brand&apos;s impact with our state-of-the-art LED advertising screens.
                Perfect for billboards, retail displays, or trade shows, these screens captivate
                audiences with stunning visuals and dynamic content. Engineered for durability and
                all-weather performance, they ensure your message stands out, day and night. Take
                your advertising to the next level with unmatched clarity and customization options.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-text text-md-start text-center">
              <h1>For Outdoor Applications</h1>
              <p>
                Designed to withstand the toughest environments, our outdoor LED screens deliver
                crystal-clear visuals under any condition. Perfect for stadiums, outdoor
                advertising, or public information displays, these screens are weather-resistant,
                durable, and equipped with high brightness levels for optimal visibility. Trust in
                technology that performs, rain or shine.
              </p>
            </div>
            <div className="col-md-6 content-image">
              <img src="/assets/img/outdoor.jpeg" alt="Outdoor LED Screen" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>

      <section className="content-section mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 content-image">
              <img
                src="/assets/img/confiress-room (1).jpg"
                alt="Workspace LED"
                className="img-fluid"
              />
            </div>
            <div className="col-md-6 content-text text-md-start text-center">
              <h1>For Businesses and Workspaces</h1>
              <p>
                Transform your workspace or storefront with innovative LED screen solutions. From
                interactive displays in meeting rooms to eye-catching digital signage in retail
                spaces, our LED screens enhance communication and elevate your brand presence. With
                customizable sizes, robust construction, and user-friendly controls, they cater to
                a wide range of professional needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pixel Pitch LED Screens Section */}
      <section className="container01 my-5">
        <div className="row mt-5 card-section1">
          <h2 className="section-title mt-3" style={{ color: '#ffd700' }}>
            LED Screen Based on Pixels
          </h2>

          <div className="col-md-4 mt-3">
            <div className="card h-100">
              <img
                src="/assets/img/oixelsmal2.jpg"
                className="card-img-top"
                alt="Small Pixel Pitch"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Narrow Pixel Pitch LED</h5>
                <p className="card-text">
                  <strong>Pixel Pitch:</strong> P0.9, P1.2, P1.5, P1.8
                  <br />
                  <strong>Applications:</strong> Control Rooms, Broadcasting Studios, Boardrooms,
                  Home Theaters.
                  <br />
                  <strong>Features:</strong> High resolution, close viewing, seamless display,
                  advanced technology.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4 mt-3">
            <div className="card h-100">
              <img src="/assets/img/pixel2.5.jpg" className="card-img-top" alt="Mid Pixel Pitch" />
              <div className="card-body text-center">
                <h5 className="card-title">Standard Pixel Pitch LED</h5>
                <p className="card-text">
                  <strong>Pixel Pitch:</strong> P2, P3, P4
                  <br />
                  <strong>Applications:</strong> Indoor Advertising, Airports, Conference Halls.
                  <br />
                  <strong>Features:</strong> Balanced resolution, medium-distance viewing, bright
                  display, energy-efficient.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4 mt-3">
            <div className="card h-100">
              <img
                src="/assets/img/largepixel.jpg"
                className="card-img-top"
                alt="Large Pixel Pitch"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Outdoor Pixel Pitch LED</h5>
                <p className="card-text">
                  <strong>Pixel Pitch:</strong> P5, P6, P10
                  <br />
                  <strong>Applications:</strong> Outdoor Billboards, Stadium Screens, Large Event
                  Displays.
                  <br />
                  <strong>Features:</strong> Long-distance visibility, high brightness,
                  weatherproof, cost-effective.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="applications" className="py-5" style={{ backgroundColor: '#1c1c2e' }}>
        <div className="container">
          <h2 className="section-title text-center mb-5" style={{ color: '#ffd700' }}>
            Types of Led screen
          </h2>
          <p style={{ color: '#fefdf9' }}>
            At TechBizz LED Solutions, we provide a variety of LED screens designed for different
            environments and applications. The choice of an LED screen depends on its installation
            type, structural design, and intended usage. Some are designed for permanent
            installation, while others are portable and modular. Additionally, advanced LED
            technologies allow for transparent and flexible displays to create immersive visual
            experiences.
          </p>
        </div>
      </section>

      <section className="container my-5">
        <div className="row application-card">
          <div className="col-md-4">
            <img src="/assets/img/indoorcat.jpg" alt="Indoor LED Screens" className="img-fluid" />
          </div>
          <div className="col-md-8">
            <h3>Indoor Led Screens</h3>
            <p className="text-justify">
              Indoor LED screens are primarily used in shopping malls, control rooms, corporate
              offices, and conference halls. They are designed for environments where ambient
              lighting can be controlled, so they do not need to be extremely bright. Typically,
              indoor LED screens have lower brightness levels because they do not need to compete
              with sunlight. Instead, they focus on providing high resolution and sharp image
              quality for close viewing distances.
            </p>
            <ul>
              <li>
                <strong>Lower brightness (800-1500 nits):</strong> Since indoor lighting is
                controlled, high brightness is unnecessary.
              </li>
              <li>
                <strong>High resolution (P0.9 – P4 pixel pitch):</strong> Ensures sharp images and
                detailed visuals for close viewing.
              </li>
              <li>
                <strong>Thin &amp; Lightweight Design:</strong> Allows for easy wall mounting or
                integration into conference setups.
              </li>
              <li>
                <strong>Energy Efficient:</strong> Consumes less power compared to outdoor LED
                screens.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img
              src="/assets/img/outdoor (1).jpg"
              alt="Outdoor LED Screens"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>Outdoor Led Screens</h3>
            <p>
              Outdoor LED screens are designed for stadiums, digital billboards, roadside
              advertising, and outdoor event displays. Unlike indoor screens, outdoor LED displays
              need to withstand harsh weather conditions such as rain, dust, and extreme
              temperatures. To ensure durability, they are built with weatherproof enclosures and
              typically have an IP65 or higher rating, which protects them from water and dust.
            </p>
            <ul>
              <li>
                <strong>High Brightness (5000-10,000 nits):</strong> Ensures visibility under
                direct sunlight.
              </li>
              <li>
                <strong>Weatherproof (IP65 or higher):</strong> Resistant to rain, dust, and
                extreme temperatures.
              </li>
              <li>
                <strong>Large Pixel Pitch (P6 – P10):</strong> Designed for long-distance viewing.
              </li>
              <li>
                <strong>Durability &amp; Longevity:</strong> Built with robust materials for
                extended outdoor use.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img
              src="/assets/img/transparent (1).jpg"
              alt="Transparent LED Screens"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>Transparent LED Screens</h3>
            <p>
              Transparent LED screens offer a futuristic display solution that allows users to see
              through the screen while still displaying digital content. These screens are commonly
              used in retail stores, glass buildings, shopping malls, airports, and corporate
              offices, where they create eye-catching visuals without blocking natural light or
              visibility.
            </p>
            <ul>
              <li>
                <strong>50-70% Transparency:</strong> Allows natural light to pass through while
                displaying content.
              </li>
              <li>
                <strong>Ultra-thin &amp; Lightweight:</strong> Easy to install on glass walls and
                windows.
              </li>
              <li>
                <strong>High Brightness &amp; Visibility:</strong> Ensures clear content without
                obstructing the view.
              </li>
              <li>
                <strong>Energy Efficient:</strong> Consumes less power than traditional LED
                screens.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img
              src="/assets/img/curvefinal1.jpg"
              alt="Curved LED Screen"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>Curved LED Screen – Immersive Visual Experience</h3>
            <p>
              Enhance your display experience with our Curved LED Screens, designed for superior
              visual impact and seamless integration. Engineered to provide a wider field of view,
              our curved LED panels create a more immersive experience, making content more
              engaging and visually stunning.
            </p>
            <ul>
              <li>
                <strong>Seamless Curvature:</strong> Smooth, edge-free design for a flawless visual
                experience.
              </li>
              <li>
                <strong>Ultra-HD Clarity:</strong> High-resolution display for crystal-clear images
                and videos.
              </li>
              <li>
                <strong>Enhanced Viewing Angle:</strong> Optimized for wide-angle visibility with
                minimal distortion.
              </li>
              <li>
                <strong>Energy Efficient:</strong> Consumes less power than traditional LED
                screens.
              </li>
            </ul>
          </div>
        </div>

        <div className="row application-card">
          <div className="col-md-4">
            <img
              src="/assets/img/flexible.jpeg"
              alt="Flexible LED Screens"
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>Flexible LED Screens</h3>
            <p>
              Flexible LED screens take digital displays to the next level by allowing bending,
              curving, and shaping into unique forms. These screens are commonly used in creative
              installations, museums, exhibition halls, and stage backdrops, where traditional flat
              LED panels would not be suitable.
            </p>
            <ul>
              <li>
                <strong>Bendable &amp; Customizable:</strong> Can be shaped into cylindrical,
                curved, or wave-like designs.
              </li>
              <li>
                <strong>Soft PCB Material:</strong> Allows flexibility without affecting screen
                performance.
              </li>
              <li>
                <strong>Seamless Display:</strong> Ensures smooth transitions without visible gaps.
              </li>
              <li>
                <strong>Lightweight &amp; Thin:</strong> Makes installation easier in creative
                spaces.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FaqAccordion title="Features of Our LED Screens" items={SCREEN_FAQ_ITEMS} />

      <ContactCtaBanner />
    </div>
  );
}
