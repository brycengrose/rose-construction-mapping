import { ArrowRightIcon } from './icons';
import { classNames } from '@/utils/helpers';

interface CTAProps {
  title: string;
  description?: string;
  primaryText: string;
  secondaryText?: string;
  primaryAction: () => void;
  secondaryAction?: () => void;
  variant?: 'default' | 'inverse';
}

export function CTA({
  title,
  description,
  primaryText,
  secondaryText,
  primaryAction,
  secondaryAction,
  variant = 'default',
}: CTAProps) {
  const isInverse = variant === 'inverse';

  return (
    <section className={classNames(
      'py-16 lg:py-24 relative overflow-hidden',
      isInverse ? 'bg-[var(--color-charcoal)]' : 'bg-[var(--color-gray-50)]'
    )} aria-labelledby="cta-heading">
      {isInverse && (
        <>
          <div className="absolute inset-0 grid-pattern" style={{ opacity: 0.03 }} aria-hidden="true" />
          <div className="absolute inset-0 contour-pattern" style={{ opacity: 0.05 }} aria-hidden="true" />
        </>
      )}

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="cta-heading" className={classNames('section-heading animate-slide-up', isInverse ? 'text-white' : 'text-[var(--color-charcoal)]')}>
            {title}
          </h2>
          {description && (
            <p className={classNames('section-subheading animate-slide-up', isInverse ? 'text-[var(--color-gray-300)]' : 'text-[var(--color-gray-600)]')} style={{ animationDelay: '100ms' }}>
              {description}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <button
              onClick={primaryAction}
              className={classNames('btn-primary text-lg px-8 py-4 gap-3', !isInverse && 'shadow-[var(--color-accent)]/30')}
            >
              {primaryText}
              <ArrowRightIcon className="w-5 h-5" />
            </button>
            {secondaryText && secondaryAction && (
              <button
                onClick={secondaryAction}
                className={classNames('btn-secondary text-lg px-8 py-4', isInverse ? 'border-white text-white hover:bg-white/10' : '')}
              >
                {secondaryText}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}