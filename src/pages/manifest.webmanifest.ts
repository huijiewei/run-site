import type { APIRoute } from "astro";
import { SITE } from "../config";

const manifest = {
  name: SITE.title,
  short_name: SITE.title,
  description: SITE.description,
  lang: SITE.locale,
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#fdfdfd",
  theme_color: "#006cac",
  icons: [
    { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
    { src: "/icon-mask.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
  ],
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify(manifest, null, 2), {
    headers: { "Content-Type": "application/manifest+json" },
  });
