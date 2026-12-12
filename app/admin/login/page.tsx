"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [resolvedEmail, setResolvedEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send verification code.");
      } else {
        setResolvedEmail(data.email || email.trim());
        setInfo(
          data.message ||
            `A 6-digit verification code was sent to ${data.email}.`
        );
        setStep("otp");
      }
    } catch {
      setError("Network error while sending verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: (resolvedEmail || email).trim(),
          otp: otp.replace(/\D/g, "").slice(0, 6),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid verification code.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while verifying code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: (resolvedEmail || email).trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to resend code.");
      } else {
        setOtp("");
        setInfo(`A fresh 6-digit code was sent to ${data.email}.`);
      }
    } catch {
      setError("Network error while resending code.");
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
            <ShieldCheck size={13} /> Zoho OTP 2FA
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl">
          <div className="bg-[#07162C] px-8 py-7 text-white border-b border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E4B95A]">
              One Community Home Health
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
              Admin CMS Sign In
            </h1>
            <p className="mt-1 text-xs text-white/70">
              Passwordless 6-digit email verification powered by Zoho Mail SMTP.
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

            {step === "email" ? (
              <form onSubmit={handleRequestOtp} className="space-y-4">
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      <RefreshCw size={16} className="animate-spin" /> Sending OTP...
                    </>
                  ) : (
                    <>
                      Send 6-Digit Verification Code <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 flex items-center justify-between gap-2">
                  <span className="truncate">
                    Code sent to <strong className="text-slate-900">{resolvedEmail}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setOtp("");
                      setError(null);
                      setInfo(null);
                    }}
                    className="shrink-0 font-semibold text-[#07162C] underline cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="admin-otp"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                  >
                    6-Digit OTP Code
                  </label>
                  <div className="relative">
                    <KeyRound
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      required
                      autoFocus
                      maxLength={6}
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      placeholder="123456"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 font-mono text-xl font-bold tracking-[0.4em] text-slate-900 outline-none transition focus:border-[#07162C] focus:bg-white focus:ring-2 focus:ring-[#E4B95A]/40"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07162C] px-5 py-3.5 text-sm font-bold text-[#E4B95A] transition hover:bg-[#0E2649] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" /> Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Sign In <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
                  <span>Code expires in 10 minutes</span>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleResend}
                    className="font-semibold text-[#07162C] hover:underline disabled:opacity-50 cursor-pointer"
                  >
                    Resend code
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
