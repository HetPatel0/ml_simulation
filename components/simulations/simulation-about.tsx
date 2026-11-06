import Link from "next/link";
import { articleMetadata, simulationMetadata } from "@/lib/metadata";
import { cheatsheetMetadata } from "@/lib/cheatsheets";
import { getSimulationDetail } from "@/lib/simulation-details";

/**
 * Server-rendered learning context below each interactive simulation. The
 * simulation canvas itself is client-only, so this copy is what agents and
 * crawlers read when JavaScript is unavailable.
 */
export function SimulationAbout({ slug }: { slug: string }) {
  const meta = simulationMetadata[slug];
  const detail = getSimulationDetail(slug);
  if (!meta || !detail) return null;

  const article = detail.articleSlug ? articleMetadata[detail.articleSlug] : undefined;
  const cheatsheet = detail.cheatsheetSlug
    ? cheatsheetMetadata[detail.cheatsheetSlug]
    : undefined;

  return (
    <section
      aria-labelledby="simulation-about-heading"
      className="border-t border-border/50 px-6 py-12 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="simulation-about-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          About the {meta.title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {meta.description}
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {detail.overview}
        </p>

        <h3 className="mt-8 text-lg font-semibold tracking-tight">
          What you can explore
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {detail.objectives.map((objective) => (
            <li key={objective} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-semibold tracking-tight">Keep learning</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {article && detail.articleSlug && (
            <li>
              <Link
                href={`/learn/${detail.articleSlug}`}
                className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                Read the companion article: {article.title}
              </Link>
            </li>
          )}
          {cheatsheet && detail.cheatsheetSlug && (
            <li>
              <Link
                href={`/cheatsheets/${detail.cheatsheetSlug}`}
                className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                Open the scikit-learn cheatsheet: {cheatsheet.title}
              </Link>
            </li>
          )}
          <li>
            <Link
              href="/simulations"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              Browse every interactive simulation
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
