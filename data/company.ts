/**
 * Datos de la empresa (fuente: brinell.cl).
 * Cualquier cambio de teléfono, correo o dirección se hace solo aquí.
 */
export const company = {
  name: "Brinell SpA",
  tagline: "Maestranza metalmecánica",
  founded: 2020,

  /**
   * El taller. Las coordenadas son las que mandó el cliente el 13-12-2026
   * (23°31'44.3"S 70°23'20.7"W), no una aproximación del sector.
   */
  address: {
    street: "MZ 61, Sitio N° 2, Sector La Chimba",
    reference: "Frente a Revisión Técnica PRT",
    city: "Antofagasta",
    country: "Chile",
    lat: -23.528978,
    lng: -70.389084,
  },

  /**
   * Oficina administrativa, distinta del taller. Es la que aparece en el
   * sitio anterior como dirección de facturación.
   */
  billingAddress: {
    street: "14 de Febrero 2534, Oficina 303",
    building: "Edificio O'Brien",
    city: "Antofagasta",
    country: "Chile",
  },

  /**
   * Número general: el que ya publica brinell.cl y el que usan el botón
   * flotante de WhatsApp y los datos estructurados. Se deja en maestranza
   * a propósito; el de gestión comercial aparece primero en la página de
   * contacto, pero cambiar el botón flotante hay que confirmarlo.
   */
  phone: "+56 9 4570 3762",
  /** Solo dígitos, formato internacional, para wa.me. Confirmado por el cliente. */
  whatsapp: "56945703762",

  /**
   * Los tres correos vigentes. administracion@brinell.cl venía del sitio
   * anterior y el cliente lo dio de baja el 13-12-2026.
   */
  emails: {
    comercial: "gestioncomercial@brinell.cl",
    maestranza: "maestranza@brinell.cl",
    hidraulicos: "componentes.hidraulicos@brinell.cl",
  },

  /**
   * Las tres líneas de atención, en el orden que pidió el cliente
   * (13-12-2026): primero gestión comercial, que es la puerta de entrada
   * de las cotizaciones, y después las dos áreas técnicas.
   */
  contacts: [
    {
      area: "Gestión comercial",
      note: "Cotizaciones y seguimiento de órdenes",
      email: "gestioncomercial@brinell.cl",
      phone: "+56 9 5491 1595",
      whatsapp: "56954911595",
    },
    {
      area: "Maestranza",
      note: "Fabricación, mecanizado y estructuras",
      email: "maestranza@brinell.cl",
      phone: "+56 9 4570 3762",
      whatsapp: "56945703762",
    },
    {
      area: "Componentes hidráulicos",
      note: "Reparación y recuperación de componentes",
      email: "componentes.hidraulicos@brinell.cl",
      phone: "+56 9 6157 9699",
      whatsapp: "56961579699",
    },
  ],

  /**
   * Alianza comercial. Mecading publica el logo de Brinell en su propia
   * sección de alianzas; esto es la contraparte, pedida por el cliente.
   */
  partners: [
    {
      name: "Mecading SpA",
      note: "Ingeniería y mantenimiento industrial",
      logo: "/images/partners/mecading.png",
      url: "https://www.mecading.cl",
    },
  ],

  /**
   * Registro de proveedores de la minería. El cliente confirmó la
   * categoría A el 13-12-2026.
   */
  credentials: [
    {
      name: "SICEP",
      detail: "Categoría A",
      note: "Registro de proveedores de la industria minera",
      logo: "/images/partners/sicep.png",
      url: "https://www.sicep.cl",
    },
  ],

  /**
   * Reseña de «Quiénes somos». Texto entregado por el cliente el
   * 13-12-2026; es suyo, no reescribir sin pedirlo.
   */
  about: [
    "Somos una empresa con inicio de operaciones en el año 2020. Contamos con profesionales y técnicos con más de 20 años de experiencia en el rubro.",
    "Nos enfocamos en brindar soluciones y apoyo técnico a nuestros clientes en los momentos en que más lo necesitan, respondiendo con agilidad tanto a proyectos planificados como a urgencias inesperadas.",
    "Nuestra amplia trayectoria nos permite abordar y concretar con éxito cada desafío operativo.",
  ],

  mission:
    "Ser para nuestros clientes un verdadero aliado estratégico, dando la confianza necesaria y el respaldo adecuado en cada proyecto realizado.",
  /* "Referentes", no "más competentes": lo corrigió el cliente el 29-12-2026. */
  vision:
    "Posicionarnos como una de las maestranzas metalmecánicas referentes de la Segunda Región, creciendo en capital humano y nuevas tecnologías.",

  /**
   * `scale` compensa la proporción de cada logotipo: los apilados necesitan
   * más altura que las tiras horizontales para pesar lo mismo en pantalla.
   */
  clients: [
    { name: "Molycop", logo: "/images/clients/molycop.png", scale: 1 },
    { name: "Finning", logo: "/images/clients/finning.png", scale: 1 },
    { name: "Vestas", logo: "/images/clients/vestas.png", scale: 1 },
    { name: "Nordex", logo: "/images/clients/nordex.png", scale: 1.15 },
    { name: "Elecmetal", logo: "/images/clients/elecmetal.png", scale: 1 },
    { name: "GR Ingeniería", logo: "/images/clients/gr.png", scale: 2 },
  ],

  /** Los 6 servicios oficiales de Brinell. No modificar sin confirmación. */
  services: [
    {
      number: "01",
      title: "Ingeniería y diseño de herramientas especiales",
      short: "Ingeniería y diseño",
      description:
        "Desarrollo de herramientas especiales a medida para requerimientos específicos de la industria minera e industrial.",
    },
    {
      number: "02",
      title: "Fabricación mecánica en máquinas convencionales y CNC",
      short: "Fabricación mecánica",
      description:
        "Mecanizado de precisión en torno, fresa y centros CNC para la fabricación de piezas y componentes industriales.",
    },
    {
      number: "03",
      title: "Recuperación integral de componentes hidráulicos",
      short: "Componentes hidráulicos",
      description:
        "Reparación, rectificado y recuperación integral de cilindros y componentes hidráulicos.",
    },
    {
      number: "04",
      title: "Balanceo dinámico",
      short: "Balanceo dinámico",
      description:
        "Equilibrado de precisión de rotores, ejes y componentes rotativos para eliminar vibración.",
    },
    {
      number: "05",
      title: "Fabricación, reparación y rediseño estructural",
      short: "Estructuras",
      description:
        "Fabricación, reparación y rediseño de estructuras metálicas: plataformas, soportes, jaulas y portales de izaje.",
    },
    {
      number: "06",
      title: "Extracción y ensamble por interferencia mediante equipos hidráulicos",
      short: "Ensamble por interferencia",
      description:
        "Montaje y desmontaje de componentes con ajuste por interferencia mediante equipos hidráulicos de alta presión.",
    },
  ],
} as const;

/**
 * Horario de atención. ⚠ PENDIENTE: lo tiene que confirmar Brinell.
 *
 * En cuanto esté, se escribe aquí en formato schema.org —por ejemplo
 * ["Mo-Fr 08:30-18:00", "Sa 09:00-13:00"]— y aparece solo en los datos
 * estructurados que lee Google y en la página de contacto. Mientras el
 * arreglo esté vacío, no se publica nada: es preferible no decir nada a
 * decir un horario equivocado.
 */
export const openingHours: string[] = [];

/** Dominio definitivo. En Vercel se define NEXT_PUBLIC_SITE_URL hasta conectarlo. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.brinell.cl";

export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${company.address.lat},${company.address.lng}`;
