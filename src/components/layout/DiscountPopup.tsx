"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LuCircleCheck, LuX } from "react-icons/lu";

type DiscountForm = { fullName: string; hotelName: string; rooms: string; city: string; phone: string };

const EMPTY: DiscountForm = { fullName: "", hotelName: "", rooms: "", city: "", phone: "" };
const SUCCESS_VISIBLE_MS = 4000;

// Field names match what /api/discount-leads expects
const FIELDS: {
  name: keyof DiscountForm;
  placeholder: string;
  type: "text" | "tel" | "number";
  autoComplete?: string;
  inputMode?: "numeric" | "tel";
}[] = [
  { name: "fullName", placeholder: "Full Name", type: "text", autoComplete: "name" },
  { name: "hotelName", placeholder: "Hotel Name", type: "text", autoComplete: "organization" },
  { name: "rooms", placeholder: "Number of Rooms", type: "number", inputMode: "numeric" },
  { name: "city", placeholder: "Enter Your City", type: "text", autoComplete: "address-level2" },
  { name: "phone", placeholder: "Enter Your Phone Number", type: "tel", autoComplete: "tel", inputMode: "tel" },
];

// Same input look as the contact form
const FIELD =
  "w-full rounded-lg border border-black/5 bg-[#F7F7F7] px-3.5 py-3 text-base text-[#1E0D01] lg:text-sm transition-colors duration-200 placeholder:text-[#1E0D01]/40 focus:border-primary/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

// Vertical "Claim 30% discount" tab pinned to the right edge; opens a lead popup.
// Native <dialog> gives us the top layer, focus trapping, Esc-to-close and a backdrop.
export function DiscountPopup() {
  const baseId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState<DiscountForm>(EMPTY);
  const [eligible, setEligible] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const update = (name: keyof DiscountForm, value: string) => setValues((prev) => ({ ...prev, [name]: value }));

  const open = () => {
    setError("");
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  // Lock page scroll while the dialog is open
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const observer = new MutationObserver(() => {
      document.documentElement.style.overflow = dialog.open ? "hidden" : "";
    });
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => {
      observer.disconnect();
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), SUCCESS_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
      let response: Response;
      try {
        response = await fetch("/api/discount-leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...trimmed, eligible, website: honeypot, pageUrl: window.location.href }),
        });
      } catch {
        throw new Error("Network error. Check your connection and try again.");
      }
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }
      setValues(EMPTY);
      setEligible(true);
      close();
      setShowSuccess(true);
    } catch (err) {
      console.error("Discount popup failed to send", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* z-40: under the sticky navbar (z-50) so the mobile menu covers it */}
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="fixed top-1/2 right-0 z-40 -translate-y-1/2 rounded-l-xl bg-linear-to-b from-[#FF8A2A] to-[#F26A0C] px-2 py-4 font-heading text-xs font-bold tracking-wider text-white uppercase shadow-[0_10px_28px_rgba(249,115,22,0.35)] transition-[padding] duration-300 [writing-mode:vertical-rl] hover:pr-3 focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:outline-none md:px-2.5 md:py-5 md:text-sm"
      >
        Claim 30% Discount
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${baseId}-title`}
        // Clicking the backdrop (the dialog element itself) closes it
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 shadow-[0_30px_80px_rgba(30,13,1,0.25)] backdrop:bg-[#1E0D01]/50 backdrop:backdrop-blur-sm open:animate-in open:fade-in open:zoom-in-95"
      >
        <form onSubmit={onSubmit} className="relative flex flex-col p-5 sm:p-7">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full text-[#1E0D01]/50 transition-colors hover:bg-black/5 hover:text-[#1E0D01]"
          >
            <LuX className="size-5" />
          </button>

          <span className="mx-auto rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Limited time offer
          </span>
          <h2 id={`${baseId}-title`} className="mt-3 text-center font-heading text-2xl font-medium text-[#1E0D01] sm:text-3xl">
            Claim your <span className="text-primary">30% discount</span> now
          </h2>
          <p className="mt-2 text-center text-sm text-[#1E0D01]/60">Enter your details for a free demo.</p>

          <div className="mt-6 flex flex-col gap-3.5">
            {FIELDS.map((field) => (
              <div key={field.name}>
                <label htmlFor={`${baseId}-${field.name}`} className="sr-only">
                  {field.placeholder}
                </label>
                <input
                  id={`${baseId}-${field.name}`}
                  name={field.name}
                  type={field.type}
                  inputMode={field.inputMode}
                  min={field.type === "number" ? 1 : undefined}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                  value={values[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                  className={FIELD}
                />
              </div>
            ))}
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

          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm text-[#1E0D01]">
            <input
              type="checkbox"
              checked={eligible}
              onChange={(e) => setEligible(e.target.checked)}
              className="size-4 cursor-pointer accent-primary"
            />
            Eligible for a free demo
          </label>

          <button
            type="submit"
            disabled={sending}
            className="mt-5 w-full rounded-lg bg-linear-to-b from-[#FF8A2A] to-[#F26A0C] py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(249,115,22,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(249,115,22,0.4)] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? "Sending…" : "Get 30% Discount"}
          </button>

          <p role="alert" className="mt-3 min-h-5 text-center text-sm text-red-600">
            {error}
          </p>
        </form>
      </dialog>

      {showSuccess && (
        <div
          role="status"
          className="fixed inset-x-4 top-24 z-60 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_20px_50px_rgba(30,13,1,0.18)] ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2"
        >
          <LuCircleCheck aria-hidden className="size-6 shrink-0 text-green-600" />
          <p className="flex-1 text-sm font-semibold text-[#1E0D01]">Thanks! We&apos;ll be in touch about your discount.</p>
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
