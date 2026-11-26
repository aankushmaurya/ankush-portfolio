import withPWAInit from "@ducanh2912/next-pwa";

const isDev = process.env.NODE_ENV === "development";

const withPWA = withPWAInit({
  dest: "public",
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  workboxOptions: {
    disableDevLogs: true,
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

// Next 16 uses Turbopack by default. The PWA plugin is webpack-only, so:
//  - `next dev` (Turbopack) gets the plain config — PWA was disabled in dev anyway
//  - `next build --webpack` wraps it so the service worker is still generated
export default isDev ? nextConfig : withPWA(nextConfig);
