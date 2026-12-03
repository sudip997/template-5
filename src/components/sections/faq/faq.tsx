"use client";

import { Accordion } from "@base-ui/react/accordion";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, MotionConfig } from "motion/react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import {
  faqContact,
  faqHeading,
  faqIntro,
  faqItems,
  type FaqItem,
} from "./faq-content";

function ContactNote({ className }: { className?: string }) {
  return (
    <div className={cn("border-l-2 pl-5", className)}>
      <p className="font-heading text-lg font-bold tracking-tight">
        {faqContact.title}
      </p>
      <p className="mt-1 max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
        {faqContact.body}
      </p>
      <a
        href={faqContact.href}
        className="group mt-2 inline-flex h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {faqContact.linkLabel}
        <IconArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

function Question({ item }: { item: FaqItem }) {
  return (
    <Accordion.Item value={item.id} className="border-b">
      <Accordion.Header render={<h3 />}>
        <Accordion.Trigger className="group flex min-h-18 w-full items-center justify-between gap-5 rounded-sm py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
          <span className="font-heading text-lg font-bold tracking-tight text-pretty sm:text-xl">
            {item.question}
          </span>
          {/* A plus whose upright stroke turns flat when the answer is open */}
          <span
            aria-hidden="true"
            className="relative flex size-8 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-colors group-hover:text-foreground group-data-panel-open:border-primary group-data-panel-open:text-primary"
          >
            <span className="absolute h-0.5 w-3 rounded-full bg-current" />
            <span className="absolute h-3 w-0.5 rounded-full bg-current transition-transform duration-300 group-data-panel-open:rotate-90 motion-reduce:transition-none" />
          </span>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-300 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-none">
        <p className="max-w-xl pb-6 leading-relaxed sm:pr-12 text-pretty text-muted-foreground">
          {item.answer}
        </p>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

/**
 * A heading column beside an open list of questions. One answer shows at a
 * time. On wide screens the heading and contact note stay in view while the
 * list scrolls; on smaller screens the contact note moves below the list.
 * Closed answers stay findable with the browser's in-page search.
 */
export function Faq() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                id="faq-heading"
                className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
              >
                {faqHeading}
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
                {faqIntro}
              </p>
              <ContactNote className="mt-10 hidden lg:block" />
            </div>

            <motion.div
              className="min-w-0"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <Accordion.Root
                defaultValue={[faqItems[0].id]}
                hiddenUntilFound
                className="border-t"
              >
                {faqItems.map((item) => (
                  <Question key={item.id} item={item} />
                ))}
              </Accordion.Root>
            </motion.div>

            <ContactNote className="lg:hidden" />
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
