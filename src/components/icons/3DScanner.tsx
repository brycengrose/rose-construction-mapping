import { SVGProps } from 'react';

export function ThreeDScannerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <path d="M16 12a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8h8z" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path d="M12 8v4M10 12h4" strokeWidth="1.5" />
    </svg>
  );
}