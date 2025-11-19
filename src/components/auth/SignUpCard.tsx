"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function SignUpCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleEmailSignUp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoadingEmail(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoadingEmail(false);

    if (error) {
      setError(error.message);
    } else {
      // ke halaman Email Sent untuk konfirmasi sign up
      router.push(
        `/auth/email-sent?type=signup&email=${encodeURIComponent(email)}`
      );
    }
  }

  async function handleGoogleSignUp() {
    try {
      setError(null);
      setLoadingGoogle(true);

      const origin =
        typeof window !== "undefined" ? window.location.origin : "";

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${origin}/`,
        },
      });

      setLoadingGoogle(false);

      if (error) {
        setError(error.message);
      } else {
        // untuk Google kita juga arahkan ke Email Sent (Supabase bisa kirim email konfirmasi jika perlu)
        router.push("/auth/email-sent?type=signup");
      }
    } catch (err: any) {
      setLoadingGoogle(false);
      setError("Failed to start Google sign up.");
    }
  }

  return (
    <div className="w-full max-w-[430px] rounded-[40px] bg-[#F2AEBB]/50 px-8 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* inner container supaya padding & lebar mirip Figma */}
      <div className="mx-auto flex w-full max-w-[340px] flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-[32px] font-semibold leading-none text-foreground">
            Sign Up
          </h1>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="flex items-center gap-2 text-[13px] font-medium text-thera-muted disabled:opacity-70"
            disabled={loadingGoogle}
          >
            <span>Register with</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
              <Image
                src="/images/google-logo.png"
                alt="Google"
                width={16}
                height={16}
              />
            </span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleEmailSignUp} className="space-y-4">
          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground"
            >
              Email address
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

          {/* Password */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-5 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
              placeholder="••••••••"
            />
          </div>

          {/* Button row – jarak lebih besar & lebar lebih pendek */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              disabled={loadingEmail}
              className="flex w-[240px] md:w-[260px] items-center justify-center rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
            >
              {loadingEmail ? "Creating..." : "Create an Account"}
            </button>
          </div>
        </form>

        {/* Feedback error */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-[13px] text-thera-muted">
          Already have an account?{" "}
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
