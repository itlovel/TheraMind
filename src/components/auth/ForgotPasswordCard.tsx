"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function ForgotPasswordCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    const origin =
      typeof window !== "undefined" ? window.location.origin : "";

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/update-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      // arahkan ke Email Sent khusus reset password
      router.push(
        `/auth/email-sent?type=reset&email=${encodeURIComponent(email)}`
      );
    }
  }

  return (
    <div className="w-full max-w-[500px] rounded-[32px] bg-[#F9C9DA] px-10 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[32px] font-semibold leading-none text-foreground">
          Forgot Password
        </h1>
        <p className="mt-3 max-w-md text-sm text-thera-muted">
          Enter the email address you used to create the account, and we will
          email you instructions to reset your password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="forgot-email"
            className="block text-sm font-medium text-foreground"
          >
            Email Address
          </label>
          <input
            id="forgot-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-4 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
            placeholder="you@example.com"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-3 flex w-full items-center justify-center rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
        >
          {loading ? "Sending..." : "Send Email"}
        </button>
      </form>

      {/* Feedback (kalau mau, tapi setelah redirect jarang kelihatan) */}
      <div className="mt-4 min-h-[24px] text-xs">
        {error && <p className="text-red-600">{error}</p>}
        {message && <p className="text-green-700">{message}</p>}
      </div>

      {/* Footer link */}
      <p className="mt-6 text-center text-[13px] text-thera-muted">
        Remember Password?{" "}
        <Link
          href="/auth/signin"
          className="font-semibold text-foreground hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
