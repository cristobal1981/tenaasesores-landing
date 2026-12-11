"use client"

import { LazyMotion, domAnimation } from "framer-motion"
import type { ReactNode } from "react"

/**
 * Fundido solo con CSS: la página se ve aunque el JavaScript no haya cargado. El `LazyMotion` se
 * queda porque hay componentes con `m.*` que dependen de él; no pinta nada en el DOM.
 */
export function PageTransition({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="motion-safe:animate-[page-fade_0.3s_ease]">{children}</div>
    </LazyMotion>
  )
}
