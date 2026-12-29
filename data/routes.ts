/**
 * Mapa de las páginas del sitio. Única fuente para el menú, el pie de
 * página y el sitemap: si se agrega una página, se agrega aquí y aparece
 * sola en los tres lugares.
 */

import { company } from "./company";
import { servicePages } from "./services-pages";

export type Route = {
  href: string;
  label: string;
  /** Prioridad en el sitemap: 1 es la portada. */
  priority: number;
  /**
   * Servicio que todavía no se presta. Con estado, el menú y el pie lo
   * muestran sin enlace: el cliente pidió el 29-12-2026 que balanceo
   * dinámico "no se pueda seleccionar" y diga "en proceso".
   */
  estado?: string;
};

/**
 * El orden del menú lo fijó el cliente el 13-12-2026: inicio, nosotros,
 * servicios, clientes y contacto. «Trabajos» dejó de ser pestaña propia;
 * las fotos viven dentro de cada servicio.
 */
export const mainRoutes: Route[] = [
  { href: "/", label: "Inicio", priority: 1 },
  { href: "/nosotros", label: "Nosotros", priority: 0.7 },
  { href: "/servicios", label: "Servicios", priority: 0.9 },
  { href: "/clientes", label: "Clientes", priority: 0.6 },
  { href: "/contacto", label: "Contacto", priority: 0.8 },
];

/** Las seis páginas de servicio, con el nombre corto para el menú. */
export const serviceRoutes: Route[] = servicePages.map((page) => ({
  href: `/servicios/${page.slug}`,
  label:
    company.services.find((s) => s.number === page.number)?.short ?? page.h1,
  priority: 0.8,
  estado: page.estado,
}));

/** Todas las URL indexables, para el sitemap. */
export const allRoutes: Route[] = [...mainRoutes, ...serviceRoutes];
