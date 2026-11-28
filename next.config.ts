import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Server mandiri untuk container: hasil build berisi server.js + dependensi
  // minimal, tanpa perlu node_modules penuh saat runtime.
  output: "standalone",
  // Gambar lokal disajikan apa adanya oleh nginx/Next tanpa optimizer sharp.
  images: { unoptimized: true },
};

export default nextConfig;
