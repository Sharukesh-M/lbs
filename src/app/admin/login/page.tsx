"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Sign-in failed.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Check server availability and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-buttercream-soft px-4 py-8 text-gunmetal sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-plum-wine hover:opacity-75"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </Link>
      </div>

      <div className="mx-auto my-8 w-full max-w-md rounded-3xl border border-border-subtle bg-white p-7 shadow-xs sm:p-9">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-plum-wine text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-plum-wine">
              Logic Break Solutions
            </p>
            <h1 className="font-display text-2xl text-gunmetal">
              Administrator Sign In
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-gunmetal-muted">
          Authorized single-administrator access only. Public registration is
          disabled.
        </p>

        {errorMsg ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal"
            >
              Administrator Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@logicbreaksolutions.com"
              className="min-h-11 w-full rounded-xl border border-border-subtle bg-white px-3.5 text-sm text-gunmetal outline-none focus:border-plum-wine"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="min-h-11 w-full rounded-xl border border-border-subtle bg-white px-3.5 text-sm text-gunmetal outline-none focus:border-plum-wine"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-plum-wine px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-plum-wine-deep cursor-pointer disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 rounded-2xl border border-border-subtle bg-buttercream-soft/55 p-3.5 text-xs leading-relaxed text-gunmetal-muted">
          <strong className="text-gunmetal">First-time setup:</strong> Configure
          your Supabase keys in <code className="font-mono">.env.local</code>,
          apply the migrations in <code className="font-mono">supabase/migrations/</code>,
          and run <code className="font-mono">node scripts/setup-admin.mjs</code>.
        </div>
      </div>

      <p className="mx-auto w-full max-w-md text-center font-mono text-[11px] uppercase tracking-[0.12em] text-gunmetal-muted">
        Logic Break Solutions CMS · Protected Route
      </p>
    </div>
  );
}
