import mindEaseMockup from '../assets/projects/mindease-mockup.svg';
import clientDashboardMockup from '../assets/projects/client-dashboard-mockup.svg';
import coRideMockup from '../assets/projects/coride-mockup.svg';
import citizenConnectMockup from '../assets/projects/citizen-connect-mockup.svg';

const visuals = {
  MindEase: {
    src: mindEaseMockup,
    alt: 'Illustrative MindEase mental wellness dashboard with mood check-in, PHQ-9 questionnaire progress and a weekly chart.'
  },
  'Client Dashboard': {
    src: clientDashboardMockup,
    alt: 'Illustrative business dashboard with client profiles, payment status and analytics.'
  },
  CoRide: {
    src: coRideMockup,
    alt: 'Illustrative CoRide mobile ride-sharing interface with a map route, pickup and destination.'
  },
  'Citizen Connect': {
    src: citizenConnectMockup,
    alt: 'Illustrative Citizen Connect welfare portal with scheme discovery and document support.'
  }
};

function ProjectVisual({ project, index }) {
  const visual = visuals[project.name];

  return (
    <div className={`project-visual project-visual--${index + 1}`}>
      <span className="project-visual-label">ILLUSTRATIVE MOCKUP</span>
      <img src={visual.src} alt={visual.alt} loading="lazy" />
    </div>
  );
}

export default ProjectVisual;
