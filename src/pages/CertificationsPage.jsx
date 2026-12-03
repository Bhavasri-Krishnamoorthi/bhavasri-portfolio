import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';
import { achievements, certifications } from '../data/portfolio.js';

function CertificationsPage() {
  return (
    <section className="content-page certifications-page">
      <PageIntro
        number="05"
        label="CERTIFICATIONS & ACHIEVEMENTS"
        title="Learning beyond classrooms."
      />
      <div className="certification-layout">
        <div className="certification-grid">
          {certifications.map((certification, index) => (
            <Reveal
              as="article"
              className="certificate-card"
              key={certification}
              delay={index * 55}
            >
              <span className="certification-index">0{index + 1}</span>
              <span className="certificate-rule" aria-hidden="true" />
              <h2>{certification}</h2>
            </Reveal>
          ))}
        </div>

        <Reveal as="aside" className="achievement-panel">
          <span className="achievement-label">A FEW HIGHLIGHTS</span>
          {achievements.map((achievement) => (
            <div className="achievement-card" key={achievement.label}>
              <h2>{achievement.value}</h2>
              <p>{achievement.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default CertificationsPage;
