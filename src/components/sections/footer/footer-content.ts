/**
 * Footer copy. Everything here is fictional placeholder content for the template.
 * Product links point at section ids on the landing page. The Company, Legal and
 * social links are placeholders: replace them with your own pages and profiles.
 */

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";

export type FooterColumn = {
  title: string;
  links: readonly { label: string; href: string }[];
};

export const footerTagline =
  "Turn scattered data into decisions, and decisions into action.";

export const footerColumns: readonly FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Workflow", href: "#workflow" },
      { label: "Features", href: "#features" },
      { label: "Use cases", href: "#use-cases" },
      { label: "Integrations", href: "#integrations" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Security", href: "#security" },
      { label: "Cookies", href: "#cookies" },
    ],
  },
];

export const footerSocials = [
  { label: "X", href: "#x", icon: IconBrandX },
  { label: "LinkedIn", href: "#linkedin", icon: IconBrandLinkedin },
  { label: "GitHub", href: "#github", icon: IconBrandGithub },
] as const;

export const footerCopyright = "© 2026 Nexora. All rights reserved.";

export const footerBackToTop = "Back to top";
