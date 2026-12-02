"use client";

import { company } from "@/data/company";

/**
 * Última red de seguridad: se muestra cuando falla el layout raíz, que es
 * justo lo que `error.tsx` no puede cubrir.
 *
 * Reemplaza el documento completo, así que no recibe las hojas de estilo
 * ni las tipografías del sitio. Por eso va todo en estilos en línea: es
 * la única forma de que no aparezca como texto suelto sobre blanco.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#070a10",
          color: "#fff",
          fontFamily:
            "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <title>Algo falló · {company.name}</title>

        <main style={{ width: "100%", maxWidth: 1120, margin: "0 auto", padding: "80px 24px" }}>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#f0cc42",
            }}
          >
            Algo falló
          </p>

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(1.9rem, 6vw, 3.6rem)",
              lineHeight: 1,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            El sitio no se pudo{" "}
            <span style={{ color: "#3678e4" }}>cargar</span>
          </h1>

          <p
            style={{
              margin: "26px 0 0",
              maxWidth: 520,
              fontSize: 16,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Fue un problema nuestro, no tuyo. Vuelve a intentarlo; si sigue
            igual, escríbenos directamente.
          </p>

          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 38,
              padding: "16px 30px",
              border: "none",
              cursor: "pointer",
              background: "#f0cc42",
              color: "#0a0d12",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              fontFamily: "inherit",
            }}
          >
            Reintentar
          </button>

          <p
            style={{
              margin: "48px 0 0",
              paddingTop: 26,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              fontSize: 14,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            O contáctanos directo:{" "}
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              style={{ color: "#fff", fontWeight: 600 }}
            >
              {company.phone}
            </a>{" "}
            ·{" "}
            <a
              href={`mailto:${company.emails.maestranza}`}
              style={{ color: "#fff", fontWeight: 600 }}
            >
              {company.emails.maestranza}
            </a>
          </p>

          {error.digest && (
            <p
              style={{
                marginTop: 12,
                fontSize: 12,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              Referencia: {error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
