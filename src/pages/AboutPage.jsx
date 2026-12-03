import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';

const careerInterests = [
  {
    label: 'Full Stack Development',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="m12 3 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4M4 17l8 4 8-4" />
      </svg>
    )
  },
  {
    label: 'Artificial Intelligence & AI Applications',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </svg>
    )
  },
  {
    label: 'Frontend Development',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    )
  },
  {
    label: 'UI/UX Design',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="m5 3 14 9-7 1-3 7L5 3Z" />
        <path d="m12 13 4 5" />
      </svg>
    )
  }
];

function AboutPage() {
  return (
    <section className="content-page about-page">
      <PageIntro number="01" label="ABOUT" title="A little about me." />
      <div className="about-grid">
        <Reveal className="about-story">
          <p className="about-lead">
            I am a Computer Science and Engineering student at
            <strong> KPR Institute of Engineering and Technology</strong>,
            with a strong interest in full stack development and building
            user-focused applications.
          </p>
          <p>
            I enjoy turning ideas into practical solutions, exploring
            new technologies and continuously improving my development
            and problem-solving skills.
          </p>
          <p>
            My goal is to create useful, accessible and well-designed
            digital experiences while growing as a software developer.
          </p>
        </Reveal>

        <div className="about-details">
          <Reveal className="detail-card detail-card--education">
            <span>EDUCATION</span>
            <h2>B.E. Computer Science and Engineering</h2>
            <p>KPR Institute of Engineering and Technology</p>
          </Reveal>
          <Reveal className="detail-card" delay={70}>
            <span>GRADUATION</span>
            <h2>2028</h2>
          </Reveal>
          <Reveal className="detail-card detail-card--highlight" delay={130}>
            <span>CGPA</span>
            <h2>8.75 / 10</h2>
          </Reveal>
          <Reveal className="detail-card" delay={190}>
            <span>LOCATION</span>
            <h2>Tamil Nadu, India</h2>
          </Reveal>
          <Reveal as="section" className="career-interest-panel detail-card--interest" delay={250} aria-label="Career interests">
            <span className="career-interest-heading">CAREER INTERESTS</span>
            <ul className="career-interest-grid">
              {careerInterests.map((interest) => (
                <li className="career-interest-card" key={interest.label}>
                  <span className="career-interest-icon">{interest.icon}</span>
                  <span>{interest.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
