function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6.6 10.8c1.4 2.8 3.7 5.1 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1.3.4 2.6.6 4 .6.7 0 1.2.5 1.2 1.2v3.5c0 .7-.5 1.2-1.2 1.2C10.8 22 2 13.2 2 2.8 2 2.1 2.5 1.6 3.2 1.6h3.6c.7 0 1.2.5 1.2 1.2 0 1.4.2 2.8.6 4 .1.4 0 .8-.3 1.2l-1.7 2.8Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.8 5h16.4c1 0 1.8.8 1.8 1.8v10.4c0 1-.8 1.8-1.8 1.8H3.8c-1 0-1.8-.8-1.8-1.8V6.8C2 5.8 2.8 5 3.8 5Zm8.2 7.2 7.1-4.8H4.9l7.1 4.8Zm0 2.4L4 9.2v7.4h16V9.2l-8 5.4Z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-card reveal" aria-labelledby="contact-title">
        <span className="eyebrow">Direct contact</span>
        <h1 id="contact-title">Contact Us</h1>
        <p>Feel free to reach out to us for any queries or business discussions.</p>

        <div className="contact-options">
          <a className="contact-option" href="tel:8603406939">
            <span className="contact-icon">
              <PhoneIcon />
            </span>
            <span>
              <small>Phone</small>
              <strong>8603406939</strong>
            </span>
          </a>
          <a className="contact-option" href="mailto:shivam2000anand@gmail.com">
            <span className="contact-icon">
              <MailIcon />
            </span>
            <span>
              <small>Email</small>
              <strong>shivam2000anand@gmail.com</strong>
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
