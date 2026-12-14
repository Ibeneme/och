"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type Mode = "login" | "forgot" | "reset";

export default function AdminLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");

  // Login fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Forgot / Reset fields
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: (resetEmail || email).trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send password reset email.");
      } else {
        setResetEmail(data.email || resetEmail.trim());
        setInfo(
          data.message ||
            `A 6-digit reset code & link was sent to ${data.email}.`
        );
        setMode("reset");
      }
    } catch {
      setError("Network error while requesting password reset.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: resetEmail.trim(),
          code: resetCode.replace(/\D/g, "").slice(0, 6),
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not reset password.");
      } else {
        setInfo("Password updated! Signing you in...");
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while resetting password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#07162C] via-[#0D2140] to-[#07162C] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#E4B95A] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Website
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4B95A]/30 bg-[#E4B95A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E4B95A]">
            <ShieldCheck size={13} /> CMS Studio
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl">
          <div className="bg-[#07162C] px-8 py-7 text-white border-b border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E4B95A]">
              One Community Home Health
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
              {mode === "login"
                ? "Admin CMS Sign In"
                : mode === "forgot"
                ? "Forgot Password"
                : "Set a New Password"}
            </h1>
            <p className="mt-1 text-xs text-white/70">
              {mode === "login"
                ? "Sign in with your administrator email and password. Sessions stay signed in for over 2 years."
                : mode === "forgot"
                ? "Enter your admin email and we’ll send a 6-digit reset code and direct link."
                : "Enter the 6-digit code sent to your email and choose a new password."}
            </p>
          </div>

          <div className="p-8 space-y-5">
            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {info && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                <span>{info}</span>
              </div>
            )}

            {mode === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                  >
                    Administrator Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-email"
                      type="email"
                      required
                      autoFocus
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@boringthinkers.com"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#07162C] focus:bg-white focus:ring-2 focus:ring-[#E4B95A]/40"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="admin-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(email);
                        setError(null);
                        setInfo(null);
                        setMode("forgot");
                      }}
                      className="text-xs font-bold text-[#07162C] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-11 py-3 text-sm text-slate-900 outline-none transition focus:border-[#07162C] focus:bg-white focus:ring-2 focus:ring-[#E4B95A]/40"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07162C] px-5 py-3.5 text-sm font-bold text-[#E4B95A] transition hover:bg-[#0E2649] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" /> Signing In...
                    </>
                  ) : (
                    <>
                      Sign In to CMS Studio <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}

            {mode === "forgot" && (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                  >
                    Administrator Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="reset-email"
                      type="email"
                      required
                      autoFocus
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="admin@boringthinkers.com"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#07162C] focus:bg-white focus:ring-2 focus:ring-[#E4B95A]/40"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07162C] px-5 py-3.5 text-sm font-bold text-[#E4B95A] transition hover:bg-[#0E2649] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" /> Sending Reset Email...
                    </>
                  ) : (
                    <>
                      Send Reset Code & Link <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setInfo(null);
                    setMode("login");
                  }}
                  className="w-full text-center text-xs font-bold text-slate-600 hover:text-[#07162C] cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}

            {mode === "reset" && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-600 flex items-center justify-between gap-2">
                  <span className="truncate">
                    Resetting: <strong className="text-slate-900">{resetEmail}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="shrink-0 font-bold text-[#07162C] underline cursor-pointer"
                  >
                    Resend
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="reset-code"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    6-Digit Reset Code
                  </label>
                  <div className="relative">
                    <KeyRound
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="reset-code"
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={6}
                      value={resetCode}
                      onChange={(e) =>
                        setResetCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      placeholder="123456"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 font-mono text-lg font-bold tracking-[0.35em] text-slate-900 outline-none focus:border-[#07162C] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-password"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    New Password (min 8 characters)
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="new-password"
                      type={showNewPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-11 py-3 text-sm text-slate-900 outline-none focus:border-[#07162C] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm-password"
                    type={showNewPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#07162C] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || resetCode.length !== 6}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07162C] px-5 py-3.5 text-sm font-bold text-[#E4B95A] transition hover:bg-[#0E2649] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" /> Resetting Password...
                    </>
                  ) : (
                    <>
                      Reset Password & Sign In <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setInfo(null);
                    setMode("login");
                  }}
                  className="w-full text-center text-xs font-bold text-slate-600 hover:text-[#07162C] cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
