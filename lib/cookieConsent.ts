export const consentKey = "mida-cookie-consent-v1";
export const consentEvent = "mida-cookie-preferences";
export type Consent = { analytics: boolean; marketing: boolean; expires: number };
export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = JSON.parse(localStorage.getItem(consentKey) || "null");
    return value && typeof value.analytics === "boolean" && typeof value.marketing === "boolean" && Number.isFinite(value.expires) && value.expires > Date.now() ? value : null;
  } catch { return null; }
}
export function saveConsent(analytics: boolean, marketing: boolean) {
  const value = { analytics, marketing, expires: Date.now() + 180 * 86400000 };
  localStorage.setItem(consentKey, JSON.stringify(value));
  if (!analytics || !marketing) {
    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0].trim();
      if ((!analytics && /^(_ga(?:_|$)|_gid$|_gat(?:_|$))/.test(name)) || (!marketing && /^(_fbp|_fbc)$/.test(name))) {
        for (const domain of ['', '; Domain=' + location.hostname, '; Domain=.mida.mx']) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
    }
  }
  return value;
}
export function allows(category: "analytics" | "marketing") {
  return readConsent()?.[category] === true;
}
