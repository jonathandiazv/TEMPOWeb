import type { NextConfig } from "next";

// Sur GitHub Pages, le site vit sous /TEMPOWeb (variable définie par le déploiement).
// En local, le préfixe est vide.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  // Permet de tester le site en local depuis un téléphone sur le même wifi.
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
