"use client"

import { useState, useSyncExternalStore } from "react"
import { MarketingSectionHeading } from "@/components/layout/marketing-section-heading"
import { SectionShell } from "@/components/layout/section-shell"
import { TextLinkWithIcon } from "@/components/ui/text-link"
import { planYear, type PlanYearArea } from "@/content/site"
import { cn } from "@/lib/utils"

type PlanYearProps = {
  support: {
    title: string
    areas: readonly PlanYearArea[]
    links: readonly { label: string; href: string }[]
  }
}

const toneColor: Record<PlanYearArea["tone"], string> = {
  contable: "var(--service-contable)",
  fiscal: "var(--service-fiscal)",
  laboral: "var(--service-laboral)",
}

const noSubscription = () => () => {}

/** Mes del visitante. En el servidor se pinta enero y el navegador lo corrige al hidratar. */
function useCurrentMonth() {
  return useSyncExternalStore(
    noSubscription,
    () => new Date().getMonth(),
    () => 0,
  )
}

/** Una fila del calendario: banda continua si es mensual, bloques en los meses con plazo si no. */
function Track({ area, selected }: { area: PlanYearArea; selected: number }) {
  return (
    <div className="grid grid-cols-12" aria-hidden>
      {planYear.months.map((month, index) => {
        const active = index === selected
        const monthly = !area.deadlines
        const marked = area.deadlines?.includes(index) ?? true
        return (
          <div key={month} className="flex h-9 items-center md:h-12">
            {marked ? (
              <span
                className={cn(
                  "block h-6 w-full transition-opacity duration-200 motion-reduce:transition-none md:h-8",
                  monthly && index === 0 && "rounded-l-full",
                  monthly && index === 11 && "rounded-r-full",
                  !monthly && "mx-px rounded-md md:mx-1",
                  !active && "opacity-45",
                )}
                style={
                  area.optional
                    ? {
                        background: `repeating-linear-gradient(135deg, ${toneColor[area.tone]} 0 5px, transparent 5px 10px)`,
                      }
                    : { background: toneColor[area.tone] }
                }
              />
            ) : (
              <span
                className={cn(
                  "mx-auto block rounded-full",
                  active ? "size-2.5 bg-on-light" : "size-1 bg-on-light/25",
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export function PlanYear({ support }: PlanYearProps) {
  const today = useCurrentMonth()
  const [choice, setChoice] = useState<number | null>(null)
  const selected = choice ?? today

  return (
    <section className="bg-surface-light py-14 md:py-24">
      <SectionShell>
        <MarketingSectionHeading
          badge={planYear.badge}
          title={support.title}
          subtitle={planYear.hint}
          tone="light"
          size="compact"
          className="mb-8 md:mb-12"
        />

        <div className="mx-auto max-w-5xl">
          <div className="mb-2 grid grid-cols-12" role="group" aria-label={planYear.hint}>
            {planYear.months.map((month, index) => (
              <button
                key={month}
                type="button"
                onClick={() => setChoice(index)}
                aria-pressed={index === selected}
                aria-label={month}
                className={cn(
                  "h-11 cursor-pointer rounded-lg text-sm font-semibold transition-colors focus-visible:ring-[3px] focus-visible:ring-agua focus-visible:outline-none",
                  index === selected
                    ? "bg-on-light text-on-dark"
                    : "text-muted-on-light hover:bg-on-light/8 hover:text-on-light",
                )}
              >
                <span className="md:hidden">{month.slice(0, 1)}</span>
                <span className="hidden md:inline">{month.slice(0, 3)}</span>
              </button>
            ))}
          </div>

          {support.areas.map((area) => (
            <Track key={area.title} area={area} selected={selected} />
          ))}

          <div className="mt-6 rounded-2xl bg-surface-dark p-5 md:mt-8 md:p-8" aria-live="polite">
            <p className="mb-5 flex flex-wrap items-center gap-3 md:mb-7">
              <span className="text-3xl font-semibold tracking-tight text-on-dark md:text-4xl">
                En {planYear.months[selected].toLowerCase()}
              </span>
              {selected === today ? (
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {planYear.thisMonth}
                </span>
              ) : null}
            </p>
            {/* Los doce meses van en el HTML para que buscadores e IA lean el año entero. */}
            {planYear.months.map((month, index) => (
              <div key={month} hidden={index !== selected}>
                <div className="grid gap-6 md:grid-cols-3 md:gap-8">
                  {support.areas.map((area) => (
                    <div key={area.title}>
                      <h3 className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-on-dark">
                        <span
                          aria-hidden
                          className="size-2.5 rounded-full"
                          style={{ background: toneColor[area.tone] }}
                        />
                        {area.title}
                      </h3>
                      <p className="mb-1 text-base leading-snug font-semibold text-on-dark">
                        {area.months[index][0]}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-on-dark">{area.months[index][1]}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-x-8 text-sm [&_a]:min-h-11 [&_a]:text-agua [&_a:hover]:text-on-light">
            {support.links.map((link) => (
              <TextLinkWithIcon key={link.href} href={link.href} tone="light" className="font-semibold">
                {link.label}
              </TextLinkWithIcon>
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
