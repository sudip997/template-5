"use client";

import { useRef, useState } from "react";
import type * as React from "react";
import { motion, MotionConfig, useInView, type Variants } from "motion/react";
import { IconCheck, IconSparkles } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import { teamViews } from "./team-views";
import {
  useCases,
  useCasesHeading,
  useCasesIntro,
} from "./use-cases-content";

const panel: Variants = {
  hidden: { opacity: 0, transition: { duration: 0 } },
  show: {
    opacity: 1,
    transition: { duration: 0.35, ease: EASE_OUT, staggerChildren: 0.07 },
  },
};

/**
 * One question per team: tabs, the team's story and a product view. It only
 * changes when the visitor picks a tab. All panels share one grid cell, so the
 * section keeps the height of the tallest and nothing shifts between tabs.
 */
export function UseCases() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(stageRef, { once: true, amount: 0.25 });
  const [activeIndex, setActiveIndex] = useState(0);

  /** Arrow, Home and End keys move between tabs, as in any tab list. */
  function handleKeyDown(event: React.KeyboardEvent) {
    const last = useCases.length - 1;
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
        id="use-cases"
        aria-labelledby="use-cases-heading"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <Container>
          <div className="max-w-2xl">
            <h2
              id="use-cases-heading"
              className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {useCasesHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {useCasesIntro}
            </p>
          </div>

          <motion.div
            layoutScroll
            role="tablist"
            aria-label="Teams"
            onKeyDown={handleKeyDown}
            className="mt-12 flex [scrollbar-width:none] overflow-x-auto border-b"
          >
            {useCases.map((useCase, index) => {
              const TeamIcon = useCase.icon;
              const selected = index === activeIndex;

              return (
                <button
                  key={useCase.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`use-case-tab-${useCase.id}`}
                  aria-controls={`use-case-panel-${useCase.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative flex h-14 flex-1 shrink-0 items-center justify-center gap-2 px-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-4 sm:text-base",
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <TeamIcon
                    className="hidden size-4.5 sm:block"
                    aria-hidden="true"
                  />
                  {useCase.team}
                  {selected && (
                    <motion.span
                      layoutId="use-case-underline"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 38,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          <div ref={stageRef} className="grid">
            {useCases.map((useCase, index) => {
              const View = teamViews[useCase.id];
              const selected = index === activeIndex;

              return (
                <motion.div
                  key={useCase.id}
                  role="tabpanel"
                  id={`use-case-panel-${useCase.id}`}
                  aria-labelledby={`use-case-tab-${useCase.id}`}
                  tabIndex={selected ? 0 : -1}
                  variants={panel}
                  initial="hidden"
                  animate={selected && inView ? "show" : "hidden"}
                  className={cn(
                    "col-start-1 row-start-1 grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-10 rounded-2xl pt-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:content-stretch lg:gap-14",
                    !selected && "invisible",
                  )}
                >
                  <div className="flex flex-col lg:py-6">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                      {useCase.title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-pretty text-muted-foreground">
                      {useCase.problem}
                    </p>

                    <figure className="mt-8 max-w-xl">
                      <figcaption className="text-xs font-medium text-muted-foreground">
                        They ask
                      </figcaption>
                      <blockquote className="mt-2 flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-xs">
                        <IconSparkles
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <p className="text-sm font-medium">
                          {useCase.question}
                        </p>
                      </blockquote>
                    </figure>

                    <p className="mt-8 text-xs font-medium text-muted-foreground">
                      Nexora handles it
                    </p>
                    <ul className="mt-2 max-w-xl divide-y">
                      {useCase.handles.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 py-3 text-sm"
                        >
                          <IconCheck
                            className="size-4 shrink-0 text-foreground"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stage: a faint dot grid holding the team's product view */}
                  <div className="flex min-w-0 rounded-3xl bg-secondary/70 bg-[radial-gradient(color-mix(in_oklab,var(--muted-foreground)_22%,transparent)_1px,transparent_1px)] bg-size-[18px_18px] p-3 sm:p-8 dark:bg-card">
                    <div className="mx-auto flex w-full max-w-xl min-w-0 flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl shadow-primary/10 lg:self-center dark:shadow-black/40">
                      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b bg-secondary/60 px-4">
                        <span className="truncate text-xs font-medium">
                          {useCase.viewTitle}
                        </span>
                        <span className="shrink-0 rounded-full border bg-card px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          Sample data
                        </span>
                      </div>
                      <div className="flex min-h-88 flex-col p-4 sm:p-5">
                        <View />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
