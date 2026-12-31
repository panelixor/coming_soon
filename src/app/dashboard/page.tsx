import { Suspense } from "react";
import { connection } from "next/server";
import { getSiteConfig } from "@/lib/sites";
import { redirect } from "next/navigation";
import DashboardPage from "./dash-page";

async function AuthCheck() {
  await connection();
  const site = await getSiteConfig();

  if (!site) return null;
  if (!site.newsletters) redirect("/");

  return <DashboardPage />;
}

export default function Auth() {
  return (
    <Suspense fallback={null}>
      <AuthCheck />
    </Suspense>
  );
}