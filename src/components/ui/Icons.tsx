import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const defaultProps: IconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function ScissorsIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="6" cy="6" r="2.75" />
      <circle cx="6" cy="18" r="2.75" />
      <path d="M20 4 8.12 15.88" />
      <path d="M14.47 14.48 20 20" />
      <path d="M8.12 8.12 12 12" />
    </svg>
  );
}

export function CombIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="4" y="4" width="16" height="4" rx="1.5" />
      <path d="M6 8v10" />
      <path d="M9 8v10" />
      <path d="M12 8v10" />
      <path d="M15 8v10" />
      <path d="M18 8v10" />
    </svg>
  );
}

export function SkinDropIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 3.25C12 3.25 6 10.2 6 14.75a6 6 0 0 0 12 0C18 10.2 12 3.25 12 3.25Z" />
      <path d="M9.75 15.25a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 21s-6.25-5.55-6.25-11a6.25 6.25 0 1 1 12.5 0c0 5.45-6.25 11-6.25 11Z" />
      <circle cx="12" cy="10" r="2.25" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M5.5 4.25h3.25l1.5 4-2 1.5a11.5 11.5 0 0 0 6 6l1.5-2 4 1.5v3.25a1.5 1.5 0 0 1-1.65 1.5A15.5 15.5 0 0 1 4 5.9 1.5 1.5 0 0 1 5.5 4.25Z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v4.75l3 1.75" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="4.5" />
      <circle cx="12" cy="12" r="3.75" />
      <circle cx="17.25" cy="6.75" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 3.25 14.65 8.6l5.9.86-4.27 4.16 1 5.88L12 16.72l-5.28 2.78 1-5.88L3.45 9.46l5.9-.86L12 3.25Z" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M3.75 7.5h16.5" />
      <path d="M3.75 12h16.5" />
      <path d="M8.5 16.5h11.75" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M5.5 5.5 18.5 18.5" />
      <path d="M18.5 5.5 5.5 18.5" />
    </svg>
  );
}
