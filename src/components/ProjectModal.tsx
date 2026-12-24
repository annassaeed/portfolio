import type { RefObject } from "react";
import { platformLabels, type Project } from "../data/projects";
import { ArrowIcon } from "./Icons";
import { PreviewFrame } from "./PreviewFrame";

interface ProjectModalProps {
  project: Project;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

export function ProjectModal({
  project,
  closeButtonRef,
  onClose,
}: ProjectModalProps) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>
        <div className="modal-preview">
          <PreviewFrame
            domain={project.domain}
            image={project.image}
            alt={`Screenshot of the ${project.name} website`}
            eager
          />
        </div>
        <p className="section-eyebrow section-eyebrow--purple">
          Selected work / {platformLabels[project.platform]}
        </p>
        <h2 id="project-modal-title">{project.name}</h2>
        <p className="modal-category">{project.category}</p>
        <p className="modal-story">{project.story}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          Visit live site <ArrowIcon diagonal />
        </a>
      </div>
    </div>
  );
}
