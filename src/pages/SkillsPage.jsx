import PageIntro from '../components/PageIntro.jsx';
import Reveal from '../components/Reveal.jsx';
import { skills } from '../data/portfolio.js';

const skillMarks = {
  Java: 'J',
  Python: 'Py',
  JavaScript: 'JS',
  SQL: 'SQL',
  Kotlin: 'K',
  HTML: '5',
  CSS: '3',
  'React.js': 'react',
  MySQL: 'DB',
  Firebase: 'Fb',
  Git: 'Git',
  GitHub: 'GH',
  'VS Code': '<>',
  Figma: 'Fg',
  'Android Studio': 'AS',
  'Data Structures': 'DS',
  OOP: 'OOP',
  DBMS: 'DB',
  'Operating Systems': 'OS',
  'Computer Networks': 'NET'
};

function SkillMark({ name }) {
  if (skillMarks[name] === 'react') {
    return (
      <span className="skill-mark skill-mark--react" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <ellipse cx="16" cy="16" rx="13" ry="5.2" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(120 16 16)" />
          <circle cx="16" cy="16" r="2" />
        </svg>
      </span>
    );
  }

  if (name === 'HTML' || name === 'CSS') {
    return (
      <span className={`skill-mark skill-mark--${name.toLowerCase()}`} aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="M5 3h22l-2 23-9 3-9-3L5 3Z" />
          <text x="16" y="21" textAnchor="middle">{name === 'HTML' ? '5' : '3'}</text>
        </svg>
      </span>
    );
  }

  if (name === 'Python') {
    return (
      <span className="skill-mark skill-mark--python" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="M16 4c-6 0-7 2-7 5v4h9v2H7c-3 0-4 2-4 5s2 5 5 5h4v-5c0-3 2-5 5-5h7v-5c0-4-3-6-8-6Zm-3 3a1.4 1.4 0 1 1 0 2.8A1.4 1.4 0 0 1 13 7Z" />
          <path d="M16 28c6 0 7-2 7-5v-4h-9v-2h11c3 0 4-2 4-5s-2-5-5-5h-4v5c0 3-2 5-5 5H8v5c0 4 3 6 8 6Zm3-3a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z" />
        </svg>
      </span>
    );
  }

  if (name === 'JavaScript') {
    return <span className="skill-mark skill-mark--javascript" aria-hidden="true">JS</span>;
  }

  if (name === 'Figma') {
    return (
      <span className="skill-mark skill-mark--figma" aria-hidden="true">
        <svg viewBox="0 0 24 32" focusable="false">
          <path d="M12 16H6a5 5 0 1 1 0-10h6v10Z" />
          <path d="M12 6h6a5 5 0 1 1 0 10h-6V6Z" />
          <path d="M12 16h6a5 5 0 1 1-5 5v-5Z" />
          <path d="M12 16H6a5 5 0 1 0 5 5v-5Z" />
          <path d="M12 26a5 5 0 0 0 0-10v10Z" />
        </svg>
      </span>
    );
  }

  if (name === 'Git') {
    return (
      <span className="skill-mark skill-mark--git" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="M10 7v17M10 14h10a4 4 0 0 0 4-4V8M10 18h9a4 4 0 0 1 4 4v2" />
          <circle cx="10" cy="6" r="2.5" />
          <circle cx="24" cy="7" r="2.5" />
          <circle cx="23" cy="25" r="2.5" />
          <circle cx="10" cy="25" r="2.5" />
        </svg>
      </span>
    );
  }

  if (name === 'Firebase') {
    return (
      <span className="skill-mark skill-mark--firebase" aria-hidden="true">
        <svg viewBox="0 0 28 32" focusable="false">
          <path d="m6 25 3-21 6 10 5-8 3 23-9 2-8-6Z" />
          <path d="m9 4 5 10 6-8M6 25l9-11 8 15" />
        </svg>
      </span>
    );
  }

  if (name === 'VS Code') {
    return (
      <span className="skill-mark skill-mark--vscode" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="m23 4 6 3v18l-6 3L10 18l-5 4-3-2v-8l3-2 5 4L23 4Zm0 6-8 6 8 6V10Z" />
        </svg>
      </span>
    );
  }

  return <span className="skill-mark" aria-hidden="true">{skillMarks[name]}</span>;
}

function SkillsPage() {
  return (
    <section className="content-page skills-page">
      <PageIntro
        number="02"
        label="EXPERTISE"
        title="Tools I work with."
        description="Technologies and concepts I use to learn, develop and solve problems."
      />
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items], index) => (
          <Reveal as="article" className="skill-card" key={category} delay={index * 70}>
            <div className="skill-card-heading">
              <span className="skill-index">0{index + 1}</span>
              <span className="skill-count">{String(items.length).padStart(2, '0')} SKILLS</span>
            </div>
            <h2>{category}</h2>
            <div className="skill-list">
              {items.map((skill) => (
                <div className="skill-item" key={skill}>
                  <SkillMark name={skill} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default SkillsPage;
