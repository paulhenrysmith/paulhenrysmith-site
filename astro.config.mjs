import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || process.env.URL || undefined,
  redirects: {
    "/projects": "/",
    "/wanderby": "/projects/wanderby/",
    "/methods": "/about/#approach",
    "/model-ux": "/about/#model-ux",
  },
});
