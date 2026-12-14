import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Client Account — BRAVE SKY",
  description:
    "Register for a BRAVE SKY client portal account for study abroad, visa guidance, and work permit preparation.",
};

export default function ClientSignupPage() {
  return (
    <AuthShell
      eyebrow="GET STARTED"
      title="Let’s make your plan feel possible."
      subtitle="Create your BRAVE SKY client account to organize your documents and keep every milestone clear."
    >
      <SignupForm />
    </AuthShell>
  );
}
