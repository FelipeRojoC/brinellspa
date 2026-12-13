import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import HeroSparks from "./HeroSparks";

export type Crumb = { label: string; href?: string };

/**
 * Cabecera de las páginas interiores. Repite el lenguaje de la portada
 * —plancha estriada, titular pesado, acento amarillo— y deja la miga de
 * pan arriba, que le sirve igual al visitante y al buscador.
 */
export default function PageHeader({
  eyebrow,
  title,
  accent,
  lead,
  crumbs = [],
  image,
  imageAlt,
  children,
}: {
  /** Línea pequeña sobre el título. */
  eyebrow?: string;
  /** Título de la página. Es el único `h1`. */
  title: string;
  /** Tramo final del título, en celeste. */
  accent?: string;
  /** Un párrafo, o varios si la reseña es larga. */
  lead?: string | readonly string[];
  crumbs?: Crumb[];
  /**
   * Fotografía de fondo. El cliente pidió que las páginas interiores
   * tuvieran algo detrás, como la portada, y no sólo la plancha estriada.
   * Sin foto, la cabecera queda como estaba.
   */
  image?: string;
  /** Texto alternativo de esa fotografía. */
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-[#070a10] text-white">
      {/* Fotografía del taller detrás, muy apagada: da profundidad sin
          competir con el titular. */}
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt ?? ""}
            aria-hidden={imageAlt ? undefined : true}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div aria-hidden className="absolute inset-0 bg-[#070a10]/[0.66]" />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#070a10] via-[#070a10]/80 to-[#070a10]/25"
          />
        </>
      )}

      {/* Plancha a sangre, apagándose antes del borde inferior */}
      <div
        aria-hidden
        className={`plate-fade pointer-events-none absolute inset-0 ${
          image ? "opacity-25" : "opacity-45"
        }`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] sm:-right-32 sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(54,120,228,0.18), transparent)",
        }}
      />
      {/* Las mismas chispas de la portada: el cliente las quería en todas
          las páginas, no sólo en el inicio. Sólo en escritorio, y sólo
          mientras el cursor se mueve encima. */}
      <HeroSparks />

      {/* Oscurece la mitad baja: el texto nunca cae sobre la textura cruda */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#070a10] via-[#070a10]/85 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-14 pt-32 sm:pb-20 sm:pt-40 lg:px-8 lg:pb-24 lg:pt-44">
        {crumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-7 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-white/40 sm:text-[11px] sm:tracking-[0.16em]">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <ChevronRight size={12} aria-hidden className="text-white/25" />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      transitionTypes={["nav-back"]}
                      className="transition-colors hover:text-brinell-yellow"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/70">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <Reveal amount={0.1}>
          {eyebrow && (
            <p className="mb-4 text-[11px] font-semibold uppercase leading-5 tracking-[0.14em] text-brinell-yellow sm:mb-5 sm:text-sm sm:tracking-[0.18em]">
              {eyebrow}
            </p>
          )}

          {/* Con acento va el par de la portada —amarillo + celeste—. Los
              títulos largos de los servicios no se parten, y en amarillo
              corrido serían un muro: esos quedan en blanco. */}
          <h1
            className={`heading-hard max-w-4xl text-[clamp(1.85rem,7vw,4.1rem)] [text-wrap:balance] ${
              accent ? "text-brinell-yellow" : "text-white"
            }`}
          >
            {title}
            {accent && (
              <>
                {" "}
                <em className="text-brinell-blue">{accent}</em>
              </>
            )}
          </h1>

          {lead && (
            <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-white/60 sm:mt-7 sm:text-lg sm:leading-8">
              {(Array.isArray(lead) ? lead : [lead]).map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>
          )}

          {children}
        </Reveal>
      </div>
    </header>
  );
}
