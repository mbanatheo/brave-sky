import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Admin Login — BRAVE SKY",
  description:
    "Authorized administrator sign-in for the BRAVE SKY study and career guidance console.",
};

export default function AdminLoginPage() {
  return (
    <AuthShell
      eyebrow="ADMINISTRATION"
      title="BRAVE SKY Admin Console."
      subtitle="Sign in with an authorized administrator account to review client applications, document readiness, and adviser operations."
      headerAction={
        <Link
          href="/clients/login"
          className="inline-flex items-center rounded-lg border border-[#153628]/20 bg-white px-3.5 py-2 text-sm font-medium text-[#153628] transition hover:bg-[#edf2e6]"
        >
          Client login
        </Link>
      }
      asideExtra={
        <>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
            <p>
              Server-verified access: only Supabase accounts with{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#cbe86b]">
                app_metadata.role = &quot;admin&quot;
              </code>{" "}
              or listed in server-side{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#cbe86b]">
                ADMIN_EMAILS
              </code>{" "}
              can access the admin console.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
            <p>
              Standard client accounts cannot sign into{" "}
              <span className="text-white font-medium">/admin/portal</span>.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <KeyRound className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
            <p>
              Lost access? Use{" "}
              <Link
                href="/clients/forgot-password"
                className="text-[#cbe86b] underline underline-offset-4 hover:text-white"
              >
                password recovery
              </Link>{" "}
              with your administrator email.
            </p>
          </div>
        </>
      }
    >
      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-white/70">
            Loading admin login...
          </div>
        }
      >
        <LoginForm mode="admin" />
      </Suspense>
    </AuthShell>
  );
}
