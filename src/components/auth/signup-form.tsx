"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PasswordField } from "@/components/auth/password-field";

const COUNTRIES = [
  "Rwanda",
  "Kenya",
  "Uganda",
  "Tanzania",
  "Burundi",
  "South Sudan",
  "Ethiopia",
  "Other",
];

const SERVICE_AREAS = [
  "Studying abroad",
  "Career guidance",
  "Admissions support",
  "Visa application guidance",
  "Work permit guidance",
  "Air ticketing",
  "Still exploring",
];

/**
 * Client registration form creating a Supabase Auth account with profile metadata.
 */
export function SignupForm() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Rwanda");
  const [interest, setInterest] = useState("Studying abroad");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setErrorMessage("Please enter your full name and email address.");
      return;
    }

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
      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/clients/portal`,
          data: {
            full_name: trimmedName,
            country,
            service_interest: interest,
          },
        },
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.session) {
        router.push("/clients/portal");
        router.refresh();
        return;
      }

      setConfirmationEmail(trimmedEmail);
    } catch {
      setErrorMessage(
        "Unable to create your account right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmationEmail) {
    return (
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-[#cbe86b]/35 bg-[#153628] p-4">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-white">
              Check your email to confirm your account
            </h2>
            <p className="text-sm text-white/80">
              We sent a confirmation link to{" "}
              <span className="font-semibold text-white">
                {confirmationEmail}
              </span>
              . Open the link in your inbox to activate your BRAVE SKY client
              portal.
            </p>
          </div>
        </div>

        <Link
          href="/clients/login"
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#cbe86b] px-5 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b]"
        >
          Return to client login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <h2 className="text-xl font-semibold text-white">
          Create your client account
        </h2>
        <p className="mt-1 text-sm text-white/70">
          Set up your login to track documents, milestones, and guidance steps.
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="full_name"
            className="block text-sm font-medium text-white/90"
          >
            Your name
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Amina Uwimana"
            autoComplete="name"
            required
            className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#cbe86b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/30"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="signup-email"
            className="block text-sm font-medium text-white/90"
          >
            Email address
          </label>
          <input
            id="signup-email"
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
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="country"
            className="block text-sm font-medium text-white/90"
          >
            Where are you based?
          </label>
          <select
            id="country"
            name="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white focus:border-[#cbe86b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/30"
          >
            {COUNTRIES.map((item) => (
              <option key={item} value={item} className="bg-[#153628]">
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="interest"
            className="block text-sm font-medium text-white/90"
          >
            What are you interested in?
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white focus:border-[#cbe86b] focus:outline-none focus:ring-2 focus:ring-[#cbe86b]/30"
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area} value={area} className="bg-[#153628]">
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />
        <PasswordField
          id="confirm-password"
          name="confirmPassword"
          label="Confirm password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Repeat your password"
          autoComplete="new-password"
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
            Creating account...
          </>
        ) : (
          <>
            <UserPlus className="h-4 w-4" />
            Create client account
          </>
        )}
      </button>

      <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm text-white/75">
        <span>Already have an account?</span>
        <Link
          href="/clients/login"
          className="font-semibold text-[#cbe86b] hover:text-white underline underline-offset-4"
        >
          Sign in instead
        </Link>
      </div>
    </form>
  );
}
