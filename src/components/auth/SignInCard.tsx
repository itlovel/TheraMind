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

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoadingEmail(false);

    if (error) {
      setError(error.message);
    } else {
      // setelah berhasil login → ke halaman mood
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
    <div className="w-full max-w-[430px] rounded-[40px] bg-[#F2AEBB]/50 px-8 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* inner container: padding & lebar sama seperti SignUpCard */}
      <div className="mx-auto flex w-full max-w-[340px] flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-[32px] font-semibold leading-none text-foreground">
            Masuk
          </h1>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex items-center gap-2 text-[13px] font-medium text-thera-muted disabled:opacity-70"
            disabled={loadingGoogle}
          >
            <span>Masuk dengan</span>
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
        <form onSubmit={handleEmailSignIn} className="space-y-4">
          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground"
            >
              Username atau email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-5 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
              placeholder="email@example.com"
            />
          </div>

          {/* Password + forgot link di kanan */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground"
              >
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-[11px] font-semibold text-foreground hover:underline"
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
              className="block w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-5 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
              placeholder="••••••••"
            />
          </div>

          {/* Button */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              disabled={loadingEmail}
              className="flex w-[240px] md:w-[260px] items-center justify-center rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
            >
              {loadingEmail ? "Signing in..." : "Masuk"}
            </button>
          </div>
        </form>

        {/* Feedback error */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
          {message && <p className="text-green-700">{message}</p>}
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-[13px] text-thera-muted">
          Belum memiliki akun?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-foreground hover:underline"
          >
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
