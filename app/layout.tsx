import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import { infoEmpresa } from "../components/config/empresa";
import "./globals.css";
import PublicChatButton from "../components/PublicChatButton";
import MetaPageTracker from "../components/MetaPageTracker";
import CookieConsent from "../components/CookieConsent";
import ConsentTrackers from "../components/ConsentTrackers";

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
      </head>
      <body className={dmSans.className}>
        {children}
        <PublicChatButton />
        <MetaPageTracker />
        <ConsentTrackers gaId={infoEmpresa.googleAnalyticsId || ""} />
        <CookieConsent />
      </body>
    </html>
  );
}
