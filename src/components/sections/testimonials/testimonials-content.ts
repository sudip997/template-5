/**
 * Testimonials copy. Every person, company and quote here is fictional
 * placeholder content for the template. Replace it with real, approved quotes.
 */

export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  /** The quote is split so the key phrase can be highlighted. */
  quote: { before: string; highlight: string; after: string };
  automation: { title: string; schedule: string; steps: readonly string[] };
};

export const testimonialsHeading = "Teams that stopped chasing updates";
export const testimonialsIntro =
  "How different teams hand the busywork to Nexora and get on with the decisions.";

export const testimonials: readonly Testimonial[] = [
  {
    id: "operations",
    name: "Maya Kapoor",
    initials: "MK",
    role: "Head of Operations",
    company: "Ridgemont Co.",
    quote: {
      before: "Our Monday report used to take a whole morning. Now ",
      highlight: "it is waiting before I log in",
      after: ".",
    },
    automation: {
      title: "Monday report",
      schedule: "Every Monday",
      steps: ["Pull pipeline data", "Summarise what changed", "Post to #ops"],
    },
  },
  {
    id: "support",
    name: "Daniel Reyes",
    initials: "DR",
    role: "Support Lead",
    company: "Pellway",
    quote: {
      before: "I stopped sorting tickets by hand. ",
      highlight: "The urgent ones find me first",
      after: ", with the history already attached.",
    },
    automation: {
      title: "Ticket triage",
      schedule: "On every new ticket",
      steps: ["Read the ticket", "Tag it by urgency", "Alert the owner"],
    },
  },
  {
    id: "product",
    name: "Amara Okafor",
    initials: "AO",
    role: "Product Manager",
    company: "Fieldmere",
    quote: {
      before: "Feedback from five different tools now arrives as ",
      highlight: "one clear list",
      after: " that my team can actually act on.",
    },
    automation: {
      title: "Feedback digest",
      schedule: "Every Friday",
      steps: ["Collect new feedback", "Group it by theme", "Draft the digest"],
    },
  },
  {
    id: "founder",
    name: "Tom Lindqvist",
    initials: "TL",
    role: "Founder",
    company: "Cinderpath",
    quote: {
      before: "It asks before it acts, so ",
      highlight: "I trust it with real work",
      after: " instead of just the easy parts.",
    },
    automation: {
      title: "Follow-up drafts",
      schedule: "When an account goes quiet",
      steps: ["Draft the follow-up", "Wait for my approval", "Send and log it"],
    },
  },
];
