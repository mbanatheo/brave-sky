import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, GraduationCap } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { BrandLogo } from "@/components/brand-logo";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";

const SERVICES = [
  "Study abroad guidance",
  "Career direction",
  "Admissions support",
  "Visa application guidance",
  "Next-step planning",
  "Destination exploration",
  "Air ticketing assistance",
];

const DESTINATIONS = ["United Kingdom", "Canada", "Australia", "Europe & beyond"];

async function HeaderAuthLink() {
  const user = await getCurrentUser();

  if (user) {
    return (
      <Link
        href="/clients/portal"
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#153628] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1d4434]"
      >
        Client portal
      </Link>
    );
  }

  return (
    <Link
      href="/clients/login"
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#153628]/20 bg-white px-4 py-2 text-sm font-semibold text-[#153628] transition hover:bg-[#edf2e6]"
    >
      Client login
    </Link>
  );
}

export default function HomePage() {
  return (
    <div id="home" className="min-h-screen flex flex-col bg-[#f5f7f2] text-[#13251d]">
      <div className="bg-[#153628] text-white/85 text-xs py-2 px-4 text-center">
        Your next chapter is closer than you think. · Study and career guidance
        for East Africa.
      </div>

      <header className="sticky top-0 z-20 border-b border-[#13251d]/10 bg-[#f5f7f2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <BrandLogo href="#home" variant="dark" />
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#52665c]">
            <a href="#services" className="hover:text-[#13251d]">
              Services
            </a>
            <a href="#destinations" className="hover:text-[#13251d]">
              Destinations
            </a>
            <a href="#contact" className="hover:text-[#13251d]">
              Contact
            </a>
          </nav>
          <Suspense
            fallback={
              <Link
                href="/clients/login"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#153628]/20 bg-white px-4 py-2 text-sm font-semibold text-[#153628]"
              >
                Client login
              </Link>
            }
          >
            <HeaderAuthLink />
          </Suspense>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2c6b5a]">
              A WORLD OF POSSIBILITY
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-[#153628] sm:text-6xl">
              Your next chapter starts beyond.
            </h1>
            <p className="text-lg leading-relaxed text-[#52665c]">
              Personalised study abroad, admissions, visa, and work permit
              guidance across East Africa—with an active client portal to keep
              every step clear.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/clients/login"
                className="inline-flex items-center gap-2 rounded-lg bg-[#153628] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4434]"
              >
                Client login
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/clients/signup"
                className="inline-flex items-center gap-2 rounded-lg border border-[#153628]/25 bg-white px-5 py-3 text-sm font-semibold text-[#153628] transition hover:bg-[#edf2e6]"
              >
                Create client account
              </Link>
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-[#13251d]/10 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2c6b5a]">
                HOW WE CAN HELP
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#153628]">
                Big ambitions. Practical support.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-xl border border-[#13251d]/10 bg-[#f5f7f2] p-4"
                >
                  <GraduationCap className="h-5 w-5 shrink-0 text-[#153628]" />
                  <span className="text-sm font-semibold text-[#13251d]">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="destinations" className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2c6b5a]">
                WHERE COULD YOU GO?
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#153628]">
                Explore a world of options.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DESTINATIONS.map((place) => (
                <div
                  key={place}
                  className="rounded-xl border border-[#13251d]/10 bg-white p-5 space-y-2"
                >
                  <Globe2 className="h-5 w-5 text-[#2c6b5a]" />
                  <h3 className="font-semibold text-[#13251d]">{place}</h3>
                  <p className="text-xs text-[#52665c]">
                    Guided admissions, visa preparation, and document review.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactEnquiryForm />
      </main>

      <footer className="border-t border-white/10 bg-[#0f281d] py-8 text-xs text-white/65">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#cbe86b]" />
            <span>© 2026 BRAVE SKY. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/clients/login"
              className="hover:text-white underline underline-offset-4"
            >
              Client login
            </Link>
            <Link
              href="/admin/login"
              className="hover:text-white underline underline-offset-4"
            >
              Admin login
            </Link>
            <span>
              Admissions and visa decisions are made by the relevant
              institutions and authorities.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
