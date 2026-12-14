"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PasswordField } from "@/components/auth/password-field";

function sanitizeRedirect(nextParam: string | null): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return "/clients/portal";
  }
  return nextParam;
}

/**
 * Interactive client login form backed by Supabase email/password auth.
 */
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeRedirect(searchParams.get("next"));
  const callbackError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(
    callbackError === "auth_callback_failed"
      ? "That verification link has expired or is invalid. Please sign in or request a new link."
      : null,
  );
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [canResendConfirmation, setCanResendConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);
    setCanResendConfirmation(false);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const lower = error.message.toLowerCase();
        if (lower.includes("email not confirmed")) {
          setCanResendConfirmation(true);
          setErrorMessage(
            "Your email address has not been confirmed yet. Check your inbox or resend the confirmation email below.",
          );
        } else if (lower.includes("invalid login credentials")) {
          setErrorMessage(
            "Incorrect email or password. Please check your details and try again.",
          );
        } else {
          setErrorMessage(error.message);
        }
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setErrorMessage(
        "Unable to sign in right now. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResendConfirmation() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setIsResending(true);
    setErrorMessage(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: trimmedEmail,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/clients/portal`,
        },
      });
      if (error) {
        setErrorMessage(error.message);
      } else {
        setCanResendConfirmation(false);
        setInfoMessage(
          `A new confirmation link has been sent to ${trimmedEmail}.`,
        );
      }
    } catch {
      setErrorMessage("Could not resend confirmation email. Please try again.");
    } finally {
      setIsResending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h2 className="text-xl font-semibold text-white">
          Sign in to your client account
        </h2>
        <p className="mt-1 text-sm text-white/70">
          Access your application progress, document checklist, and adviser
          updates.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-300/30 bg-red-950/50 px-3.5 py-3 text-sm text-red-100"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-300" />
          <div className="space-y-2">
            <p>{errorMessage}</p>
            {canResendConfirmation && (
              <button
                type="button"
                onClick={handleResendConfirmation}
                disabled={isResending}
                className="text-xs font-semibold text-[#cbe86b] underline underline-offset-4 hover:text-white disabled:opacity-60"
              >
                {isResending
                  ? "Sending confirmation email..."
                  : "Resend confirmation email"}
              </button>
            )}
          </div>
        </div>
      )}

      {infoMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-[#cbe86b]/40 bg-[#153628] px-3.5 py-3 text-sm text-[#e6f6b0]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#cbe86b]" />
          <p>{infoMessage}</p>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium text-white/90">
          Email address
        </label>
        <input
          id="email"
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

      <PasswordField
        id="password"
        name="password"
        label="Password"
        value={password}
        onChange={setPassword}
        autoComplete="current-password"
        labelAction={
          <Link
            href="/clients/forgot-password"
            className="text-xs font-medium text-[#cbe86b] hover:text-white underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        }
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/60 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            <LogIn className="h-4 w-4" />
            Sign in to client portal
          </>
        )}
      </button>

      <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm text-white/75">
        <span>New to BRAVE SKY?</span>
        <Link
          href="/clients/signup"
          className="font-semibold text-[#cbe86b] hover:text-white underline underline-offset-4"
        >
          Create a client account
        </Link>
      </div>
    </form>
  );
}
