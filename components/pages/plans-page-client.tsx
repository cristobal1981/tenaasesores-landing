"use client"

import "./plans-page.css"
import { useId, useRef, useState } from "react"
import { ArrowRight, Phone } from "lucide-react"
import { SectionShell } from "@/components/layout/section-shell"
import { PlanCallForm } from "@/components/pages/plan-call-form"
import { PlanCustomizeWizard } from "@/components/pages/plan-customize-wizard"
import { PlanYear } from "@/components/pages/plan-year"
import { ChecklistItem } from "@/components/ui/checklist-item"
import { MarketingButton } from "@/components/ui/marketing-button"
import { planCallForm, planCustomizeForm } from "@/content/plan-customize-form"
import { site } from "@/content/site"
import { plansByAudience } from "@/src/shared/config/site"
import { cn } from "@/lib/utils"

type PlansAudience = keyof typeof plansByAudience
type PlanTier = (typeof plansByAudience)[PlansAudience]["tiers"][number]

const cardClass = (highlight: boolean, selected: boolean) =>
  cn(
    "relative isolate flex flex-col rounded-2xl border p-5 sm:p-6",
    highlight
      ? "border-primary/45 bg-gradient-to-br from-agua/60 via-agua/25 to-card"
      : "border-agua/35 bg-card/80",
    selected && "border-primary ring-1 ring-primary",
  )

/** Resplandor y etiqueta de la tarjeta destacada. */
function Highlight({ tier }: { tier: PlanTier }) {
  if (!tier.highlight) return null
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
        <span className="absolute -top-16 -right-10 size-56 rounded-full bg-primary/12 blur-3xl" />
        <span className="absolute -bottom-20 left-1/4 size-48 rounded-full bg-turquesa/10 blur-3xl" />
      </span>
      <span className="absolute top-0 right-5 -translate-y-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
        {"badge" in tier && tier.badge ? tier.badge : "Recomendado"}
      </span>
    </>
  )
}

function Price({ tier }: { tier: PlanTier }) {
  return (
    <p className="flex items-baseline gap-2 tabular-nums">
      {"price" in tier && tier.price ? (
        <>
          <span className="text-sm font-semibold text-primary">desde</span>
          <span className="text-4xl font-bold tracking-tight text-on-dark">{tier.price} €</span>
          <span className="text-sm text-muted-on-dark">/mes</span>
        </>
      ) : (
        <span className="text-3xl font-bold tracking-tight text-on-dark">A medida</span>
      )}
    </p>
  )
}

function PlanCard({ tier, selected, onSelect }: { tier: PlanTier; selected: boolean; onSelect: () => void }) {
  return (
    <article className={cardClass(tier.highlight, selected)}>
      <Highlight tier={tier} />
      <h3 className="text-2xl font-semibold text-on-dark">{tier.name}</h3>
      <p className="mt-1 mb-4 text-sm text-on-dark/80">{tier.audience}</p>
      <Price tier={tier} />
      <ul className="my-5 grid gap-2.5">
        {tier.items.map((item) => (
          <ChecklistItem key={item} icon="check-circle" className="gap-2.5" textClassName="text-sm text-on-dark">
            {item}
          </ChecklistItem>
        ))}
      </ul>
      <MarketingButton
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        marketingVariant={tier.highlight ? "primary" : "secondary"}
        className={cn(
          "mt-auto min-h-12 w-full",
          !tier.highlight && "border border-primary/60 bg-transparent hover:bg-primary/10",
        )}
      >
        {tier.ctaLabel}
        <ArrowRight aria-hidden className="h-4 w-4" />
      </MarketingButton>
    </article>
  )
}

/** Tarjetas a un lado y formulario al otro: el plan elegido decide qué se pide. */
export function PlansPageClient({ audience }: { audience: PlansAudience }) {
  const plans = plansByAudience[audience]
  const tiers: readonly PlanTier[] = plans.tiers
  const headingId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const [chosen, setChosen] = useState(() => (tiers.find((tier) => tier.highlight) ?? tiers[0]).name)
  const [wantsCall, setWantsCall] = useState(false)

  const tier = tiers.find((item) => item.name === chosen) ?? tiers[0]
  const fixed = tier.kind === "fixed"
  const showCall = fixed || wantsCall
  const price = "price" in tier && tier.price ? ` · desde ${tier.price} €/mes` : ""

  const select = (name: PlanTier["name"]) => {
    setChosen(name)
    setWantsCall(false)
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    panelRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" })
    panelRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <section className="pb-14 md:pb-24">
        <SectionShell>
          <h2 className="sr-only">Planes y precios</h2>
          <p className="-mt-8 mb-6 flex justify-center lg:hidden">
            <a
              href={site.phone.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/60 px-5 text-sm font-semibold text-on-dark"
            >
              <Phone aria-hidden className="size-4 text-primary" />
              {planCallForm.callUs} {site.phone.display}
            </a>
          </p>
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:items-start">
            <div className="grid gap-6">
              {tiers.map((item) => (
                <PlanCard
                  key={item.name}
                  tier={item}
                  selected={tiers.length > 1 && item.name === tier.name}
                  onSelect={() => select(item.name)}
                />
              ))}
              <p className="text-center text-sm leading-relaxed text-muted-on-dark">{plans.planNote}</p>
            </div>

            <div
              ref={panelRef}
              id={planCustomizeForm.sectionId}
              tabIndex={-1}
              data-plan-form
              className="scroll-mt-20 rounded-2xl border p-5 focus:outline-none sm:p-6 md:p-8"
            >
              {/* Los dos formularios siguen montados para no perder lo escrito al cambiar. */}
              <div hidden={showCall}>
                <PlanCustomizeWizard
                  audience={audience}
                  sectionTitleId={headingId}
                  onRequestCall={() => setWantsCall(true)}
                />
              </div>
              <div hidden={!showCall}>
                <PlanCallForm
                  title={fixed ? `Plan ${tier.name}${price}` : planCallForm.customTitle}
                  lead={fixed ? planCallForm.fixedLead : planCallForm.customLead}
                  message={planCallForm.message
                    .replace("{plan}", tier.name)
                    .replace("{audience}", audience === "autonomos" ? "autónomos" : "empresas")}
                  onBack={fixed ? undefined : () => setWantsCall(false)}
                />
              </div>
              <p className="mt-6 border-t border-agua/30 pt-4 text-center text-sm leading-relaxed text-muted-on-dark">
                {planCallForm.response} <br className="sm:hidden" />
                <a href={site.phone.href} className="font-semibold text-on-dark hover:text-primary">
                  {site.phone.display}
                </a>
                {" · "}
                <a href={`mailto:${site.email}`} className="font-semibold text-on-dark hover:text-primary">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </SectionShell>
      </section>

      <PlanYear support={plans.support} />
    </>
  )
}
