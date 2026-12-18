import Link from 'next/link';

export function ContactCtaBanner() {
  return (
    <section className="contact-section111">
      <div className="container111">
        <h1>How Can We Help You?</h1>
        <p>Feel free to let us know.</p>
        <Link href="/contact" className="btn btn-primary">
          Contact Us <i className="bi bi-arrow-right" />
        </Link>
      </div>
    </section>
  );
}
