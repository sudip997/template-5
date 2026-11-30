"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { IconCheck, IconClock, IconPlayerPlay } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { scheduledTasks, scheduleNow, weekDays } from "./features-content";

/** How long "Now" takes to travel from Monday to where it rests, in seconds. */
const SWEEP_SECONDS = 3.5;

type Status = "upcoming" | "running" | "done";

const statusIcon = {
  upcoming: IconClock,
  running: IconPlayerPlay,
  done: IconCheck,
};

function statusAt(now: number, start: number, end: number): Status {
  if (now >= end) return "done";
  return now > start ? "running" : "upcoming";
}

/** How much of a task is complete at `now`, as a CSS percentage. */
function progressAt(now: number, start: number, end: number) {
  const share = Math.min(Math.max((now - start) / (end - start), 0), 1);
  return `${(share * 100).toFixed(2)}%`;
}

/** Position of a moment in the week, as a CSS percentage. */
const weekPosition = (days: number) =>
  `${((days / weekDays.length) * 100).toFixed(2)}%`;

/**
 * A week of recurring tasks. The first time it scrolls into view, a "Now" line
 * sweeps across once and then everything stays still. Wide cards show a
 * timeline; narrow ones show a list with progress bars.
 */
export function ScheduleTimeline() {
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, scheduleNow, {
      duration: reduceMotion ? 0 : SWEEP_SECONDS,
      ease: "easeInOut",
      onUpdate: setNow,
      onComplete: () => setNow(scheduleNow),
    });
    return () => controls.stop();
  }, [inView, reduceMotion]);

  return (
    <div className="mt-auto px-4 pt-2 sm:px-6">
      <ul className="sr-only">
        {scheduledTasks.map((task) => (
          <li key={task.name}>
            {task.name}, {task.day}:{" "}
            {task.result ?? statusAt(scheduleNow, task.start, task.end)}
          </li>
        ))}
      </ul>

      <div
        ref={panelRef}
        aria-hidden="true"
        className="@container [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
      >
        <div className="overflow-hidden rounded-t-2xl border border-b-0 bg-card text-card-foreground shadow-xl shadow-primary/10 dark:bg-secondary/50 dark:shadow-black/40">
          {/* Timeline, for wide cards */}
          <div className="hidden px-3 pb-6 @[34rem]:block">
            <div className="grid grid-cols-5 pt-3 text-xs font-medium text-muted-foreground">
              {weekDays.map((day) => (
                <span key={day} className="pl-2">
                  {day}
                </span>
              ))}
            </div>

            <div className="relative mt-1 pt-5">
              <div className="absolute inset-0 grid grid-cols-5">
                {weekDays.map((day) => (
                  <span key={day} className="border-l border-border/70" />
                ))}
              </div>

              <ul className="relative space-y-1.5">
                {scheduledTasks.map((task) => {
                  const status = statusAt(now, task.start, task.end);
                  const StatusIcon = statusIcon[status];

                  return (
                    <li key={task.name} className="relative h-7">
                      <div
                        className={cn(
                          "absolute inset-y-0 overflow-hidden rounded-lg border bg-card transition-colors duration-300 dark:bg-secondary",
                          status === "upcoming"
                            ? "border-dashed border-muted-foreground/40 text-muted-foreground"
                            : "border-primary/40",
                        )}
                        style={{
                          left: weekPosition(task.start),
                          width: weekPosition(task.end - task.start),
                        }}
                      >
                        <span
                          className="absolute inset-y-0 left-0 bg-accent"
                          style={{
                            width: progressAt(now, task.start, task.end),
                          }}
                        />
                        <span className="relative flex h-full items-center gap-1.5 px-2 text-xs font-medium">
                          <StatusIcon
                            className={cn(
                              "size-3.5 shrink-0",
                              status !== "upcoming" && "text-primary",
                            )}
                          />
                          <span className="truncate">{task.name}</span>
                        </span>
                      </div>

                      {task.result && (
                        <span
                          className={cn(
                            "absolute top-1 ml-2 rounded-full border bg-card px-2 py-0.5 text-[11px] whitespace-nowrap text-muted-foreground shadow-sm transition-[opacity,scale] duration-300 motion-reduce:transition-none dark:bg-secondary",
                            status === "done"
                              ? "scale-100 opacity-100"
                              : "scale-75 opacity-0",
                          )}
                          style={{ left: weekPosition(task.end) }}
                        >
                          {task.result}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* The "Now" line */}
              <div
                className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-secondary-foreground"
                style={{ left: weekPosition(now) }}
              >
                <span className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full bg-secondary-foreground px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  Now
                </span>
              </div>
            </div>
          </div>

          {/* List, for narrow cards */}
          <ul className="divide-y px-3 pb-6 @[34rem]:hidden">
            {scheduledTasks.map((task) => {
              const status = statusAt(now, task.start, task.end);
              const StatusIcon = statusIcon[status];

              return (
                <li key={task.name} className="py-2.5">
                  <div className="flex items-center gap-2 text-xs">
                    <StatusIcon
                      className={cn(
                        "size-3.5 shrink-0",
                        status === "upcoming"
                          ? "text-muted-foreground"
                          : "text-primary",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {task.name}
                    </span>
                    <span className="shrink-0 text-muted-foreground">
                      {task.day}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary dark:bg-background">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: progressAt(now, task.start, task.end) }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground first-letter:uppercase">
                    {status === "done" && task.result ? task.result : status}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
