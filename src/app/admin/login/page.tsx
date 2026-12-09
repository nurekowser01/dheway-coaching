"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      router.replace(next);
      router.refresh();
    } catch {
      setError("Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone px-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md border border-ink/10 bg-paper p-8 shadow-[0_24px_60px_-42px_rgba(15,28,46,0.4)]"
      >
        <p className="text-xs font-semibold tracking-[0.22em] text-sage uppercase">
          Admin
        </p>
        <h1 className="mt-3 font-display text-3xl text-ink">Sign in</h1>
        <p className="mt-2 text-sm text-muted">
          Edit site text and images for Dhe Way® Coaching.
        </p>

        <label className="mt-8 block text-sm text-charcoal">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full border border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-sage"
          />
        </label>

        <label className="mt-4 block text-sm text-charcoal">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-sage"
          />
        </label>

        {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-ink px-4 py-3 text-sm text-white transition hover:bg-ink-soft disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
