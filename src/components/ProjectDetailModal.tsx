import { useEffect } from 'react';
import { companyConfig } from '@/config/company';
import { CloseIcon, CheckIcon, MapIcon, CalendarIcon } from './icons';

interface ProjectDetailModalProps {
  project: typeof companyConfig.placeholderProjects[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!project || !isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-2xl shadow-[var(--shadow-elegant)] max-w-3xl w-full max-h-[90vh] overflow-hidden animate-scale-in flex flex-col">
        <div className="aspect-[16/9] relative overflow-hidden flex-shrink-0">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-gray-100)]">
              <svg className="w-20 h-20 text-[var(--color-gray-300)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
                <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="1" />
              </svg>
            </div>
          )}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-sm font-medium bg-[var(--color-accent)] text-white rounded-full">Sample Project</span>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 min-h-0">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 id="project-modal-title" className="text-2xl font-bold text-[var(--color-charcoal)]">{project.title}</h2>
              <p className="text-[var(--color-gray-600)] mt-1">{project.description}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[var(--color-gray-400)] hover:text-[var(--color-charcoal)] hover:bg-[var(--color-gray-100)] transition-colors flex-shrink-0"
              aria-label="Close modal"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div className="p-4 bg-[var(--color-gray-50)] rounded-xl">
              <h3 className="font-semibold text-[var(--color-charcoal)] mb-3 flex items-center gap-2">
                <MapIcon className="w-5 h-5 text-[var(--color-accent)]" />
                Project Type
              </h3>
              <p className="text-[var(--color-gray-700)]">{project.type}</p>
            </div>
            <div className="p-4 bg-[var(--color-gray-50)] rounded-xl">
              <h3 className="font-semibold text-[var(--color-charcoal)] mb-3 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-[var(--color-accent)]" />
                Services Used
              </h3>
              <p className="text-[var(--color-gray-700)]">{project.services.length} services</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-[var(--color-charcoal)] mb-3">Services Utilized</h3>
            <ul className="space-y-2" role="list">
              {project.services.map((service, index) => (
                <li key={index} className="flex items-center gap-3 p-3 bg-[var(--color-gray-50)] rounded-lg">
                  <CheckIcon className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0" />
                  <span className="text-[var(--color-gray-700)]">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-[var(--color-accent-light)] rounded-xl border border-[var(--color-accent)]/20">
            <p className="text-sm text-[var(--color-accent)] font-medium">
              <strong>Note:</strong> This is a sample/placeholder project for demonstration purposes. Rose Construction Mapping LLC has not completed this specific project.
            </p>
          </div>
        </div>

        <div className="px-6 pb-6 border-t border-[var(--color-gray-200)] flex-shrink-0">
          <button
            onClick={() => {
              onClose();
              const event = new CustomEvent('navigate-to-contact');
              window.dispatchEvent(event);
            }}
            className="btn-primary w-full"
          >
            Request a Quote for Similar Project
          </button>
        </div>
      </div>
    </div>
  );
}