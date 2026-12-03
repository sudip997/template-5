"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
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
 * edges. Hovering a row pauses just that row, and scrolling pauses off screen.
 */
export function Integrations() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "200px 0px" });

  const allIntegrations = [...integrationsTopRow, ...integrationsBottomRow];

  return (
    <section
      id="integrations"
      ref={sectionRef}
      data-active={inView}
      aria-labelledby="integrations-heading"
      className="integrations-section pt-4 pb-20 sm:pb-24"
    >
      <Container>
        <h2
          id="integrations-heading"
          className="text-center font-medium text-balance text-sm text-muted-foreground/70"
        >
          {integrationsTitle}
        </h2>
      </Container>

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
        className="mt-8 space-y-3 sm:space-y-4"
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
