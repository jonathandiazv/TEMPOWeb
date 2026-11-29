import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permet de tester le site en local depuis un téléphone sur le même wifi.
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
