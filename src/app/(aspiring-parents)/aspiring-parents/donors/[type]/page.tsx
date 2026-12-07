import { DonorCatalogPageShell } from "@/features/donor-catalog/components/DonorCatalogPageShell";

export default async function AspiringParentsDonorTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const resolved = await params;
  const initialType =
    resolved.type === "sperm" ? "sperm" : resolved.type === "egg" ? "egg" : "all";

  return <DonorCatalogPageShell initialGameteType={initialType} />;
}
