import { companyConfig } from '@/config/company';

export function Hero() {

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center pt-16 lg:pt-20 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url("/hero-bg.jpg")' }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 py-12 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 text-[var(--color-charcoal)] border border-[var(--color-gray-200)] text-sm font-medium mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]" />
            </span>
            Professional Construction Mapping & Site Measurement
          </div>

          <h1
            id="hero-heading"
            className="section-heading text-4xl sm:text-5xl lg:text-6xl mb-6 animate-slide-up text-[var(--color-charcoal)]"
            style={{ animationDelay: '100ms' }}
          >
            Precision Mapping.<br />
            <span className="text-[var(--color-accent)]">Reliable Results.</span>
          </h1>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-4 sm:p-6 mx-auto mb-10 animate-slide-up max-w-3xl" style={{ animationDelay: '200ms' }}>
            <p className="section-subheading text-lg sm:text-xl" style={{ color: '#ffffff' }}>
              {companyConfig.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}