import { platformLabels, type Project } from "../data/projects";
import { ArrowIcon } from "./Icons";
import { PreviewFrame } from "./PreviewFrame";

interface ProjectCardProps {
  project: Project;
  onDetails: (project: Project) => void;
}

export function ProjectCard({ project, onDetails }: ProjectCardProps) {
  return (
    <article className="project-card">
      <button
        className="project-preview-button"
        type="button"
        onClick={() => onDetails(project)}
        aria-label={`Read about ${project.name}`}
      >
        <PreviewFrame
          domain={project.domain}
          image={project.image}
          alt={`Screenshot of the ${project.name} website`}
        />
      </button>
      <div className="project-card-content">
        <div className="project-card-meta">
          <span className={`platform-badge platform-badge--${project.platform}`}>
            <i />
            {platformLabels[project.platform]}
          </span>
          <span className="project-category">{project.category}</span>
        </div>
        <button
          className="project-title-button"
          type="button"
          onClick={() => onDetails(project)}
        >
          {project.name}
        </button>
        <p>{project.description}</p>
        <div className="project-card-actions">
          <button
            type="button"
            className="details-button"
            onClick={() => onDetails(project)}
          >
            Details <ArrowIcon />
          </button>
          <a
            className="visit-button"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} website`}
          >
            Visit live site <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}
