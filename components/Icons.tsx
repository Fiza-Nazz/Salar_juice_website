interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (props: IconProps) => ({
  width: props.size ?? 24,
  height: props.size ?? 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: props.className,
});

export const LeafIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M6.05 17.95C2.71 14.61 2.71 9.21 6.05 5.87c2.06-2.06 5-2.84 7.65-2.34 1 .19 1.92.55 2.74 1.06.49.31.51.99.07 1.36-2.7 2.25-4.39 5.65-4.5 9.45-.04 1.37-.18 2.69-.43 3.79-.15.65-.96.85-1.43.38l-4.1-1.62z" />
    <path d="M8 14c1.5-1 3-1 4 0" />
  </svg>
);

export const SparkleIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const DropletIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M12 2.5s-6 7-6 11.5a6 6 0 0012 0c0-4.5-6-11.5-6-11.5z" />
  </svg>
);

export const AwardIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8 14l-2 8 6-3 6 3-2-8" />
  </svg>
);

export const FactoryIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M3 21V10l5 3V10l5 3V10l5 3v8H3z" />
    <path d="M7 16h2M11 16h2M15 16h2" />
    <path d="M3 21V7l3-3v6" />
  </svg>
);

export const TargetIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export const TelescopeIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M3 12l4-7 12 4-4 7-12-4z" />
    <path d="M11 13l-3 7M14 14l1 7M5 12l-2 4" />
  </svg>
);

export const HeartIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M12 21s-7-4.5-9-9c-1.5-3.5 1-7 4.5-7C9 5 11 6.5 12 8c1-1.5 3-3 4.5-3C20 5 22.5 8.5 21 12c-2 4.5-9 9-9 9z" />
  </svg>
);

export const HandshakeIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M11 17l-3 3-4-4 7-7 3 3M13 7l3-3 4 4-7 7-3-3M9 11l4 4" />
  </svg>
);

export const FlaskIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M9 3v6L4 19a2 2 0 002 3h12a2 2 0 002-3l-5-10V3M8 3h8M9 14h6" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0122 16.92z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <rect x="3" y="5" width="18" height="14" />
    <polyline points="3 7 12 13 21 7" />
  </svg>
);

export const MapPinIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <path d="M12 22s8-7.5 8-13a8 8 0 00-16 0c0 5.5 8 13 8 13z" />
    <circle cx="12" cy="9" r="3" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 14" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <line x1="4" y1="12" x2="20" y2="12" />
    <polyline points="14 6 20 12 14 18" />
  </svg>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <line x1="6" y1="18" x2="18" y2="6" />
    <polyline points="9 6 18 6 18 15" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const MinusIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg {...baseProps(p)} fill="currentColor" stroke="none">
    <polygon points="12 2 14.85 8.4 22 9.27 16.65 14.1 18.18 21 12 17.27 5.82 21 7.35 14.1 2 9.27 9.15 8.4 12 2" />
  </svg>
);

export const QuoteIcon = (p: IconProps) => (
  <svg {...baseProps(p)} fill="currentColor" stroke="none">
    <path d="M6 17h3l2-4V7H5v6h3zM14 17h3l2-4V7h-6v6h3z" />
  </svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg {...baseProps(p)} fill="currentColor" stroke="none">
    <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.6V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0022 12z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...baseProps(p)}>
    <rect x="3" y="3" width="18" height="18" rx="0" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="currentColor" />
  </svg>
);

export const TwitterIcon = (p: IconProps) => (
  <svg {...baseProps(p)} fill="currentColor" stroke="none">
    <path d="M18.24 2.25h3.31l-7.23 8.26L23 21.75h-6.81l-5.21-6.82-6 6.82h-3.3l7.72-8.83L1.25 2.25h6.93l4.71 6.23 5.35-6.23zm-1.16 17.52h1.84L7.08 4.13H5.12L17.08 19.77z" />
  </svg>
);

export const WhatsappIcon = (p: IconProps) => (
  <svg {...baseProps(p)} fill="currentColor" stroke="none">
    <path d="M20.5 3.5A11 11 0 002.6 17.2L1 23l5.9-1.6A11 11 0 1020.5 3.5zM12 20.4a8.4 8.4 0 01-4.3-1.2l-.3-.2-3.5 1 1-3.4-.2-.3a8.5 8.5 0 1113.2 1.5 8.4 8.4 0 01-5.9 2.6zm4.6-6.3c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.9 6.9 0 01-3.4-3 .4.4 0 010-.5l.6-.7c.1-.2.2-.3.3-.5s0-.4-.1-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4a3 3 0 00-.9 2.2c0 1.3.9 2.6 1 2.8 0 .2 1.8 2.7 4.3 3.8.6.3 1 .4 1.4.5.6.2 1.1.1 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.1-.5-.3z" />
  </svg>
);
