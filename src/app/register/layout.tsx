import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Altruistic Donor Registration Portal | Mediyaz ART Bank",
  description:
    "Register as a voluntary, anonymous egg or sperm donor with Mediyaz ART Bank under the ART (Regulation) Act, 2021.",
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
