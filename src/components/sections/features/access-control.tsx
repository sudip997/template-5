"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { IconLock, IconSparkles } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { useRotatingIndex } from "../hero/use-rotating-index";
import {
  accessPanelTitle,
  accessRoleIntervalMs,
  accessRoles,
  dataSources,
  type SourceId,
} from "./features-content";

/** Gap between one switch and the next when the role changes. */
const STAGGER_MS = 90;

/**
 * A small permissions panel. It steps through the roles on its own until the
 * visitor picks a role or flips a switch, and holds still under a mouse, with
 * keyboard focus, off screen and for people who prefer reduced motion.
 */
export function AccessControl() {
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  /** The visitor's chosen role; `null` while the panel is still cycling. */
  const [pickedRole, setPickedRole] = useState<number | null>(null);
  /** Switches change in sequence for a new role, and at once when flipped. */
  const [stagger, setStagger] = useState(true);
  const [access, setAccess] = useState(() =>
    accessRoles.map((role) => role.allowed),
  );

  const cyclingRole = useRotatingIndex(
    accessRoles.length,
    accessRoleIntervalMs,
    pickedRole === null && inView && !hovered && !focused && !reduceMotion,
  );

  const roleIndex = pickedRole ?? cyclingRole;
  const role = accessRoles[roleIndex];
  const allowed = access[roleIndex];

  function pickRole(index: number) {
    setStagger(true);
    setPickedRole(index);
  }

  function toggleSource(source: SourceId) {
    setStagger(false);
    setPickedRole(roleIndex);
    setAccess((current) =>
      current.map((sources, index) => {
        if (index !== roleIndex) return sources;
        return sources.includes(source)
          ? sources.filter((id) => id !== source)
          : [...sources, source];
      }),
    );
  }

  return (
    <div className="mt-auto px-4 pt-2 sm:px-6">
      <div
        ref={panelRef}
        className="@container overflow-hidden rounded-t-2xl border border-b-0 bg-card text-card-foreground shadow-xl shadow-primary/10 dark:bg-secondary/50 dark:shadow-black/40"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
          }
        }}
      >
        <div className="flex flex-col items-start gap-2 border-b px-3 py-2.5 @[19.5rem]:h-13 @[19.5rem]:flex-row @[19.5rem]:items-center @[19.5rem]:justify-between @[19.5rem]:py-0">
          <span className="text-sm font-semibold whitespace-nowrap">
            {accessPanelTitle}
          </span>

          <div
            role="group"
            aria-label="Preview access by role"
            className="flex rounded-lg bg-secondary p-0.5 dark:bg-background"
          >
            {accessRoles.map((item, index) => {
              const selected = index === roleIndex;

              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => pickRole(index)}
                  className={cn(
                    "relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 focus-visible:outline-2 focus-visible:outline-ring",
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="access-role-highlight"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-card shadow-sm dark:bg-secondary"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="divide-y px-3">
          {dataSources.map((source, index) => {
            const SourceIcon = source.icon;
            const enabled = allowed.includes(source.id);
            const labelId = `access-source-${source.id}`;
            const delay = {
              transitionDelay: `${stagger ? index * STAGGER_MS : 0}ms`,
            };

            return (
              <li key={source.id} className="flex h-12 items-center gap-2.5">
                <span
                  style={delay}
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-lg transition-colors duration-300",
                    enabled
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground dark:bg-background",
                  )}
                >
                  <SourceIcon className="size-4" aria-hidden="true" />
                </span>

                <span
                  id={labelId}
                  style={delay}
                  className={cn(
                    "min-w-0 flex-1 truncate text-sm font-medium transition-colors duration-300",
                    !enabled && "text-muted-foreground",
                  )}
                >
                  {source.name}
                </span>

                <span
                  aria-hidden="true"
                  style={delay}
                  className={cn(
                    "flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground transition-opacity duration-300",
                    enabled ? "opacity-0" : "opacity-100",
                  )}
                >
                  <IconLock className="size-3" />
                  <span className="hidden @[17rem]:inline">Hidden</span>
                </span>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-labelledby={labelId}
                  onClick={() => toggleSource(source.id)}
                  style={delay}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300 after:absolute after:-inset-x-1 after:-inset-y-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
                    enabled ? "bg-primary" : "bg-muted-foreground/35",
                  )}
                >
                  <span
                    style={delay}
                    className={cn(
                      "absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none",
                      enabled && "translate-x-4",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <p
          // Announce only the visitor's own changes, not the automatic cycling.
          aria-live={pickedRole === null ? "off" : "polite"}
          className="flex h-11 items-center gap-2 border-t bg-accent/50 px-3 text-xs font-medium text-accent-foreground"
        >
          <IconSparkles className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {role.name} answers use {allowed.length} of {dataSources.length}{" "}
            sources
          </span>
        </p>
      </div>
    </div>
  );
}
