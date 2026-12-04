/**
 * Antispam por tiempo: un formulario enviado nada más abrirse es casi seguro un bot.
 *
 * El navegador mide cuánto lleva abierto el formulario con su reloj monotónico
 * (`performance.now()`, que no salta si el usuario cambia la hora del sistema) y envía
 * solo esa duración. El servidor nunca compara una hora del cliente con la suya: si el
 * reloj del dispositivo va adelantado, la resta salía negativa y se descartaban envíos
 * legítimos como si fueran bots.
 */

/** Marca de inicio del formulario. Solo sirve para pasarla a `formElapsedSince`. */
export function startFormTimer(): number {
  return performance.now()
}

/** Milisegundos transcurridos desde `startFormTimer()`. */
export function formElapsedSince(startedAt: number): number {
  return Math.max(0, Math.round(performance.now() - startedAt))
}

/**
 * Lado servidor: `true` solo si el navegador midió menos del mínimo. Si el dato falta o
 * no es un número válido no se descarta el envío (mismo criterio que antes sin marca).
 */
export function isSubmittedTooFast(formElapsedMs: unknown, minSubmitDelayMs: number): boolean {
  return (
    typeof formElapsedMs === "number" &&
    Number.isFinite(formElapsedMs) &&
    formElapsedMs >= 0 &&
    formElapsedMs < minSubmitDelayMs
  )
}
