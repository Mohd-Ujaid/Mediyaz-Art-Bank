import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verified Experiences & Clinical Testimonials | Mediyaz ART Bank",
  description:
    "Read verified experiences from intended parents, partner IVF centers, and altruistic donors supported by Mediyaz ART Bank across India.",
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
