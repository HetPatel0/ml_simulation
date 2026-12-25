"use client";

import {
  ContentBrowser,
  type BrowserCategory,
} from "@/components/listings/content-browser";
import type { ArticleListing } from "@/lib/metadata";

export type Article = ArticleListing;

const CATEGORIES: BrowserCategory[] = [
  { value: "beginner", title: "Beginner" },
  { value: "regression", title: "Regression" },
  { value: "classification", title: "Classification" },
  { value: "clustering", title: "Clustering" },
  { value: "testing", title: "Testing" },
  { value: "tuning", title: "Fine Tuning HyperParameters" },
  { value: "cleaning", title: "Cleaning Datas" },
  { value: "other", title: "Advanced & Experimental" },
];

export function ArticleBrowser({ articles }: { articles: Article[] }) {
  return (
    <ContentBrowser
      items={articles}
      categories={CATEGORIES}
      searchNoun="articles"
      emptyTitle="No articles found"
      hrefFor={(a) => `/learn/${a.id}`}
      eagerCategory="regression"
    />
  );
}
