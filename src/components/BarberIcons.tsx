import type {SVGProps} from 'react';

export function ClipperIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* Guard / teeth */}
      <path d="M16 7v5M20 6v6M24 6v6M28 6v6M32 7v5" />
      <rect x="14" y="12" width="20" height="4" rx="1" />
      {/* Clipper body */}
      <path d="M15 16h18l-1.5 18.5a4 4 0 0 1-4 3.5h-7a4 4 0 0 1-4-3.5L15 16Z" />
      {/* Power switch & detail */}
      <rect x="21.5" y="21" width="5" height="8" rx="2.5" />
      <line x1="24" y1="24" x2="24" y2="26" />
      {/* Cord / loop */}
      <path d="M24 38v4" />
    </svg>
  );
}

export function RazorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* Straight razor handle */}
      <path d="M10 35L31 14c1.6-1.6 4.1-1.4 5.4.4 1.1 1.5.9 3.6-.4 4.9L16 39c-2 2-5.2 1.8-6.8-.4-1.2-1.6-.9-3.9.8-5.6Z" />
      {/* Pivot pin */}
      <circle cx="33" cy="17" r="1.4" fill="currentColor" />
      {/* Razor blade opened downward-left */}
      <path d="M32 19L16 9l-3 4 16.5 9.5" />
      <path d="M13 13l-2.5 3.5" />
    </svg>
  );
}

export function ClipperRazorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* Left: Hair Clipper (tilted slightly) */}
      <g transform="translate(-5, 2) rotate(-12 24 24)">
        <path d="M18 9v4M21 8v5M24 8v5M27 9v4" />
        <rect x="16.5" y="13" width="12" height="3" rx="0.8" />
        <path d="M17.5 16h10l-1 15.5a3 3 0 0 1-3 2.5h-2a3 3 0 0 1-3-2.5L17.5 16Z" />
        <circle cx="22.5" cy="23" r="1.6" />
      </g>
      {/* Right: Straight Razor */}
      <g transform="translate(6, 3)">
        <path d="M22 33L34 17c1-1.3 2.8-1.4 3.9-.2.9 1 1 2.6.1 3.7L26.5 36.5c-1.3 1.7-3.8 1.8-5.1.2-1-1.2-.8-2.9.6-3.7Z" />
        <circle cx="35.5" cy="19" r="1.1" fill="currentColor" />
        <path d="M34.5 20.5L23.5 11l-2.3 2.9 11.8 9" />
      </g>
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.609.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438Z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
