"use client";

import { useEffect, useRef, useState } from "react";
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
  const requestedRef = useRef(false);

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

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
        });
        if (!validateRes.ok) {
          router.replace("/auth");
          return;
        }

        const dataRes = await fetch("/api/data", {
          method: "POST",
          headers,
        });
        if (!dataRes.ok) {
          router.replace("/auth");
          return;
        }

        const json = (await dataRes.json()) as { data: Subscription[] };
        setSubscriptions(json.data ?? []);
        setLoading(false);
      } catch {
        router.replace("/auth");
      }
    }

    load();
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-black font-bold">Loading…</p>
      </main>
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center text-black">
        Subscriptions
      </h1>
        <div className="grid w-full grid-cols-3 gap-4 px-6 my-8">
        <div
          key="total"
          className="rounded-2xl bg-white p-4 text-center border-2 border-black"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gray-500">
            Total
          </p>
          <p className="text-5xl font-bold leading-none text-gray-900">
            {subscriptions.length ?? 0}
          </p>
        </div>
        <div
          key="subscribed"
          className="rounded-2xl bg-white p-4 text-center border-2 border-black"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gray-500">
            Subscribed
          </p>
          <p className="text-5xl font-bold leading-none text-gray-900">
            {subscriptions.filter((val) => val.isDeleted === false).length}
          </p>
        </div>
        <div
          key="unsubscribed"
          className="rounded-2xl bg-white p-4 text-center border-2 border-black"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gray-500">
            Unsubscribed
          </p>
          <p className="text-5xl font-bold leading-none text-gray-900">
            {subscriptions.filter((val) => val.isDeleted === true).length}
          </p>
        </div>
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
