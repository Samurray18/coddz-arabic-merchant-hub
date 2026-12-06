import { useId } from "react";

export type WorkflowIllustrationVariant = "connect" | "confirm" | "track";

interface WorkflowIllustrationProps {
  variant: WorkflowIllustrationVariant;
  title: string;
  className?: string;
}

/**
 * Locally drawn illustrations for the three workflow cards. They replace the
 * remote Stitch image URLs so the artwork always renders, including offline.
 */
export function WorkflowIllustration({
  variant,
  title,
  className = "",
}: WorkflowIllustrationProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `workflow-${variant}-${rawId}`;

  return (
    <svg
      viewBox="0 0 320 160"
      className={className}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#145A37" />
          <stop offset="100%" stopColor="#63D499" />
        </linearGradient>
      </defs>

      <rect
        x="1"
        y="1"
        width="318"
        height="158"
        rx="12"
        fill="var(--color-surface-container-lowest)"
        stroke="var(--color-outline-variant)"
      />
      <circle cx="32" cy="26" r="42" fill="var(--color-primary-container)" opacity="0.55" />
      <circle cx="288" cy="140" r="52" fill="var(--color-accent-container)" opacity="0.5" />

      {variant === "connect" && <ConnectScene gradientId={gradientId} />}
      {variant === "confirm" && <ConfirmScene gradientId={gradientId} />}
      {variant === "track" && <TrackScene gradientId={gradientId} />}
    </svg>
  );
}

function FlowArrow() {
  return (
    <g>
      <path
        d="M132 94 H170"
        stroke="var(--color-primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 5"
        fill="none"
      />
      <path d="M174 94 L163 87 L163 101 Z" fill="var(--color-primary)" />
    </g>
  );
}

