import type { MetadataRoute } from "next"
import { indexablePaths } from "@/lib/seo/metadata"
import { site } from "@/content/site"

/**
 * Fecha del último cambio de contenido de cada página (texto, enlaces o secciones; no retoques de estilo).
 * Hay que actualizarla a mano al cambiar una página.
 */
const lastModified: Record<(typeof indexablePaths)[number], string> = {
  "": "2026-12-11",
  "/servicios": "2026-12-11",
  "/fiscalidad-canaria": "2026-12-11",
  "/implementacion-odoo": "2026-09-01",
  "/plan-autonomos": "2026-12-11",
  "/plan-empresas": "2026-12-11",
  "/nosotros": "2026-10-05",
  "/asesoria-contable-tenerife": "2026-12-11",
  "/faq": "2026-12-11",
  "/contacto": "2026-11-16",
  "/aviso-legal": "2026-11-16",
  "/privacidad": "2026-11-16",
  "/cookies": "2026-06-24",
}

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: lastModified[path],
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/contacto" ||
            path === "/servicios" ||
            path === "/implementacion-odoo" ||
            path === "/fiscalidad-canaria" ||
            path === "/asesoria-contable-tenerife"
          ? 0.9
          : path.startsWith("/aviso-legal") ||
              path.startsWith("/privacidad") ||
              path.startsWith("/cookies")
            ? 0.3
            : 0.8,
  }))
}
