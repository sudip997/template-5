"use client";

import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import { motion, MotionConfig } from "motion/react";
import { Container } from "@/components/container";
import { EASE_OUT } from "../hero/motion";
import {
  ctaHeading,
  ctaIntro,
  ctaPrimary,
  ctaSecondary,
  ctaTrustPoints,
} from "./cta-content";

/**
 * The Hero's grid with a stronger blue glow rising from the bottom, so the page
 * ends the way it began. The grid lines stay as subtle as the Hero's.
 */
function CtaBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_65%,black,transparent_78%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_108%,color-mix(in_oklab,var(--primary)_46%,transparent),transparent_74%),radial-gradient(95%_90%_at_50%_100%,color-mix(in_oklab,var(--primary)_20%,transparent),transparent_75%)]" />
    </div>
  );
}

/**
 * Closing call to action: a centred headline, two actions and the trial terms.
 * It fades up once on scroll; nothing moves after that.
 */
export function Cta() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="get-started"
        aria-labelledby="cta-heading"
        className="relative isolate scroll-mt-20 overflow-x-clip border-b py-24 sm:py-32 lg:py-40"
      >
        <CtaBackground />

        <Container>
          <motion.div
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <h2
              id="cta-heading"
              className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {ctaHeading.lead}{" "}
              <span className="text-primary">{ctaHeading.highlight}</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-foreground/80">
              {ctaIntro}
            </p>

            <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={ctaPrimary.href}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-[0.9375rem] font-medium text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-primary/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
              >
                {ctaPrimary.label}
                <IconArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
              <a
                href={ctaSecondary.href}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border bg-card px-6 text-[0.9375rem] font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
              >
                {ctaSecondary.label}
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-foreground/80">
              {ctaTrustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <IconCheck className="size-4" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </Container>
      </section>
    </MotionConfig>
  );
}
