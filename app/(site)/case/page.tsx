import type { Metadata } from 'next';
import { CaseScrollButtons } from '@/components/CaseScrollButtons';
import { ContactCtaBanner } from '@/components/ContactCtaBanner';
import { GlimpseSection } from '@/components/GlimpseSection';
import '@/styles/pages/case.css';

export const metadata: Metadata = {
  title: 'Case Studies | Successful LED & Digital Signage Projects by TechBizz',
  description:
    "Explore TechBizz Integrators' case studies of successful LED display, digital signage, and CCTV installations. See how we deliver innovative solutions for retail, corporate, and commercial spaces.",
};

interface CaseCardItem {
  img: string;
  alt: string;
  text: string;
  textCenter?: boolean;
}

const BROADCAST_CARDS: CaseCardItem[] = [
  {
    img: '/assets/img/republic new.jpeg',
    alt: 'Republic Bharat LED Studio',
    text: "We successfully installed high-quality LED displays at Republic Bharat, one of India's leading news channels. Our LED video walls power their studio backdrops, real-time news presentations, and high-definition graphics, ensuring superior on-air visuals.",
    textCenter: true,
  },
  {
    img: '/assets/img/abpv.jpeg',
    alt: 'ABP News LED Video Wall',
    text: 'Used as background displays, video walls, and interactive graphics for dynamic news presentations. Ensures a clear and vibrant on-camera presence without distortion.',
  },
  {
    img: '/assets/img/broadcast02.jpg',
    alt: 'Broadcast Stage Backdrop',
    text: 'Our LED displays create visually engaging stage backdrops, enhancing branding and storytelling. Perfect for interviews, debates, and panel discussions with custom graphics.',
  },
  {
    img: '/assets/img/janam tv.jpg',
    alt: 'Janam TV Studio LED',
    text: 'Our high-performance LED screens ensure seamless, high-quality visuals that enhance on-air presentations, providing crystal-clear imagery, vibrant colors, and ultra-smooth motion rendering.',
  },
  {
    img: '/assets/img/timesnow.jpg',
    alt: 'Times Now Newsroom LED',
    text: 'Our LED screens are available in multiple resolutions pixel, catering to the specific needs of news studios, live reporting desks, and newsroom backdrops.',
  },
  {
    img: '/assets/img/curvefinal1.jpg',
    alt: 'Curved Studio LED Wall',
    text: 'Installed as studio backdrops, real-time news displays, and election result screens. Ideal for press briefings, policy announcements, and business news segments.',
  },
];

const RETAIL_CARDS: CaseCardItem[] = [
  {
    img: '/assets/img/levisli.jpg',
    alt: "Levi's Retail LED",
    text: "Levi's, a globally recognized fashion brand, sought dynamic digital displays to promote seasonal campaigns and engage shoppers. Installed large-format LED video walls for high-impact branding.",
  },
  {
    img: '/assets/img/calvin retails.png',
    alt: 'Calvin Klein Retail LED',
    text: 'Calvin Klein wanted to merge its fashion-forward approach with digital innovation, using LED screens to create a seamless retail experience.',
    textCenter: true,
  },
  {
    img: '/assets/img/razote.jpg',
    alt: 'Reliance Retail Digital Signage',
    text: 'Reliance, a retail giant in India, required vibrant digital signage solutions to enhance customer interaction and brand communication.',
  },
  {
    img: '/assets/img/retails11.jpg',
    alt: 'Luxury Retail Storefront LED',
    text: 'Installed seamless LED panels across store entrances and interiors. Developed dynamic display content to showcase runway collections and brand campaigns. Used curved LED technology to create an immersive digital experience.',
    textCenter: true,
  },
  {
    img: '/assets/img/westside.jpeg',
    alt: 'Westside Retail LED',
    text: "Provided ultra-thin LED displays that seamlessly integrate with Azarto's store design. Enabled custom content management, allowing the brand to showcase new arrivals and exclusive offers.",
    textCenter: true,
  },
  {
    img: '/assets/img/dishasli.jpg',
    alt: 'Orra Jewelry 4K LED',
    text: 'Orra, a leading jewelry brand, wanted high-definition LED screens to enhance the display of intricate jewelry designs. Installed 4K resolution LED screens to highlight the fine details of jewelry pieces.',
    textCenter: true,
  },
];

