"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export function UpdatePasswordCard() {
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
    } catch (err: any) {
      setError(err.message || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[640px] rounded-[32px] bg-[#F2AEBB]/50 px-10 py-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[28px] font-semibold text-foreground md:text-[32px]">
          Create New Password
        </h1>
        <p className="mt-2 text-xs text-thera-muted md:text-[13px]">
          Your new password must be different from any of your previous
          passwords
        </p>
      </div>

      {/* Form, field & button lebih pendek (seperti Figma) */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col items-center gap-5"
      >
        {/* New Password */}
        <div className="w-full max-w-[320px] space-y-2">
          <label
            htmlFor="new-password"
            className="block text-xs font-medium text-foreground"
          >
            New Password
          </label>
          <input
            id="new-password"
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-thera-button"
          />
        </div>

        {/* Confirm Password */}
        <div className="w-full max-w-[320px] space-y-2">
          <label
            htmlFor="confirm-password"
            className="block text-xs font-medium text-foreground"
          >
            Confirm Password
          </label>
          <input
            id="confirm-password"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-thera-button"
          />
        </div>

        {/* Button: sedikit lebih pendek dari input (seperti Figma) */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full max-w-[260px] rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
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
