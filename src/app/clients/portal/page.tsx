import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPin,
  MessageCircle,
  UserCheck,
} from "lucide-react";
import { requireUser } from "@/lib/auth";
import { BrandLogo } from "@/components/brand-logo";
import { SignOutButton } from "@/components/auth/sign-out-button";

export const metadata: Metadata = {
  title: "Client Portal — BRAVE SKY",
  description:
    "Your BRAVE SKY client workspace for documents, milestones, and adviser contact.",
};

const DOCUMENT_CHECKLIST = [
  "Passport",
  "Passport photos",
  "Diploma or certificates",
  "Criminal record certificate",
  "Medical test results",
  "CV or résumé",
  "Work permit deposit",
];

const JOURNEY_STEPS = [
  { number: "01", title: "Share your goals", status: "Completed" },
  { number: "02", title: "Understand your options", status: "In progress" },
  { number: "03", title: "Build your application", status: "Upcoming" },
  { number: "04", title: "Take your next step", status: "Upcoming" },
];

async function PortalContent() {
  const user = await requireUser();

  const fullName =
    (typeof user.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name.trim()) ||
    user.email?.split("@")[0] ||
    "Client";
  const country =
    typeof user.user_metadata?.country === "string"
      ? user.user_metadata.country
      : "East Africa";
  const serviceInterest =
    typeof user.user_metadata?.service_interest === "string"
      ? user.user_metadata.service_interest
      : "Study & career guidance";

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#153628] p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe86b]">
              CLIENT PORTAL · ACTIVE SESSION
            </p>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              Welcome, {fullName}
            </h1>
            <p className="text-sm text-white/80">
              Signed in as <span className="font-medium text-white">{user.email}</span>{" "}
              · Based in <span className="font-medium text-white">{country}</span>
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#1d4434] px-4 py-3 text-sm">
            <div className="text-xs uppercase tracking-wider text-[#cbe86b]">
              Selected focus
            </div>
            <div className="mt-0.5 font-semibold text-white">
              {serviceInterest}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl border border-[#13251d]/12 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 text-[#153628]">
            <FileCheck2 className="h-5 w-5" />
            <h2 className="text-lg font-semibold">
              Document Preparation Checklist
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#52665c]">
            Keep these core items ready for your admissions, visa, or work
            permit review. Requirements vary by destination.
          </p>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {DOCUMENT_CHECKLIST.map((doc) => (
              <li
                key={doc}
                className="flex items-center gap-2.5 rounded-xl border border-[#13251d]/10 bg-[#f5f7f2] px-3.5 py-2.5 text-sm font-medium text-[#13251d]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2c6b5a]" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-[#13251d]/12 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 text-[#153628]">
            <Compass className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Your 4-Step Journey</h2>
          </div>

          <ol className="space-y-3">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#13251d]/10 px-3.5 py-2.5 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#2c6b5a]">
                    {step.number}
                  </span>
                  <span className="font-medium text-[#13251d]">
                    {step.title}
                  </span>
                </div>
                <span className="rounded-full bg-[#edf2e6] px-2.5 py-0.5 text-xs font-medium text-[#153628]">
                  {step.status}
                </span>
              </li>
            ))}
          </ol>

          <div className="rounded-xl bg-[#153628] p-4 text-white space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#cbe86b]">
              <UserCheck className="h-4 w-4" />
              <span>Need an adviser check-in?</span>
            </div>
            <p className="text-xs leading-relaxed text-white/80">
              Message our Kigali team directly on WhatsApp or visit Gilugali
              House, opposite Amahoro Stadium, Remera, Gasabo.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://wa.me/250788444437"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#cbe86b] px-3.5 py-2 text-xs font-semibold text-[#13251d] hover:bg-[#bce04b]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Gilugali+House,+opposite+Amahoro+Stadium,+Remera,+Gasabo,+Kigali,+Rwanda"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
              >
                <MapPin className="h-3.5 w-3.5" />
                View office map
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ClientPortalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7f2] text-[#13251d]">
      <header className="border-b border-[#13251d]/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <BrandLogo href="/" variant="dark" />
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex rounded-lg px-3 py-2 text-sm font-medium text-[#52665c] hover:text-[#13251d]"
            >
              Contact us
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#13251d]/10 bg-white p-8 text-sm text-[#52665c]">
              Loading your BRAVE SKY client portal...
            </div>
          }
        >
          <PortalContent />
        </Suspense>
      </main>
    </div>
  );
}
