"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/data/services";
import { SITE_INFO } from "@/data/site";
import {
  ArrowUpRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/Icons";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

interface BookingFormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}

const INITIAL_FORM: BookingFormState = {
  name: "",
  phone: "",
  service: SERVICES[0].name,
  date: "",
  time: "",
};

function FloatingTextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  inputMode,
  alwaysFloat = false,
  min,
}: {
  id: string;
  label: string;
  type?: "text" | "tel" | "date" | "time";
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "text" | "tel";
  alwaysFloat?: boolean;
  min?: string;
}) {
  const [focused, setFocused] = useState(false);
  const isFloating = alwaysFloat || focused || value.trim().length > 0;

  return (
    <div className="group relative border-b border-brand-cream/28 pt-6 pb-2.5">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 origin-left font-sans transition-all duration-250 ease-out ${
          isFloating
            ? "top-1 text-[11px] font-semibold tracking-[0.16em] text-brand-champagne uppercase"
            : "top-6 text-sm text-brand-cream/65"
        }`}
      >
        {label}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        min={min}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        style={
          type === "date" || type === "time"
            ? { colorScheme: "dark" }
            : undefined
        }
        className="w-full bg-transparent font-sans text-base text-brand-white outline-none placeholder:text-transparent"
      />

      {/* Red animated focus underline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-full origin-left scale-x-0 bg-brand-red transition-transform duration-350 ease-out group-focus-within:scale-x-100"
      />
    </div>
  );
}

export function Booking() {
  const prefersReduced = useReducedMotion() ?? false;
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const todayIso = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      setError("Please enter your name so we know who to reserve for.");
      return;
    }

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    if (!form.service || !form.date || !form.time) {
      setError("Please pick a service, preferred date, and time.");
      return;
    }

    setError(null);

    const messageLines = [
      "Hi Cabillo, I'd like to book an appointment:",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
    ];

    const whatsappUrl = `https://wa.me/${
      SITE_INFO.whatsappPhone
    }?text=${encodeURIComponent(messageLines.join("\n"))}`;

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setForm(INITIAL_FORM);
    setError(null);
  };

  return (
    <section
      id="contact"
      className="section-maroon relative overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Huge Headline & Local Details */}
          <div className="lg:col-span-5">
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-champagne uppercase"
            >
              Book a Chair · Gorakshan Road
            </motion.p>

            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.68, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2.25rem,6vw,5.25rem)] leading-[0.94] text-brand-white"
            >
              Your chair{" "}
              <span className="cabillo-serif-accent font-normal text-brand-champagne">
                is waiting.
              </span>
            </motion.h2>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: CABILLO_EASE,
              }}
              className="mt-4 max-w-md font-sans text-[0.95rem] leading-relaxed text-brand-cream/85 sm:mt-6 sm:text-base"
            >
              Send your preferred slot straight to our desk on WhatsApp. No
              booking fee — we confirm quickly so you never sit around waiting.
            </motion.p>

            <motion.ul
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{
                duration: 0.6,
                delay: 0.18,
                ease: CABILLO_EASE,
              }}
              className="mt-5 space-y-2.5 border-t border-brand-cream/18 pt-4 font-sans text-sm text-brand-cream/85 sm:mt-8 sm:space-y-3.5 sm:pt-6"
            >
              <li className="flex items-center gap-3">
                <MapPinIcon className="h-4 w-4 shrink-0 text-brand-champagne" />
                <span>{SITE_INFO.addressShort}, Maharashtra</span>
              </li>
              <li className="flex items-center gap-3">
                <ClockIcon className="h-4 w-4 shrink-0 text-brand-champagne" />
                <span>{SITE_INFO.openingHoursDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-4 w-4 shrink-0 text-brand-champagne" />
                <span>
                  {SITE_INFO.displayPhone}
                  <span className="hidden sm:inline">
                    {" "}· WhatsApp confirmation before you leave home
                  </span>
                </span>
              </li>
            </motion.ul>
          </div>

          {/* Right Column: Booking Form / Animated Tick Confirmation */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.1, ease: CABILLO_EASE }}
            className="rounded-[18px] border border-brand-cream/18 bg-brand-ink/30 p-5 sm:p-9 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {submittedUrl ? (
                <motion.div
                  key="booking-confirmed"
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: CABILLO_EASE }}
                  className="flex flex-col items-start py-6 sm:py-8"
                >
                  {/* Animated Tick SVG */}
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    aria-hidden="true"
                    className="text-brand-champagne"
                  >
                    <motion.circle
                      cx="28"
                      cy="28"
                      r="25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      initial={
                        prefersReduced
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, ease: CABILLO_EASE }}
                    />
                    <motion.path
                      d="M18 28.5 24.5 35 38.5 21"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={
                        prefersReduced
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: prefersReduced ? 0 : 0.25,
                        ease: CABILLO_EASE,
                      }}
                    />
                  </svg>

                  <h3 className="cabillo-display mt-6 text-3xl text-brand-white sm:text-4xl">
                    Slot details ready.
                  </h3>
                  <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-brand-cream/85 sm:text-base">
                    We opened WhatsApp with your request for{" "}
                    <span className="font-semibold text-brand-white">
                      {form.service}
                    </span>{" "}
                    on{" "}
                    <span className="font-semibold text-brand-white">
                      {form.date}
                    </span>{" "}
                    at{" "}
                    <span className="font-semibold text-brand-white">
                      {form.time}
                    </span>
                    . Just hit send in WhatsApp to confirm.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 font-sans text-sm font-semibold text-brand-white transition-colors hover:bg-brand-white hover:text-brand-ink"
                    >
                      <span>Open WhatsApp again</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center rounded-full border border-brand-cream/35 px-5 py-3 font-sans text-sm font-medium text-brand-cream transition-colors hover:border-brand-white hover:text-brand-white"
                    >
                      Book another slot
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3 sm:space-y-6"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
                    <FloatingTextField
                      id="booking-name"
                      label="Your Name"
                      value={form.name}
                      autoComplete="name"
                      onChange={(name) => setForm((f) => ({ ...f, name }))}
                    />

                    <FloatingTextField
                      id="booking-phone"
                      label="Phone / WhatsApp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(phone) => setForm((f) => ({ ...f, phone }))}
                    />
                  </div>

                  {/* Service Dropdown */}
                  <div className="group relative border-b border-brand-cream/28 pt-6 pb-2.5">
                    <label
                      htmlFor="booking-service"
                      className="pointer-events-none absolute top-1 left-0 font-sans text-[11px] font-semibold tracking-[0.16em] text-brand-champagne uppercase"
                    >
                      Service
                    </label>

                    <select
                      id="booking-service"
                      name="service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, service: e.target.value }))
                      }
                      style={{ colorScheme: "dark" }}
                      className="w-full appearance-none bg-transparent pr-6 font-sans text-base text-brand-white outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option
                          key={service.id}
                          value={service.name}
                          className="bg-[var(--cabillo-espresso)] text-brand-white"
                        >
                          {service.name}
                        </option>
                      ))}
                    </select>

                    {/* Thin 1.5px chevron */}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-3 text-brand-cream/70"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-full origin-left scale-x-0 bg-brand-red transition-transform duration-350 ease-out group-focus-within:scale-x-100"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <FloatingTextField
                      id="booking-date"
                      label="Preferred Date"
                      type="date"
                      alwaysFloat
                      min={todayIso}
                      value={form.date}
                      onChange={(date) => setForm((f) => ({ ...f, date }))}
                    />

                    <FloatingTextField
                      id="booking-time"
                      label="Preferred Time"
                      type="time"
                      alwaysFloat
                      value={form.time}
                      onChange={(time) => setForm((f) => ({ ...f, time }))}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="font-sans text-xs font-medium tracking-[0.04em] text-brand-champagne"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-stretch justify-between gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4 sm:pt-3">
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-white px-7 py-3.5 sm:w-auto font-sans text-sm font-semibold tracking-[0.02em] text-brand-ink transition-colors duration-300 hover:bg-brand-red hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white"
                    >
                      <span>Confirm on WhatsApp</span>
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <span className="font-sans text-xs text-brand-cream/70">
                      Opens WhatsApp with your details filled in.
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
