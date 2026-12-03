/**
 * FAQ copy. Everything here is fictional placeholder content for the template.
 * The answers follow the plans in pricing-content.ts, so edit both together.
 */

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqHeading = "Questions, answered";
export const faqIntro =
  "What teams usually want to know before they hand work to Nexora.";

export const faqContact = {
  title: "Still have questions?",
  body: "Tell us how your team works and we will help you find the fit.",
  linkLabel: "Contact us",
  href: "#contact",
} as const;

export const faqItems: readonly FaqItem[] = [
  {
    id: "tools",
    question: "Which tools can I connect?",
    answer:
      "You can start with your CRM, support tickets and Slack. Starter includes 3 connected tools, while Growth and Scale have no limit and add custom API sources.",
  },
  {
    id: "accuracy",
    question: "How do I know an answer is right?",
    answer:
      "Every answer shows the sources it came from, so you can check where it started before you act on it.",
  },
  {
    id: "approval",
    question: "Will agents act without my approval?",
    answer:
      "On Growth and Scale, you can add approval steps to a workflow. The agent prepares the work, then waits for you before it goes ahead.",
  },
  {
    id: "access",
    question: "Who can see our data?",
    answer:
      "Scale includes role-based access, so Nexora answers using only the data each role is allowed to see. It also adds single sign-on and an audit log.",
  },
  {
    id: "code",
    question: "Do I need to write code?",
    answer:
      "No. You ask questions in plain language and turn the answers into scheduled reports or, on Growth and Scale, agent workflows.",
  },
  {
    id: "trial",
    question: "How does the free trial work?",
    answer:
      "The trial lasts 14 days and no card is needed to start. You can cancel at any time.",
  },
  {
    id: "plans",
    question: "Can I change plans later?",
    answer:
      "Yes. You can change your plan at any time as your team and the amount of work you automate grow.",
  },
];
