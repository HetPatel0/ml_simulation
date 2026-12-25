// app/learn/page.tsx — server shell (SEO + static header),
// interactive search/filter lives in the client island below.
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { ArticleBrowser } from "@/components/listings/article-browser";
import { articleListings } from "@/lib/content";

export const metadata: Metadata = {
  title: "ML Articles",
  description:
    "Articles & visual explanations to understand machine learning concepts",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">ML Articles</h1>
        </div>
        <p className="text-base text-muted-foreground sm:text-lg">
          Articles & visual explanations to understand machine learning concepts
        </p>
      </div>

      <ArticleBrowser articles={articleListings} />
    </div>
  );
}
