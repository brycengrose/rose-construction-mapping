import { companyConfig } from '@/config/company';
import { ChevronRightIcon } from './icons';
import { classNames } from '@/utils/helpers';

interface ProjectCardProps {
  project: typeof companyConfig.placeholderProjects[0];
  onViewProject: (projectId: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

export function ProjectCard({ project, onViewProject, className, style }: ProjectCardProps) {
  return (
    <article className={classNames('card group overflow-hidden', className)} role="listitem" style={style}>
      <div className="aspect-[4/3] relative overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-gray-100)]">
            <svg className="w-16 h-16 text-[var(--color-gray-300)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
              <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="1" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-[var(--color-charcoal)] shadow-lg">
            View Project
            <ChevronRightIcon className="w-4 h-4" />
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-medium bg-[var(--color-accent)] text-white rounded">Sample Project</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-[var(--color-accent)] font-medium mb-2">
          <span className="px-2 py-0.5 bg-[var(--color-accent-light)] rounded">{project.type}</span>
        </div>
        <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-2">{project.title}</h3>
        <p className="text-[var(--color-gray-600)] text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Services used">
          {project.services.slice(0, 3).map((service) => (
            <span key={service} className="px-2 py-0.5 text-xs bg-[var(--color-gray-100)] text-[var(--color-gray-700)] rounded">{service}</span>
          ))}
          {project.services.length > 3 && (
            <span className="px-2 py-0.5 text-xs text-[var(--color-gray-500)]">+{project.services.length - 3} more</span>
          )}
        </div>
        <button
          onClick={() => onViewProject(project.id)}
          className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors py-2"
          aria-label={`View details for ${project.title}`}
        >
          View Project Details
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}