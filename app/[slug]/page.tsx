import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import HubSpotQuoteForm from "../../components/HubSpotQuoteForm";
import QuoteLink from "../../components/QuoteLink";
import RelatedPromotions from "../../components/RelatedPromotions";
import ProductExtras from "../../components/ProductExtras";
import ViewTracker from "../../components/ViewTracker";
import { getSeoPage, seoPages } from "../../lib/seoPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return seoPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/${page.slug}`, type: "website", images: page.image ? [{ url: page.image, alt: page.h1 }] : undefined },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: page.image ? [page.image] : undefined },
  };
}

export default async function SeoLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://mida.mx/${page.slug}#service`,
    name: page.h1,
    provider: { "@id": "https://mida.mx/#organization" },
    areaServed: ["León, Guanajuato", "Bajío, México"],
    description: page.description,
    url: `https://mida.mx/${page.slug}`,
    serviceType: page.productPage ? `Licenciamiento, implementación y soporte de ${page.h1}` : page.eyebrow,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `https://mida.mx/contacto?interes=${encodeURIComponent(page.h1)}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://mida.mx/" },
      ...(page.productPage ? [{ "@type": "ListItem", position: 2, name: "Sistemas CONTPAQi", item: "https://mida.mx/contpaqi" }] : []),
      { "@type": "ListItem", position: page.productPage ? 3 : 2, name: page.h1, item: `https://mida.mx/${page.slug}` },
    ],
  };

  const demoHref = page.productPage ? "#cotizacion" : `/contacto?interes=${encodeURIComponent(page.h1)}&accion=demostracion`;
  const quoteHref = "#cotizacion";

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      {page.productPage && <ViewTracker eventName="view_product" params={{ product: page.h1 }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="pt-36 pb-20 bg-gradient-to-br from-mida-deep via-mida-deep to-mida-primary text-white px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_280px] gap-10 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-4 py-2 text-mida-light font-bold text-xs uppercase tracking-widest">{page.eyebrow}</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-black tracking-tight">{page.h1}</h1>
            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-relaxed">{page.intro}</p>
            {page.productPage && <div className="mt-7 flex flex-wrap gap-3">{page.features.slice(0, 3).map((item) => <span key={item} className="rounded-full bg-white/10 border border-white/10 px-4 py-2 text-sm font-semibold">✓ {item}</span>)}</div>}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              {page.productPage && <QuoteLink href={demoHref} className="bg-mida-primary text-white font-bold px-7 py-4 rounded-xl text-center">Solicitar demostración</QuoteLink>}
              <QuoteLink href={quoteHref} className={page.productPage ? "border border-white/20 bg-white/5 text-white font-bold px-7 py-4 rounded-xl text-center" : "bg-mida-primary text-white font-bold px-7 py-4 rounded-xl text-center"}>Solicitar cotización</QuoteLink>
            </div>
          </div>
          {page.productPage && page.image && (
            <div className="bg-white rounded-[2rem] p-8 flex items-center justify-center min-h-64 shadow-2xl ring-1 ring-white/20">
              <Image src={page.image} alt={`${page.h1} | MIDA`} width={240} height={180} className={`max-h-44 w-auto object-contain ${page.slug === "contpaqi-escritorio-virtual" ? "scale-[1.65]" : ""}`} priority />
            </div>
          )}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-mida-primary font-bold text-xs uppercase tracking-widest">Funcionamiento y características</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-mida-deep">¿Qué puedes hacer con {page.h1}?</h2>
            <p className="mt-5 text-gray-600 leading-relaxed">Conoce las funciones principales de la solución y cómo MIDA puede ayudarte a implementarla, configurarla y mantenerla operando correctamente.</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.features.map((feature) => (
              <div key={feature} className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="w-9 h-9 rounded-full bg-mida-primary/10 text-mida-primary flex items-center justify-center font-black">✓</div>
                <h3 className="mt-4 font-bold text-mida-deep">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-mida-primary font-bold text-xs uppercase tracking-widest">Beneficios y alcance</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-mida-deep">Beneficios para tu operación</h2>
            <p className="mt-5 text-gray-600 leading-relaxed">Aprovecha las capacidades de {page.h1} con el respaldo de MIDA para licenciamiento, implementación, capacitación, SQL e infraestructura.</p>
          </div>
          <div className="grid gap-4">
            {page.benefits.map((benefit) => (
              <div key={benefit} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-5 font-semibold text-mida-deep">✓ {benefit}</div>
            ))}
          </div>
        </div>
      </section>

      {page.productPage && <RelatedPromotions productSlug={page.slug} />}

      {page.productPage && page.youtubeVideoId && (
        <section className="py-20 px-6 bg-white border-y border-gray-100">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-mida-primary font-bold text-xs uppercase tracking-widest">Video oficial</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-black text-mida-deep">Conoce {page.h1} en acción</h2>
              <p className="mt-4 text-gray-600">Conoce la solución a través del contenido oficial de CONTPAQi®.</p>
            </div>
            <div className="mt-10 aspect-video rounded-[2rem] overflow-hidden shadow-2xl bg-black ring-1 ring-black/5">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${page.youtubeVideoId}`}
                title={`Video oficial de ${page.h1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </section>
      )}

      {page.productPage && (
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-gray-100 p-8 shadow-sm">
              <span className="text-mida-primary font-bold text-xs uppercase tracking-widest">Inversión</span>
              {page.pricingTable ? (
                <>
                  <h2 className="mt-3 text-2xl font-black text-mida-deep">Precios de lista CONTPAQi® 2026</h2>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead><tr className="border-b text-left text-gray-500">{page.pricingTable.columns.map((column) => <th key={column} className="py-3 pr-4">{column}</th>)}</tr></thead>
                      <tbody>{page.pricingTable.rows.map((row) => <tr key={row.join("-")} className="border-b border-gray-100">{row.map((cell, index) => <td key={`${index}-${cell}`} className={`py-3 pr-4 ${index === 0 ? "font-semibold text-mida-deep" : ""}`}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  {page.pricingTable.note && <p className="mt-4 text-xs text-gray-500 leading-relaxed">{page.pricingTable.note}</p>}
                  <p className="mt-3 text-xs text-gray-500 leading-relaxed">Precios de lista al público CONTPAQi® vigentes a partir del 02 de enero de 2026. Importes en pesos M.N. + IVA. Precios sujetos a cambio sin previo aviso. La implementación y otros servicios se cotizan de acuerdo con el alcance requerido.</p>
                </>
              ) : page.pricing ? (
                <>
                  <h2 className="mt-3 text-2xl font-black text-mida-deep">Precios de lista CONTPAQi® 2026</h2>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead><tr className="border-b text-left text-gray-500"><th className="py-3 pr-3">Licenciamiento</th><th className="py-3 pr-3">Nueva</th><th className="py-3 pr-3">Renovación</th><th className="py-3">Usuario adicional</th></tr></thead>
                      <tbody>{page.pricing.map((price) => <tr key={price.label} className="border-b border-gray-100"><td className="py-3 pr-3 font-semibold text-mida-deep">{price.label}</td><td className="py-3 pr-3">{price.newPrice}</td><td className="py-3 pr-3">{price.renewalPrice}</td><td className="py-3">{price.extraUser ?? "Consultar"}</td></tr>)}</tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-xs text-gray-500 leading-relaxed">Precios de lista al público CONTPAQi® vigentes a partir del 02 de enero de 2026. Importes en pesos M.N. + IVA. Precios sujetos a cambio sin previo aviso. La implementación y otros servicios se cotizan de acuerdo con el alcance requerido.</p>
                </>
              ) : (
                <>
                  <h2 className="mt-3 text-2xl font-black text-mida-deep">Cotización de acuerdo con tu necesidad</h2>
                  <p className="mt-4 text-gray-600 leading-relaxed">La inversión puede variar según licenciamiento, usuarios, alcance de implementación y servicios requeridos. Solicita una cotización para recibir una propuesta adecuada a tu empresa.</p>
                </>
              )}
              <QuoteLink href={quoteHref} className="inline-block mt-6 font-bold text-mida-primary">Solicitar cotización →</QuoteLink>
            </div>
            <div className="rounded-3xl bg-mida-deep text-white p-8">
              <span className="text-mida-light font-bold text-xs uppercase tracking-widest">Conoce la solución</span>
              <h2 className="mt-3 text-2xl font-black">Solicita una demostración</h2>
              <p className="mt-4 text-gray-200 leading-relaxed">Nuestro equipo puede mostrarte la solución y ayudarte a revisar si corresponde a las necesidades de tu operación.</p>
              <QuoteLink href={demoHref} className="inline-block mt-6 bg-mida-primary text-white font-bold px-6 py-3 rounded-xl">Solicitar demostración</QuoteLink>
              {page.sourceUrl && <p className="mt-5 text-xs text-gray-300">Información funcional basada en la página oficial vigente de CONTPAQi®.</p>}
            </div>
          </div>
        </section>
      )}

      {page.productPage && (
        <section className="py-20 px-6 bg-slate-50 border-t border-gray-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-mida-primary font-bold text-xs uppercase tracking-widest">Implementación MIDA</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-black text-mida-deep">Más que una licencia: te acompañamos a ponerla en operación</h2>
              <p className="mt-5 text-gray-600 leading-relaxed">MIDA complementa la solución CONTPAQi® con servicios para que la adopción sea ordenada y acorde con la operación de tu empresa.</p>
            </div>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                ["01", "Licenciamiento", "Te orientamos sobre el esquema y número de usuarios adecuado para tu operación."],
                ["02", "Implementación", "Configuramos la solución y apoyamos la puesta en marcha según el alcance acordado."],
                ["03", "Capacitación", "Acompañamos a tus usuarios para que aprovechen las funciones clave del sistema."],
                ["04", "Soporte", "Brindamos acompañamiento técnico para CONTPAQi®, SQL e infraestructura relacionada."],
              ].map(([number, title, text]) => (
                <div key={title} className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm">
                  <span className="text-4xl font-black text-mida-primary/20">{number}</span>
                  <h3 className="mt-3 text-lg font-black text-mida-deep">{title}</h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-[2rem] bg-gradient-to-r from-mida-deep to-mida-primary p-8 md:p-10 text-white flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
              <div className="max-w-2xl">
                <span className="text-mida-light font-bold text-xs uppercase tracking-widest">Acompañamiento especializado</span>
                <h3 className="mt-2 text-2xl md:text-3xl font-black">Implementa {page.h1} con MIDA</h3>
                <p className="mt-3 text-gray-100">Revisamos contigo licenciamiento, instalación, configuración, capacitación y soporte para definir el alcance que realmente necesita tu empresa.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <QuoteLink href={demoHref} className="bg-white text-mida-deep font-bold px-6 py-3 rounded-xl text-center">Solicitar demostración</QuoteLink>
                <QuoteLink href={quoteHref} className="border border-white/30 bg-white/10 text-white font-bold px-6 py-3 rounded-xl text-center">Cotizar solución</QuoteLink>
              </div>
            </div>
          </div>
        </section>
      )}

      {page.productPage && <ProductExtras page={page} />}

      {!page.productPage && page.faqs && page.faqs.length > 0 && (
        <section className="py-20 px-6 bg-slate-50" aria-labelledby="preguntas-frecuentes">
          <div className="max-w-4xl mx-auto">
            <h2 id="preguntas-frecuentes" className="text-3xl md:text-4xl font-black text-mida-deep">Preguntas frecuentes sobre {page.h1}</h2>
            <div className="mt-8 space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl bg-white border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-mida-deep">{faq.question}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-6 bg-mida-deep text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black">{page.productPage ? "¿Quieres conocer esta solución?" : "¿Quieres revisar esta solución para tu empresa?"}</h2>
          <p className="mt-4 text-gray-200">Cuéntanos qué necesitas. Podemos orientarte sobre alcance, implementación y siguientes pasos.</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            {page.productPage && <QuoteLink href={demoHref} className="bg-mida-primary text-white font-bold px-8 py-4 rounded-xl">Solicitar demostración</QuoteLink>}
            <QuoteLink href={quoteHref} className="border border-white/20 bg-white/5 text-white font-bold px-8 py-4 rounded-xl">Contactar a MIDA</QuoteLink>
          </div>
        </div>
      </section>
      <HubSpotQuoteForm product={page.h1} />
      <Footer />
    </main>
  );
}
