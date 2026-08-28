import { companyConfig } from '@/config/company';
import { ServiceCard } from './ServiceCard';
import { ServiceDetailModal } from './ServiceDetailModal';
import { SectionHeading } from './SectionHeading';
import { useState, useEffect } from 'react';

type Service = typeof companyConfig.services[0];

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    const handleOpenService = (e: CustomEvent) => {
      const service = companyConfig.services.find(s => s.id === e.detail);
      if (service) setSelectedService(service);
    };

    window.addEventListener('open-service-modal', handleOpenService as EventListener);
    return () => window.removeEventListener('open-service-modal', handleOpenService as EventListener);
  }, []);

  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="services-heading"
          title="Our Services"
          subtitle="Comprehensive mapping, measurement, and documentation services for construction, development, and property projects."
        />

        <div className="container-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-12" role="list">
          {companyConfig.services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              onLearnMore={(id) => {
                const svc = companyConfig.services.find(s => s.id === id);
                if (svc) setSelectedService(svc);
              }}
              style={{ animationDelay: `${index * 100}ms` }}
              className="animate-slide-up"
            />
          ))}
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}