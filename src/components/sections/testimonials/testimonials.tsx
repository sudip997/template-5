"use client";

import { useRef, useState } from "react";
import type * as React from "react";
import { motion, MotionConfig, useInView, type Variants } from "motion/react";
import {
  IconCheck,
  IconPlayerPause,
  IconPlayerPlay,
} from "@tabler/icons-react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import {
  testimonials,
  testimonialsHeading,
  testimonialsIntro,
} from "./testimonials-content";

/** How long each story stays before the next one takes over. */
const SLIDE_DURATION_MS = 6000;

const panel: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.2 } },
  show: {
    opacity: 1,
    transition: { duration: 0.45, ease: EASE_OUT, staggerChildren: 0.08 },
  },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 1.5, ease: EASE_OUT } },
};

/**
 * One spotlight quote at a time with a people switcher underneath. The progress
 * line on the active tab is the timer: when its animation ends, the next story
 * shows. It waits while off screen, hovered, keyboard focused or paused, and
 * never starts for visitors who prefer reduced motion.
 */
export function Testimonials() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(stageRef, { amount: 0.3 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const running = inView && !stopped && !hovered && !focused;

  /** Arrow, Home and End keys move between tabs, as in any tab list. */
  function handleKeyDown(event: React.KeyboardEvent) {
    const last = testimonials.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="testimonials-heading"
              className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {testimonialsHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {testimonialsIntro}
            </p>
          </div>

          <div
            ref={stageRef}
            className="mt-12"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={(event) =>
              setFocused(event.target.matches(":focus-visible"))
            }
            onBlur={() => setFocused(false)}
          >
            {/* All panels share one grid cell, so nothing shifts on change */}
            <div className="grid border-t">
              {testimonials.map((item, index) => {
                const selected = index === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    role="tabpanel"
                    id={`testimonial-panel-${item.id}`}
                    aria-labelledby={`testimonial-tab-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    variants={panel}
                    initial="hidden"
                    animate={selected ? "show" : "hidden"}
                    className={cn(
                      "col-start-1 row-start-1 grid min-w-0 gap-10 py-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:py-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-16",
                      !selected && "invisible",
                    )}
                  >
                    <motion.figure variants={rise}>
                      <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl lg:text-4xl lg:leading-snug">
                        <p>
                          &ldquo;{item.quote.before}
                          <span className="text-primary">
                            {item.quote.highlight}
                          </span>
                          {item.quote.after}&rdquo;
                        </p>
                      </blockquote>
                      <figcaption className="mt-8 text-sm">
                        <span className="font-semibold">{item.name}</span>
                        <span className="block text-muted-foreground">
                          {item.role}, {item.company}
                        </span>
                      </figcaption>
                    </motion.figure>

                    <motion.div
                      variants={rise}
                      className="rounded-2xl border bg-card p-5 text-card-foreground shadow-2xl shadow-primary/10 dark:shadow-black/40"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-medium text-muted-foreground">
                          What they automated
                        </p>
                        <span className="shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium bg-accent text-accent-foreground">
                          Sample story
                        </span>
                      </div>
                      <p className="mt-4 font-heading text-lg font-bold">
                        {item.automation.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.automation.schedule}
                      </p>
                      <ol className="mt-3 divide-y">
                        {item.automation.steps.map((step) => (
                          <motion.li
                            key={step}
                            variants={rise}
                            className="flex items-center gap-3 py-3 text-sm"
                          >
                            <IconCheck
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                            {step}
                          </motion.li>
                        ))}
                      </ol>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Customer stories"
              onKeyDown={handleKeyDown}
              className="grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-5 lg:grid-cols-4"
            >
              {testimonials.map((item, index) => {
                const selected = index === activeIndex;

                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`testimonial-tab-${item.id}`}
                    aria-controls={`testimonial-panel-${item.id}`}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "relative flex min-w-0 items-center gap-3 pt-5 pb-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      selected
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {/* Track, plus the progress line on the active tab */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 overflow-hidden rounded-full bg-border"
                    >
                      {selected && (
                        <span
                          className="testimonial-progress block h-full bg-primary"
                          style={{
                            animationDuration: `${SLIDE_DURATION_MS}ms`,
                            animationPlayState: running ? "running" : "paused",
                          }}
                          onAnimationEnd={() =>
                            setActiveIndex(
                              (current) => (current + 1) % testimonials.length,
                            )
                          }
                        />
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden size-10 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors min-[400px]:flex",
                        selected
                          ? "border-foreground bg-foreground text-background"
                          : "bg-secondary",
                      )}
                    >
                      {item.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {item.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {item.company}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex justify-center motion-reduce:hidden">
            <button
              type="button"
              onClick={() => setStopped((value) => !value)}
              className="flex h-11 items-center gap-2 rounded-full px-4 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {stopped ? (
                <IconPlayerPlay className="size-4" aria-hidden="true" />
              ) : (
                <IconPlayerPause className="size-4" aria-hidden="true" />
              )}
              {stopped ? "Play stories" : "Pause stories"}
            </button>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