function ConnectScene({ gradientId }: { gradientId: string }) {
  return (
    <g>
      <rect
        x="28"
        y="55"
        width="94"
        height="76"
        rx="7"
        fill="var(--color-surface)"
        stroke="var(--color-outline-variant)"
      />
      <path d="M28 62 L39 37 H111 L122 62 Z" fill={`url(#${gradientId})`} />
      <path d="M39 37 H58 L53 62 H28 Z" fill="#FFFFFF" opacity="0.35" />
      <path d="M76 37 H95 L104 62 H80 Z" fill="#FFFFFF" opacity="0.35" />
      <rect x="42" y="80" width="32" height="25" rx="4" fill="var(--color-primary-container)" />
      <rect x="82" y="80" width="28" height="51" rx="4" fill="var(--color-surface-container-low)" />
      <circle cx="103" cy="106" r="2.5" fill="var(--color-primary)" />
      <path d="M42 124 H74" stroke="var(--color-primary)" strokeWidth="2" opacity="0.35" />

      <FlowArrow />

      <rect
        x="184"
        y="26"
        width="100"
        height="112"
        rx="14"
        fill="var(--color-surface)"
        stroke="var(--color-outline-variant)"
      />
      <rect x="193" y="36" width="82" height="18" rx="6" fill="var(--color-primary-container)" />
      <circle cx="203" cy="45" r="4" fill="var(--color-primary)" />
      <rect
        x="212"
        y="43"
        width="45"
        height="4"
        rx="2"
        fill="var(--color-primary)"
        opacity="0.45"
      />
      <rect
        x="193"
        y="63"
        width="82"
        height="20"
        rx="5"
        fill="var(--color-surface-container-low)"
      />
      <rect
        x="199"
        y="70"
        width="28"
        height="5"
        rx="2.5"
        fill="var(--color-primary)"
        opacity="0.3"
      />
      <rect x="245" y="69" width="24" height="7" rx="3.5" fill="var(--color-accent-container)" />
      <rect
        x="193"
        y="89"
        width="82"
        height="20"
        rx="5"
        fill="var(--color-surface-container-low)"
      />
      <rect
        x="199"
        y="96"
        width="34"
        height="5"
        rx="2.5"
        fill="var(--color-primary)"
        opacity="0.3"
      />
      <rect x="245" y="95" width="24" height="7" rx="3.5" fill="var(--color-success-container)" />
      <circle cx="268" cy="121" r="11" fill="var(--color-primary)" />
      <path
        d="M263 121 L266.5 124.5 L273 117.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

function ConfirmScene({ gradientId }: { gradientId: string }) {
  return (
    <g>
      <circle cx="62" cy="62" r="19" fill="var(--color-primary-container)" />
      <path
        d="M43 64 A19 19 0 0 1 81 64"
        stroke="var(--color-primary)"
        strokeWidth="4"
        fill="none"
      />
      <circle cx="43" cy="67" r="4.5" fill="var(--color-primary)" />
      <circle cx="81" cy="67" r="4.5" fill="var(--color-primary)" />
      <path d="M43 72 V82 Q43 88 49 88" stroke="var(--color-primary)" strokeWidth="3" fill="none" />
      <path d="M81 72 V82 Q81 88 75 88" stroke="var(--color-primary)" strokeWidth="3" fill="none" />
      <rect
        x="29"
        y="92"
        width="66"
        height="36"
        rx="9"
        fill="var(--color-surface)"
        stroke="var(--color-outline-variant)"
      />
      <path
        d="M40 104 H84"
        stroke="var(--color-primary)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M40 114 H70"
        stroke="var(--color-primary)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.2"
      />
      <rect
        x="98"
        y="48"
        width="62"
        height="34"
        rx="9"
        fill="#FFFFFF"
        stroke="var(--color-outline-variant)"
      />
      <path d="M110 82 L106 91 L120 82 Z" fill="#FFFFFF" stroke="var(--color-outline-variant)" />
      <path
        d="M119 65 L125 71 L137 57"
        stroke="var(--color-primary)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <FlowArrow />

      <rect
        x="188"
        y="60"
        width="54"
        height="52"
        rx="6"
        fill="var(--color-primary-container)"
        stroke="var(--color-outline-variant)"
      />
      <path d="M188 76 H242" stroke="var(--color-primary)" strokeWidth="2" opacity="0.3" />
      <path d="M242 76 H261 L280 96 V112 H242 Z" fill={`url(#${gradientId})`} />
      <path d="M261 79 V96 H280" fill="#FFFFFF" opacity="0.32" />
      <circle cx="207" cy="119" r="9" fill="var(--color-on-surface)" />
      <circle cx="207" cy="119" r="4" fill="var(--color-surface)" />
      <circle cx="268" cy="119" r="9" fill="var(--color-on-surface)" />
      <circle cx="268" cy="119" r="4" fill="var(--color-surface)" />
      <path
        d="M200 92 H230"
        stroke="var(--color-primary)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M252 90 L258 96 L270 82"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

function TrackScene({ gradientId }: { gradientId: string }) {
  return (
    <g>
      <rect
        x="26"
        y="34"
        width="132"
        height="98"
        rx="10"
        fill="var(--color-surface)"
        stroke="var(--color-outline-variant)"
      />
      <path d="M40 112 H144" stroke="var(--color-outline-variant)" strokeWidth="2" />
      <path d="M40 88 H144" stroke="var(--color-outline-variant)" strokeWidth="1.5" opacity="0.5" />
      <path d="M40 64 H144" stroke="var(--color-outline-variant)" strokeWidth="1.5" opacity="0.5" />
      <rect x="46" y="91" width="14" height="21" rx="3" fill="var(--color-primary-container)" />
      <rect x="68" y="78" width="14" height="34" rx="3" fill="var(--color-primary-container)" />
      <rect x="90" y="85" width="14" height="27" rx="3" fill="var(--color-accent-container)" />
      <rect x="112" y="57" width="14" height="55" rx="3" fill={`url(#${gradientId})`} />
      <path
        d="M48 91 L75 76 L97 82 L119 55"
        stroke="var(--color-primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle
        cx="119"
        cy="55"
        r="4.5"
        fill="var(--color-primary)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />

      <FlowArrow />

      <ellipse
        cx="232"
        cy="119"
        rx="34"
        ry="10"
        fill="var(--color-accent-container)"
        stroke="var(--color-outline-variant)"
      />
      <path d="M198 100 V119 Q198 129 232 129 Q266 129 266 119 V100 Z" fill="var(--color-accent)" />
      <ellipse
        cx="232"
        cy="100"
        rx="34"
        ry="10"
        fill="var(--color-accent-container)"
        stroke="var(--color-outline-variant)"
      />
      <ellipse
        cx="232"
        cy="83"
        rx="28"
        ry="9"
        fill="var(--color-success-container)"
        stroke="var(--color-outline-variant)"
      />
      <path d="M204 83 V99 Q204 108 232 108 Q260 108 260 99 V83" fill="#63D499" />
      <ellipse
        cx="232"
        cy="83"
        rx="28"
        ry="9"
        fill="#D7F5E6"
        stroke="var(--color-outline-variant)"
      />
      <path
        d="M221 83 L229 91 L244 76"
        stroke="var(--color-primary)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}
