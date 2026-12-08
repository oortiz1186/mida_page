"use client";
import "../lib/analytics";
import { infoEmpresa } from "./config/empresa";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { readConsent, saveConsent, consentEvent, consentKey, type Consent } from "../lib/cookieConsent";

export default function CookieConsent() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const refresh = () => { setChoice(readConsent()); setReady(true); };
    const configure = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setOpen(true);
    };
    const storage = (event: StorageEvent) => { if (event.key === consentKey || event.key === null) refresh(); };
    refresh();
    window.addEventListener(consentEvent, configure);
    window.addEventListener("storage", storage);
    const timer = window.setInterval(refresh, 60000);
    return () => { window.removeEventListener(consentEvent, configure); window.removeEventListener("storage", storage); window.clearInterval(timer); };
  }, []);
  function save(a: boolean, m: boolean) {
    try {
      saveConsent(a, m);
      Object.assign(window, { ["ga-disable-" + infoEmpresa.googleAnalyticsId]: !a });
      if (!m) window.fbq?.("consent", "revoke");
      // Reload to unload previously authorized third-party scripts on revocation.
      window.location.reload();
    } catch { setError(true); }
  }
  if (!ready || path === "/admin" || path.startsWith("/admin/") || (choice && !open)) return null;
  const button = "rounded-lg border border-mida-primary px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <section aria-label="Preferencias de cookies" className="fixed bottom-4 left-4 right-4 z-[100] max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 shadow-xl md:right-auto md:max-w-lg">
      <h2 className="text-lg font-bold text-mida-deep">Tu privacidad es importante</h2>
      <p className="mt-2 text-sm">Utilizamos tecnologías necesarias para operar el sitio y, con tu permiso, cookies de analítica y marketing para medir visitas y campañas. Puedes aceptar, rechazar o cambiar tus preferencias.</p>
      <a className="mt-2 inline-block text-sm text-mida-primary underline" href="/aviso-de-privacidad">Aviso de privacidad</a>
      {open && <div className="my-4 space-y-3 text-sm">
        <p><strong>Necesarias:</strong> siempre activas.</p>
        <label className="flex items-center gap-2"><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} /> Analíticas (Google Analytics)</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={marketing} onChange={e => setMarketing(e.target.checked)} /> Marketing (Meta Pixel)</label>
        <button type="button" className={button} onClick={() => save(analytics, marketing)}>Guardar preferencias</button>
      </div>}
      {error && <p role="alert" className="mt-2 text-sm">No fue posible guardar tus preferencias. Revisa la configuración de almacenamiento del navegador.</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={button} onClick={() => save(true, true)}>Aceptar todas</button>
        <button type="button" className={button} onClick={() => save(false, false)}>Solo necesarias</button>
        <button type="button" className={button} onClick={() => setOpen(!open)}>{open ? "Cerrar configuración" : "Configurar"}</button>
      </div>
    </section>
  );
}
