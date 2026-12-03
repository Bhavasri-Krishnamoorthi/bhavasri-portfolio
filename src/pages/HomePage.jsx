import { Link } from 'react-router-dom';
import { socialLinks } from '../data/portfolio.js';
import Reveal from '../components/Reveal.jsx';

function HomePage() {
  return (
    <section className="home-page">
      <Reveal className="home-copy">
        <div className="home-kicker">
          <span className="home-kicker-line" aria-hidden="true" />
          <span>BHAVASRI K <span className="home-kicker-divider">/</span> PORTFOLIO</span>
        </div>
        <h1>Bhavasri <span className="hero-period">K.</span></h1>
        <h2 className="hero-role">Full Stack Developer</h2>
        <p className="hero-description">
          I’m a Computer Science and Engineering student who enjoys turning
          thoughtful ideas into useful, accessible digital experiences.
          Currently learning, building and growing one project at a time.
        </p>

        <div className="home-actions">
          <div className="hero-buttons">
            <Link to="/projects" viewTransition className="primary-button">
              View Projects <span aria-hidden="true">↗</span>
            </Link>
            <a
              href="/Bhavasri_K_Resume.pdf"
              className="secondary-button"
              download="Bhavasri_K_Resume.pdf"
              aria-label="Download resume PDF as Bhavasri_K_Resume.pdf"
            >
              Download Resume <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-socials" aria-label="Social profiles">
          <span className="socials-label">FIND ME</span>
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal as="aside" className="hero-rail" delay={140} aria-label="Academic profile">
        <div className="hero-rail-heading">
          <span>PROFILE NOTES</span>
          <span className="hero-rail-marker" aria-hidden="true" />
        </div>
        <div className="hero-rail-score">
          <span>CGPA</span>
          <strong>8.75<span>/10</span></strong>
        </div>
        <dl className="hero-rail-details">
          <div>
            <dt>EDUCATION</dt>
            <dd>B.E. Computer Science and Engineering</dd>
          </div>
          <div>
            <dt>INSTITUTE</dt>
            <dd>KPR Institute of Engineering and Technology</dd>
          </div>
          <div className="hero-rail-pair">
            <div>
              <dt>GRADUATION</dt>
              <dd>2028</dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>Tamil Nadu, India</dd>
            </div>
          </div>
        </dl>
        <div className="home-index" aria-hidden="true">01 <span>—</span> 07</div>
      </Reveal>
    </section>
  );
}

export default HomePage;
