import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "point-one",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-10-16",
    compatibilityFlags: ["nodejs_compat", "nodejs_compat_populate_process_env"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      // ADDED: issues tracking to match the remote dashboard
      issues: {
        enabled: true,
      },
    },
    env: {
      ASSETS: bindings.assets(),
      // IMAGES: bindings.images(),
      RESEND_API_KEY: bindings.secret(),
      VINEXT_KV_CACHE: bindings.kv({ id: "b258f528be1c49daa103153de5cc43cf" }),

      CONTACT_TO_EMAIL: bindings.text("pointoneconsult@gmail.com"),
      RESEND_FROM_EMAIL: bindings.text("inquiries@pointonehub.com"),
    },
  }),
});
