"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DataTable } from "./data-table";

type Subscription = {
  email: string;
  domain: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

function getTokenFromCookie(): string | null {
  const match = document.cookie.match(/(?:^|;\s*)token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function DashboardPage() {
  const router = useRouter();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      const token = getTokenFromCookie();
      if (!token) {
        router.replace("/auth");
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      try {
        const validateRes = await fetch("/api/validate", {
          method: "POST",
          headers,
          signal,
        });
        if (!validateRes.ok) throw new Error("validate failed");

        const dataRes = await fetch("/api/data", {
          method: "POST",
          headers,
          signal,
        });
        if (!dataRes.ok) throw new Error("data failed");

        const json = (await dataRes.json()) as { data: Subscription[] };
        if (signal.aborted) return;

        setSubscriptions(json.data ?? []);
        setLoading(false);
      } catch {
        if (signal.aborted) return;
        router.replace("/auth");
      }
    }

    load();
    return () => controller.abort();
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-sm font-bold text-black">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white p-6">
      <h1 className="mb-4 text-center text-2xl font-bold text-black">
        Subscriptions
      </h1>

      <div className="my-8 grid w-full grid-cols-3 gap-4 px-6">
        <StatCard label="Total" value={subscriptions.length} />
        <StatCard
          label="Subscribed"
          value={subscriptions.filter((s) => !s.isDeleted).length}
        />
        <StatCard
          label="Unsubscribed"
          value={subscriptions.filter((s) => s.isDeleted).length}
        />
      </div>

      {subscriptions.length === 0 ? (
        <p className="text-center font-semibold text-black">
          No subscriptions found.
        </p>
      ) : (
        <DataTable data={subscriptions} />
      )}
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border-2 border-black bg-white p-4 text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <p className="text-5xl font-bold leading-none text-gray-900">{value}</p>
    </div>
  );
}