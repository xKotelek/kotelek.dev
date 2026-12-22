import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PUBLIC_DIR = join(process.cwd(), "public");
const VERSIONED_DIRS = ["projects", "projects/shots"];
const IMAGE_FILE = /\.(png|webp|jpe?g|avif)$/;

function assetVersions() {
  const files = ["memoji.png"];
  for (const dir of VERSIONED_DIRS) {
    for (const name of readdirSync(join(PUBLIC_DIR, dir))) {
      if (IMAGE_FILE.test(name)) files.push(`${dir}/${name}`);
    }
  }
  return Object.fromEntries(
    files.map((file) => [`/${file}`, createHash("md5").update(readFileSync(join(PUBLIC_DIR, file))).digest("hex").slice(0, 8)])
  );
}

process.env.XK_BUILD_ID ||=
  process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36);

const IMMUTABLE = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
const WEEK = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];
const VERSIONED = [{ type: "query", key: "v" }];

const DEV = process.env.NODE_ENV === "development";

const CSP = {
  "default-src": ["'self'"],
  "script-src": ["'self'", "'unsafe-inline'", ...(DEV ? ["'unsafe-eval'"] : []), "https://va.vercel-scripts.com", "https://vercel.live"],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:", "https://vercel.live", "https://vercel.com"],
  "font-src": ["'self'", "data:", "https://vercel.live", "https://assets.vercel.com"],
  "connect-src": ["'self'", "https://vercel.live", "wss://ws-us3.pusher.com", "https://va.vercel-scripts.com"],
  "frame-src": ["'self'", "https://vercel.live"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
  "upgrade-insecure-requests": [],
};

const CONTENT_SECURITY_POLICY = Object.entries(CSP)
  .map(([directive, sources]) => [directive, ...sources].join(" "))
  .join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const STATIC_IMAGES = ["/projects/shots/:file*", "/projects/:file([a-z0-9-]+\\.png)", "/memoji.png"];

const UNPREFIXED_EXCLUDE = [
  "pl",
  "en",
  "_next",
  "_vercel",
  "api",
  "og",
  "opengraph-image",
  "twitter-image",
  "icon",
  "apple-icon",
  "icons",
  "favicon\\.ico",
  "sitemap\\.xml",
  "robots\\.txt",
  "manifest\\.webmanifest",
];

const UNPREFIXED = `/:first((?!(?:${UNPREFIXED_EXCLUDE.join("|")})(?:$|[^a-z0-9-]))[^/]+)/:rest*`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  env: {
    NEXT_PUBLIC_BUILD_ID: process.env.XK_BUILD_ID,
    NEXT_PUBLIC_ASSET_V: JSON.stringify(assetVersions()),
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      ...STATIC_IMAGES.flatMap((source) => [
        { source, has: VERSIONED, headers: IMMUTABLE },
        { source, missing: VERSIONED, headers: WEEK },
      ]),
      { source: "/icons/:file*", headers: WEEK },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/en" },
        { source: UNPREFIXED, destination: "/en/:first/:rest*" },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/services/ios-apps", destination: "/services/mobile-apps", permanent: true },
      { source: "/pl/uslugi/aplikacje-ios", destination: "/pl/uslugi/aplikacje-mobilne", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "kotelek.dev" }],
        destination: "https://www.kotelek.dev/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