const CORPORATE_CARDS: CaseCardItem[] = [
  {
    img: '/assets/img/corporate6.jpg',
    alt: 'Corporate Messaging LED',
    text: 'LED screens provide real-time corporate messaging, ensuring employees stay informed. Companies can showcase their brand identity and key announcements effectively.',
    textCenter: true,
  },
  {
    img: '/assets/img/corporate5.jpeg',
    alt: 'Google Workspace LED',
    text: 'Google, known for its innovation-driven workspaces, required interactive and dynamic LED displays to improve communication and collaboration.',
    textCenter: true,
  },
  {
    img: '/assets/img/dainik jagran.jpeg',
    alt: 'Adani Group Corporate Lobby',
    text: 'Adani Group, a global conglomerate, sought premium LED solutions to enhance its headquarters and corporate offices. Installed giant LED screens in corporate lobbies for high-impact branding.',
    textCenter: true,
  },
  {
    img: '/assets/img/fb.jpg',
    alt: 'Facebook Corporate Video Wall',
    text: 'Facebook needed custom LED displays to showcase company updates, employee engagement content. Installed high-definition LED video walls in common areas for brand messaging and corporate news.',
    textCenter: true,
  },
  {
    img: '/assets/img/corporate01.jpg',
    alt: 'Boardroom Ultra-HD LED',
    text: 'Ultra-HD LED panels in boardrooms enable crisp, clear visuals for presentations and meetings. Touchscreen interactive displays allow for dynamic discussions and idea sharing.',
    textCenter: true,
  },
  {
    img: '/assets/img/corporate 2.jpg',
    alt: '7-Eleven Corporate & Retail LED',
    text: '7-Eleven, a global retail brand, wanted digital display solutions to enhance both its corporate offices and retail spaces. Installed outdoor LED signage for branding and promotions.',
    textCenter: true,
  },
];

const DOOH_CARDS: CaseCardItem[] = [
  {
    img: '/assets/img/outdoor.jpg',
    alt: 'High-Brightness Outdoor LED Billboard',
    text: 'Strategically placed high-brightness LED billboards ensure unmatched visibility in outdoor and semi-outdoor environments. 24/7 digital advertising ensures continuous engagement with potential customers.',
    textCenter: true,
  },
  {
    img: '/assets/img/nmcc park 2.jpg',
    alt: 'Dynamic DOOH Billboard',
    text: 'Unlike traditional billboards, DOOH allows for instant content updates, making it perfect for seasonal promotions, real-time offers, and event advertising.',
    textCenter: true,
  },
  {
    img: '/assets/img/hidustan outdoor.jpg',
    alt: 'Sunlight-Readable Ultra-HD DOOH',
    text: 'Ultra-HD LED screens ensure crisp, clear visuals, even under direct sunlight. Supports dynamic video ads, animations, and interactive content to enhance viewer engagement.',
    textCenter: true,
  },
  {
    img: '/assets/img/outdor12.jpeg',
    alt: 'Scheduled DOOH Campaigns',
    text: 'Update ads instantly with new promotions, announcements, or seasonal offers. Schedule campaigns for specific times of day to target the right audience.',
    textCenter: true,
  },
  {
    img: '/assets/img/dainik jaran.jpeg',
    alt: 'Smart City DOOH LED',
    text: 'A smart city initiative uses DOOH LED billboards to provide real-time traffic updates and emergency notifications, improving urban mobility.',
    textCenter: true,
  },
  {
    img: '/assets/img/dishasli.jpg',
    alt: 'Fashion DOOH LED Wall',
    text: 'A fashion brand uses DOOH LED walls to display dynamic advertisements, changing content based on time, weather, and audience demographics.',
    textCenter: true,
  },
];

