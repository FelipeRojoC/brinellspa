# Pendientes · sitio Brinell

Estado al 29-12-2026. Marcar con `[x]` lo que se vaya cerrando.

---

## 1. Bloqueante: el formulario no entrega los correos

- [ ] **Credenciales de correo.** Sin `WEB3FORMS_KEY` ni SMTP, `/api/contact`
      cae al respaldo de FormSubmit, medido en 66 s. Vercel corta la función
      a los 10 s, así que **la cotización no le llega a nadie y el visitante
      no se entera**. Es lo único realmente roto del sitio.
- [ ] Cargar en Vercel: `SMTP_USER` y `SMTP_PASS` (o `WEB3FORMS_KEY`),
      `NEXT_PUBLIC_SITE_URL`, y `CONTACT_TO` si el destinatario cambia.

## 2. Dominio

`brinell.cl` ya existe y está vivo con el sitio viejo. Vence el 07-11-2028,
a nombre de BRINELL SpA. **El correo de la empresa viaja por esos mismos
registros DNS** (Google Workspace, 5 MX), así que cualquier movimiento mal
hecho deja a Brinell sin correo.

- [ ] Elegir camino:
      - **Corto** — cambiar sólo el A de `brinell.cl` y el CNAME de `www`
        donde están hoy. Los MX no se tocan. ~10 min, riesgo casi nulo.
      - **Cloudflare** — mover los nameservers y recrear todo: 5 MX, SPF,
        las dos verificaciones de Google y los subdominios. Más control,
        más trabajo, más superficie de error.
- [ ] Copiar la IP y el CNAME **del panel de Vercel** (Settings → Domains):
      son por proyecto, no los genéricos de los tutoriales.
- [ ] Si se usa Cloudflare, dejar la nube **gris** (sin proxy) o Vercel no
      puede validar el certificado.

## 3. SEO

Lo técnico ya está: sitemap, robots, canónicas, títulos y descripciones por
página, Open Graph y datos estructurados `ProfessionalService`.

- [ ] Search Console: ya hay dos verificaciones de Google en el DNS, hay que
      averiguar quién tiene la propiedad (probablemente quien hizo el sitio
      viejo) y mandar el sitemap.
- [ ] Perfil de Google Business. Para "maestranza Antofagasta" pesa más que
      el sitio entero. Las coordenadas del taller ya están puestas.
- [ ] La skill de SEO sirve recién cuando haya un mes de datos. Activarla
      antes no dice nada.

## 4. Esperando al cliente

- [ ] Las reseñas de cada servicio. Dijo el 29-12 que las manda durante el día.
- [ ] Misión resumida. La visión ya quedó corregida.
- [ ] Horario de atención. El hueco está listo y vacío en `data/company.ts`;
      mientras esté vacío no se publica nada.

## 5. Decisiones abiertas

- [ ] **Botón flotante de WhatsApp.** Sigue apuntando a maestranza
      (+56 9 4570 3762), que es el número que ya publica brinell.cl. En la
      página de contacto él puso gestión comercial primero, pero del botón
      no dijo nada.
- [ ] **Dos cabezales de perforadora.** El viejo quedó en fabricación
      mecánica y el nuevo en componentes hidráulicos, porque así los repartió.
      ¿Se juntan los dos en hidráulicos?
- [ ] **Marca de agua.** Las 13 fotos nuevas traen el logo Brinell incrustado
      y las 21 viejas no. En la misma galería se nota.
- [ ] **Balanceo dinámico en el sitemap.** Ya no se puede seleccionar en
      ninguna parte, pero la página sigue listada para Google. Dejarla es
      honesto (dice "en proceso"); sacarla también se puede.
- [ ] **Plancha de diamante "más realista".** La pidió en el video del 13-12
      diciendo que la tenía en el sitio viejo. Fui a ver: brinell.cl no tiene
      ninguna. No hay de dónde copiarla.
- [ ] **Minuto 05:48 del primer video.** En `/servicios`: "y esto que está
      aquí, no, porque esto sale en el otro lado". No logré determinar a qué
      apunta. Es el único punto de los tres videos sin resolver.

## 6. Fuera de alcance

- Aplicación para reemplazar la planilla Excel de control de trabajos
  (audios del 28-12). Es otro proyecto, no toca este sitio. No incluye
  facturación: eso lo sigue haciendo con su sistema actual.

---

## Cerrado

- [x] 29-12 · Las 13 fotos nuevas, repartidas como las repartió él.
- [x] 29-12 · Balanceo dinámico deja de ser seleccionable y queda "En proceso".
- [x] 29-12 · Visión: "referentes" en vez de "más competentes".
- [x] 24-12 · Icono de la pestaña sólo con la marca amarilla (versión 3.3).
- [x] 21-12 · Correcciones de los tres videos y las seis capturas (versión 3.1).
