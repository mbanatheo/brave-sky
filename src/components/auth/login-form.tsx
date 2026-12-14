"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogIn,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PasswordField } from "@/components/auth/password-field";

interface LoginFormProps {
  mode?: "client" | "admin";
}

function sanitizeRedirect(nextParam: string | null, fallback: string): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return fallback;
  }
  return nextParam;
}

function getInitialError(errorParam: string | null): string | null {
  if (errorParam === "auth_callback_failed") {
    return "That verification link has expired or is invalid. Please sign in or request a new link.";
  }
  if (errorParam === "admin_required") {
    return "This account does not have administrator privileges. Sign in with an admin account or use Client login.";
  }
  return null;
}

/**
 * Interactive login form backed by Supabase email/password auth,
 * supporting both client and verified administrator sign-in flows.
 */
export function LoginForm({ mode = "client" }: LoginFormProps) {
  const isAdminMode = mode === "admin";
  const defaultNext = isAdminMode ? "/admin/portal" : "/clients/portal";

  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeRedirect(searchParams.get("next"), defaultNext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(() =>
    getInitialError(searchParams.get("error")),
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

      if (isAdminMode) {
        const verifyRes = await fetch("/api/admin/session", {
          cache: "no-store",
        });
        const verifyData = (await verifyRes.json()) as {
          authenticated?: boolean;
          isAdmin?: boolean;
        };

        if (!verifyRes.ok || !verifyData.isAdmin) {
          await supabase.auth.signOut();
          setErrorMessage(
            "This account is not authorized for the Admin Console. Please use an administrator account or sign in via Client login.",
          );
          return;
        }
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
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(defaultNext)}`,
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
          {isAdminMode
            ? "Sign in to the admin console"
            : "Sign in to your client account"}
        </h2>
        <p className="mt-1 text-sm text-white/70">
          {isAdminMode
            ? "Restricted to authorized BRAVE SKY administrators and advisers."
            : "Access your application progress, document checklist, and adviser updates."}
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
          {isAdminMode ? "Administrator email" : "Email address"}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={isAdminMode ? "admin@bravesky.com" : "you@example.com"}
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
            {isAdminMode ? "Verifying admin access..." : "Signing in..."}
          </>
        ) : isAdminMode ? (
          <>
            <ShieldCheck className="h-4 w-4" />
            Sign in as administrator
          </>
        ) : (
          <>
            <LogIn className="h-4 w-4" />
            Sign in to client portal
          </>
        )}
      </button>

      <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm text-white/75">
        {isAdminMode ? (
          <>
            <span>Looking for the client portal?</span>
            <Link
              href="/clients/login"
              className="font-semibold text-[#cbe86b] hover:text-white underline underline-offset-4"
            >
              Go to client login
            </Link>
          </>
        ) : (
          <>
            <span>New to BRAVE SKY?</span>
            <div className="flex items-center gap-4">
              <Link
                href="/clients/signup"
                className="font-semibold text-[#cbe86b] hover:text-white underline underline-offset-4"
              >
                Create a client account
              </Link>
              <Link
                href="/admin/login"
                className="text-xs text-white/65 hover:text-white underline underline-offset-4"
              >
                Admin login
              </Link>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
