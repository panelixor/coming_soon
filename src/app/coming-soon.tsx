"use client";
import { siteTypes } from "@/types/site.types";
import Image from "next/image";
import { SyntheticEvent, useState } from "react";

export default function ComingSoon({ site }: { site: siteTypes }) {
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const submit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setError(false);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
        }),
      });
      if (!res.ok) {
        throw new Error(`Subscribe failed with status ${res.status}`);
      }
      return setMsg("Successfully subscribed to waitlist");
    } catch {
      setMsg("Please Try Again Later");
      setError(true);
    } finally {
      setLoading(false);
      setEmail("");
      setTimeout(() => {
        setMsg("");
      }, 10000)
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center min-h-screen gap-4">
      <Image
        src={site.logoUrl}
        alt="LOGO"
        width={200}
        height={200}
        className="h-auto max-w-full aspect-square rounded-2xl"
      />
      <div>
        <h1
          className="text-[40px] font-bold"
          style={
            site
              ? {
                  color: site.textColor,
                }
              : undefined
          }
        >
          Coming Soon
        </h1>
        <p
          className="text-[17px] w-100"
          style={
            site
              ? {
                  color: site.textColor,
                }
              : undefined
          }
        >
          We're working hard to bring you something amazing. Stay tuned for
          updates!
        </p>
      </div>
      {site.newsletters && (
        <div className="w-full max-w-md">
          <form
            style={{
              backgroundColor: `color-mix(in srgb, ${site.textColor} 80%, transparent)`,
            }}
            className="flex items-center rounded-full"
            onSubmit={submit}
          >
            <style>{`
                .email-input::placeholder {
                color: color-mix(in srgb, ${site.bgColor} 80%, transparent);
                opacity: 1;
                }
          `}</style>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="Enter your email"
              disabled={loading}
              aria-label="email_address"
              style={{
                color: site.bgColor
              }}
              className="email-input h-11 min-w-0 flex-1 bg-transparent px-4 text-[15px] border border-none focus:outline-none"
            />
            <button
              className="h-11 shrink-0 rounded-full px-5 text-[16px] font-bold"
              style={{
                backgroundColor: site.textColor,
                color: site.bgColor,
              }}
              type="submit"
            >
              {loading ? `Subscribing` : `Subscribe`}
            </button>
          </form>
          <p className={error ? "text-red-600" : "text-green-600"}>{msg}</p>
        </div>
      )}
    </div>
  );
}
