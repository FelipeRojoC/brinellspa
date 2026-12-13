"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal, { RevealItem } from "./Reveal";
import { company } from "@/data/company";

/**
 * Alianzas y registros: Mecading, que publica el logo de Brinell en su
 * propia sección de alianzas, y el registro SICEP categoría A.
 *
 * Los dos logotipos vienen en azul sobre fondo transparente, así que la
 * sección va en claro: invertirlos los dejaría irreconocibles.
 */
export default function Partners() {
  return (
    <section
      id="alianzas"
      className="relative overflow-hidden bg-[#f5f6f8] py-16 text-[#151a24] sm:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-brinell-blue">
            Colaboración
          </p>
          <h2 className="heading-hard text-3xl sm:text-4xl lg:text-5xl">
            Alianzas y <em className="text-brinell-blue">registros</em>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#687386]">
            Trabajamos con especialistas cuando el proyecto lo pide, y
            estamos inscritos en el registro que la minería exige a sus
            proveedores.
          </p>
        </Reveal>

        <Reveal
          stagger={0.1}
          amount={0.15}
          className="grid gap-px bg-[#e2e6ec] sm:grid-cols-2"
        >
          {company.partners.map((partner) => (
            <RevealItem key={partner.name}>
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between gap-8 bg-white p-7 transition-colors duration-500 hover:bg-[#151a24] hover:text-white sm:p-9"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9aa3b2] group-hover:text-brinell-yellow">
                  Alianza estratégica
                </span>

                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={500}
                  height={240}
                  className="h-20 w-auto max-w-[220px] object-contain object-left transition-transform duration-500 group-hover:scale-[1.03] sm:h-24"
                />

                <span className="block">
                  <span className="block text-lg font-semibold tracking-[-0.02em]">
                    {partner.name}
                  </span>
                  <span className="mt-1 block text-sm text-[#687386] group-hover:text-white/55">
                    {partner.note}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brinell-blue group-hover:text-brinell-yellow">
                    Visitar sitio
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </span>

                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brinell-blue transition-all duration-500 group-hover:w-full" />
              </a>
            </RevealItem>
          ))}

          {company.credentials.map((cred) => (
            <RevealItem key={cred.name}>
              <div className="group relative flex h-full flex-col justify-between gap-8 bg-white p-7 sm:p-9">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9aa3b2]">
                  Registro de proveedores
                </span>

                <Image
                  src={cred.logo}
                  alt={cred.name}
                  width={800}
                  height={358}
                  className="h-20 w-auto max-w-[200px] object-contain object-left sm:h-24"
                />

                <span className="block">
                  <span className="block text-lg font-semibold tracking-[-0.02em]">
                    {cred.name} · {cred.detail}
                  </span>
                  <span className="mt-1 block text-sm text-[#687386]">
                    {cred.note}
                  </span>
                </span>

                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-brinell-yellow" />
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
