import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      /**
       * /trabajos dejó de existir el 13-12-2026: las fotos pasaron a vivir
       * dentro de cada servicio. La URL alcanzó a estar publicada, así que
       * se redirige en vez de devolver 404. Permanente para que Google
       * traspase lo poco o mucho que hubiera acumulado.
       */
      { source: "/trabajos", destination: "/servicios", permanent: true },
    ];
  },
};

export default nextConfig;
