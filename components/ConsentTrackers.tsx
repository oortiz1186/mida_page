"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { allows, consentKey } from "../lib/cookieConsent";
import "../lib/analytics";

export default function ConsentTrackers({ gaId }: { gaId: string }) {
  const path = usePathname();
  useEffect(() => {
    if (path === "/admin" || path.startsWith("/admin/")) return;
    if (allows("analytics") && gaId && gaId !== "G-XXXXXXX" && !window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", gaId, { send_page_view: true, allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
      document.head.appendChild(script);
    }
    if (allows("marketing") && !window.fbq) {
      const script = document.createElement("script");
      script.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','4640394062873962');fbq('track','PageView');`;
      document.head.appendChild(script);
    }
  }, [path, gaId]);
  useEffect(() => {
    const check = () => {
      if ((window.gtag && !allows("analytics")) || (window.fbq && !allows("marketing"))) {
        if (gaId) Object.assign(window, { ["ga-disable-" + gaId]: true });
        window.fbq?.("consent", "revoke");
        window.location.reload();
      }
    };
    const storage = (e: StorageEvent) => { if (e.key === consentKey || e.key === null) check(); };
    window.addEventListener("storage", storage);
    const timer = window.setInterval(check, 1000);
    return () => { window.removeEventListener("storage", storage); window.clearInterval(timer); };
  }, [gaId]);
  return null;
}
