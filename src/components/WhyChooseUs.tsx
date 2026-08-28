import { companyConfig } from '@/config/company';
import {
  PrecisionIcon,
  CommunicationIcon,
  TechnologyIcon,
  DeliverablesIcon,
  SchedulingIcon,
  ConstructionIcon,
  PricingIcon,
  LocalIcon,
} from './icons';
import { SectionHeading } from './SectionHeading';

const whyChooseIcons = {
  Precision: PrecisionIcon,
  Communication: CommunicationIcon,
  Technology: TechnologyIcon,
  Deliverables: DeliverablesIcon,
  Scheduling: SchedulingIcon,
  Construction: ConstructionIcon,
  Pricing: PricingIcon,
  Local: LocalIcon,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-16 lg:py-24 bg-[var(--color-gray-50)]"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="why-choose-us-heading"
          title="Why Choose Rose Construction Mapping"
          subtitle="We combine modern technology with construction-focused expertise to deliver accurate, reliable results."
        />

        <div className="container-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12" role="list">
          {companyConfig.whyChooseUs.map((item, index) => {
            const IconComponent = whyChooseIcons[item.icon as keyof typeof whyChooseIcons];
            return (
              <article
                key={item.title}
                className="card group p-6 sm:p-8 h-full animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
                role="listitem"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-charcoal)] mb-2">{item.title}</h3>
                <p className="text-[var(--color-gray-600)]">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}