import { companyConfig } from '@/config/company';
import { LocationIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export function ServiceArea() {
  return (
    <section
      id="service-area"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="service-area-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="service-area-heading"
          title="Service Area"
          subtitle={companyConfig.serviceArea.description}
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mt-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4">Local Coverage</h3>
            <p className="text-[var(--color-gray-600)] mb-6">
              We serve construction, property, and development projects throughout our local service area.
              Our team is familiar with regional conditions, coordinate systems, and project requirements.
            </p>

            <div className="space-y-4">
              {[
                'Residential and commercial site mapping',
                'Construction layout support',
                'Topographic and boundary mapping',
                'As-built documentation',
                'Drone / aerial mapping (where permitted)',
                '3D laser scanning and modeling',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-[var(--color-gray-50)] rounded-lg">
                  <LocationIcon className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0" />
                  <span className="text-[var(--color-gray-700)]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-[var(--color-accent-light)] rounded-xl border border-[var(--color-accent)]/20">
              <p className="text-sm text-[var(--color-accent)] font-medium">
                <strong>Service area is configurable.</strong> Update the <code className="bg-[var(--color-accent)]/20 px-1 rounded">serviceArea.description</code> in <code className="bg-[var(--color-accent)]/20 px-1 rounded">src/config/company.ts</code> to customize.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-[var(--color-gray-200)] relative">
              <img
                src={companyConfig.images.forestEquipment}
                alt="Field equipment on project site representing local service area"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <div className="w-full max-w-md">
                  <h4 className="text-white text-xl font-semibold mb-2">Serving Local Projects</h4>
                  <p className="text-white/80 text-sm">Our team works across the region on construction, property, and development projects</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 lg:-bottom-8 lg:-left-8 bg-white p-5 rounded-2xl shadow-[var(--shadow-card)] border border-[var(--color-gray-200)] max-w-xs">
              <h4 className="font-semibold text-[var(--color-charcoal)] mb-3 flex items-center gap-2">
                <LocationIcon className="w-5 h-5 text-[var(--color-accent)]" />
                Quick Reference
              </h4>
              <ul className="space-y-2 text-sm text-[var(--color-gray-600)]">
                <li className="flex items-center gap-2">Responsive local service</li>
                <li className="flex items-center gap-2">Familiar with local requirements</li>
                <li className="flex items-center gap-2">Quick mobilization</li>
                <li className="flex items-center gap-2">On-site coordination available</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}