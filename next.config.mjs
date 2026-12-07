import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/webp"], deviceSizes: [480, 768, 1080, 1440, 1920], imageSizes: [96, 256, 384] },
  poweredByHeader: false,
  webpack(config) {
    config.resolve.alias["@"] = path.join(root, "src");
    return config;
  },
};
export default nextConfig;
