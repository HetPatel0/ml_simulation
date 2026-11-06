import type { Metadata } from "next";
import { siteConfig } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Report a bug, request a correction, or suggest a new machine learning topic for ML Simulations.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | ML Simulations",
    description:
      "Bug reports, content corrections, and topic requests for ML Simulations.",
    type: "website",
    url: `${siteConfig.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
