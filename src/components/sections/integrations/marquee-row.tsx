import type * as React from "react";
import { cn } from "@/lib/utils";
import { IntegrationMark } from "./integration-marks";
import type { Integration, IntegrationTone } from "./integrations-content";

/**
 * The track holds this many identical groups and slides by exactly one group
 * (see `integrations-marquee` in globals.css), so the loop never shows a seam.
 * Three groups keep the row full even on very wide screens.
 */
const GROUP_COUNT = 3;

const toneClassName: Record<IntegrationTone, string> = {
  outline: "border border-border bg-card text-foreground",
  solid: "bg-foreground text-background",
  brand: "bg-primary text-primary-foreground",
  soft: "bg-accent text-accent-foreground",
  muted: "border border-border bg-secondary text-secondary-foreground",
};

function IntegrationPill({ name, mark, tone }: Integration) {
  return (
    <li className="flex shrink-0 items-center gap-2.5">
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-lg sm:size-9",
          toneClassName[tone],
        )}
      >
        <IntegrationMark name={mark} className="size-[18px] sm:size-5" />
      </span>
      <span className="font-sans text-sm font-medium whitespace-nowrap text-foreground sm:text-[0.9375rem]">
        {name}
      </span>
    </li>
  );
}

/**
 * One horizontally scrolling row of integrations with faded edges. Purely
 * decorative: the section exposes one plain list to screen readers instead.
 */
export function MarqueeRow({
  items,
  direction,
  durationSeconds,
}: {
  items: readonly Integration[];
  direction: "left" | "right";
  durationSeconds: number;
}) {
  return (
    <div className="integrations-row integrations-fade overflow-hidden py-1.5">
      <div
        className="integrations-track flex w-max"
        data-direction={direction}
        style={
          { "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties
        }
      >
        {Array.from({ length: GROUP_COUNT }, (_, group) => (
          // Gap and trailing padding match, so every group has the same width.
          <ul
            key={group}
            className="flex shrink-0 items-center gap-x-8 pr-8 sm:gap-x-10 sm:pr-10"
          >
            {items.map((item) => (
              <IntegrationPill key={item.name} {...item} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
