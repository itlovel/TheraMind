"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function UpdatePasswordCard() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Opsional: cek apakah session recovery dari Supabase masih ada
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        setError(
          "Reset link is invalid or has expired. Please request a new password reset email."
        );
      }
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (!newPassword || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password should be at least 6 characters long.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else if (data.user) {
      setFeedback("Password updated successfully. You can now sign in.");
      // Optional: redirect ke sign in setelah beberapa detik
      setTimeout(() => {
        router.push("/auth/signin");
      }, 2000);
    }
  }

  return (
    <div className="w-full max-w-[650px] rounded-[32px] bg-[#F9C9DA] px-10 py-10 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-[32px] font-semibold leading-none text-foreground">
          Create New Password
        </h1>
        <p className="mt-3 text-sm text-thera-muted">
          Your new password must be different from any of your previous
          passwords
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="new-password"
            className="block text-sm font-medium text-foreground"
          >
            New Password
          </label>
          <input
            id="new-password"
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-4 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
            placeholder="Enter new password"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="confirm-password"
            className="block text-sm font-medium text-foreground"
          >
            Confirm Password
          </label>
          <input
            id="confirm-password"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-[9999px] border border-[#E5D7DE] bg-white px-4 py-3 text-sm text-foreground outline-none ring-offset-0 focus:ring-2 focus:ring-thera-button"
            placeholder="Re-type new password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 flex w-full items-center justify-center rounded-[9999px] bg-thera-button px-6 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8] disabled:opacity-70"
        >
          {loading ? "Updating..." : "Reset Password"}
        </button>
      </form>

      {/* Feedback */}
      <div className="mt-4 min-h-[24px] text-xs text-center">
        {error && <p className="text-red-600">{error}</p>}
        {feedback && <p className="text-green-700">{feedback}</p>}
      </div>
    </div>
  );
}
