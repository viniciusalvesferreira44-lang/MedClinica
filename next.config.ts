import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Evita que o Next infira a raiz do workspace a partir de lockfiles externos.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
