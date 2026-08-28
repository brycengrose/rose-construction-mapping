import { companyConfig } from '@/config/company';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import { SectionHeading } from './SectionHeading';
import { useState, useEffect } from 'react';

type PlaceholderProject = typeof companyConfig.placeholderProjects[0];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<PlaceholderProject | null>(null);

  useEffect(() => {
    const handleOpenProject = (e: CustomEvent) => {
      const project = companyConfig.placeholderProjects.find(p => p.id === e.detail);
      if (project) setSelectedProject(project);
    };

    window.addEventListener('open-project-modal', handleOpenProject as EventListener);
    return () => window.removeEventListener('open-project-modal', handleOpenProject as EventListener);
  }, []);

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 bg-[var(--color-gray-50)]"
      aria-labelledby="projects-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="projects-heading"
          title="Sample Projects"
          subtitle="Example project types we work on. These are placeholder projects for demonstration purposes."
        />

        <div className="container-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-12" role="list">
          {companyConfig.placeholderProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewProject={(id) => {
                const proj = companyConfig.placeholderProjects.find(p => p.id === id);
                if (proj) setSelectedProject(proj);
              }}
              style={{ animationDelay: `${index * 100}ms` }}
              className="animate-slide-up"
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}