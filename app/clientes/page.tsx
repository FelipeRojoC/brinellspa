import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PageTransition from "@/components/PageTransition";
import Clients from "@/components/Clients";
import Partners from "@/components/Partners";
import CtaBand from "@/components/CtaBand";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Nuestros clientes",
  description: `Brinell SpA trabaja para ${company.clients
    .map((c) => c.name)
    .join(", ")} en minería, energía eólica y metalurgia de la Región de Antofagasta.`,
  alternates: { canonical: "/clientes" },
  openGraph: {
    title: "Nuestros clientes · Maestranza Brinell, Antofagasta",
    description:
      "Minería, energía eólica y metalurgia de la Región de Antofagasta.",
    url: "/clientes",
  },
};

/**
 * Página corta, a propósito: el cliente la pidió "así cortita", en oscuro
 * y no en blanco. Logotipos, alianzas y el paso al contacto.
 */
export default function ClientesPage() {
  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbLd([
          { label: "Inicio", href: "/" },
          { label: "Clientes", href: "/clientes" },
        ])}
      />

      <PageHeader
        eyebrow="Con quiénes trabajamos"
        title="Nuestros"
        accent="clientes"
        image="/images/trabajos/estructura-metalica.jpg"
        lead="Minería, energía eólica y metalurgia de la Región de Antofagasta. Las empresas que nos mandan piezas críticas y esperan que vuelvan a medida."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Clientes" }]}
      />

      <Clients withHeading={false} />
      <Partners />
      <CtaBand />
    </PageTransition>
  );
}
