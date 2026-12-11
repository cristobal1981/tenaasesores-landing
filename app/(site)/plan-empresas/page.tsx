import type { Metadata } from "next"
import { PlansPage } from "@/components/pages/plans-page"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbSchema } from "@/lib/seo/structured-data"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Plan para empresas y pymes — asesoría online | tenaasesores",
  description:
    "Asesoría en Tenerife para empresas y pymes: contabilidad, fiscal y laboral a medida. Desde 150 €/mes, con propuesta clara antes de contratar.",
  path: "/plan-empresas",
})

export default function PlanEmpresasRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Plan empresas", path: "/plan-empresas" },
        ])}
      />
      <PlansPage audience="empresas" />
    </>
  )
}
