"use client";

import type * as React from "react";
import { motion, type Variants } from "motion/react";
import { IconArrowRight, IconSend } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import {
  operationsReport,
  productFootnote,
  productRequests,
  salesAccounts,
  salesNextStep,
  supportFootnote,
  supportTopics,
  type UseCaseId,
} from "./use-cases-content";

/*
 * One product view per team. They inherit the "hidden" and "show" states from
 * the panel around them, so their rows arrive when that team is selected.
 */

const row: Variants = {
  hidden: { opacity: 0, y: 8, transition: { duration: 0 } },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

const bar: Variants = {
  hidden: { scaleX: 0, transition: { duration: 0 } },
  show: { scaleX: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

const footerClass =
  "mt-auto flex items-center gap-2 border-t pt-3 text-xs text-muted-foreground";

function SalesView() {
  return (
    <>
      <ul className="mb-4 divide-y">
        {salesAccounts.map((account, index) => {
          const highlighted = index === 0;

          return (
            <motion.li
              key={account.name}
              variants={row}
              className="flex items-center gap-3 py-3.5 first:pt-0"
            >
              <span
                aria-hidden="true"
                className="hidden size-9 shrink-0 place-items-center rounded-lg bg-secondary min-[22.5rem]:grid font-heading text-sm font-bold text-secondary-foreground"
              >
                {account.name.charAt(0)}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {account.name}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  Active {account.lastActive.toLowerCase()}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="hidden h-8 w-24 shrink-0 items-end gap-1 sm:flex"
              >
                {account.activity.map((value, week) => (
                  <span
                    // Weeks are fixed positions, so the index is a stable key.
                    key={week}
                    className={cn(
                      "flex-1 rounded-t-xs",
                      highlighted ? "bg-primary" : "bg-muted-foreground/30",
                    )}
                    style={{ height: `${value}%` }}
                  />
                ))}
              </span>

              <span
                className={cn(
                  "w-18 shrink-0 rounded-full border py-0.5 text-center text-[11px] font-medium",
                  highlighted
                    ? "border-primary/50 bg-accent text-accent-foreground"
                    : "text-muted-foreground",
                )}
              >
                {account.status}
              </span>
            </motion.li>
          );
        })}
      </ul>

      <p className={footerClass}>
        <IconArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
        Next step: {salesNextStep}
      </p>
    </>
  );
}

function SupportView() {
  const total = supportTopics.reduce((sum, topic) => sum + topic.tickets, 0);
  const largest = Math.max(...supportTopics.map((topic) => topic.tickets));

  return (
    <>
      <p className="font-heading text-3xl leading-none font-bold tracking-tight">
        {total}
        <span className="ml-2 font-sans text-sm font-normal tracking-normal text-muted-foreground">
          new tickets this week
        </span>
      </p>

      <ul className="mt-6 mb-4 space-y-5">
        {supportTopics.map((topic, index) => (
          <motion.li key={topic.name} variants={row}>
            <span className="flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate font-medium">{topic.name}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {topic.tickets} tickets
              </span>
            </span>
            <span
              aria-hidden="true"
              className="mt-2 block h-2 overflow-hidden rounded-full bg-secondary"
            >
              <span
                className="block h-full"
                style={{ width: `${(topic.tickets / largest) * 100}%` }}
              >
                <motion.span
                  variants={bar}
                  className={cn(
                    "block h-full origin-left rounded-full",
                    index === 0 ? "bg-primary" : "bg-muted-foreground/35",
                  )}
                />
              </span>
            </span>
          </motion.li>
        ))}
      </ul>

      <p className={footerClass}>{supportFootnote}</p>
    </>
  );
}

function ProductView() {
  return (
    <>
      <ol className="mb-4 space-y-2.5">
        {productRequests.map((request, index) => (
          <motion.li
            key={request.name}
            variants={row}
            className={cn(
              "flex items-center gap-3 rounded-xl border p-3",
              index === 0 && "border-primary/50 ring-4 ring-primary/10",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-lg text-xs font-semibold tabular-nums",
                index === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground",
              )}
            >
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">
                {request.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {request.sources.join(" · ")}
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-sm font-semibold tabular-nums">
                {request.mentions}
              </span>
              <span className="block text-[11px] text-muted-foreground">
                mentions
              </span>
            </span>
          </motion.li>
        ))}
      </ol>

      <p className={footerClass}>{productFootnote}</p>
    </>
  );
}

function OperationsView() {
  const { period, stats, highlights, channel, schedule } = operationsReport;

  return (
    <>
      <p className="font-heading text-lg font-bold tracking-tight">{period}</p>

      <dl className="mt-3 grid grid-cols-3 divide-x rounded-xl border">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={row}
            className="flex flex-col-reverse justify-end p-3"
          >
            <dt className="mt-1 text-xs text-muted-foreground">{stat.label}</dt>
            <dd className="font-heading text-2xl leading-none font-bold tracking-tight">
              {stat.value}
            </dd>
          </motion.div>
        ))}
      </dl>

      <ul className="mt-5 mb-4 space-y-3">
        {highlights.map((highlight) => (
          <motion.li
            key={highlight}
            variants={row}
            className="flex gap-2.5 text-sm leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
            />
            {highlight}
          </motion.li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        <p className="text-xs text-muted-foreground">{schedule}</p>
        {/* Part of the illustration, so deliberately not a real button. */}
        <p className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
          <IconSend className="size-3.5" aria-hidden="true" />
          Sending to {channel}
        </p>
      </div>
    </>
  );
}

export const teamViews: Record<UseCaseId, () => React.JSX.Element> = {
  sales: SalesView,
  support: SupportView,
  product: ProductView,
  operations: OperationsView,
};
