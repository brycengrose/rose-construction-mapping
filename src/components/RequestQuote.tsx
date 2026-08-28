import { companyConfig } from '@/config/company';
import { QuoteForm } from './QuoteForm';
import { SectionHeading } from './SectionHeading';

export function RequestQuote() {
  return (
    <section
      id="request-quote"
      className="py-16 lg:py-24 relative overflow-hidden"
      aria-labelledby="request-quote-heading"
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${companyConfig.images.carterLongshot})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-charcoal)]/95 via-[var(--color-charcoal)]/80 to-[var(--color-charcoal)]/95" aria-hidden="true" />
      <div className="absolute inset-0 grid-pattern" style={{ opacity: 0.03 }} aria-hidden="true" />
      <div className="absolute inset-0 contour-pattern" style={{ opacity: 0.05 }} aria-hidden="true" />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            id="request-quote-heading"
            title="Request a Quote"
            subtitle="Tell us about your project and we'll provide a clear, detailed quote with timeline and deliverables."
            align="center"
            light
          />

          <QuoteForm />
        </div>
      </div>
    </section>
  );
}