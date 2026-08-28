interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ id, title, subtitle, align = 'center', light = false }: SectionHeadingProps) {
  const textColor = light ? 'text-white' : 'text-[var(--color-charcoal)]';
  const subTextColor = light ? 'text-[var(--color-gray-300)]' : 'text-[var(--color-gray-600)]';
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <header className={alignClasses} aria-labelledby={id}>
      {id && <h2 id={id} className="sr-only">{title}</h2>}
      <h2 className={`${textColor} section-heading animate-slide-up`}>{title}</h2>
      {subtitle && (
        <p className={`${subTextColor} section-subheading animate-slide-up`} style={{ animationDelay: '100ms' }}>
          {subtitle}
        </p>
      )}
    </header>
  );
}