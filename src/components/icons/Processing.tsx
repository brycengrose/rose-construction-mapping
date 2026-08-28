import { SVGProps } from 'react';

export function ProcessingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M16 21h-4" />
      <path d="M12 17v4" />
      <circle cx="12" cy="10" r="4" />
      <path d="M12 6v4M12 14v4" />
      <path d="M8 10h8M8 14h8" strokeWidth="1" />
    </svg>
  );
}