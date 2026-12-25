// app/simulations/page.tsx — server shell (SEO + static header),
// interactive search/filter lives in the client island below.
import type { Metadata } from "next";
import { Play } from "lucide-react";
import { SimulationBrowser } from "@/components/listings/simulation-browser";
import { simulationListings } from "@/lib/content";

export const metadata: Metadata = {
  title: "ML Simulations",
  description:
    "Interactive visualizations to understand machine learning algorithms",
  alternates: { canonical: "/simulations" },
};

export default function SimulationsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Play className="h-5 w-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">ML Simulations</h1>
        </div>
        <p className="text-base text-muted-foreground sm:text-lg">
          Interactive visualizations to understand machine learning algorithms
        </p>
      </div>

      <SimulationBrowser simulations={simulationListings} />
    </div>
  );
}
