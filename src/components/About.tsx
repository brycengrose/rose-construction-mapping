import { companyConfig } from '@/config/company';
import { CheckIcon, MapIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading
              id="about-heading"
              title="Built Around Accuracy"
              subtitle="We focus on providing dependable measurements, clear mapping, useful digital deliverables, and straightforward communication."
              align="left"
            />

            <div className="space-y-4 mt-8">
              {[
                'Every measurement is verified through redundant checks and quality control procedures.',
                'Digital deliverables are organized, documented, and ready for immediate use in design or construction.',
                'We communicate proactively about schedule, site conditions, and any issues that arise.',
                'Our workflows are built around the needs of contractors, engineers, and developers.',
                'Local knowledge means we understand regional requirements and site conditions.',
              ].map((point, index) => (
                <div key={index} className="flex gap-3 p-4 bg-[var(--color-gray-50)] rounded-lg">
                  <CheckIcon className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                  <p className="text-[var(--color-gray-700)]">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--color-gray-200)]">
              <img
                src={companyConfig.images.aboutMain}
                alt="Field crew member with equipment on project site"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 bg-white p-6 rounded-2xl shadow-[var(--shadow-card)] border border-[var(--color-gray-200)] max-w-xs">
              <h4 className="font-semibold text-[var(--color-charcoal)] mb-2">Quick Facts</h4>
              <ul className="space-y-2 text-sm text-[var(--color-gray-600)]">
                <li className="flex items-center gap-2"><MapIcon className="w-4 h-4 text-[var(--color-accent)]" /> Local service area</li>
                <li className="flex items-center gap-2"><MapIcon className="w-4 h-4 text-[var(--color-accent)]" /> Responsive scheduling</li>
                <li className="flex items-center gap-2"><MapIcon className="w-4 h-4 text-[var(--color-accent)]" /> Digital deliverables</li>
                <li className="flex items-center gap-2"><MapIcon className="w-4 h-4 text-[var(--color-accent)]" /> Construction-focused</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6" role="list" aria-label="Team and equipment photos">
          <div className="aspect-square rounded-xl overflow-hidden border border-[var(--color-gray-200)]" role="listitem">
            <img
              src={companyConfig.images.aboutTeam}
              alt="Team member with field equipment"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden border border-[var(--color-gray-200)]" role="listitem">
            <img
              src={companyConfig.images.aboutEquipment}
              alt="Survey equipment and technology"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden border border-[var(--color-gray-200)]" role="listitem">
            <img
              src={companyConfig.images.forestEquipment}
              alt="Field equipment in wooded project site"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}