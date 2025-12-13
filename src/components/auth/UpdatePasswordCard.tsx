"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; 
import { supabase } from "@/lib/supabaseClient";

export function UpdatePasswordCard() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Password and confirmation do not match.");
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) throw error;

      setSuccess("Your password has been updated successfully.");
      router.push("/beranda")
    } catch (err: any) {
      setError(err.message || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[640px] rounded-[32px] bg-ruangpulih-mint px-10 py-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[28px] font-semibold text-ruangpulih-text md:text-[32px]">
          Buat Password Baru
        </h1>
        <p className="mt-2 text-xs text-ruangpulih-black-2 md:text-[13px]">
          Kata sandi baru wajib berbeda dari kata sandi yang pernah digunakan sebelumnya
        </p>
      </div>

      {/* Form, field & button */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col items-center gap-5"
      >
        {/* New Password */}
        <div className="w-full max-w-[320px] space-y-2">
          <label
            htmlFor="new-password"
            className="block text-xs font-medium text-ruangpulih-label"
          >
            Password Baru
          </label>
          <input
            id="new-password"
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-ruangpulih-grey bg-ruangpulih-white px-4 py-3 text-sm text-ruangpulih-text outline-none focus:ring-2 focus:ring-ruangpulih-primary"
          />
        </div>

        {/* Confirm Password */}
        <div className="w-full max-w-[320px] space-y-2">
          <label
            htmlFor="confirm-password"
            className="block text-xs font-medium text-ruangpulih-label"
          >
            Kofirmasi Password
          </label>
          <input
            id="confirm-password"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-ruangpulih-grey bg-white px-4 py-3 text-sm text-ruangpulih-text outline-none focus:ring-2 focus:ring-ruangpulih-primary"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full max-w-[260px] rounded-[9999px] bg-ruangpulih-button px-6 py-3 text-sm font-semibold text-ruangpulih-text shadow-cta transition hover:bg-ruangpulih-primary-hover disabled:opacity-70"
        >
          {loading ? "Updating..." : "Reset Password"}
        </button>
      </form>

      {/* Feedback */}
      <div className="mt-4 min-h-[24px] text-center text-xs">
        {error && <p className="text-red-600">{error}</p>}
        {success && <p className="text-green-700">{success}</p>}
      </div>
    </div>
  );
}
