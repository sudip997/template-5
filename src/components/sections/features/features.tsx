"use client";

import { motion, MotionConfig } from "motion/react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import { AccessControl } from "./access-control";
import { AgentRun } from "./agent-run";
import {
  features,
  featuresHeading,
  featuresIntro,
  type FeatureId,
} from "./features-content";
import { ScheduleTimeline } from "./schedule-timeline";
import { SignalStream } from "./signal-stream";

/** Desktop: two cards, a tall one on the right, and a wide one underneath. */
const cardLayout: Record<FeatureId, string> = {
  signals: "",
  access: "",
  agent: "md:col-span-2 lg:col-span-1 lg:row-span-2",
  schedule: "md:col-span-2",
};

function FeatureVisual({ id }: { id: FeatureId }) {
  switch (id) {
    case "signals":
      return (
        <div className="mt-auto pb-2">
          <SignalStream />
        </div>
      );
    case "access":
      return <AccessControl />;
    case "agent":
      return <AgentRun />;
    case "schedule":
      return <ScheduleTimeline />;
  }
}

export function Features() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="features"
        aria-labelledby="features-heading"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <Container>
          <div className="max-w-2xl">
            <h2
              id="features-heading"
              className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {featuresHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {featuresIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {features.map((feature, index) => (
              <motion.article
                key={feature.id}
                className={cn(
                  "flex min-w-0 flex-col overflow-hidden rounded-3xl bg-secondary/70 dark:bg-card",
                  cardLayout[feature.id],
                )}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <div className="p-6 pb-4 sm:p-8 sm:pb-4">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-md leading-relaxed text-pretty text-muted-foreground">
                    {feature.description}
                  </p>
                </div>

                <FeatureVisual id={feature.id} />
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
