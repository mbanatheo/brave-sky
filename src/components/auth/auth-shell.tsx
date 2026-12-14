import Link from "next/link";
import { ArrowLeft, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  headerAction?: ReactNode;
  asideExtra?: ReactNode;
  children: ReactNode;
}

/**
 * Shared two-column BRAVE SKY layout for client and admin authentication screens.
 */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  headerAction,
  asideExtra,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#153628] text-white">
      <header className="bg-[#f5f7f2] text-[#13251d] border-b border-black/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <BrandLogo href="/" variant="dark" />
          <div className="flex items-center gap-3">
            {headerAction}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#153628]/20 bg-white px-3.5 py-2 text-sm font-medium text-[#153628] transition hover:bg-[#edf2e6]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe86b]">
              <span className="h-px w-8 bg-[#cbe86b]" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {title}
            </h1>

            <p className="text-base leading-relaxed text-white/80">{subtitle}</p>

            <div className="space-y-4 pt-4 border-t border-white/15 text-sm text-white/80">
              {asideExtra ?? (
                <>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
                    <p>
                      Need direct assistance? Call{" "}
                      <a
                        href="tel:+250788444437"
                        className="text-[#cbe86b] underline underline-offset-4 hover:text-white"
                      >
                        +250 788 444 437
                      </a>{" "}
                      or{" "}
                      <a
                        href="https://wa.me/250788444437"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#cbe86b] underline underline-offset-4 hover:text-white"
                      >
                        chat on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
                    <p>
                      Gilugali House, opposite Amahoro Stadium, Remera, Gasabo,
                      Kigali City, Rwanda
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
                    <p>
                      Personal guidance for study, admissions, visas, and work
                      permits.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-[#1b4131]/90 p-6 shadow-2xl sm:p-8">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
