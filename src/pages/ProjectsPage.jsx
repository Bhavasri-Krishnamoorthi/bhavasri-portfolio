import PageIntro from '../components/PageIntro.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/portfolio.js';

function ProjectsPage() {
  return (
    <section className="content-page projects-page">
      <PageIntro
        number="03"
        label="SELECTED WORK"
        title="Projects I've built."
        description="A selection of academic and practical projects that reflect my interest in building real-world applications."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
