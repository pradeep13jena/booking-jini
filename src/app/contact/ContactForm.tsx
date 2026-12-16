"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LuCircleCheck, LuX } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { FORM_FIELDS, type ContactForm as ContactFormValues } from "./data";
import { Recaptcha, type RecaptchaHandle } from "./Recaptcha";
import { sendLead } from "./send";

const EMPTY: ContactFormValues = { fullName: "", email: "", phone: "", propertyName: "", propertyLocation: "" };
const SUCCESS_VISIBLE_MS = 4000;

const FIELD =
  "w-full rounded-lg border border-black/5 bg-[#F7F7F7] px-3.5 py-3 text-base text-[#1E0D01] lg:text-sm transition-colors duration-200 placeholder:text-[#1E0D01]/40 focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10";

export function ContactForm() {
  const baseId = useId();
  const [values, setValues] = useState<ContactFormValues>(EMPTY);
  const [token, setToken] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const recaptchaRef = useRef<RecaptchaHandle>(null);

  const update = (name: keyof ContactFormValues, value: string) => setValues((prev) => ({ ...prev, [name]: value }));

  // Success popup hides itself after a few seconds
  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), SUCCESS_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Please confirm you're not a robot.");
      return;
    }

    setSending(true);
    try {
      const trimmed = Object.fromEntries(
        Object.entries(values).map(([key, value]) => [key, value.trim()])
      ) as ContactFormValues;
      await sendLead({ ...trimmed, recaptcha: token, website: honeypot });
      setValues(EMPTY);
      setShowSuccess(true);
    } catch (err) {
      console.error("Contact form failed to send", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      // Tokens are single-use: always get a fresh tick for the next attempt
      recaptchaRef.current?.reset();
      setSending(false);
    }
  };

  return (
    <>
      <form id="contact-form" onSubmit={onSubmit} className="flex h-full scroll-mt-28 flex-col rounded-2xl bg-white p-5 sm:p-6 md:p-7">
        <h2 className="font-heading text-2xl font-medium text-[#1E0D01] md:text-3xl">Send us a message</h2>
        <p className="mt-2 text-sm text-[#1E0D01]/60">Fill out the form to reach out.</p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {FORM_FIELDS.map((field) => {
            const id = `${baseId}-${field.name}`;
            return (
              <div key={field.name} className={cn("flex flex-col gap-2", field.wide && "sm:col-span-2")}>
                <label htmlFor={id} className="text-sm font-semibold text-[#1E0D01]">
                  {field.label}
                </label>
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  value={values[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                  className={FIELD}
                />
              </div>
            );
          })}
        </div>

        {/* Honeypot: off-screen and skipped by keyboard/screen readers; only bots fill it */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${baseId}-website`}>Website</label>
          <input
            id={`${baseId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="mt-6">
          <Recaptcha ref={recaptchaRef} onChange={setToken} />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="mt-6 w-full rounded-lg bg-linear-to-b from-[#FF8A2A] to-[#F26A0C] py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(249,115,22,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(249,115,22,0.4)] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send Message"}
        </button>

        <p role="alert" className="mt-3 min-h-5 text-center text-sm text-red-600">
          {error}
        </p>
      </form>

      {showSuccess && (
        <div
          role="status"
          className="fixed inset-x-4 top-24 z-60 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_20px_50px_rgba(30,13,1,0.18)] ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2"
        >
          <LuCircleCheck aria-hidden className="size-6 shrink-0 text-green-600" />
          <p className="flex-1 text-sm font-semibold text-[#1E0D01]">Message sent successfully</p>
          <button
            type="button"
            onClick={() => setShowSuccess(false)}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full text-[#1E0D01]/50 transition-colors hover:bg-black/5 hover:text-[#1E0D01]"
          >
            <LuX className="size-4" />
          </button>
        </div>
      )}
    </>
  );
}
