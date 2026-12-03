import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';
import { email, emailComposeUrl, socialLinks } from '../data/portfolio.js';

const contactMethods = [
  {
    label: 'Email',
    detail: email,
    href: emailComposeUrl,
    action: 'Send an email',
    external: true
  },
  ...socialLinks.map((link) => ({
    label: link.label,
    detail: link.href.replace('https://', ''),
    href: link.href,
    action: 'View profile',
    external: true
  }))
];

function ContactPage() {
  return (
    <section className="content-page contact-page">
      <PageIntro number="06" label="CONTACT" title="Let's connect." />
      <Reveal className="contact-content">
        <p className="contact-description">
          I'm open to internship opportunities, collaborations
          and conversations about technology.
        </p>

        <div className="contact-rows">
          {contactMethods.map((method) => (
            <a
              className="contact-row"
              href={method.href}
              key={method.label}
              target={method.external ? '_blank' : undefined}
              rel={method.external ? 'noreferrer' : undefined}
            >
              <span className="contact-row-platform">
                <span className="contact-row-name">{method.label}</span>
                <span className="contact-row-detail">{method.detail}</span>
              </span>
              <span className="contact-row-action">{method.action}</span>
              <span className="contact-row-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <p className="contact-signoff">
          <span>Bhavasri K</span>
          <span>Tamil Nadu, India</span>
        </p>
      </Reveal>
    </section>
  );
}

export default ContactPage;
