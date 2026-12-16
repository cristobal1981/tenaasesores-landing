"use client"

import { BadgeCheck, Factory, FileText, FlaskConical, Landmark, Package, PiggyBank, Store, TrendingUp, type LucideIcon } from "lucide-react"
import { CtaBrisaBand } from "@/components/landing/cta-brisa-band"
import { DarkPageHero } from "@/components/layout/dark-page-hero"
import { FaqAccordionList } from "@/components/faq/faq-accordion-list"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"
import { CoverageDispatchMap } from "@/components/pages/coverage-dispatch-map"
import { MarketingSectionHeading } from "@/components/layout/marketing-section-heading"
import { SectionShell } from "@/components/layout/section-shell"
import { TextLinkWithIcon } from "@/components/ui/text-link"
import { canariasMap } from "@/content/canarias-map"
import { fiscalidadCanaria } from "@/content/fiscalidad-canaria"
import { faqSections } from "@/content/faq"

const topicIcons: readonly LucideIcon[] = [FileText, Store, Landmark, Package]
const incentiveIcons: readonly LucideIcon[] = [BadgeCheck, PiggyBank, Factory, TrendingUp]

// Sección "servicios" definida en content/faq.ts — garantizada por contenido interno.
const fiscalFaqSection = faqSections.find((section) => section.slug === "servicios")!

export function FiscalidadCanariaPage() {
  const { hero, intro, topics, incentives, cta } = fiscalidadCanaria

  return (
    <main className="min-h-screen bg-background">
      <DarkPageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        align="center"
        className="border-b-0"
      />

      <section className="relative overflow-hidden bg-background py-16 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle_at_15%_90%,rgba(1,99,92,0.14),transparent_42%)",
          }}
        />
        <SectionShell className="relative">
          <FadeIn className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-center lg:gap-10 xl:gap-12">
            <MarketingSectionHeading
              badge={intro.badge}
              title={intro.title}
              subtitle={intro.description}
              align="left"
              size="compact"
              className="max-w-xl"
            />
            {/* En móvil el mapa va primero: separa la cabecera de este texto, que tienen la misma estructura. */}
            <div className="order-first lg:order-none">
              <CoverageDispatchMap map={canariasMap} />
            </div>
          </FadeIn>
        </SectionShell>
      </section>

      <section className="border-t border-on-light/10 bg-surface-light py-16 md:py-24">
        <SectionShell>
          <MarketingSectionHeading
            badge={topics.badge}
            title={topics.title}
            size="compact"
            tone="light"
            className="mb-14 max-w-3xl"
          />

          <StaggerContainer
            className="grid grid-cols-1 gap-10 sm:grid-cols-2"
            staggerDelay={0.08}
          >
            {topics.items.map((topic, index) => {
              const Icon = topicIcons[index]
              return (
                <StaggerItem key={topic.title}>
                  <h3 className="mb-2 flex items-start gap-2 text-base font-semibold text-on-light">
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent-on-light" aria-hidden />
                    {topic.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-light-muted">
                    {topic.description}
                  </p>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </SectionShell>
      </section>

      <section className="border-t border-agua/30 bg-background py-16 md:py-24">
        <SectionShell>
          <MarketingSectionHeading
            badge={incentives.badge}
            title={incentives.title}
            size="compact"
            className="mb-14 max-w-3xl"
          />

          <StaggerContainer
            className="grid grid-cols-1 gap-10 sm:grid-cols-2"
            staggerDelay={0.08}
          >
            {incentives.items.map((item, index) => {
              const Icon = incentiveIcons[index]
              return (
                <StaggerItem key={item.title}>
                  <h3 className="mb-2 flex items-start gap-2 text-base font-semibold text-on-dark">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>
                      {item.title}
                      {"note" in item ? <span className="text-primary">*</span> : null}
                    </span>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-on-dark">{item.description}</p>
                  {"note" in item ? (
                    <p className="mt-2 text-xs text-muted-on-dark">
                      <span className="text-primary">*</span>
                      {item.note}
                    </p>
                  ) : null}
                </StaggerItem>
              )
            })}
          </StaggerContainer>

          <FadeIn className="mt-12 rounded-2xl border border-primary/30 bg-agua/10 p-6 sm:p-8">
            <h3 className="mb-2 flex items-start gap-2 text-lg font-semibold text-on-dark">
              <FlaskConical className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
              {incentives.highlight.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-on-dark">
              {incentives.highlight.description}
            </p>

            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {incentives.highlight.rates.map((rate) => (
                <li
                  key={rate.label}
                  className="flex flex-col items-center rounded-xl bg-background/60 px-4 py-6 text-center tabular-nums"
                >
                  <p className="flex-1 text-sm text-on-dark">{rate.label}</p>
                  <p className="mt-3 text-4xl font-bold text-primary">{rate.canarias}</p>
                  <p className="mt-1 text-sm text-muted-on-dark">Régimen general: {rate.general}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        </SectionShell>
      </section>

      <section className="border-t border-on-light/10 bg-surface-light py-20 md:py-24">
        <SectionShell innerClassName="max-w-3xl">
          <MarketingSectionHeading
            badge={fiscalFaqSection.title}
            title="Preguntas frecuentes"
            subtitle={fiscalFaqSection.description}
            tone="light"
            className="mb-12"
          />

          <FaqAccordionList items={fiscalFaqSection.items} sectionLabel={fiscalFaqSection.title} />

          <div className="mt-10 text-center">
            <TextLinkWithIcon href="/faq#servicios" tone="light">
              Ver todas las preguntas frecuentes
            </TextLinkWithIcon>
          </div>
        </SectionShell>
      </section>

      <CtaBrisaBand title={cta.title} label={cta.label} />
    </main>
  )
}
