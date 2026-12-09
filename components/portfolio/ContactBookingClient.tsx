"use client";

import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const PKT_SLOTS = ["10:00", "11:30", "14:00", "16:00", "19:00", "21:00"];

function getNextBusinessDays(count = 6) {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) {
      days.push(new Date(d));
    }
  }
  return days;
}

function formatLocalEquivalent(day: Date, pktTime: string): string {
  try {
    const [hh, mm] = pktTime.split(":").map(Number);
    // PKT is UTC+5
    const utcMs = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), hh - 5, mm);
    return new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date(utcMs));
  } catch {
    return `${pktTime} PKT`;
  }
}

export function ContactBookingClient() {
  const days = useMemo(() => getNextBusinessDays(6), []);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string>(PKT_SLOTS[1]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Custom Web Platform & Portal");
  const [budget, setBudget] = useState("$1,000 – $5,000");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot spam trap
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const chosenDay = days[selectedDayIdx];
  const chosenDayLabel = chosenDay
    ? chosenDay.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : "";
  const localTimePreview = chosenDay ? formatLocalEquivalent(chosenDay, selectedSlot) : "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ ok: false, msg: "Please fill in your name, email, and project details." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          budget,
          preferredSlot: `${chosenDayLabel} at ${selectedSlot} PKT (${localTimePreview})`,
          message: message.trim(),
          website, // Honeypot
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus({ ok: false, msg: data.error || "Could not send message. Please email directly." });
      } else {
        setStatus({
          ok: true,
          msg:
            data.message ||
            "Request received! Muhammad Qasim will reply within one working day.",
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        ok: false,
        msg: `Network error. Please email ${PROFILE.email} or message on WhatsApp directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Direct Channels + Interactive Timezone Call Slot Picker */}
      <div className="lg:col-span-5 space-y-6">
        <div className="glass rounded-2xl p-6 space-y-5" data-r="">
          <div className="flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] text-[var(--cyan)]">
            <Calendar className="w-4 h-4" />
            Step 1 · Optional 30-Min Discovery Call
          </div>
          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
            Pick a day &amp; time slot to attach to your inquiry. Times are displayed in Pakistan
            Time (PKT, UTC+5) with your local equivalent shown automatically.
          </p>

          {/* Days */}
          <div className="grid grid-cols-3 gap-2">
            {days.map((d, idx) => {
              const isSelected = idx === selectedDayIdx;
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "bg-[#4F46E5] border-[#4F46E5] text-white"
                      : "bg-[var(--surface)] border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)]"
                  }`}
                >
                  <span className="block font-tech text-[10px] uppercase opacity-80">
                    {d.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span className="block text-sm font-bold">
                    {d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Time Slots */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PKT_SLOTS.map((slot) => {
              const isSelected = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`px-3 py-2 rounded-xl border font-tech text-xs transition-all ${
                    isSelected
                      ? "bg-[#1FB5FF]/20 border-[#1FB5FF] text-[var(--ink)] font-bold"
                      : "bg-[var(--surface)] border-[var(--outline)] text-[var(--ink-muted)] hover:border-[var(--primary)]"
                  }`}
                >
                  {slot} PKT
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[var(--surface)] border border-[var(--outline)] p-3.5 flex items-center gap-3 text-xs">
            <Clock className="w-4 h-4 text-[#10B981] shrink-0" />
            <div>
              <p className="font-bold text-[var(--ink)]">
                Selected: {chosenDayLabel} · {selectedSlot} PKT
              </p>
              <p className="font-tech text-[11px] text-[var(--ink-muted)]">
                Your local time: {localTimePreview}
              </p>
            </div>
          </div>
        </div>

        {/* Direct Contact Channels */}
        <div className="surface-card rounded-2xl p-6 space-y-4" data-r="">
          <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
            Direct Channels
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#4F46E5]/15 text-[var(--primary)] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <p className="font-tech text-[10px] uppercase text-[var(--ink-muted)]">Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-semibold text-[var(--ink)] hover:text-[var(--primary)]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="font-tech text-[10px] uppercase text-[var(--ink-muted)]">
                  Call / WhatsApp
                </p>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--ink)] hover:text-[#10B981]"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#1FB5FF]/15 text-[var(--cyan)] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="font-tech text-[10px] uppercase text-[var(--ink-muted)]">
                  Location &amp; Hours
                </p>
                <p className="font-semibold text-[var(--ink)]">
                  {PROFILE.location} · Mon–Fri
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Column: Smart Project Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        data-r=""
        className="lg:col-span-7 glass rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--outline)]">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              Send Project Details
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              A clear written scope, timeline, and estimate within 1 working day.
            </p>
          </div>
          <span className="font-tech text-[11px] px-3 py-1 rounded-full bg-[#10B981]/15 text-[#10B981]">
            Replies &lt; 24h
          </span>
        </div>

        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="c-name" className="font-tech text-xs text-[var(--ink-muted)]">
              Your Name *
            </label>
            <input
              id="c-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
              className="w-full rounded-xl border border-[var(--outline)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--primary)]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="c-email" className="font-tech text-xs text-[var(--ink-muted)]">
              Email Address *
            </label>
            <input
              id="c-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-[var(--outline)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="c-service" className="font-tech text-xs text-[var(--ink-muted)]">
              Project Type
            </label>
            <select
              id="c-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-[var(--outline)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--primary)]"
            >
              <option>Custom Web Platform &amp; Portal</option>
              <option>Payments &amp; E-Commerce Storefront</option>
              <option>Real-Time Booking &amp; AI Solution</option>
              <option>Website Redesign &amp; Search Growth</option>
              <option>Remote Full-Time / Partner Role</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="c-budget" className="font-tech text-xs text-[var(--ink-muted)]">
              Estimated Budget / Scope
            </label>
            <select
              id="c-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-[var(--outline)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--primary)]"
            >
              <option>Under $1,000</option>
              <option>$1,000 – $5,000</option>
              <option>$5,000 – $15,000</option>
              <option>Full-Time / Retainer Role</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="c-msg" className="font-tech text-xs text-[var(--ink-muted)]">
              What are you building? *
            </label>
            <span className="font-tech text-[11px] text-[var(--ink-muted)]">
              {message.length} / 800
            </span>
          </div>
          <textarea
            id="c-msg"
            rows={5}
            maxLength={800}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your goals, tech requirements, or role details…"
            className="w-full rounded-xl border border-[var(--outline)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--primary)] resize-y"
          />
        </div>

        {status && (
          <div
            role="status"
            className={`rounded-xl p-4 text-xs flex items-start gap-2.5 border ${
              status.ok
                ? "bg-[#10B981]/12 border-[#10B981]/40 text-[#10B981]"
                : "bg-rose-500/12 border-rose-500/40 text-rose-400"
            }`}
          >
            {status.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{status.msg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-sm font-bold transition-all shadow-[0_0_30px_rgba(79,70,229,0.4)]"
        >
          <span>{submitting ? "Sending…" : "Send Inquiry & Request Slot"}</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
