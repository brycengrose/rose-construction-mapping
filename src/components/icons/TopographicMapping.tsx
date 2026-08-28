import { SVGProps } from 'react';

export function TopographicMappingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 18h18M3 14h18M3 10h18M3 6h18" />
      <path d="M7 18c0-4 4-6 8-6s8 2 8 6" strokeWidth="2" />
      <path d="M7 14c0-3 3-5 7-5s7 2 7 5" strokeWidth="2" />
      <path d="M7 10c0-2 2-4 6-4s6 2 6 4" strokeWidth="2" />
      <path d="M7 6c0-1 1-2 5-2s5 1 5 2" strokeWidth="2" />
    </svg>
  );
}