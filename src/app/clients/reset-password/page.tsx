import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password — BRAVE SKY",
  description: "Set a new password for your BRAVE SKY client portal.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="SECURITY UPDATE"
      title="Set a new password."
      subtitle="Choose a new password below to regain full access to your BRAVE SKY client workspace."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
