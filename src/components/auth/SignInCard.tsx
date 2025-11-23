"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export function SignInCard() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoadingEmail(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoadingEmail(false);

    if (error) {
      setError(error.message);
    } else {
      router.push("/mood");
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    setMessage(null);
    setLoadingGoogle(true);

    const origin =
      typeof window !== "undefined" ? window.location.origin : "";

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/mood`,
      },
    });

    setLoadingGoogle(false);

    if (error) {
      setError(error.message);
    }
  }

  return (
    <div className="w-full max-w-[480px] rounded-[40px] border border-[#D9D9D9] bg-[#F2AEBB]/50 px-10 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex w-full max-w-[380px] flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-[32px] font-semibold leading-none text-[#000000] md:text-[48px]">
            Masuk
          </h1>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex items-center gap-2 text-[14px] font-medium text-[#000000] disabled:opacity-70 md:text-[16px]"
            disabled={loadingGoogle}
          >
            <span>Masuk dengan</span>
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
        <form onSubmit={handleEmailSignIn} className="space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-[14px] font-light text-[#1E1E1E] md:text-[16px]"
            >
              Username atau email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full rounded-[9999px] border border-[#8B8B8B] bg-white px-5 py-3 text-[14px] text-[#1E1E1E] outline-none ring-offset-0 focus:ring-2 focus:ring-[#696FC7]"
              placeholder="email@example.com"
            />
          </div>

          {/* Password + forgot link di kanan */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-[14px] font-light text-[#1E1E1E] md:text-[16px]"
              >
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-[12px] font-medium text-[#000000] hover:underline md:text-[14px]"
              >
                Lupa password?
              </Link>
            </div>

            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full rounded-[9999px] border border-[#8B8B8B] bg-white px-5 py-3 text-[14px] text-[#1E1E1E] outline-none ring-offset-0 focus:ring-2 focus:ring-[#696FC7]"
              placeholder="••••••••"
            />
          </div>

          {/* Button Masuk */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              disabled={loadingEmail}
              className="flex w-[260px] items-center justify-center rounded-[9999px] bg-[#696FC7] px-6 py-3 text-[18px] font-medium text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70 md:w-[280px] md:text-[24px]"
            >
              {loadingEmail ? "Signing in..." : "Masuk"}
            </button>
          </div>
        </form>

        {/* Feedback error / message */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
          {message && <p className="text-green-700">{message}</p>}
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-[14px] font-light text-[#000000] md:text-[16px]">
          Belum memiliki akun?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-[#000000] hover:underline"
          >
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
