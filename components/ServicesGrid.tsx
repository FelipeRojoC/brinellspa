import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { servicePages } from "@/data/services-pages";
import Reveal, { RevealItem } from "./Reveal";
import ServiceBlueprint from "./ServiceBlueprint";

/**
 * Las seis puertas de entrada. Cada tarjeta es el enlace a la página del
 * servicio: es lo que recorre el buscador para descubrirlas y lo que usa
 * el visitante para llegar a la que le sirve.
 */
export default function ServicesGrid({
  /** Oculta un servicio de la grilla, para no repetirlo en su propia página. */
  exclude,
  /**
   * Oscuro por defecto: el cliente señaló esta grilla y pidió "negro, no
   * blanco" (13-12-2026). `"light"` queda por si vuelve a hacer falta.
   */
  tone = "dark",
}: { exclude?: string; tone?: "dark" | "light" } = {}) {
  const dark = tone === "dark";

  const items = servicePages
    .filter((page) => page.number !== exclude)
    .map((page) => ({
      page,
      service: company.services.find((s) => s.number === page.number)!,
    }));

  return (
    <Reveal
      stagger={0.08}
      amount={0.1}
      className={`grid gap-px sm:grid-cols-2 lg:grid-cols-3 ${
        dark ? "bg-white/[0.07]" : "bg-[#dfe3e9]"
      }`}
    >
      {items.map(({ page, service }) => {
        /* Un servicio en proceso se muestra, pero no lleva a ninguna parte. */
        const Card = page.estado ? "div" : Link;
        const cardProps = page.estado
          ? {}
          : { href: `/servicios/${page.slug}`, transitionTypes: ["nav-forward"] };

        return (
        <RevealItem
          key={page.slug}
          className={`group ${dark ? "bg-[#0b1019]" : "bg-[#f5f6f8]"}`}
        >
          <Card
            {...(cardProps as { href: string; transitionTypes: string[] })}
            className={`relative flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-500 sm:p-8 ${
              page.estado
                ? "cursor-default"
                : dark
                  ? "hover:bg-[#111826]"
                  : "hover:bg-white"
            }`}
          >
            {/* Plano técnico tenue de fondo, sólo decorativo */}
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                dark
                  ? "opacity-[0.10] invert group-hover:opacity-[0.18]"
                  : "opacity-[0.06] group-hover:opacity-[0.13]"
              }`}
            >
              <ServiceBlueprint number={service.number} />
            </div>

            <div className="relative">
              <span className="font-mono text-xs font-semibold text-brinell-blue">
                {service.number}
              </span>
              <h2
                className={`mt-5 text-xl font-semibold leading-snug tracking-[-0.025em] ${
                  dark ? "text-white" : "text-[#151a24]"
                }`}
              >
                {service.short}
              </h2>
              <p
                className={`mt-4 text-sm leading-6 ${
                  dark ? "text-white/50" : "text-[#687386]"
                }`}
              >
                {service.description}
              </p>
            </div>

            {page.estado ? (
              <span
                className={`relative inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                  dark
                    ? "border-brinell-yellow/35 text-brinell-yellow"
                    : "border-[#c9a227]/40 text-[#8a6d0b]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brinell-yellow" />
                En proceso
              </span>
            ) : (
              <span
                className={`relative flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                  dark ? "text-white/80" : "text-[#151a24]"
                }`}
              >
                Ver el servicio
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="absolute -bottom-2 left-0 h-[2px] w-10 bg-brinell-yellow transition-all duration-500 group-hover:w-24" />
              </span>
            )}
          </Card>
        </RevealItem>
        );
      })}
    </Reveal>
  );
}
