import { companyConfig } from '@/config/company';
import { PhoneIcon, EmailIcon, LocationIcon } from './icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-charcoal)] text-white relative overflow-hidden" role="contentinfo">
      <div className="absolute inset-0 grid-pattern" style={{ opacity: 0.03 }} aria-hidden="true" />
      <div className="absolute inset-0 contour-pattern" style={{ opacity: 0.05 }} aria-hidden="true" />

      <div className="section-container relative z-10 py-16 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-white font-extrabold text-xl">RCM</span>
              <span className="font-bold">{companyConfig.shortName}</span>
            </div>
            <p className="text-[var(--color-gray-300)] text-base mb-6 max-w-xs leading-relaxed">
              {companyConfig.description}
            </p>
            <div className="flex gap-4">
              {Object.entries(companyConfig.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  className="w-10 h-10 rounded-lg bg-[var(--color-charcoal-light)] flex items-center justify-center text-[var(--color-gray-400)] hover:text-white hover:bg-[var(--color-accent)] transition-all duration-200"
                  aria-label={`Follow us on ${platform}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {platform === 'linkedin' && (
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    )}
                    {platform === 'facebook' && (
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    )}
                    {platform === 'instagram' && (
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.718 1.458 1.384 2.126.666.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.458-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.649.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 0 1-.899 1.382 3.744 3.744 0 0 1-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 0 1-1.379-.896 3.744 3.744 0 0 1-.896-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.896.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.757-6.162 6.162s2.757 6.163 6.162 6.163 6.162-2.757 6.162-6.163c0-3.405-2.757-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.446-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    )}
                    {platform === 'twitter' && (
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83 7.72 7.72 0 0 0 2.23-.23 4.5 4.5 0 0 0-.76 1.53" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {companyConfig.navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[var(--color-gray-300)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <nav aria-label="Footer services">
              <ul className="space-y-2">
                {companyConfig.services.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#services`}
                      className="text-[var(--color-gray-300)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <address className="not-italic space-y-3 text-[var(--color-gray-300)]">
              <a
                href={`tel:${companyConfig.contact.phone.replace(/\D/g, '')}`}
                className="flex items-center gap-2 hover:text-[var(--color-accent)] transition-colors"
              >
                <PhoneIcon className="w-5 h-5" />
                {companyConfig.contact.phone}
              </a>
              <a
                href={`mailto:${companyConfig.contact.email}`}
                className="flex items-center gap-2 hover:text-[var(--color-accent)] transition-colors"
              >
                <EmailIcon className="w-5 h-5" />
                {companyConfig.contact.email}
              </a>
              <div className="flex items-center gap-2">
                <LocationIcon className="w-5 h-5" />
                <span>{companyConfig.contact.location}</span>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-gray-800)]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-[var(--color-gray-400)] text-sm">
              © {currentYear} {companyConfig.name}. All rights reserved.
            </p>
            <nav className="flex items-center gap-6" aria-label="Legal links">
              <a href="#privacy" className="text-sm text-[var(--color-gray-400)] hover:text-[var(--color-accent)] transition-colors">Privacy Policy</a>
              <a href="#terms" className="text-sm text-[var(--color-gray-400)] hover:text-[var(--color-accent)] transition-colors">Terms of Service</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}