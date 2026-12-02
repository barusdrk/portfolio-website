import { useMemo, useState } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/projects";
import type { Project, ProjectCategory } from "../types/project";

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Full Stack",
  "AI",
  "Productivity",
  "Document AI",
  "Career",
  "Collaborative",
  "RAG",
];

function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) =>
      project.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="SELECTED WORK"
          title="Full-stack applications, from idea to deployment."
          description="Explore end-to-end web applications, AI-powered workflows, and collaborative development. Each project includes its technical scope, key features, and source code."
        />

        <div className="project-filters" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter
                  ? "filter-button active"
                  : "filter-button"
              }
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
