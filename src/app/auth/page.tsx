import { Suspense } from "react";
import { connection } from "next/server";
import { getSiteConfig } from "@/lib/sites";
import AuthGate from "./auth-gate";
import { redirect } from "next/navigation";

async function AuthCheck() {
  await connection();
  const site = await getSiteConfig();

  if (!site) return null;
  if (!site.newsletters) redirect("/");

  return <AuthGate />;
}

export default function Auth() {
  return (
    <Suspense fallback={null}>
      <AuthCheck />
    </Suspense>
  );
}