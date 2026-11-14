import Link from "next/link";
import { ChevronDown, Layers, SlidersHorizontal, Zap } from "lucide-react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";

const topics = [
  { href: "/simulations/gradient-descent", label: "gradient descent" },
  { href: "/simulations/linear-regression", label: "linear regression" },
  { href: "/simulations/logistic-regression", label: "logistic regression" },
  { href: "/simulations/decision-trees", label: "decision trees" },
  { href: "/simulations/k-nearest-neighbors", label: "K-nearest neighbors" },
  { href: "/simulations/naive-bayes", label: "Naive Bayes" },
  { href: "/simulations/svr-visualizer", label: "support vector regression" },
  { href: "/simulations/kernel-trick", label: "the kernel trick" },
];

const highlights = [
  {
    icon: SlidersHorizontal,
    title: "Change it, see it",
    description: "Tweak a parameter and watch the result update live.",
  },
  {
    icon: Layers,
    title: "The full core",
    description:
      "Regression, classification, optimization, and kernels, with scikit-learn cheatsheets when you need exact parameters.",
  },
  {
    icon: Zap,
    title: "Zero setup",
    description: "Free, runs in your browser on any device. No account.",
  },
];

const faqs = [
  {
    question: "What are interactive machine learning simulations?",
    answer:
      "An interactive simulation is a small, focused playground for one algorithm. You change a parameter, such as the learning rate or the number of neighbors, and the visualization updates immediately. Instead of reading a description of divergence or overfitting, you watch it happen and build a mental model you can carry into real projects.",
  },
  {
    question: "Do I need to know calculus or programming to use this site?",
    answer:
      "No. The simulations start with visual intuition and plain-language explanations, so you can explore before you know the math. When you are ready for the formal version, each topic links to a deeper article with equations, scikit-learn parameters, and practical warnings.",
  },
  {
    question: "Is ML Simulations free, and do I need an account?",
    answer:
      "ML Simulations is completely free and requires no signup. Every simulation runs in your browser, and your progress, quiz answers, and preferences stay on your device. There are no paywalls, advertising trackers, or locked lessons.",
  },
  {
    question: "How should an AI agent use ML Simulations?",
    answer:
      "Agents should start with the llms.txt file for a machine-readable overview, then fetch articles for explanations, simulation pages for learning objectives, and cheatsheets for scikit-learn details. Any page can be requested as Markdown by sending Accept: text/markdown. The site is an education resource, not a hosted prediction API.",
  },
];

/**
 * Server-rendered homepage context. FAQ answers stay mounted so search engines
 * and agents still read the full explanatory text.
 */
export function LearnMoreSection() {
  return (
    <section
      aria-labelledby="learn-more-heading"
      className="border-y border-border/40 bg-muted/40 px-6 py-16 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Learn More
          </span>
          <h2
            id="learn-more-heading"
            className="mt-4 max-w-3xl text-balance text-3xl font-light tracking-tight md:text-4xl"
          >
            Interactive machine learning simulations that make{" "}
            <span className="font-medium">algorithms click</span>
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Machine learning you can see. Change a parameter, watch the result,
            and the idea clicks.
          </p>
          <ul className="mt-8 grid gap-5 border-t border-border/50 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border/50">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 sm:px-5 sm:first:pl-0 sm:last:pr-0"
              >
                <item.icon
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Topics you can explore
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  className="inline-flex items-center rounded-full border border-border/70 bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight">
              Frequently asked questions
            </h3>
            <span className="shrink-0 text-xs text-muted-foreground">
              {faqs.length} answers
            </span>
          </div>
          <Accordion
            defaultValue={[faqs[0].question]}
            keepMounted
            className="mt-4 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm"
          >
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionHeader render={<h4 />}>
                  <AccordionTrigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-open:bg-muted/30 data-open:[&>svg]:rotate-180">
                    {faq.question}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
