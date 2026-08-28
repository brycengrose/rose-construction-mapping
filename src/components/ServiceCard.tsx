import { companyConfig } from '@/config/company';
import { ChevronRightIcon } from './icons';
import { classNames } from '@/utils/helpers';
import {
  ConstructionSurveyingIcon,
  SiteMappingIcon,
  AsBuiltDocumentationIcon,
  TopographicMappingIcon,
  PropertyBoundaryMappingIcon,
  ThreeDMappingModelingIcon,
  ConstructionProgressMappingIcon,
  DroneAerialMappingIcon,
  CADDigitalDeliverablesIcon,
} from './icons';

interface ServiceCardProps {
  service: typeof companyConfig.services[0];
  onLearnMore: (serviceId: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

const serviceIcons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  ConstructionSurveying: ConstructionSurveyingIcon,
  SiteMapping: SiteMappingIcon,
  AsBuiltDocumentation: AsBuiltDocumentationIcon,
  TopographicMapping: TopographicMappingIcon,
  PropertyBoundaryMapping: PropertyBoundaryMappingIcon,
  ThreeDMappingModeling: ThreeDMappingModelingIcon,
  ConstructionProgressMapping: ConstructionProgressMappingIcon,
  DroneAerialMapping: DroneAerialMappingIcon,
  CADDigitalDeliverables: CADDigitalDeliverablesIcon,
};

export function ServiceCard({ service, onLearnMore, className, style }: ServiceCardProps) {
  const IconComponent = serviceIcons[service.icon] || (() => null);

  return (
    <article className={classNames('card group p-6 sm:p-8', className)} style={style}>
      <div className="w-14 h-14 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] mb-6 group-hover:scale-110 transition-transform duration-300">
        <IconComponent className="w-7 h-7" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-3">{service.title}</h3>
      <p className="text-[var(--color-gray-600)] mb-6">{service.description}</p>
      <ul className="space-y-2 mb-6" aria-label={`${service.title} features`}>
        {service.features.slice(0, 3).map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-[var(--color-gray-700)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] flex-shrink-0" aria-hidden="true" />
            {feature}
          </li>
        ))}
        {service.features.length > 3 && (
          <li className="flex items-center gap-2 text-sm text-[var(--color-accent)] font-medium">
            +{service.features.length - 3} more
          </li>
        )}
      </ul>
      <button
        onClick={() => onLearnMore(service.id)}
        className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors group"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ChevronRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </article>
  );
}