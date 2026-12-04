export const contactForm = {
  fields: {
    honeypotLabel: "Deja este campo vacío",
    phoneLabel: "Teléfono",
    privacyLabel: "Acepto la política de privacidad",
  },
  limits: {
    nameMax: 100,
    phoneMax: 30,
    emailMax: 254,
    messageMin: 12,
    messageMax: 4000,
    minSubmitDelayMs: 2500,
  },
  rateLimit: {
    maxPerIpPerHour: 5,
    maxPerEmailPerHour: 3,
    clientMaxPerWindow: 2,
    clientWindowMs: 30 * 60 * 1000,
  },
  success: {
    title: "Consulta enviada",
    body: "Te contactaremos en menos de 24 horas laborables con una respuesta clara.",
    doneLabel: "Formulario enviado",
  },
  messages: {
    validation: "Revisa los campos marcados e inténtalo de nuevo.",
    nameRequired: "Indica tu nombre.",
    phoneRequired: "Indica un teléfono de contacto.",
    phoneInvalid: "Revisa el teléfono. Usa un formato válido, por ejemplo +34 600 000 000.",
    emailInvalid: "Indica un email válido.",
    messageTooShort: "Cuéntanos un poco más sobre tu situación.",
    privacyRequired: "Debes aceptar la política de privacidad.",
    rateLimit:
      "Has enviado varias consultas recientemente. Espera un momento antes de volver a intentarlo.",
    honeypot: "No se ha podido enviar la consulta. Si eres una persona, inténtalo de nuevo.",
    duplicateLead:
      "Ya teníamos una solicitud tuya de estos últimos días, así que hemos añadido esta información a la misma. Te contactaremos en breve; si es urgente, llámanos por teléfono.",
    webhookForbidden:
      "No hemos podido registrar tu solicitud ahora mismo. Inténtalo en unos minutos o contáctanos por teléfono.",
    genericError: "No se ha podido enviar la consulta. Inténtalo más tarde o llámanos por teléfono.",
    sending: "Enviando…",
  },
} as const
