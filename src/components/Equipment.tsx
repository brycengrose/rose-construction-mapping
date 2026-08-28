import { companyConfig } from '@/config/company';
import {
  GPSIcon,
  TotalStationIcon,
  ThreeDScannerIcon,
  DroneIcon,
  CADIcon,
  PhotogrammetryIcon,
  ThreeDModelIcon,
  DocumentationIcon,
} from './icons';
import { SectionHeading } from './SectionHeading';

const techIcons = {
  GPS: GPSIcon,
  TotalStation: TotalStationIcon,
  '3DScanner': ThreeDScannerIcon,
  Drone: DroneIcon,
  CAD: CADIcon,
  Photogrammetry: PhotogrammetryIcon,
  '3DModel': ThreeDModelIcon,
  Documentation: DocumentationIcon,
};

export function Equipment() {
  return (
    <section
      id="equipment"
      className="py-16 lg:py-24 bg-[var(--color-gray-50)]"
      aria-labelledby="equipment-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="equipment-heading"
          title="Technology & Capabilities"
          subtitle="Modern mapping technology for accurate, efficient data collection and deliverables. Presented as service capabilities — specific equipment may vary by project."
        />

        <div className="container-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12" role="list">
          {companyConfig.technologies.map((tech, index) => {
            const IconComponent = techIcons[tech.icon as keyof typeof techIcons];
            return (
              <article
                key={tech.name}
                className="card group p-6 sm:p-8 text-center h-full animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
                role="listitem"
              >
                <div className="w-16 h-16 mx-auto rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8" aria-hidden="true" />
                </div>
                <span className="inline-block px-3 py-1 text-xs font-medium bg-[var(--color-gray-100)] text-[var(--color-gray-700)] rounded-full mb-3">{tech.category}</span>
                <h3 className="text-lg font-semibold text-[var(--color-charcoal)] mb-1">{tech.name}</h3>
                <p className="text-sm text-[var(--color-gray-500)]">Service capability</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--color-gray-200)] relative">
            <img
              src={companyConfig.images.equipmentHero}
              alt="Equipment on project site at sunset"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
              <div>
                <h4 className="text-white text-xl font-semibold mb-1">Field Equipment in Action</h4>
                <p className="text-white/80 text-sm">Modern technology deployed on active project sites</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="aspect-square rounded-2xl overflow-hidden border border-[var(--color-gray-200)] relative">
              <img
                src={companyConfig.images.dronePhoto}
                alt="LiDAR drone for aerial mapping"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                <span className="text-white font-medium text-sm">Drone / Aerial Mapping</span>
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border border-[var(--color-gray-200)]">
              <img
                src={companyConfig.images.cowsEquipment}
                alt="Field equipment on rural project site"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-white rounded-2xl border border-[var(--color-gray-200)]">
          <div className="flex items-center gap-3 text-[var(--color-accent)] mb-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
            </svg>
            <span className="font-semibold">Note</span>
          </div>
          <p className="text-[var(--color-gray-600)]">
            The technologies listed above represent our service capabilities. Specific equipment deployed varies by project requirements, site conditions, and scope. We select the appropriate tools for each project to ensure optimal accuracy and efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}