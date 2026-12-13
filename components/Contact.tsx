"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { company, googleMapsUrl } from "@/data/company";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactMap = dynamic(() => import("./ContactMap"), { ssr: false });

/** Monta el mapa sólo cuando está por entrar en pantalla. */
function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      {show ? <ContactMap /> : <div className="h-full w-full bg-[#0e1116]" />}
    </div>
  );
}

export default function Contact({
  /** En la página de contacto el titular ya lo pone la cabecera. */
  withHeading = true,
}: { withHeading?: boolean } = {}) {
  const spotRef = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    spotRef.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    spotRef.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="contacto"
      onMouseMove={onMove}
      className="relative overflow-hidden bg-[#070a10] text-white"
    >
      {/* Fondo: grilla técnica + foco que sigue el cursor */}
      <div
        ref={spotRef}
        aria-hidden
        className="section-spot pointer-events-none absolute inset-0 transition-opacity duration-700"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-40 h-[600px] w-[600px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(240,204,66,0.07), transparent)",
        }}
      />

      {/* CABECERA */}
      <div
        className={`relative mx-auto max-w-7xl px-6 lg:px-8 ${
          withHeading ? "pt-24 sm:pt-28 lg:pt-32" : "pt-px"
        }`}
      >
        {withHeading ? (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <h2 className="heading-hard text-4xl sm:text-5xl lg:text-7xl">
              Hablemos de
              <br />
              <em className="text-brinell-yellow">tu próximo proyecto</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-white/40 lg:pb-1 lg:text-right">
            Cuéntanos qué necesitas fabricar, mecanizar o reparar y te
            contactamos a la brevedad.
          </p>
        </motion.div>
        ) : null}
      </div>

      {/* CONTACTO DIRECTO — lo primero que pidió el cliente ver */}
      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.18em] text-brinell-yellow">
          Contacto directo
        </h3>
        <ContactInfo />
      </div>

      {/* FORMULARIO FRASE */}
      <div className="relative mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <ContactForm />
        </motion.div>
      </div>

      {/* MAPA — cierra la página: «cómo llegar» */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="relative h-[420px] overflow-hidden border-y border-white/[0.07] sm:h-[500px]"
      >
        <LazyMap />
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm">
          <div className="pointer-events-auto border border-white/10 bg-[#0b1019]/90 p-6 backdrop-blur-xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-brinell-yellow">
              La Chimba · Antofagasta
            </p>
            <p className="text-base font-semibold tracking-[-0.02em]">
              {company.address.street}
            </p>
            <p className="mt-1 text-sm text-white/45">
              {company.address.reference}
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 bg-brinell-yellow px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0a0d12] transition-colors hover:bg-white"
            >
              Cómo llegar
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
