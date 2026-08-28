import { useState, useEffect } from 'react';
import { companyConfig } from '@/config/company';
import { MenuIcon, CloseIcon } from './icons';
import { classNames, scrollToSection } from '@/utils/helpers';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const sections = companyConfig.navigation.map(nav => nav.href.replace('#', ''));
      let currentSection = 'home';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            currentSection = section;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const sectionId = href.replace('#', '');
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      scrollToSection(sectionId);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={classNames(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-[var(--shadow-card)] border-b border-[var(--color-gray-200)]'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="section-container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#home"
            className="flex items-center gap-3 font-bold text-xl text-[var(--color-charcoal)] hover:opacity-80 transition-opacity"
            aria-label={`${companyConfig.name} - Home`}
          >
            <img
              src="/RCM_LOGO.png"
              alt={companyConfig.name}
              className="h-10 w-auto sm:h-12"
            />
            <span className="hidden sm:block">{companyConfig.shortName}</span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {companyConfig.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={classNames(
                  'text-sm font-medium transition-colors duration-200 relative',
                  activeSection === item.href.replace('#', '')
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-gray-700)] hover:text-[var(--color-accent)]'
                )}
              >
                {item.label}
                {activeSection === item.href.replace('#', '') && (
                  <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-accent)]" />
                )}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="btn-secondary text-sm px-5 py-2.5"
            >
              Request a Quote
            </a>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg text-[var(--color-charcoal)] hover:bg-[var(--color-gray-100)] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={classNames(
            'lg:hidden overflow-hidden transition-all duration-300 ease-in-out',
            isMobileMenuOpen
              ? 'max-h-96 opacity-100 visible pb-6'
              : 'max-h-0 opacity-0 invisible'
          )}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2 pt-4 border-t border-[var(--color-gray-200)]">
            {companyConfig.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={classNames(
                  'px-2 py-3 text-base font-medium rounded-lg transition-colors',
                  activeSection === item.href.replace('#', '')
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-accent)]'
                )}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="btn-primary text-center mt-2 mx-2"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}