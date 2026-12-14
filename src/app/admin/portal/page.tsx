import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ClipboardCheck,
  FileCheck2,
  Globe2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { requireAdminUser } from "@/lib/auth";
import { BrandLogo } from "@/components/brand-logo";
import { SignOutButton } from "@/components/auth/sign-out-button";

export const metadata: Metadata = {
  title: "Admin Console — BRAVE SKY",
  description:
    "BRAVE SKY administration portal for managing client applications, documents, and guidance workflows.",
};

const ADMIN_MODULES = [
  {
    icon: Users,
    title: "Client Intake & Profiles",
    summary:
      "Review registered client accounts, countries of origin, and study or work permit interests.",
    badge: "Active",
  },
  {
    icon: FileCheck2,
    title: "Document Verification Queue",
    summary:
      "Track passports, diplomas, criminal record certificates, medical results, and work permit deposits.",
    badge: "Checklist ready",
  },
  {
    icon: Globe2,
    title: "Admissions & Visa Pipelines",
    summary:
      "Coordinate pathways across United Kingdom, Canada, Australia, and Europe & beyond.",
    badge: "4 regions",
  },
  {
    icon: ClipboardCheck,
    title: "Adviser Follow-Ups",
    summary:
      "Manage WhatsApp enquiries (+250 788 444 437) and Kigali office appointments at Gilugali House.",
    badge: "Kigali HQ",
  },
];

async function AdminPortalContent() {
  const admin = await requireAdminUser();
  const displayName =
    (typeof admin.user_metadata?.full_name === "string" &&
      admin.user_metadata.full_name.trim()) ||
    admin.email?.split("@")[0] ||
    "Administrator";

  const roleSource =
    admin.app_metadata?.role === "admin" || admin.app_metadata?.is_admin === true
      ? "Supabase app_metadata"
      : "ADMIN_EMAILS allowlist";

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#153628] p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe86b]">
              <ShieldCheck className="h-4 w-4" />
              <span>ADMIN CONSOLE · VERIFIED</span>
            </div>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              Welcome, {displayName}
            </h1>
            <p className="text-sm text-white/80">
              Signed in as{" "}
              <span className="font-medium text-white">{admin.email}</span>
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#1d4434] px-4 py-3 text-sm">
            <div className="text-xs uppercase tracking-wider text-[#cbe86b]">
              Authorization source
            </div>
            <div className="mt-0.5 font-semibold text-white">{roleSource}</div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {ADMIN_MODULES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#13251d]/12 bg-white p-6 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf2e6] text-[#153628]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#edf2e6] px-2.5 py-1 text-xs font-semibold text-[#153628]">
                  {item.badge}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-[#13251d]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#52665c]">
                {item.summary}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default function AdminPortalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7f2] text-[#13251d]">
      <header className="border-b border-[#13251d]/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo href="/" variant="dark" />
            <span className="rounded-md bg-[#153628] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#cbe86b]">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/clients/portal"
              className="hidden sm:inline-flex rounded-lg px-3 py-2 text-sm font-medium text-[#52665c] hover:text-[#13251d]"
            >
              Client portal
            </Link>
            <SignOutButton redirectTo="/admin/login" />
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#13251d]/10 bg-white p-8 text-sm text-[#52665c]">
              Verifying administrator session...
            </div>
          }
        >
          <AdminPortalContent />
        </Suspense>
      </main>
    </div>
  );
}
