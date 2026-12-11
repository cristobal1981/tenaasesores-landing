import { contactForm } from "@/content/contact-form"
import { planCustomizeForm, type PlanCustomizeAudience, empresasEmployeeCountValidationMessage, empresasHasEmployeesValidationMessage } from "@/content/plan-customize-form"
import { isLikelyValidPhone } from "@/lib/contact/validate-inquiry"
import { isSubmittedTooFast } from "@/lib/forms/submit-timing"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type YesNoValue = "yes" | "no"
export type TaxRegionValue = "peninsula" | "canarias"

export type PlanCustomizeInquiryPayload = {
  audience: PlanCustomizeAudience
  isRegisteredAutonomo?: string
  willHireEmployees?: string
  isNewConstitution?: string
  hasEmployees?: string
  employeeCount?: string
  annualRevenue?: string
  services?: string[]
  activity?: string
  taxRegion?: string
  name?: string
  email?: string
  phone?: string
  notes?: string
  privacyAccepted?: boolean
  company?: string
  formElapsedMs?: number
}

export type ValidatedPlanCustomizeInquiry = {
  audience: PlanCustomizeAudience
  isRegisteredAutonomo: YesNoValue
  willHireEmployees: YesNoValue
  isNewConstitution: YesNoValue
  hasEmployees: YesNoValue
  employeeCount?: number
  annualRevenue: string
  services: string[]
  activity: string
  taxRegion: TaxRegionValue
  name: string
  email: string
  phone?: string
  notes?: string
}

export type PlanCustomizeValidationErrorCode =
  | "honeypot"
  | "too_fast"
  | "audience"
  | "invalid_body"

export type PlanCustomizeValidationResult =
  | { ok: true; data: ValidatedPlanCustomizeInquiry }
  | { ok: false; code: PlanCustomizeValidationErrorCode }

export function isValidAnnualRevenueInput(raw: string): boolean {
  const digits = raw.replace(/\D/g, "")
  if (
    digits.length < planCustomizeForm.limits.revenueDigitsMin ||
    digits.length > planCustomizeForm.limits.revenueDigitsMax
  ) {
    return false
  }
  const value = Number.parseInt(digits, 10)
  return Number.isFinite(value) && value > 0
}

/** Quien está empezando (sin alta o de nueva constitución) puede no facturar todavía. */
export function isStartingBusiness(
  audience: PlanCustomizeAudience,
  values: { isRegisteredAutonomo: string; isNewConstitution: string },
): boolean {
  return audience === "autonomos"
    ? values.isRegisteredAutonomo === "no"
    : values.isNewConstitution === "yes"
}

function parseYesNo(value: unknown): YesNoValue | null {
  return value === "yes" || value === "no" ? value : null
}

function parseTaxRegion(value: unknown): TaxRegionValue | null {
  return value === "peninsula" || value === "canarias" ? value : null
}

function allowedServiceValues(audience: PlanCustomizeAudience): Set<string> {
  return new Set(
    planCustomizeForm.step2.serviceOptions[audience].map((option) => option.value)
  )
}

export type PlanCustomizeStepValues = {
  isRegisteredAutonomo: string
  willHireEmployees: string
  isNewConstitution: string
  hasEmployees: string
  employeeCount: string
  annualRevenue: string
  services: string[]
  activity: string
  taxRegion: string
  name: string
  email: string
  phone: string
  privacyAccepted: boolean
}

export type PlanCustomizeFieldKey = keyof PlanCustomizeStepValues

export type PlanCustomizeStepValidationError = {
  field: PlanCustomizeFieldKey
  message: string
}

export function getPlanCustomizeStepValidationError(
  currentStep: number,
  audience: PlanCustomizeAudience,
  values: PlanCustomizeStepValues
): PlanCustomizeStepValidationError | null {
  if (currentStep === 1) {
    if (audience === "autonomos") {
      if (!parseYesNo(values.isRegisteredAutonomo)) {
        return { field: "isRegisteredAutonomo", message: planCustomizeForm.validation.registeredAutonomo }
      }
      if (!parseYesNo(values.willHireEmployees)) {
        return { field: "willHireEmployees", message: planCustomizeForm.validation.hireEmployees }
      }
      if (values.willHireEmployees === "yes") {
        const count = Number.parseInt(values.employeeCount, 10)
        if (!Number.isFinite(count) || count < 1) {
          return {
            field: "employeeCount",
            message: planCustomizeForm.validation.employeeCountAutonomo,
          }
        }
      }
    } else {
      if (!parseYesNo(values.isNewConstitution)) {
        return { field: "isNewConstitution", message: planCustomizeForm.validation.newConstitution }
      }
      if (!parseYesNo(values.hasEmployees)) {
        return {
          field: "hasEmployees",
          message: empresasHasEmployeesValidationMessage(values.isNewConstitution),
        }
      }
      if (values.hasEmployees === "yes") {
        const count = Number.parseInt(values.employeeCount, 10)
        if (!Number.isFinite(count) || count < 1) {
          return {
            field: "employeeCount",
            message: empresasEmployeeCountValidationMessage(values.isNewConstitution),
          }
        }
      }
    }
    const noRevenueYet =
      isStartingBusiness(audience, values) && /^0*$/.test(values.annualRevenue.trim())
    if (!noRevenueYet && !isValidAnnualRevenueInput(values.annualRevenue)) {
      return { field: "annualRevenue", message: planCustomizeForm.validation.revenue }
    }
    return null
  }

  if (currentStep === 2) {
    if (values.services.length === 0) {
      return { field: "services", message: planCustomizeForm.validation.services }
    }
    return null
  }

  if (currentStep === 3) {
    const activityTrimmed = values.activity.trim()
    if (
      activityTrimmed.length < planCustomizeForm.limits.activityMin ||
      activityTrimmed.length > planCustomizeForm.limits.activityMax
    ) {
      return { field: "activity", message: planCustomizeForm.validation.activity }
    }
    if (!parseTaxRegion(values.taxRegion)) {
      return { field: "taxRegion", message: planCustomizeForm.validation.taxRegion }
    }
    if (!values.name.trim()) {
      return { field: "name", message: planCustomizeForm.validation.name }
    }
    if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
      return { field: "email", message: planCustomizeForm.validation.email }
    }
    if (values.phone.trim().length > 0 && !isLikelyValidPhone(values.phone)) {
      return { field: "phone", message: contactForm.messages.phoneInvalid }
    }
    if (!values.privacyAccepted) {
      return { field: "privacyAccepted", message: planCustomizeForm.validation.privacy }
    }
  }

  return null
}

