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
        router.push("/auth/email-sent?type=signup");
      }
    } catch (err: any) {
      setLoadingGoogle(false);
      setError("Failed to start Google sign up.");
    }
  }

  return (
    <div className="w-full max-w-[480px] rounded-[40px] border border-ruangpulih-stroke bg-ruangpulih-mint px-10 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* inner container */}
      <div className="mx-auto flex w-full max-w-[380px] flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-[32px] font-semibold leading-none text-ruangpulih-text md:text-[48px]">
            Daftar
          </h1>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="flex items-center gap-2 text-[14px] font-medium text-ruangpulih-text disabled:opacity-70 md:text-[16px]"
            disabled={loadingGoogle}
          >
            <span>Daftar dengan</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
              <Image
                src="/images/google-logo.png"
                alt="Google"
                width={24}
                height={24}
              />
            </span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleEmailSignUp} className="space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-[14px] font-light text-ruangpulih-label md:text-[16px]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full rounded-[9999px] border border-ruangpulih-grey bg-ruangpulih-white px-5 py-3 text-[14px] text-ruangpulih-black-2 outline-none ring-offset-0 focus:ring-2 focus:ring-ruangpulih-primary"
              placeholder="email@example.com"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-[14px] font-light text-ruangpulih-label md:text-[16px]"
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
              className="block w-full rounded-[9999px] border border-ruangpulih-grey bg-ruangpulih-white px-5 py-3 text-[14px] text-ruangpulih-black-2 outline-none ring-offset-0 focus:ring-2 focus:ring-ruangpulih-primary"
              placeholder="••••••••"
            />
          </div>

          {/* Button Daftar */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              disabled={loadingEmail}
              className="flex w-[260px] items-center justify-center rounded-[9999px] bg-ruangpulih-primary px-6 py-3 text-[18px] font-medium text-ruangpulih-text shadow-cta transition hover:bg-ruangpulih-primary-hover disabled:opacity-70 md:w-[280px] md:text-[24px]"
            >
              {loadingEmail ? "Creating..." : "Daftar"}
            </button>
          </div>
        </form>

        {/* Feedback error */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-[14px] font-light text-ruangpulih-text md:text-[16px]">
          Sudah memiliki akun?{" "}
          <Link
            href="/auth/signin"
            className="font-semibold text-ruangpulih-text hover:underline"
          >
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
