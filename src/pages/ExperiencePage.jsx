import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';
import { experiences } from '../data/portfolio.js';

function ExperiencePage() {
  return (
    <section className="content-page experience-page">
      <PageIntro number="04" label="JOURNEY" title="Experience & learning." />
      <div className="experience-timeline">
        {experiences.map((experience, index) => (
          <Reveal
            as="article"
            className="timeline-entry"
            key={experience.company}
            delay={index * 130}
          >
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-content">
              <div className="timeline-date">{experience.duration}</div>
              <h2>{experience.role}</h2>
              <h3>{experience.company}</h3>
              <ul>
                {experience.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ExperiencePage;
