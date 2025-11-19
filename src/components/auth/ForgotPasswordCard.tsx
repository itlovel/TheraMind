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
    // 👉 card sedikit lebih lebar dari signup/signin
    <div className="w-full max-w-[480px] rounded-[40px] bg-[#F2AEBB]/50 px-8 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* inner container: jarak kiri kanan konten */}
      <div className="mx-auto flex w-full max-w-[380px] flex-col">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-[32px] font-semibold leading-none text-foreground text-center">
            Forgot Password
          </h1>
          <p className="mt-3 text-[13px] leading-relaxed text-thera-muted text-justify">
            Enter the email address you used to create the account, and we will
            email you instructions to reset your password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground text-left"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-5 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
              placeholder="you@example.com"
            />
          </div>

          {/* Button selebar input + jarak lebih lega */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
            >
              {loading ? "Sending..." : "Send Email"}
            </button>
          </div>
        </form>

        {/* Error message */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
        </div>

        {/* Link ke Sign In */}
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
    </div>
  );
}
