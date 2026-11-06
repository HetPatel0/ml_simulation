import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const REPORT_LINK = "https://github.com/HetPatel0/ml_simulation/issues";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="px-6 lg:px-12 pt-8 pb-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
          </div>
          <p className="text-base text-muted-foreground sm:text-lg">
            Bug reports, content corrections, and topic requests for ML Simulations
          </p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-12 border-t border-border/50">
        <div className="mx-auto max-w-5xl space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl mb-4">
              How to reach us
            </h2>
            <p>
              ML Simulations is maintained by a small independent team. The
              fastest and most reliable way to reach us is the public GitHub
              issue tracker. Opening an issue keeps the conversation
              searchable for other learners and lets us link a fix to the exact
              page you reported.
            </p>
            <p className="mt-4">
              <Link
                href={REPORT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                Open an issue on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl mb-4">
              What to include
            </h2>
            <p>
              Include the page URL, what you expected to happen, and what
              actually happened. If the problem is visual, mention your browser
              and device. For a simulation bug, list the parameter values and
              the steps that reproduce it. For a content correction, quote the
              sentence and, when possible, link a source. Clear reports are
              usually triaged within a few days.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl mb-4">
              Other ways to get oriented
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                >
                  About ML Simulations
                </Link>{" "}
                explains who the site is for, our principles, and how privacy is
                handled.
              </li>
              <li>
                <Link
                  href="/sitemap-page"
                  className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                >
                  Sitemap
                </Link>{" "}
                lists every simulation, article, and cheatsheet on the site.
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                >
                  llms.txt
                </a>{" "}
                is the machine-readable guide for AI agents, including when to
                use this site.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl mb-4">
              What we cannot help with
            </h2>
            <p>
              ML Simulations does not host models, store datasets, or provide
              prediction APIs, so we cannot debug your training data or run
              inference for you. Questions about scikit-learn, PyTorch, or a
              specific dataset are best directed to those projects&apos;
              communities.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
