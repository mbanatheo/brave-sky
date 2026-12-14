import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Client Login — BRAVE SKY",
  description:
    "Sign in to your BRAVE SKY client portal to track your study abroad, admissions, visa, and work permit milestones.",
};

export default function ClientLoginPage() {
  return (
    <AuthShell
      eyebrow="CLIENT PORTAL"
      title="Welcome back to your next chapter."
      subtitle="Sign in with your email and password to view your preparation checklist, service plan, and adviser updates."
    >
      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-white/70">
            Loading client login...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
