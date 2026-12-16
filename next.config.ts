import type { NextConfig } from "next";

// Para la demo en GitHub Pages: sitio estático servido desde /atlas-de-sellos-practica.
// En desarrollo local NEXT_PUBLIC_BASE_PATH no está definido y la app corre en la raíz.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
