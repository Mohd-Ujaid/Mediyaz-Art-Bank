import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donor Gamete Requisition | Mediyaz ART Bank",
  description:
    "Submit a formal donor gamete requisition through your registered ART clinic under the ART (Regulation) Act, 2021.",
};

export default function DonorRequestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
