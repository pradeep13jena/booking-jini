"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Minimal typing for the bits of Google's v2 API we use
type Grecaptcha = {
  render: (
    el: HTMLElement,
    opts: { sitekey: string; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void }
  ) => number;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __onRecaptchaLoad?: () => void;
  }
}

export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

const SCRIPT_ID = "recaptcha-v2-script";

export type RecaptchaHandle = { reset: () => void };

// reCAPTCHA v2 "I'm not a robot" checkbox. Reports the token (or "" when it expires) via onChange.
// The script loads once per visit; navigating back to the page re-renders the widget without reloading it.
export const Recaptcha = forwardRef<RecaptchaHandle, { onChange: (token: string) => void }>(function Recaptcha(
  { onChange },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  // Keep the latest callback without re-rendering the widget
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
      onChangeRef.current("");
    },
  }));

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) {
      console.error("NEXT_PUBLIC_RECAPTCHA_SITE_KEY is not set: the contact form can't be submitted.");
      return;
    }

    const render = () => {
      const el = containerRef.current;
      if (!el || widgetId.current !== null || !window.grecaptcha?.render) return;
      try {
        widgetId.current = window.grecaptcha.render(el, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token) => onChangeRef.current(token),
          "expired-callback": () => onChangeRef.current(""),
          "error-callback": () => onChangeRef.current(""),
        });
      } catch (error) {
        console.error("reCAPTCHA failed to render", error);
      }
    };

    if (window.grecaptcha?.render) {
      render();
    } else {
      window.__onRecaptchaLoad = render;
      if (!document.getElementById(SCRIPT_ID)) {
        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      // The widget's DOM goes away with the component; render fresh next time
      widgetId.current = null;
    };
  }, []);

  if (!RECAPTCHA_SITE_KEY) {
    return <p className="text-sm text-red-600">reCAPTCHA isn&apos;t configured.</p>;
  }

  // Google's widget is a fixed 304×78px; scale it down so it fits 360px phones
  return <div ref={containerRef} className="h-[70px] origin-top-left scale-90 sm:h-[78px] sm:scale-100" />;
});
