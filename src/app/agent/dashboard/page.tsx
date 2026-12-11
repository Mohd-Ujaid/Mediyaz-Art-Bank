import { redirect } from "next/navigation";

export default async function AgentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const resolved = await searchParams;
  if (resolved?.code) {
    redirect(`/refer-partner/dashboard?code=${encodeURIComponent(resolved.code)}`);
  }
  redirect("/refer-partner/dashboard");
}
