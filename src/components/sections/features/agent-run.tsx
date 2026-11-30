"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { IconCheck, IconLoader2, IconSparkles } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { agentName, agentTasks, type AgentTask } from "./features-content";

/** Timings, in ms. */
const PROMPT_CHAR = 34;
const DRAFT_CHAR = 28;
const BEFORE_FIRST_STEP = 450;
const STEP = 1300;
const AFTER_DRAFT = 800;
const SUMMARY_HOLD = 2800;
const FADE = 400;

/**
 * Where the run has got to. `step` is -1 while the prompt is typed, then the
 * index of the running step; one past the last step shows the summary, and one
 * past that fades out. `chars` counts the characters typed so far.
 */
type Run = { task: number; step: number; chars: number };

const START: Run = { task: 0, step: -1, chars: 0 };

/** The first task, already complete. Shown when motion is reduced. */
const FINISHED: Run = { task: 0, step: agentTasks[0].steps.length, chars: 0 };

/** The next moment of the run, and how long to wait before showing it. */
function advance(run: Run): [Run, number] {
  const { prompt, steps }: AgentTask = agentTasks[run.task];
  const nextStep: Run = { ...run, step: run.step + 1, chars: 0 };

  if (run.step === -1) {
    return run.chars < prompt.length
      ? [{ ...run, chars: run.chars + 1 }, PROMPT_CHAR]
      : [nextStep, BEFORE_FIRST_STEP];
  }

  if (run.step < steps.length) {
    const draft = steps[run.step].draft;
    if (!draft) return [nextStep, STEP];

    return run.chars < draft.text.length
      ? [{ ...run, chars: run.chars + 1 }, DRAFT_CHAR]
      : [nextStep, AFTER_DRAFT];
  }

  if (run.step === steps.length) return [nextStep, SUMMARY_HOLD];

  return [{ ...START, task: (run.task + 1) % agentTasks.length }, FADE];
}

/** Text typed out in place: the full string holds its space from the start. */
function Typed({ text, length }: { text: string; length: number }) {
  const typing = length < text.length;

  return (
    <span className="grid">
      <span className="invisible col-start-1 row-start-1">{text}</span>
      <span className="col-start-1 row-start-1">
        {text.slice(0, length)}
        {typing && (
          <span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-0.5 bg-primary" />
        )}
      </span>
    </span>
  );
}

/**
 * An agent working through a task, step by step, then moving on to the next one.
 * It holds still under a mouse and off screen, and shows a finished run to people
 * who prefer reduced motion. Decorative: screen readers get a plain list instead.
 */
export function AgentRun() {
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [run, setRun] = useState<Run>(START);

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(() => setRun(FINISHED));
      return () => window.clearTimeout(timer);
    }

    if (!inView || hovered) return;

    const [next, delay] = advance(run);
    const timer = window.setTimeout(() => setRun(next), delay);
    return () => window.clearTimeout(timer);
  }, [run, inView, hovered, reduceMotion]);

  const task: AgentTask = agentTasks[run.task];
  const complete = run.step >= task.steps.length;

  return (
    <div className="flex flex-1 flex-col px-4 pt-4 sm:px-6">
      <ul className="sr-only">
        {agentTasks.map((item) => (
          <li key={item.prompt}>
            Example task: {item.prompt}. Result: {item.summary}.
          </li>
        ))}
      </ul>

      <div
        ref={panelRef}
        aria-hidden="true"
        className="@container mx-auto flex min-h-180 w-full max-w-md flex-1 flex-col [mask-image:linear-gradient(to_bottom,black_90%,transparent)] sm:min-h-164 lg:min-h-144"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <div className="flex-1 rounded-t-2xl border border-b-0 bg-card p-3 text-card-foreground shadow-xl shadow-primary/10 @[17rem]:p-4 dark:bg-secondary/50 dark:shadow-black/40">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-sm font-semibold">
              <IconSparkles className="size-4 text-primary" />
              {agentName}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-medium text-accent-foreground">
              <span
                className={cn(
                  "size-1.5 rounded-full bg-primary",
                  !complete && "motion-safe:animate-pulse",
                )}
              />
              {complete ? "Done" : "Working"}
            </span>
          </div>

          <div
            className={cn(
              "transition-opacity duration-300",
              run.step > task.steps.length ? "opacity-0" : "opacity-100",
            )}
          >
            <div className="mt-3 rounded-xl border px-3 py-3 text-sm">
              <Typed
                text={task.prompt}
                length={run.step === -1 ? run.chars : task.prompt.length}
              />
            </div>

            <ol className="mt-5">
              {task.steps.map((step, index) => {
                const done = run.step > index;
                const running = run.step === index;
                const last = index === task.steps.length - 1;

                return (
                  <li
                    key={`${run.task}-${step.todo}`}
                    className="relative flex gap-2.5 pb-4 last:pb-0"
                  >
                    {!last && (
                      <span className="absolute top-6 bottom-0 left-2.75 w-0.5 bg-border">
                        <span
                          className={cn(
                            "absolute inset-0 origin-top bg-muted-foreground/40 transition-transform duration-500 motion-reduce:transition-none",
                            done ? "scale-y-100" : "scale-y-0",
                          )}
                        />
                      </span>
                    )}

                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300",
                        done &&
                          "border-muted-foreground/40 bg-secondary text-secondary-foreground dark:bg-background",
                        running &&
                          "border-transparent text-secondary-foreground",
                      )}
                    >
                      {done && <IconCheck className="size-3.5" stroke={3} />}
                      {running && (
                        <IconLoader2 className="size-6 motion-safe:animate-spin" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={cn(
                            "truncate text-sm",
                            running && "font-semibold",
                            !done && !running && "text-muted-foreground",
                          )}
                        >
                          {done
                            ? step.done
                            : running
                              ? `${step.doing}…`
                              : step.todo}
                        </span>
                        <span
                          className={cn(
                            // Left out on narrow cards, so each step stays on one line.
                            "hidden shrink-0 text-xs text-muted-foreground transition-opacity duration-300 @[19rem]:inline",
                            done ? "opacity-100" : "opacity-0",
                          )}
                        >
                          {step.result}
                        </span>
                      </div>

                      {/* A step with a draft swaps its subtasks for it while running */}
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
                          step.draft && running
                            ? "grid-rows-[0fr] opacity-0"
                            : "grid-rows-[1fr] opacity-100",
                        )}
                      >
                        <ul className="overflow-hidden text-xs leading-5 text-muted-foreground">
                          {step.subtasks.map((subtask) => (
                            <li key={subtask} className="truncate">
                              {subtask}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {step.draft && (
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
                            running
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="overflow-hidden">
                            <div className="mt-3 rounded-xl border border-primary/60 p-3 text-[13px] leading-relaxed">
                              <span className="block text-xs text-muted-foreground">
                                {step.draft.label}
                              </span>
                              <Typed
                                text={step.draft.text}
                                length={
                                  running ? run.chars : step.draft.text.length
                                }
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div
              className={cn(
                "mt-5 flex items-center gap-2.5 rounded-xl bg-accent p-3 text-accent-foreground transition-[opacity,translate] duration-500 motion-reduce:transition-none",
                complete ? "opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <IconCheck className="size-3.5" stroke={3} />
              </span>
              <span className="min-w-0 text-xs">
                <span className="block font-semibold">Task complete</span>
                <span className="block">{task.summary}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
