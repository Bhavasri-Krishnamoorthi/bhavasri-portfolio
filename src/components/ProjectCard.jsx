import Reveal from './Reveal.jsx';
import ProjectVisual from './ProjectVisual.jsx';

function ProjectCard({ project, index }) {
  return (
    <Reveal
      as="article"
      className={`project-card ${index % 2 ? 'project-card--reverse' : ''}`}
      delay={index * 80}
    >
      <div className="project-card-copy">
        <div className="project-card-head">
          <span className="project-number">{project.number}</span>
          <span className={`project-status ${project.status === 'Completed' ? 'project-status--complete' : ''}`}>
            {project.status}
          </span>
        </div>
        <p className="project-category">{project.category}</p>
        <h2>{project.name}</h2>
        <p className="project-description">{project.description}</p>
        <div className="project-card-footer">
          <span className="project-tech-label">BUILT WITH</span>
          <div className="project-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
      </div>

      <ProjectVisual project={project} index={index} />
    </Reveal>
  );
}

export default ProjectCard;
