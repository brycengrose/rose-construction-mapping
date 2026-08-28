import { useEffect } from 'react';
import { companyConfig } from '@/config/company';
import { CloseIcon, CheckIcon } from './icons';

interface ServiceDetailModalProps {
  service: typeof companyConfig.services[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ServiceDetailModal({ service, isOpen, onClose }: ServiceDetailModalProps) {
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

  if (!service || !isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-2xl shadow-[var(--shadow-elegant)] max-w-2xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
        <div className="flex items-start justify-between p-6 border-b border-[var(--color-gray-200)]">
          <div>
            <h2 id="service-modal-title" className="text-2xl font-bold text-[var(--color-charcoal)]">{service.title}</h2>
            <p className="text-[var(--color-gray-600)] mt-1">{service.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--color-gray-400)] hover:text-[var(--color-charcoal)] hover:bg-[var(--color-gray-100)] transition-colors"
            aria-label="Close modal"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <h3 className="font-semibold text-[var(--color-charcoal)] mb-4">Service Features</h3>
          <ul className="space-y-3" role="list">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-[var(--color-gray-50)] rounded-lg">
                <CheckIcon className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                <span className="text-[var(--color-gray-700)]">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[var(--color-gray-200)]">
            <h3 className="font-semibold text-[var(--color-charcoal)] mb-4">Related Services</h3>
            <div className="flex flex-wrap gap-2">
              {companyConfig.services
                .filter(s => s.id !== service.id)
                .slice(0, 4)
                .map((related) => (
                  <button
                    key={related.id}
                    onClick={() => {
                      onClose();
                      setTimeout(() => {
                        // This would ideally use a context or callback to open the new modal
                        const event = new CustomEvent('open-service-modal', { detail: related.id });
                        window.dispatchEvent(event);
                      }, 100);
                    }}
                    className="px-3 py-1.5 text-sm bg-[var(--color-gray-100)] text-[var(--color-gray-700)] rounded-full hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {related.title}
                  </button>
                ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[var(--color-gray-200)] bg-[var(--color-gray-50)]">
          <button
            onClick={() => {
              onClose();
              const event = new CustomEvent('navigate-to-contact');
              window.dispatchEvent(event);
            }}
            className="btn-primary w-full"
          >
            Request a Quote for This Service
          </button>
        </div>
      </div>
    </div>
  );
}