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
      router.push(
        `/auth/email-sent?type=reset&email=${encodeURIComponent(email)}`
      );
    }
  }

  return (
    <div className="w-full max-w-[520px] rounded-[40px] border border-ruangpulih-stroke bg-ruangpulih-mint px-10 pb-10 pt-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* inner container */}
      <div className="mx-auto flex w-full max-w-[420px] flex-col">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-[32px] font-semibold leading-none text-ruangpulih-text md:text-[48px]">
            Lupa Password?
          </h1>
          <p className="mt-4 text-[14px] font-light leading-relaxed text-ruangpulih-black-2 md:text-[16px]">
            Masukkan alamat email yang kamu gunakan saat membuat akun, dan kami
            akan mengirimkan instruksi untuk mengatur ulang kata sandi kamu.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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

          {/* Button Kirim Email */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-[9999px] bg-ruangpulih-primary px-6 py-3 text-[18px] font-medium text-ruangpulih-text shadow-cta transition hover:bg-ruangpulih-primary-hover md:text-[24px]"
            >
              {loading ? "Sending..." : "Kirim Email"}
            </button>
          </div>
        </form>

        {/* Error / message */}
        <div className="mt-4 min-h-[24px] text-xs">
          {error && <p className="text-red-600">{error}</p>}
          {message && <p className="text-green-700">{message}</p>}
        </div>

        {/* Link ke Sign In */}
        <p className="mt-6 text-center text-[14px] font-light text-[#000000] md:text-[16px]">
          Ingat Password?{" "}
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
