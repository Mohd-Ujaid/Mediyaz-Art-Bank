import type { Metadata } from "next";
import { DonorCatalogPageShell } from "@/features/donor-catalog/components/DonorCatalogPageShell";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const resolved = await params;
  if (resolved.type === "egg") {
    return {
      title: "Egg (Oocyte) Donor Catalog | Mediyaz ART Bank",
      description:
        "Explore anonymous, genetically screened oocyte donor profiles compliant with India's ART (Regulation) Act, 2021.",
    };
  }
  if (resolved.type === "sperm") {
    return {
      title: "Sperm (Semen) Donor Catalog | Mediyaz ART Bank",
      description:
        "Browse quarantined, NABL-screened semen donor profiles supplied exclusively to registered ART clinics in India.",
    };
  }
  return {
    title: "Screened Donor Catalog | Mediyaz ART Bank",
    description:
      "Browse anonymous, genetically screened sperm and oocyte donor profiles at Mediyaz ART Bank.",
  };
}

export default async function DonorTypeFilterPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const resolved = await params;
  const initialType =
    resolved.type === "sperm" ? "sperm" : resolved.type === "egg" ? "egg" : "all";

  return <DonorCatalogPageShell initialGameteType={initialType} />;
}
