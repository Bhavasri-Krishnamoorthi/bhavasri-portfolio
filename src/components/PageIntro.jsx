import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

function PageIntro({ number, label, title, description }) {
  return (
    <Reveal className="page-intro">
      <Link to="/" viewTransition className="back-home">← Back to home</Link>
      <div className="page-heading-row">
        <p className="section-number">{number} / {label}</p>
        <span className="page-heading-rule" aria-hidden="true" />
      </div>
      <h1 className="page-title">{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </Reveal>
  );
}

export default PageIntro;