export function validatePlanCustomizeInquiry(input: PlanCustomizeInquiryPayload): PlanCustomizeValidationResult {
  if (typeof input.company === "string" && input.company.trim().length > 0) {
    return { ok: false, code: "honeypot" }
  }

  if (isSubmittedTooFast(input.formElapsedMs, contactForm.limits.minSubmitDelayMs)) {
    return { ok: false, code: "too_fast" }
  }

  const audience = input.audience
  if (audience !== "autonomos" && audience !== "empresas") {
    return { ok: false, code: "audience" }
  }

  const stepValues = {
    isRegisteredAutonomo:
      typeof input.isRegisteredAutonomo === "string" ? input.isRegisteredAutonomo : "",
    willHireEmployees:
      typeof input.willHireEmployees === "string" ? input.willHireEmployees : "",
    isNewConstitution:
      typeof input.isNewConstitution === "string" ? input.isNewConstitution : "",
    hasEmployees: typeof input.hasEmployees === "string" ? input.hasEmployees : "",
    employeeCount: typeof input.employeeCount === "string" ? input.employeeCount : "",
    annualRevenue: typeof input.annualRevenue === "string" ? input.annualRevenue : "",
    services: Array.isArray(input.services)
      ? input.services.filter((item): item is string => typeof item === "string")
      : [],
    activity: typeof input.activity === "string" ? input.activity : "",
    taxRegion: typeof input.taxRegion === "string" ? input.taxRegion : "",
    name: typeof input.name === "string" ? input.name : "",
    email: typeof input.email === "string" ? input.email : "",
    phone: typeof input.phone === "string" ? input.phone : "",
    privacyAccepted: input.privacyAccepted === true,
  }

  for (let step = 1; step <= 3; step += 1) {
    if (getPlanCustomizeStepValidationError(step, audience, stepValues) !== null) {
      return { ok: false, code: "invalid_body" }
    }
  }

  const allowedServices = allowedServiceValues(audience)
  const services = stepValues.services.filter((value) => allowedServices.has(value))
  if (services.length === 0) {
    return { ok: false, code: "invalid_body" }
  }

  const notesRaw = typeof input.notes === "string" ? input.notes.trim() : ""
  if (notesRaw.length > planCustomizeForm.limits.notesMax) {
    return { ok: false, code: "invalid_body" }
  }

  const isRegisteredAutonomo =
    audience === "autonomos" ? parseYesNo(stepValues.isRegisteredAutonomo) : "no"
  const willHireEmployees =
    audience === "autonomos" ? parseYesNo(stepValues.willHireEmployees) : "no"
  const isNewConstitution =
    audience === "empresas" ? parseYesNo(stepValues.isNewConstitution) : "no"
  const hasEmployees = audience === "empresas" ? parseYesNo(stepValues.hasEmployees) : "no"

  if (
    !isRegisteredAutonomo ||
    !willHireEmployees ||
    !isNewConstitution ||
    !hasEmployees
  ) {
    return { ok: false, code: "invalid_body" }
  }

  const employeeCount =
    (audience === "empresas" && hasEmployees === "yes") ||
    (audience === "autonomos" && willHireEmployees === "yes")
      ? Number.parseInt(stepValues.employeeCount, 10)
      : undefined

  return {
    ok: true,
    data: {
      audience,
      isRegisteredAutonomo,
      willHireEmployees,
      isNewConstitution,
      hasEmployees,
      employeeCount,
      // "0" mantiene la línea de facturación que n8n lee para elegir el tramo del presupuesto.
      annualRevenue: stepValues.annualRevenue.replace(/\D/g, "") || "0",
      services,
      activity: stepValues.activity.trim(),
      taxRegion: parseTaxRegion(stepValues.taxRegion)!,
      name: stepValues.name.trim(),
      email: stepValues.email.trim().toLowerCase(),
      phone: stepValues.phone.trim() || undefined,
      notes: notesRaw || undefined,
    },
  }
}
