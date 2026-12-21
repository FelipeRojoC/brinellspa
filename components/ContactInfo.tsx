"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Building2, Mail, MapPin, Phone } from "lucide-react";
import { company, googleMapsUrl } from "@/data/company";

const TZ = "America/Santiago";

function useAntofagastaClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 1000);
    const first = requestAnimationFrame(tick);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(first);
    };
  }, []);
  if (!now) return { time: "--:--:--", day: "" };

  const parts = new Intl.DateTimeFormat("es-CL", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "long",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    time: `${get("hour")}:${get("minute")}:${get("second")}`,
    day: get("weekday"),
  };
}

function SpotlightCard({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const Tag = href ? "a" : "div";
  const extra = href
    ? {
        href,
        target: href.startsWith("http") ? "_blank" : undefined,
        rel: href.startsWith("http") ? "noopener noreferrer" : undefined,
      }
    : {};

  return (
    <Tag
      {...extra}
      onMouseMove={onMove}
      className={`spotlight group relative block overflow-hidden border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-500 hover:border-brinell-yellow/40 sm:p-7 ${className}`}
    >
      <span className="spotlight__glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative block">{children}</span>
    </Tag>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brinell-yellow">
    {children}
  </p>
);

export default function ContactInfo() {
  const clock = useAntofagastaClock();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="grid gap-3 sm:grid-cols-2"
    >
      {/* Estado / reloj */}
      <SpotlightCard className="sm:col-span-2">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brinell-yellow opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brinell-yellow" />
              </span>
              Ahora en el taller
            </Label>
            <p className="font-mono text-5xl font-bold tabular-nums tracking-[-0.04em] sm:text-6xl">
              {clock.time}
            </p>
          </div>
          <p className="text-right text-sm text-white/40">
            <span className="capitalize">{clock.day}</span>
            <br />
            Hora local, Antofagasta
          </p>
        </div>
      </SpotlightCard>

      {/* Las tres líneas de atención, en el orden que fijó el cliente:
          gestión comercial primero, después las dos áreas técnicas. */}
      <div className="grid gap-3 sm:col-span-2 lg:grid-cols-3">
        {company.contacts.map((contact) => (
          <SpotlightCard key={contact.email}>
            <Label>
              <Phone size={12} /> {contact.area}
            </Label>
            <p className="text-sm text-white/40">{contact.note}</p>

            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="mt-4 block text-xl font-bold tracking-[-0.03em] transition-colors hover:text-brinell-yellow sm:text-2xl"
            >
              {contact.phone}
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="mt-2 flex items-center gap-2 break-all text-sm font-medium text-white/60 transition-colors hover:text-brinell-yellow"
            >
              <Mail size={13} className="shrink-0" />
              {contact.email}
            </a>
          </SpotlightCard>
        ))}
      </div>

      {/* Taller: la tarjeta abre Google Maps en el punto exacto */}
      <SpotlightCard href={googleMapsUrl}>
        <Label>
          <MapPin size={12} /> Taller
        </Label>
        <p className="text-lg font-semibold transition-colors group-hover:text-brinell-yellow sm:text-xl">
          {company.address.street}
        </p>
        <p className="mt-1 text-sm text-white/45">
          {company.address.city}, {company.address.country} ·{" "}
          {company.address.reference}
        </p>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
          Ver en Google Maps
        </p>
        <Arrow />
      </SpotlightCard>

      {/* Oficina administrativa / facturación */}
      <SpotlightCard>
        <Label>
          <Building2 size={12} /> Facturación
        </Label>
        <p className="text-lg font-semibold sm:text-xl">
          {company.billingAddress.street}
        </p>
        <p className="mt-1 text-sm text-white/45">
          {company.billingAddress.building} · {company.billingAddress.city},{" "}
          {company.billingAddress.country}
        </p>
      </SpotlightCard>
    </motion.div>
  );
}

function Arrow() {
  return (
    <span className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center border border-white/10 text-white/40 transition-all duration-300 group-hover:border-brinell-yellow group-hover:bg-brinell-yellow group-hover:text-[#070a10]">
      <ArrowUpRight size={14} />
    </span>
  );
}
