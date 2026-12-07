import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import { infoEmpresa } from "../components/config/empresa";
import "./globals.css";
import PublicChatButton from "../components/PublicChatButton";
import MetaPageTracker from "../components/MetaPageTracker";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans" });


export const metadata: Metadata = {
  metadataBase: new URL(infoEmpresa.dominio),
  title: { default: "MIDA | CONTPAQi, SQL y Soporte TI en León", template: "%s" },
  description: "Soluciones CONTPAQi, servidores, SQL, soporte y consultoría TI para empresas en León y el Bajío.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: "MIDA Tech Consulting",
    title: "MIDA | CONTPAQi, SQL y Soporte TI en León",
    description: "Soluciones CONTPAQi, servidores, SQL, soporte y consultoría TI para empresas en León y el Bajío.",
  },
  twitter: { card: "summary_large_image", title: "MIDA | CONTPAQi, SQL y Soporte TI en León", description: "Soluciones CONTPAQi, servidores, SQL, soporte y consultoría TI para empresas en León y el Bajío." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${infoEmpresa.dominio}/#organization`,
    name: infoEmpresa.nombre,
    url: infoEmpresa.dominio,
    logo: `${infoEmpresa.dominio}/logo/Logotipo-mida-azul.svg`,
    telephone: `+52${infoEmpresa.telefonoEnlace}`,
    email: infoEmpresa.correoContacto,
    description: "MIDA es distribuidor de CONTPAQi en León, Guanajuato. Ofrece venta y renovación de licencias CONTPAQi, soporte técnico, implementación, configuración, capacitación, consultoría SQL Server, servidores y soluciones de tecnología para empresas en León y el Bajío.",
    address: {
      "@type": "PostalAddress",
      streetAddress: infoEmpresa.direccionLinea1,
      addressLocality: "León",
      addressRegion: "Guanajuato",
      postalCode: "37530",
      addressCountry: "MX",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: ["León, Guanajuato", "Bajío, México"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+52${infoEmpresa.telefonoEnlace}`,
      email: infoEmpresa.correoContacto,
      url: `${infoEmpresa.dominio}/contacto`,
      availableLanguage: "es",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de MIDA",
      itemListElement: [
        "distribuidor-contpaqi-leon",
        "renovacion-contpaqi",
        "soporte-contpaqi-leon",
        "instalacion-contpaqi",
        "migracion-contpaqi",
        "servidores-contpaqi",
        "optimizacion-sql",
        "polizas-soporte-ti",
        "cursos-contpaqi",
      ].map((slug) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${infoEmpresa.dominio}/${slug}#service` },
      })),
    },
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${infoEmpresa.dominio}/#website`,
    url: infoEmpresa.dominio,
    name: infoEmpresa.nombre,
    inLanguage: "es-MX",
    publisher: { "@id": jsonLd["@id"] },
  };

  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '4640394062873962');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=4640394062873962&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className={dmSans.className}>
        {children}
        <PublicChatButton />
        <MetaPageTracker />
        {infoEmpresa.googleAnalyticsId && infoEmpresa.googleAnalyticsId !== "G-XXXXXXX" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function () {
                  var loaded = false;
                  function loadAnalytics() {
                    if (loaded) return;
                    loaded = true;
                    window.dataLayer = window.dataLayer || [];
                    window.gtag = function(){ window.dataLayer.push(arguments); };
                    window.gtag('js', new Date());
                    window.gtag('config', '${infoEmpresa.googleAnalyticsId}', { send_page_view: true });
                    var ga = document.createElement('script');
                    ga.async = true;
                    ga.src = 'https://www.googletagmanager.com/gtag/js?id=${infoEmpresa.googleAnalyticsId}';
                    document.head.appendChild(ga);
                  }
                  function scheduleAnalytics() {
                    if ('requestIdleCallback' in window) {
                      window.requestIdleCallback(loadAnalytics, { timeout: 8000 });
                    } else {
                      window.setTimeout(loadAnalytics, 5000);
                    }
                  }
                  if (document.readyState === 'complete') scheduleAnalytics();
                  else window.addEventListener('load', scheduleAnalytics, { once: true });
                })();
              `,
            }}
          />
        )}      </body>
    </html>
  );
}
