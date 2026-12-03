"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/container";
import { EASE_OUT } from "../hero/motion";
import {
  integrationsBottomRow,
  integrationsTitle,
  integrationsTopRow,
} from "./integrations-content";
import { MarqueeRow } from "./marquee-row";

/**
 * Two rows of connected apps drifting in opposite directions, faded at both
 * edges. Hovering a row (with a mouse) pauses just that row. The scrolling itself is
 * pure CSS, with no React state in the way, so it can never be paused by a
 * re-render.
 */
export function Integrations() {
  const reduceMotion = useReducedMotion();

  const allIntegrations = [...integrationsTopRow, ...integrationsBottomRow];

  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="pt-4 pb-24 sm:pb-28"
    >
      {/* <Container>
        <h2
          id="integrations-heading"
          className="text-center font-medium text-balance text-sm text-muted-foreground/70"
        >
          {integrationsTitle} hi there !!!
        </h2>
      </Container> */}

      <ul className="sr-only">
        {allIntegrations.map((integration) => (
          <li key={integration.name}>{integration.name}</li>
        ))}
      </ul>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="space-y-3 sm:space-y-4 px-5 sm:px-10"
      >
        <MarqueeRow
          items={integrationsTopRow}
          direction="left"
          durationSeconds={70}
        />
        <MarqueeRow
          items={integrationsBottomRow}
          direction="right"
          durationSeconds={78}
        />
      </motion.div>
    </section>
  );
}
