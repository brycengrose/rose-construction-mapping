import { companyConfig } from '@/config/company';
import {
  RequestIcon,
  ReviewIcon,
  FieldWorkIcon,
  ProcessingIcon,
  DeliveryIcon,
} from './icons';
import { SectionHeading } from './SectionHeading';
import { classNames } from '@/utils/helpers';

const processIcons = {
  Request: RequestIcon,
  Review: ReviewIcon,
  FieldWork: FieldWorkIcon,
  Processing: ProcessingIcon,
  Delivery: DeliveryIcon,
};

export function Process() {
  return (
    <section
      id="process"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="process-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="process-heading"
          title="Our Process"
          subtitle="From initial contact to final delivery, we make the mapping and measurement process straightforward and transparent."
        />

        <div className="relative mt-12">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--color-accent)]/30 via-[var(--color-accent)] to-[var(--color-accent)]/30 -translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-16" role="list">
            {companyConfig.processSteps.map((step, index) => {
              const IconComponent = processIcons[step.icon as keyof typeof processIcons];
              const isEven = index % 2 === 0;

              return (
                <article
                  key={step.step}
                  className={classNames(
                    'relative animate-slide-up',
                    'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start'
                  )}
                  style={{ animationDelay: `${index * 150}ms` }}
                  role="listitem"
                >
                  <div className={classNames(
                    'relative z-10 lg:col-span-5',
                    isEven ? 'lg:col-start-1 text-right pr-8' : 'lg:col-start-8 pl-8'
                  )}>
                    <div className="flex items-center justify-between lg:justify-end lg:justify-between mb-4">
                      <div className="flex items-center gap-3 lg:justify-end">
                        <span className="text-3xl font-bold text-[var(--color-accent)]/20 font-mono">{String(step.step).padStart(2, '0')}</span>
                        <div className="w-16 h-0.5 bg-[var(--color-accent)]/30 hidden lg:block" />
                      </div>
                      <div className="w-14 h-14 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] mx-auto lg:mx-0 lg:ml-4 flex-shrink-0">
                        <IconComponent className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-0.5 bg-[var(--color-accent)]/30 hidden lg:block" />
                        <span className="text-3xl font-bold text-[var(--color-accent)]/20 font-mono">{String(step.step).padStart(2, '0')}</span>
                      </div>
                    </div>

                    <div className="lg:pr-4 lg:text-right">
                      <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-2">{step.title}</h3>
                      <p className="text-[var(--color-gray-600)]">{step.description}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-1 lg:col-start-6 lg:relative">
                    <div className="absolute left-1/2 top-14 w-3 h-3 rounded-full bg-[var(--color-accent)] border-4 bg-white -translate-x-1/2 z-10 lg:block hidden" aria-hidden="true" />
                    <div className="absolute left-1/2 top-14 bottom-0 w-0.5 bg-[var(--color-gray-200)] -translate-x-1/2 lg:block hidden" aria-hidden="true" />
                  </div>

                  <div className={classNames(
                    'relative z-10 lg:col-span-5 mt-8 lg:mt-0',
                    isEven ? 'lg:col-start-8 pl-8' : 'lg:col-start-1 text-right pr-8'
                  )}>
                    <div className="bg-[var(--color-gray-50)] rounded-2xl p-6 border border-[var(--color-gray-200)] h-full">
                      <h4 className="font-semibold text-[var(--color-charcoal)] mb-3">What to Expect</h4>
                      <ul className="space-y-2 text-sm text-[var(--color-gray-700)]" role="list">
                        {getProcessDetails(step.step).map((detail, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] flex-shrink-0 mt-2" aria-hidden="true" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function getProcessDetails(step: number): string[] {
  const details: Record<number, string[]> = {
    1: [
      'Project location and scope discussion',
      'Timeline and budget expectations',
      'Required deliverables and formats',
      'Site access and permits review',
    ],
    2: [
      'Site condition assessment',
      'Coordinate system and datum selection',
      'Equipment and crew planning',
      'Schedule confirmation',
    ],
    3: [
      'Control network establishment',
      'Feature and topography capture',
      'Quality checks in real-time',
      'Daily progress documentation',
    ],
    4: [
      'Data processing and adjustment',
      'CAD drawing and model creation',
      'Quality assurance review',
      'Deliverable formatting',
    ],
    5: [
      'Final deliverable package',
      'Project documentation and notes',
      'Format verification',
      'Follow-up support available',
    ],
  };
  return details[step] || [];
}