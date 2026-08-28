import { companyConfig } from '@/config/company';
import { PhoneIcon, EmailIcon, LocationIcon, ArrowRightIcon } from './icons';
import { SectionHeading } from './SectionHeading';
import { scrollToSection } from '@/utils/helpers';

export function Contact() {
  const handleContactClick = (method: 'phone' | 'email' | 'quote') => {
    if (method === 'phone') {
      window.location.href = `tel:${companyConfig.contact.phone.replace(/\D/g, '')}`;
    } else if (method === 'email') {
      window.location.href = `mailto:${companyConfig.contact.email}`;
    } else {
      scrollToSection('contact');
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[var(--color-gray-50)]"
      aria-labelledby="contact-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="contact-heading"
          title="Get in Touch"
          subtitle="Ready to discuss your project? Contact us directly or request a quote."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mt-12">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-charcoal)] mb-6">Contact Information</h3>

            <div className="space-y-6" role="list">
              <article className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[var(--color-gray-200)] hover:border-[var(--color-accent)]/50 transition-colors" role="listitem">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                  <PhoneIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-charcoal)] mb-1">Phone</h4>
                  <a
                    href={`tel:${companyConfig.contact.phone.replace(/\D/g, '')}`}
                    className="text-[var(--color-gray-700)] hover:text-[var(--color-accent)] transition-colors font-medium"
                  >
                    {companyConfig.contact.phone}
                  </a>
                  <p className="text-sm text-[var(--color-gray-500)] mt-1">Available during business hours</p>
                </div>
              </article>

              <article className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[var(--color-gray-200)] hover:border-[var(--color-accent)]/50 transition-colors" role="listitem">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                  <EmailIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-charcoal)] mb-1">Email</h4>
                  <a
                    href={`mailto:${companyConfig.contact.email}`}
                    className="text-[var(--color-gray-700)] hover:text-[var(--color-accent)] transition-colors font-medium"
                  >
                    {companyConfig.contact.email}
                  </a>
                  <p className="text-sm text-[var(--color-gray-500)] mt-1">Typically respond within 24 hours</p>
                </div>
              </article>

              <article className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[var(--color-gray-200)] hover:border-[var(--color-accent)]/50 transition-colors" role="listitem">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] flex-shrink-0">
                  <LocationIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-charcoal)] mb-1">Service Area</h4>
                  <p className="text-[var(--color-gray-700)] font-medium">{companyConfig.contact.location}</p>
                  <p className="text-sm text-[var(--color-gray-500)] mt-1">Local construction, property, and development projects</p>
                </div>
              </article>
            </div>

            <div className="mt-8 p-5 bg-[var(--color-accent-light)] rounded-xl border border-[var(--color-accent)]/20">
              <p className="text-sm text-[var(--color-accent)]">
                <strong>Note:</strong> Contact information above uses placeholders. Update <code className="bg-[var(--color-accent)]/20 px-1 rounded">contact</code> in <code className="bg-[var(--color-accent)]/20 px-1 rounded">src/config/company.ts</code> with actual details.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[var(--color-gray-200)] p-8">
            <h3 className="text-2xl font-bold text-[var(--color-charcoal)] mb-6">Quick Actions</h3>
            <div className="space-y-4">
              <button
                onClick={() => handleContactClick('phone')}
                className="btn-primary w-full justify-start gap-4"
              >
                <PhoneIcon className="w-5 h-5" />
                <span>Call Now</span>
                <ArrowRightIcon className="w-5 h-5 ml-auto" />
              </button>
              <button
                onClick={() => handleContactClick('email')}
                className="btn-secondary w-full justify-start gap-4"
              >
                <EmailIcon className="w-5 h-5" />
                <span>Send Email</span>
                <ArrowRightIcon className="w-5 h-5 ml-auto" />
              </button>
              <button
                onClick={() => handleContactClick('quote')}
                className="btn-outline w-full justify-start gap-4 border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent-light)]"
              >
                <LocationIcon className="w-5 h-5" />
                <span>Request a Quote</span>
                <ArrowRightIcon className="w-5 h-5 ml-auto" />
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-[var(--color-gray-200)]">
              <h4 className="font-semibold text-[var(--color-charcoal)] mb-4">Business Hours</h4>
              <dl className="space-y-2 text-sm text-[var(--color-gray-600)]">
                <div className="flex justify-between">
                  <dt>Monday - Friday</dt>
                  <dd className="font-medium text-[var(--color-charcoal)]">7:00 AM - 5:00 PM</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Saturday</dt>
                  <dd className="font-medium text-[var(--color-charcoal)]">By appointment</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Sunday</dt>
                  <dd className="font-medium text-[var(--color-charcoal)]">Closed</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Emergency / Urgent</dt>
                  <dd className="font-medium text-[var(--color-accent)]">Call for availability</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}