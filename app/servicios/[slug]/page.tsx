import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import ServicesGrid from "@/components/ServicesGrid";
import WorkGallery from "@/components/WorkGallery";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";
import { company, siteUrl } from "@/data/company";
import { fullH1, getServicePage, servicePages } from "@/data/services-pages";
import { coverOf, worksOf } from "@/data/works";

/** Las seis páginas se generan al compilar: salen estáticas y cargan al instante. */
export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata(
  props: PageProps<"/servicios/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const data = getServicePage(slug);
  if (!data) return {};

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: { canonical: `/servicios/${data.slug}` },
    openGraph: {
      title: `${fullH1(data)} · ${company.name}`,
      description: data.metaDescription,
      url: `/servicios/${data.slug}`,
    },
  };
}

export default async function ServicioPage(
  props: PageProps<"/servicios/[slug]">,
) {
  const { slug } = await props.params;
  const data = getServicePage(slug);
  if (!data) notFound();

  /* Todas las fotos de la línea van a la galería: el cliente pidió que
     cada servicio sea título, reseña y trabajos, sin más secciones. */
  const trabajos = worksOf(data.service.number);
  /* La cabecera lleva detrás una foto de la propia línea. Donde todavía
     no hay fotos, se queda con la plancha estriada. */
  const portada = coverOf(data.service.number);

  /* El anterior/siguiente salta los servicios en proceso: si no se pueden
     seleccionar en el menú, tampoco se llega a ellos por aquí. */
  const navegables = servicePages.filter((p) => !p.estado);
  const index = navegables.findIndex((p) => p.slug === data.slug);
  const prev = index >= 0 ? navegables[index - 1] : undefined;
  const next = index >= 0 ? navegables[index + 1] : undefined;

  const label = (n?: string) =>
    company.services.find((s) => s.number === n)?.short ?? "";

  return (
    <PageTransition>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: data.service.title,
          description: data.metaDescription,
          serviceType: data.service.short,
          url: `${siteUrl}/servicios/${data.slug}`,
          provider: { "@id": `${siteUrl}/#empresa` },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Región de Antofagasta",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: data.service.short,
            itemListElement: data.incluye.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item },
            })),
          },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: data.service.short, href: `/servicios/${data.slug}` },
        ])}
      />

      <PageHeader
        eyebrow={`Servicio ${data.service.number}`}
        title={data.h1}
        accent={data.h1Accent}
        lead={data.intro}
        image={portada ? `/images/trabajos/${portada}` : undefined}
        crumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: data.service.short },
        ]}
      >
        {data.estado && (
          <p className="mt-8 inline-flex items-center gap-2 border border-brinell-yellow/40 bg-brinell-yellow/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brinell-yellow">
            <span aria-hidden className="h-1.5 w-1.5 bg-brinell-yellow" />
            {data.estado}
          </p>
        )}
      </PageHeader>

      {/* TRABAJOS DE ESTA LÍNEA — va inmediatamente después de la reseña */}
      {trabajos.length > 0 ? (
        <section className="relative overflow-hidden bg-[#070a10] text-white">
          <div
            aria-hidden
            className="plate-strip plate-strip-top pointer-events-none absolute inset-x-0 top-0 h-24 opacity-70"
          />
          <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
            <Reveal className="mb-10 lg:mb-12">
              <h2 className="heading-hard max-w-xl text-[clamp(1.75rem,5vw,2.75rem)] text-brinell-yellow">
                Trabajos de{" "}
                <em className="text-brinell-blue">esta línea</em>
              </h2>
            </Reveal>

            <WorkGallery items={trabajos} />
          </div>
        </section>
      ) : (
        /* Líneas que todavía no tienen fotografía: un cierre sobrio en vez
           de una sección vacía. */
        <section className="relative overflow-hidden bg-[#070a10] text-white">
          <div
            aria-hidden
            className="plate-strip plate-strip-top pointer-events-none absolute inset-x-0 top-0 h-24 opacity-70"
          />
          <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
            <Reveal>
              <h2 className="heading-hard text-[clamp(1.75rem,5vw,2.75rem)] text-brinell-yellow">
                Trabajos de{" "}
                <em className="text-brinell-blue">esta línea</em>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/50">
                Estamos preparando las fotografías de esta línea. Mientras
                tanto, escríbenos y te contamos qué hemos hecho.
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* SERVICIO ANTERIOR / SIGUIENTE */}
      <nav
        aria-label="Otros servicios"
        className="border-y border-white/[0.07] bg-[#070a10] text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-px bg-white/[0.07] sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/servicios/${prev.slug}`}
              className="group flex items-center gap-4 bg-[#070a10] px-6 py-8 transition-colors hover:bg-[#111826] lg:px-8"
            >
              <ArrowLeft
                size={18}
                className="shrink-0 text-brinell-blue transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Servicio {prev.number}
                </span>
                <span className="mt-1.5 block text-base font-semibold tracking-[-0.02em] text-white">
                  {label(prev.number)}
                </span>
              </span>
            </Link>
          ) : (
            <span className="hidden bg-[#070a10] sm:block" />
          )}

          {next && (
            <Link
              href={`/servicios/${next.slug}`}
              className="group flex items-center justify-end gap-4 bg-[#070a10] px-6 py-8 text-right transition-colors hover:bg-[#111826] lg:px-8"
            >
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Servicio {next.number}
                </span>
                <span className="mt-1.5 block text-base font-semibold tracking-[-0.02em] text-white">
                  {label(next.number)}
                </span>
              </span>
              <ArrowRight
                size={18}
                className="shrink-0 text-brinell-blue transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          )}
        </div>
      </nav>

      {/* RESTO DE LOS SERVICIOS */}
      <section className="bg-[#070a10] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="mb-12">
            <h2 className="heading-hard text-3xl text-brinell-yellow sm:text-4xl">
              Los otros <em className="text-brinell-blue">servicios</em>
            </h2>
          </Reveal>
          <ServicesGrid exclude={data.service.number} />
        </div>
      </section>

      <CtaBand
        title={`¿Necesitas ${data.service.short.toLowerCase()}?`}
        lead="Escríbenos con los datos de la pieza y te respondemos a la brevedad."
      />
    </PageTransition>
  );
}
