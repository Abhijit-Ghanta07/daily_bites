import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Turbopack's persistent on-disk dev cache has repeatedly corrupted on
    // this machine (SST write/compaction failures that cascade into missing
    // build manifests and dev-server crashes) — disabled for stability.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
