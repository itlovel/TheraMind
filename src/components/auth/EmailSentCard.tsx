"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

type EmailSentType = "signup" | "reset";

interface EmailSentCardProps {
  type: EmailSentType;
  email?: string;
}

export function EmailSentCard({ type, email }: EmailSentCardProps) {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isReset = type === "reset";
  const displayEmail = email || "your email address";

  const description = isReset
    ? `We have sent you an email at ${displayEmail}. Check your inbox and follow the instruction to reset your account password.`
    : `We have sent you an email at ${displayEmail}. Check your inbox and follow the instruction to confirm your TheraMind account.`;

  const changeEmailHref = isReset ? "/auth/forgot-password" : "/auth/signup";

  async function handleResend() {
    if (!email) {
      setError("Email address is missing. Please go back and try again.");
      return;
    }

    setLoading(true);
    setError(null);
    setFeedback(null);

    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";

      if (isReset) {
        // resend password recovery email: cukup panggil resetPasswordForEmail lagi
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${origin}/auth/update-password`,
        });
        if (error) throw error;
      } else {
        // resend signup confirmation email
        const { error } = await supabase.auth.resend({
          type: "signup",
          email,
          options: {
            emailRedirectTo: `${origin}/auth/signin`,
          },
        } as any);
        if (error) throw error;
      }

      setFeedback("Email has been resent. Please check your inbox again.");
    } catch (err: any) {
      setError(err.message || "Failed to resend email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[600px] rounded-[32px] bg-[#F9C9DA] px-10 py-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* Header title + icon */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <span className="text-lg" aria-hidden>
            ✉️
          </span>
        </div>
        <h1 className="text-[32px] font-semibold leading-none text-foreground">
          Email Sent
        </h1>
      </div>

      {/* Deskripsi */}
      <p className="max-w-xl text-sm text-thera-muted">{description}</p>

      {/* Feedback */}
      <div className="mt-4 min-h-[24px] text-xs">
        {error && <p className="text-red-600">{error}</p>}
        {feedback && <p className="text-green-700">{feedback}</p>}
      </div>

      {/* Links bawah (Resend & Change Email) */}
      <div className="mt-8 space-y-3 text-center text-sm text-foreground">
        <p>
          Did not receive the email?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="font-semibold underline underline-offset-2 disabled:opacity-60"
          >
            {loading ? "Resending..." : "Resend Email"}
          </button>
        </p>

        <p>
          Wrong email?{" "}
          <Link
            href={changeEmailHref}
            className="font-semibold underline underline-offset-2"
          >
            Change Email Address
          </Link>
        </p>
      </div>
    </div>
  );
}
