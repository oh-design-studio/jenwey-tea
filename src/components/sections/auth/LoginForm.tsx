"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup" | "forgot";

/** Minimalist full-screen authentication form (Email & Password, no social providers). */
export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setStatus(null);
  };

  const handleClose = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setStatus({ type: "error", message: "Please enter your email address." });
      return;
    }

    if (mode !== "forgot" && password.length < 6) {
      setStatus({
        type: "error",
        message: "Password must be at least 6 characters.",
      });
      return;
    }

    if (!isSupabaseConfigured()) {
      setStatus({
        type: "error",
        message:
          "Authentication is not active yet — add your Supabase keys to .env.local to enable live sign in.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setStatus({ type: "error", message: error.message });
          return;
        }
        router.push("/");
        router.refresh();
        return;
      }

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setStatus({ type: "error", message: error.message });
          return;
        }
        if (data.session) {
          router.push("/");
          router.refresh();
          return;
        }
        setStatus({
          type: "success",
          message:
            "Account created. Please check your inbox to confirm your email address.",
        });
        return;
      }

      const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) {
        setStatus({ type: "error", message: error.message });
        return;
      }
      setStatus({
        type: "success",
        message: "Password reset instructions have been sent to your email.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const heading =
    mode === "login"
      ? "Log In"
      : mode === "signup"
        ? "Sign Up"
        : "Reset Password";

  const buttonLabel =
    mode === "login"
      ? "Log In"
      : mode === "signup"
        ? "Sign Up"
        : "Send Reset Link";

  return (
    <div className="relative min-h-screen w-full bg-white text-neutral-900 flex flex-col items-center justify-center px-5 py-16">
      {/* Top-Right Close Button */}
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close login page"
        className="fixed top-5 right-5 sm:top-7 sm:right-8 p-2 text-neutral-700 hover:text-black transition-colors cursor-pointer"
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      </button>

      {/* Centered Auth Card */}
      <div className="w-full max-w-[330px] sm:max-w-[350px] flex flex-col items-center">
        <h1 className="font-serif text-[34px] sm:text-[42px] font-normal text-neutral-900 leading-tight text-center mb-3">
          {heading}
        </h1>

        <p className="font-mulish text-xs sm:text-[13px] text-neutral-700 text-center mb-9">
          {mode === "login" ? (
            <>
              New to this site?{" "}
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className="text-[#6b5b7b] hover:text-[#4e3f5c] transition-colors cursor-pointer"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="text-[#6b5b7b] hover:text-[#4e3f5c] transition-colors cursor-pointer"
              >
                Log In
              </button>
            </>
          )}
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col" noValidate>
          <div className="mb-5">
            <label
              htmlFor="auth-email"
              className="block font-mulish text-xs text-neutral-600 mb-1"
            >
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              autoFocus
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-neutral-800 focus:border-black py-2 font-mulish text-sm text-neutral-900 outline-none rounded-none"
            />
          </div>

          {mode !== "forgot" && (
            <div className="mb-4">
              <label
                htmlFor="auth-password"
                className="block font-mulish text-xs text-neutral-600 mb-1"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-neutral-800 focus:border-black py-2 font-mulish text-sm text-neutral-900 outline-none rounded-none"
              />
            </div>
          )}

          {mode === "login" && (
            <div className="mb-5">
              <button
                type="button"
                onClick={() => switchMode("forgot")}
                className="font-mulish text-xs underline underline-offset-2 text-neutral-800 hover:text-black transition-colors cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          )}

          {status && (
            <p
              className={`font-mulish text-xs px-3 py-2.5 mb-4 border ${
                status.type === "error"
                  ? "text-red-800 bg-red-50 border-red-200"
                  : "text-emerald-800 bg-emerald-50 border-emerald-200"
              }`}
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-[#5d516b] hover:bg-[#4a4056] disabled:opacity-60 text-white font-mulish text-xs sm:text-[13px] tracking-wide transition-colors cursor-pointer mt-1"
          >
            {isSubmitting ? "Please wait..." : buttonLabel}
          </button>
        </form>

        <Link
          href="/"
          className="mt-8 font-mulish text-[11px] text-neutral-400 hover:text-neutral-700 transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
