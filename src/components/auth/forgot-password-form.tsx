"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

/**
 * Form to request a Supabase password recovery email.
 */
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage("Please enter your account email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/clients/reset-password`,
        },
      );

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setSentTo(trimmedEmail);
    } catch {
      setErrorMessage(
        "Unable to send the reset email right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (sentTo) {
    return (
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-[#cbe86b]/35 bg-[#153628] p-4">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-white">
              Password reset link sent
            </h2>
            <p className="text-sm text-white/80">
              If an account exists for{" "}
              <span className="font-semibold text-white">{sentTo}</span>, you
              will receive an email with instructions to choose a new password.
            </p>
          </div>
        </div>

        <Link
          href="/clients/login"
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b]"
        >
          Back to client login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h2 className="text-xl font-semibold text-white">
          Reset your password
        </h2>
        <p className="mt-1 text-sm text-white/70">
          Enter the email address you registered with and we will send you a
          password reset link.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-300/30 bg-red-950/50 px-3.5 py-3 text-sm text-red-100"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-300" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor="reset-email"
          className="block text-sm font-medium text-white/90"
        >
          Email address
        </label>
        <input
          id="reset-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#cbe86b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/30"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/60 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending reset link...
          </>
        ) : (
          <>
            <Mail className="h-4 w-4" />
            Send reset link
          </>
        )}
      </button>

      <div className="pt-4 border-t border-white/15 flex items-center justify-between text-sm text-white/75">
        <span>Remembered your password?</span>
        <Link
          href="/clients/login"
          className="font-semibold text-[#cbe86b] hover:text-white underline underline-offset-4"
        >
          Sign in
        </Link>
      </div>
    </form>
  );
}
