import { SVGProps } from 'react';

export function ThreeDModelIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M17 13.5a2.5 2.5 0 0 1 0 5" />
      <path d="M7 13.5a2.5 2.5 0 0 0 0 5" />
      <path d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
    </svg>
  );
}