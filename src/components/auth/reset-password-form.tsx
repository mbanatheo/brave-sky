"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PasswordField } from "@/components/auth/password-field";

/**
 * Form allowing a client arriving from a recovery link to set a new password.
 */
export function ResetPasswordForm() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setUpdated(true);
      setTimeout(() => {
        router.push("/clients/portal");
        router.refresh();
      }, 1200);
    } catch {
      setErrorMessage("Unable to update your password. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (updated) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-[#cbe86b]/35 bg-[#153628] p-4">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
          <div>
            <h2 className="text-lg font-semibold text-white">
              Password updated
            </h2>
            <p className="text-sm text-white/80">
              Redirecting you to your client portal...
            </p>
          </div>
        </div>
        <Link
          href="/clients/portal"
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b]"
        >
          Go to client portal
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h2 className="text-xl font-semibold text-white">
          Choose a new password
        </h2>
        <p className="mt-1 text-sm text-white/70">
          Set a strong password for your BRAVE SKY client portal.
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

      <PasswordField
        id="new-password"
        name="password"
        label="New password"
        value={password}
        onChange={setPassword}
        placeholder="At least 6 characters"
        autoComplete="new-password"
      />

      <PasswordField
        id="confirm-new-password"
        name="confirmPassword"
        label="Confirm new password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        placeholder="Repeat your new password"
        autoComplete="new-password"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/60 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Updating password...
          </>
        ) : (
          <>
            <KeyRound className="h-4 w-4" />
            Save new password
          </>
        )}
      </button>
    </form>
  );
}
