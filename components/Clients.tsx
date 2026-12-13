"use client";

import Image from "next/image";
import Reveal, { RevealItem } from "./Reveal";
import { company } from "@/data/company";
import TiltCard from "./TiltCard";

/**
 * Muro de logotipos. El cliente pidió (13-12-2026) que deje de ser una
 * franja blanca: en oscuro pega con el resto del sitio y los logos se ven
 * igual porque van invertidos.
 */
export default function Clients({
  /** Oscuro por defecto; `"light"` queda por si vuelve a hacer falta. */
  tone = "dark",
  /** En la página propia el titular ya lo pone la cabecera. */
  withHeading = true,
}: { tone?: "dark" | "light"; withHeading?: boolean } = {}) {
  const dark = tone === "dark";

  return (
    <section
      id="clientes"
      className={`relative overflow-hidden py-16 sm:py-20 ${
        dark ? "bg-[#070a10] text-white" : "bg-white text-[#151a24]"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: `radial-gradient(closest-side, rgba(54,120,228,${
            dark ? 0.14 : 0.08
          }), transparent)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {withHeading && (
          <Reveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className={`heading-hard text-3xl sm:text-4xl lg:text-5xl ${
                dark ? "text-brinell-yellow" : ""
              }`}
            >
              Nuestros <em className="text-brinell-blue">clientes</em>
            </h2>
            <p
              className={`max-w-sm text-sm leading-6 sm:text-right ${
                dark ? "text-white/45" : "text-[#687386]"
              }`}
            >
              Minería, energía eólica y metalurgia de la Región de Antofagasta.
            </p>
          </Reveal>
        )}

        <Reveal
          stagger={0.08}
          amount={0.15}
          className={`grid grid-cols-2 gap-px sm:grid-cols-3 ${
            dark ? "bg-white/[0.07]" : "bg-[#e2e6ec]"
          }`}
        >
          {company.clients.map((client) => (
            <RevealItem key={client.name} className="group">
              <TiltCard
                max={5}
                className={`relative flex h-28 items-center justify-center overflow-hidden px-6 [--logo-h:46px] sm:h-36 sm:px-10 sm:[--logo-h:56px] ${
                  dark ? "bg-[#0b1019]" : "bg-white"
                }`}
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={320}
                  height={120}
                  style={{ maxHeight: `calc(var(--logo-h) * ${client.scale})` }}
                  className={`w-auto object-contain transition-opacity duration-500 group-hover:opacity-100 ${
                    dark
                      ? "opacity-55 brightness-0 invert group-hover:opacity-90"
                      : "opacity-70"
                  }`}
                />

                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brinell-blue transition-all duration-500 group-hover:w-full" />
              </TiltCard>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
