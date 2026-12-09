import type { Metadata } from "next";
import { ContactBookingClient } from "@/components/portfolio/ContactBookingClient";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact & Book a Call",
  description: `Book a 30-minute discovery call or send project details to ${PROFILE.name} (${PROFILE.email}). Replies within one working day.`,
};

export default function ContactPage() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12">
      <header className="space-y-3 max-w-2xl">
        <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
          Contact &amp; Booking
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)]">
          Let&apos;s build something that{" "}
          <span className="text-gradient-brand">lasts.</span>
        </h1>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">
          Pick a 30-minute discovery slot in your local time zone or send your project requirements.
          Every inquiry gets a clear, personal reply within one working day.
        </p>
      </header>

      <ContactBookingClient />
    </div>
  );
}
