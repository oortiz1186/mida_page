"use client";
import { consentEvent } from "../lib/cookieConsent";
export default function CookiePreferences() {
  return <button type="button" className="mt-2 underline decoration-white/40 underline-offset-4 hover:text-white" onClick={() => window.dispatchEvent(new Event(consentEvent))}>Preferencias de cookies</button>;
}
