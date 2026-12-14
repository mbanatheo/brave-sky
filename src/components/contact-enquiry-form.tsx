"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Send, ShieldCheck } from "lucide-react";

const COUNTRIES = [
  "Kenya",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Burundi",
  "South Sudan",
  "Ethiopia",
  "Other",
];

const AREAS = [
  "Studying abroad",
  "Career guidance",
  "Admissions support",
  "Visa application guidance",
  "Work permit guidance",
  "Air ticketing",
  "Still exploring",
];

/**
 * WhatsApp enquiry form for the landing page #contact section.
 */
export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "Hello BRAVE SKY,",
      name ? `Name: ${name}` : null,
      email ? `Email: ${email}` : null,
      country ? `Country: ${country}` : null,
      area ? `Interest: ${area}` : null,
      notes ? `Details: ${notes}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/250788444437?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="bg-[#153628] text-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe86b]">
            <span className="h-px w-8 bg-[#cbe86b]" />
            <span>YOUR NEXT STEP</span>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Let’s make your plan feel possible.
          </h2>
          <p className="text-base leading-relaxed text-white/80">
            Tell us a little about what you’re looking for. Start with a
            conversation—no pressure to have it all figured out.
          </p>

          <div className="space-y-4 pt-2 text-sm text-white/85">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#cbe86b] mt-0.5" />
              <p>
                Prefer to contact us directly? Call{" "}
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
              <a
                href="https://maps.google.com/?q=Gilugali+House,+opposite+Amahoro+Stadium,+Remera,+Gasabo,+Kigali,+Rwanda"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#cbe86b] transition"
              >
                Gilugali House, opposite Amahoro Stadium, Remera, Gasabo, Kigali
                City, Rwanda
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/15 bg-[#1b4131]/90 p-6 sm:p-8 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-sm font-medium text-white/90">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amina"
                  className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#cbe86b] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-sm font-medium text-white/90">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#cbe86b] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-country" className="block text-sm font-medium text-white/90">
                  Where are you based?
                </label>
                <select
                  id="contact-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white focus:border-[#cbe86b] focus:outline-none"
                >
                  <option value="" disabled>
                    Select your country
                  </option>
                  {COUNTRIES.map((item) => (
                    <option key={item} value={item} className="bg-[#153628]">
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-area" className="block text-sm font-medium text-white/90">
                  What are you interested in?
                </label>
                <select
                  id="contact-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white focus:border-[#cbe86b] focus:outline-none"
                >
                  <option value="" disabled>
                    Choose an area
                  </option>
                  {AREAS.map((item) => (
                    <option key={item} value={item} className="bg-[#153628]">
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-notes" className="block text-sm font-medium text-white/90">
                Anything else you’d like us to know?
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us a little about your plans (optional)"
                className="w-full rounded-lg border border-white/20 bg-[#274b3c] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#cbe86b] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#cbe86b] px-6 py-3 text-sm font-semibold text-[#13251d] transition hover:bg-[#bce04b]"
            >
              Send an enquiry
              <Send className="h-4 w-4" />
            </button>

            <p className="text-xs text-white/65">
              Submitting opens WhatsApp with your enquiry. Review the message
              and tap Send to contact us.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
