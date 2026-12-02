"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { company } from "@/data/company";

/**
 * Pantalla para cuando algo falla en una página.
 *
 * Sin esto, un error en producción deja al visitante frente a la pantalla
 * cruda de Next.js, en inglés y sin salida. Acá al menos conserva la
 * marca, puede reintentar y tiene el teléfono a mano: si estaba por
 * cotizar, no se pierde la consulta.
 */
export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  /** En Next 16 la prop se llama `retry`; en versiones anteriores era `reset`. */
  retry: () => void;
}) {
  useEffect(() => {
    // Queda en la consola del servidor de Vercel, donde se puede revisar
    console.error("Error en la página:", error);
  }, [error]);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#070a10] text-white">
      <div
        aria-hidden
        className="plate-fade pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-20 h-[520px] w-[520px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(54,120,228,0.18), transparent)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-8">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-brinell-yellow">
          Algo falló
        </p>

        <h1 className="heading-hard mt-6 max-w-3xl text-[clamp(1.9rem,6vw,4.2rem)]">
          Esta página no se{" "}
          <em className="text-brinell-blue">pudo mostrar</em>
        </h1>

        <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/55 sm:text-base">
          Fue un problema nuestro, no tuyo. Vuelve a intentarlo; si sigue
          igual, escríbenos directamente y lo vemos.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="group inline-flex items-center justify-center gap-3 bg-brinell-yellow px-7 py-4 text-sm font-bold uppercase tracking-[0.05em] text-[#0a0d12] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <RotateCw
              size={17}
              className="transition-transform duration-500 group-hover:rotate-180"
            />
            Reintentar
          </button>

          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-[0.05em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-brinell-yellow hover:text-brinell-yellow"
          >
            Ir al inicio
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-sm text-white/45">
          <p>
            O contáctanos directo:{" "}
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="font-semibold text-white transition-colors hover:text-brinell-yellow"
            >
              {company.phone}
            </a>{" "}
            ·{" "}
            <a
              href={`mailto:${company.emails.maestranza}`}
              className="font-semibold text-white transition-colors hover:text-brinell-yellow"
            >
              {company.emails.maestranza}
            </a>
          </p>

          {error.digest && (
            <p className="mt-3 font-mono text-xs text-white/25">
              Referencia: {error.digest}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
