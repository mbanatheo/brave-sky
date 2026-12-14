import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password — BRAVE SKY",
  description: "Request a password reset link for your BRAVE SKY client portal.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="ACCOUNT RECOVERY"
      title="Recover access to your portal."
      subtitle="We will send a secure link to your registered email so you can set a new password and continue."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
