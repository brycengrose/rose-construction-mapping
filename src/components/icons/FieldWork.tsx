import { SVGProps } from 'react';

export function FieldWorkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2v20M17 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="7" y1="12" x2="17" y2="12" />
      <circle cx="12" cy="12" r="3" />
      <path d="M9 9h6M9 15h6" strokeWidth="2" />
    </svg>
  );
}