import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clinical Insights & ART Act Guides | Mediyaz ART Bank",
  description:
    "Read evidence-based guides on India's ART (Regulation) Act 2021, oocyte vitrification, genetic carrier screening, and ethical gamete banking.",
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
