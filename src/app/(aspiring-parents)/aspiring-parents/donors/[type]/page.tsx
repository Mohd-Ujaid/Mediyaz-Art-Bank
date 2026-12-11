import { redirect } from "next/navigation";

export default async function AspiringParentsDonorTypeRedirect({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const resolved = await params;
  if (resolved.type === "sperm" || resolved.type === "egg") {
    redirect(`/donors/${resolved.type}`);
  }
  redirect("/donors");
}
