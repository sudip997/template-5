import { IconArrowUp } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { Logo } from "../navbar/logo";
import { brandName } from "../navbar/navbar-content";
import {
  footerBackToTop,
  footerColumns,
  footerCopyright,
  footerSocials,
  footerTagline,
} from "./footer-content";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * The brand name set very large over a faint grid, fading downwards. It is
 * decoration only. The text is stretched to the full width, so after changing
 * the brand name, check that the letters still look well proportioned.
 */
function Wordmark() {
  return (
    <div aria-hidden="true" className="relative select-none">
      <div
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_85%_at_50%_50%,black,transparent_80%)] bg-size-[32px_32px] sm:bg-size-[56px_56px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundPosition: "center",
        }}
      />
      <Container>
        <svg
          viewBox="0 0 1000 290"
          focusable="false"
          className="relative block w-full py-3 text-foreground sm:py-5"
        >
          <defs>
            <linearGradient id="footer-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0.15"
                stopColor="currentColor"
                className="[stop-opacity:0.13] dark:[stop-opacity:0.16]"
              />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="500"
            y="240"
            textAnchor="middle"
            textLength="980"
            lengthAdjust="spacingAndGlyphs"
            fontSize="300"
            fill="url(#footer-wordmark-fade)"
            className="font-heading font-extrabold"
          >
            {brandName}
          </text>
        </svg>
      </Container>
    </div>
  );
}

/**
 * Site footer: the brand beside three link columns, a copyright line and a large
 * wordmark. Nothing animates, so the page settles at the end.
 */
export function Footer() {
  return (
    <footer className="overflow-x-clip">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pt-12 pb-10 sm:grid-cols-3 sm:pt-16 lg:grid-cols-[5fr_2fr_2fr_2fr] lg:pt-18 lg:pb-16">
          <div className="col-span-full lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-64 text-sm leading-relaxed text-pretty text-muted-foreground">
              {footerTagline}
            </p>
            <ul className="mt-6 flex gap-2.5">
              {footerSocials.map(({ label, href, icon: SocialIcon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`${brandName} on ${label}`}
                    className={`grid size-11 place-items-center rounded-xl border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary lg:size-10 ${focusRing}`}
                  >
                    <SocialIcon className="size-4.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-semibold">{column.title}</h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors hover:text-primary lg:min-h-8 ${focusRing}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 border-y py-2 text-[0.8125rem] text-muted-foreground">
          <p className="py-2">{footerCopyright}</p>
          <a
            href="#top"
            className={`inline-flex h-11 items-center gap-1.5 rounded-sm transition-colors hover:text-foreground ${focusRing}`}
          >
            {footerBackToTop}
            <IconArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Container>

      <Wordmark />
    </footer>
  );
}
