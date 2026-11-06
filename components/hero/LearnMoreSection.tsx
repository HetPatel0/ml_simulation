import Link from "next/link";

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

const faqs = [
  {
    question: "What are interactive machine learning simulations?",
    answer:
      "An interactive simulation is a small, focused playground for one algorithm. You change a parameter, such as the learning rate or the number of neighbors, and the visualization updates immediately. Instead of reading a description of divergence or overfitting, you watch it happen and build a mental model you can carry into real projects.",
  },
  {
    question: "Do I need to know calculus or Python to use this site?",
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
 * Server-rendered homepage context. It gives search engines and agents real
 * explanatory text without adding JavaScript or changing the hero design.
 */
export function LearnMoreSection() {
  return (
    <section aria-labelledby="learn-more-heading" className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <h2
          id="learn-more-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Interactive machine learning simulations that make algorithms click
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          ML Simulations is a free machine learning education site built around
          doing rather than memorizing. Each simulation isolates one idea so you
          can adjust its parameters and watch the result immediately. See
          gradient descent take a step, watch a decision boundary move, or find
          out why feature scaling changes a nearest-neighbor prediction.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The library covers regression, classification, optimization, and
          kernel methods, with visual articles and scikit-learn cheatsheets for
          the moments when you need the formal definition or the exact
          parameter name. Everything runs in the browser, works on mobile, and
          needs no account.
        </p>

        <h3 className="mt-10 text-lg font-semibold tracking-tight">
          Topics you can explore
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted-foreground">
          {topics.map((topic) => (
            <li key={topic.href}>
              <Link
                href={topic.href}
                className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                {topic.label}
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 text-lg font-semibold tracking-tight">
          Frequently asked questions
        </h3>
        <div className="mt-4 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h4 className="font-medium text-foreground">{faq.question}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
