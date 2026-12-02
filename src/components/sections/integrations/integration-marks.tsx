import type * as React from "react";
import { cn } from "@/lib/utils";
import { LogoMark, type LogoMarkName } from "../logo-cloud/logo-marks";

/**
 * Extra geometric marks for the fictional integrations. They share the logo
 * cloud's 20x20 grid and draw with `currentColor`, so they follow the chip's
 * text color in both themes. The 12 marks from the logo cloud are reused as is.
 */
const ownMarks = {
  bolt: <path d="M11 2 4 11h5l-1 7 8-10h-5Z" fill="currentColor" />,
  cube: (
    <path
      d="m10 2 7 4v8l-7 4-7-4V6Zm-7 4 7 4 7-4m-7 4v8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  chat: (
    <path
      d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3a2 2 0 0 1-2-2Z"
      fill="currentColor"
    />
  ),
  check: (
    <>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m6.5 10.2 2.4 2.4 4.6-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  cloud: (
    <path
      d="M6 15a3.5 3.5 0 0 1-.4-7A4.5 4.5 0 0 1 14 7.5 3.8 3.8 0 0 1 14 15Z"
      fill="currentColor"
    />
  ),
  mail: (
    <>
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m3 6 7 5 7-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </>
  ),
  bars: (
    <g fill="currentColor">
      <rect x="3" y="10" width="3.5" height="7" rx="1" />
      <rect x="8.25" y="5" width="3.5" height="12" rx="1" />
      <rect x="13.5" y="8" width="3.5" height="9" rx="1" />
    </g>
  ),
  shield: (
    <path
      d="M10 2.5 16.5 5v5c0 3.8-2.6 6.4-6.5 7.5C6.1 16.4 3.5 13.8 3.5 10V5Z"
      fill="currentColor"
    />
  ),
  link: (
    <path
      d="M8.5 11.5a3 3 0 0 0 4.2 0l2.5-2.5a3 3 0 0 0-4.2-4.2l-.8.8M11.5 8.5a3 3 0 0 0-4.2 0L4.8 11a3 3 0 0 0 4.2 4.2l.8-.8"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  ),
  pin: (
    <path
      d="M10 18s6-5.2 6-9.5a6 6 0 0 0-12 0C4 12.8 10 18 10 18Zm0-11.7a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
  spark: (
    <path
      d="M10 2c.8 4.2 2.8 6.2 8 8-5.2 1.8-7.2 3.8-8 8-.8-4.2-2.8-6.2-8-8 5.2-1.8 7.2-3.8 8-8Z"
      fill="currentColor"
    />
  ),
  page: (
    <>
      <path
        d="M5 2.5h6.5L15 6v11.5H5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8 10h4M8 13h4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

type OwnMarkName = keyof typeof ownMarks;

export type IntegrationMarkName = LogoMarkName | OwnMarkName;

function isOwnMark(name: IntegrationMarkName): name is OwnMarkName {
  return name in ownMarks;
}

export function IntegrationMark({
  name,
  className,
}: {
  name: IntegrationMarkName;
  className?: string;
}) {
  if (!isOwnMark(name)) {
    return <LogoMark name={name} className={className} />;
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
    >
      {ownMarks[name]}
    </svg>
  );
}
