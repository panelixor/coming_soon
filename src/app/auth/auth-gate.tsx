"use client";

import { SyntheticEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

function getCookie(name: string): string | null {
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=")[1]) : null;
}

export default function AuthGate() {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "login">("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const checkedRef = useRef(false);

  useEffect(() => {
    if (checkedRef.current) return;
    checkedRef.current = true;

    const token = getCookie("token");
    if (!token) {
      setStatus("login");
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/validate", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await res.json().catch(() => null);

        if (res.ok && data?.success === true) {
          router.replace("/dashboard");
          return;
        }
      } catch(error) {
        console.error(error)
      }
      setStatus("login");
    })();
  }, [router]);
  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success === true) {
        router.replace("/dashboard");
        return;
      }
      setError("Incorrect password");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "checking") {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-black">Checking access…</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6 bg-white">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl text-black font-bold text-center">Enter Access Password</h1>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          required
          className="w-full rounded-lg border px-3 py-2 border-black placeholder:text-gray-500 text-black"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-black px-3 py-2 text-white disabled:opacity-50 font-semibold"
        >
          {submitting ? "Checking…" : "Continue"}
        </button>
      </form>
    </main>
  );
}