const TRANSPORTATION_CARDS: CaseCardItem[] = [
  {
    img: '/assets/img/pune airport.jpg',
    alt: 'Pune Airport FIDS LED',
    text: 'Enhancing passenger experience with real-time updates. Flight Information Display Systems (FIDS) for arrivals, departures & delays. Interactive wayfinding for terminals, gates & baggage claim.',
    textCenter: true,
  },
  {
    img: '/assets/img/pune on stand.jpg',
    alt: 'Airport Lounge LED Wall',
    text: 'Maximizing brand exposure in premium locations. Large-format LED video walls in duty-free & lounges, targeted advertising based on passenger demographics and dynamic content scheduling for time-based promotions.',
    textCenter: true,
  },
  {
    img: '/assets/img/aurangabad.jpg',
    alt: 'Aurangabad Airport LED Wall',
    text: 'At Aurangabad Airport, we installed a premium Active LED video wall that enhances passenger engagement in the terminal area. Strategically placed for maximum visibility, the display delivers crystal-clear visuals for dynamic advertisements.',
    textCenter: true,
  },
  {
    img: '/assets/img/shirdi.jpg',
    alt: 'Shirdi Airport Active LED',
    text: 'At Shirdi Airport, we deployed a high-resolution Active LED display to support digital advertising and passenger information. The screen is designed to run time-sensitive content, making it ideal for promotional campaigns and travel updates within the terminal.',
    textCenter: true,
  },
  {
    img: '/assets/img/johnny walker.jpg',
    alt: 'Airport Duty-Free Retail LED',
    text: 'We have installed vibrant Active LED displays across multiple Johnnie Walker retail stores at airports. These installations enhance brand visibility and attract traveler attention with vivid visuals and dynamic content.',
    textCenter: true,
  },
  {
    img: '/assets/img/gwalior.jpg',
    alt: 'Gwalior Airport Active LED',
    text: 'At Gwalior Airport, we installed a state-of-the-art Active LED video wall designed to elevate the passenger experience. Positioned in a high-footfall zone, the screen ensures exceptional visibility and delivers vibrant, high-definition content for effective digital advertising and real-time information display.',
    textCenter: true,
  },
];

function CaseGridSection({
  id,
  title,
  intro,
  cards,
  titleColor,
}: {
  id: string;
  title: string;
  intro: string;
  cards: CaseCardItem[];
  titleColor?: string;
}) {
  return (
    <>
      <div className="heading1 text-center" id={id}>
        <h1 className="section-title mt-3" style={titleColor ? { color: titleColor } : undefined}>
          {title}
        </h1>
        <p>{intro}</p>
      </div>

      <section className="container01 my-5">
        <div className="row mt-5 card-section1">
          {cards.map((card, index) => (
            <div className="col-md-4 mb-4 mt-3" key={`${id}-${index}`}>
              <div className="card h-100">
                <img src={card.img} className="card-img-top" alt={card.alt} />
                <div className={`card-body${card.textCenter ? ' text-center' : ''}`}>
                  <p className="card-text">{card.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function CasePage() {
  return (
    <div className="page-case">
      <CaseScrollButtons />

      <GlimpseSection className="mb-5" />

      <CaseGridSection
        id="broadcast"
        title="Broadcast"
        titleColor="#121211"
        intro="At Techbizz Integrators Private Limited we specialize in delivering state-of-the-art LED display solutions for broadcast studios, newsrooms, television networks, and live production environments. Our high-performance LED screens ensure seamless, high-quality visuals that enhance on-air presentations, providing crystal-clear imagery, vibrant colors, and ultra-smooth motion rendering. Whether it's a news channel, a sports broadcasting studio, or an entertainment show, our LED display technology offers unparalleled performance, reliability, and flexibility to meet the demands of modern broadcasting."
        cards={BROADCAST_CARDS}
      />

      <CaseGridSection
        id="retail"
        title="Retail"
        intro="At TechBizz, we specialize in delivering high-quality LED screen solutions for retail spaces, enhancing brand visibility and customer engagement. Our state-of-the-art digital displays provide dynamic, eye-catching visuals that elevate the in-store experience. Our LED installations seamlessly integrate with their store aesthetics, offering vibrant, high-resolution displays that captivate customers and drive sales."
        cards={RETAIL_CARDS}
      />

      <CaseGridSection
        id="corporate"
        title="Corporate"
        intro="At TechBizz, we specialize in cutting-edge LED display solutions designed to enhance corporate environments. From boardrooms to lobbies and event spaces, our high-resolution LED screens provide seamless communication, brand storytelling, and immersive visual experiences for leading global corporations."
        cards={CORPORATE_CARDS}
      />

      <CaseGridSection
        id="dooh"
        title="DOOH"
        intro="In today's fast-evolving digital landscape, TechBizz brings innovation to outdoor advertising with high-impact, dynamic DOOH (Digital Out-of-Home) LED screens. Our state-of-the-art digital signage solutions ensure maximum audience engagement, delivering crystal-clear visuals, real-time content updates, and high visibility in any environment."
        cards={DOOH_CARDS}
      />

      <CaseGridSection
        id="transportation"
        title="Transportation"
        intro="In the fast-moving world of transportation, real-time communication and passenger engagement are essential. TechBizz delivers cutting-edge LED display solutions for airports, metro stations, bus terminals, and railway hubs, ensuring seamless information delivery, enhanced advertising, and improved passenger experiences."
        cards={TRANSPORTATION_CARDS}
      />

      <ContactCtaBanner />
    </div>
  );
}
