import { SVGProps } from 'react';

export function PropertyBoundaryMappingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
      <line x1="12" y1="22" x2="12" y2="14" />
      <line x1="2" y1="8.5" x2="12" y2="14" />
      <line x1="22" y1="8.5" x2="12" y2="14" />
      <circle cx="12" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}