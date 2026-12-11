"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { DarkFormField } from "@/components/forms/dark-form-field"
import { FieldErrorText } from "@/components/forms/field-error-text"
import { FormStatusMessage } from "@/components/forms/form-status-message"
import { FormSubmissionSuccess } from "@/components/forms/form-submission-success"
import { HoneypotField } from "@/components/forms/honeypot-field"
import { Input } from "@/components/ui/input"
import { MarketingButton } from "@/components/ui/marketing-button"
import { contactForm } from "@/content/contact-form"
import { planCallForm } from "@/content/plan-customize-form"
import { canSubmitContactFromClient, recordContactClientSubmission } from "@/lib/contact/rate-limit"
import { isLikelyValidPhone, isValidEmail } from "@/lib/contact/validate-inquiry"
import { resolveFormApiErrorMessage, type FormApiPayload } from "@/lib/forms/form-api-response"
import { formSubmitStubDelayMs, isFormSubmitStubEnabled } from "@/lib/forms/form-submit-stub"
import { formElapsedSince, startFormTimer } from "@/lib/forms/submit-timing"

type PlanCallFormProps = {
  title: string
  lead: string
  /** Texto que llega al CRM, con el plan que la persona estaba mirando. */
  message: string
  /** Solo cuando se puede volver al cuestionario. */
  onBack?: () => void
}

type TextKey = "name" | "phone" | "email"
type Errors = Partial<Record<TextKey | "privacy", string>>

const fields = [
  { key: "name", label: planCallForm.nameLabel, type: "text", autoComplete: "name" },
  { key: "phone", label: planCallForm.phoneLabel, type: "tel", autoComplete: "tel" },
  { key: "email", label: planCallForm.emailLabel, type: "email", autoComplete: "email" },
] as const

function validate(values: Record<TextKey, string>, privacy: boolean): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = contactForm.messages.nameRequired
  if (!values.phone.trim()) errors.phone = contactForm.messages.phoneRequired
  else if (!isLikelyValidPhone(values.phone)) errors.phone = contactForm.messages.phoneInvalid
  if (!isValidEmail(values.email)) errors.email = contactForm.messages.emailInvalid
  if (!privacy) errors.privacy = contactForm.messages.privacyRequired
  return errors
}

/** Vía corta: tres datos y que le llamen. Entra por el mismo envío que /contacto. */
export function PlanCallForm({ title, lead, message, onBack }: PlanCallFormProps) {
  const id = useId()
  const startedAtRef = useRef(0)
  const [values, setValues] = useState({ name: "", phone: "", email: "" })
  const [privacy, setPrivacy] = useState(false)
  const [company, setCompany] = useState("")
  const [ready, setReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [failure, setFailure] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})

  useEffect(() => {
    startedAtRef.current = startFormTimer()
    const timer = window.setTimeout(() => setReady(true), contactForm.limits.minSubmitDelayMs)
    return () => window.clearTimeout(timer)
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFailure(null)

    const found = validate(values, privacy)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }

    if (isFormSubmitStubEnabled()) {
      setSending(true)
      await new Promise((resolve) => window.setTimeout(resolve, formSubmitStubDelayMs))
      setSending(false)
      setSuccess(contactForm.success.body)
      return
    }

    if (!canSubmitContactFromClient()) {
      setFailure(contactForm.messages.rateLimit)
      return
    }

    setSending(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          message,
          privacyAccepted: privacy,
          company,
          formElapsedMs: formElapsedSince(startedAtRef.current),
        }),
      })
      const payload = (await response.json()) as FormApiPayload
      const apiError = resolveFormApiErrorMessage(response, payload, {
        rateLimit: contactForm.messages.rateLimit,
        duplicateLead: contactForm.messages.duplicateLead,
        webhookForbidden: contactForm.messages.webhookForbidden,
        generic: contactForm.messages.genericError,
        validation: contactForm.messages.validation,
      })
      if (apiError) {
        setFailure(apiError)
        return
      }
      recordContactClientSubmission()
      setSuccess(payload.message ?? contactForm.success.body)
    } catch {
      setFailure(contactForm.messages.genericError)
    } finally {
      setSending(false)
    }
  }

  const backButton = onBack ? (
    <button
      type="button"
      onClick={onBack}
      className="mt-2 min-h-11 w-full cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline"
    >
      {planCallForm.back}
    </button>
  ) : null

  if (success) {
    return (
      <>
        <FormSubmissionSuccess
          title={contactForm.success.title}
          body={success}
          doneLabel={contactForm.success.doneLabel}
        />
        {backButton}
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-title`}>
      <header className="mb-6">
        <h2 id={`${id}-title`} className="font-semibold">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-on-dark">{lead}</p>
      </header>

      <HoneypotField
        id={`${id}-company`}
        label={contactForm.fields.honeypotLabel}
        value={company}
        onChange={setCompany}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.key === "name" ? "sm:col-span-2" : undefined}>
            <DarkFormField
              name={`${id}-${field.key}`}
              label={field.label}
              error={errors[field.key]}
              required
            >
              {({ id: controlId, invalid, describedBy }) => (
                <Input
                  id={controlId}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  value={values[field.key]}
                  onChange={(event) => {
                    setValues((previous) => ({ ...previous, [field.key]: event.target.value }))
                    setErrors((previous) => ({ ...previous, [field.key]: undefined }))
                  }}
                  className="input-on-dark w-full text-base md:text-sm"
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                />
              )}
            </DarkFormField>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-3">
          <input
            id={`${id}-privacy`}
            type="checkbox"
            checked={privacy}
            onChange={(event) => {
              setPrivacy(event.target.checked)
              setErrors((previous) => ({ ...previous, privacy: undefined }))
            }}
            className="shrink-0 accent-primary"
            aria-invalid={Boolean(errors.privacy)}
            aria-describedby={`${id}-privacy-error`}
          />
          <label htmlFor={`${id}-privacy`} className="text-sm leading-snug text-muted-on-dark">
            {planCallForm.privacyPrefix}{" "}
            <Link
              href="/privacidad"
              target="_blank"
              className="text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {planCallForm.privacyLink}
            </Link>
          </label>
        </div>
        <FieldErrorText id={`${id}-privacy-error`}>{errors.privacy}</FieldErrorText>
      </div>

      {failure ? (
        <div className="mt-4" role="alert">
          <FormStatusMessage variant="error">{failure}</FormStatusMessage>
        </div>
      ) : null}

      <MarketingButton type="submit" disabled={sending || !ready} className="mt-6 min-h-12 w-full">
        {sending ? contactForm.messages.sending : planCallForm.submit}
      </MarketingButton>

      {backButton}
    </form>
  )
}
