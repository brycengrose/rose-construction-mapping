import { companyConfig } from '@/config/company';
import { ChevronDownIcon } from './icons';
import { SectionHeading } from './SectionHeading';
import { useState } from 'react';
import { classNames, scrollToSection } from '@/utils/helpers';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="faq-heading"
          title="Frequently Asked Questions"
          subtitle="Common questions about our mapping and site measurement services."
        />

        <div className="max-w-3xl mx-auto mt-12">
          <dl className="space-y-4" role="list">
            {companyConfig.faqs.map((faq, index) => (
              <div
                key={index}
                className="card overflow-hidden"
                role="listitem"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-lg font-semibold text-[var(--color-charcoal)] pr-10">{faq.question}</span>
                  <ChevronDownIcon
                    className={classNames(
                      'w-5 h-5 text-[var(--color-gray-400)] flex-shrink-0 transition-transform duration-200',
                      openIndex === index && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className={classNames(
                    'overflow-hidden transition-all duration-300 ease-in-out',
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  )}
                >
                  <div className="px-6 pb-6 text-[var(--color-gray-700)] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 text-center">
            <p className="text-[var(--color-gray-600)] mb-4">Didn't find your answer?</p>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-primary"
            >
              Contact Us Directly
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}