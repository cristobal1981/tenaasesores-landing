"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { coverageMap, type DispatchMapData } from "@/content/coverage-map"

function bezierPath(x0: number, y0: number, x2: number, y2: number, bow = 0.22) {
  const mx = (x0 + x2) / 2
  const my = (y0 + y2) / 2
  const dist = Math.hypot(x2 - x0, y2 - y0)
  const cy = my - dist * bow
  return `M${x0},${y0} Q${mx},${cy} ${x2},${y2}`
}

// Sentinel para "se está pasando el ratón por el origen": todas las rutas se
// activan a la vez, como si Tenerife estuviera emitiendo hacia todas partes.
const HUB_HOVER = "*"

type CoverageDispatchMapProps = {
  map?: DispatchMapData
  /** Desactívalo en usos pequeños (p. ej. una tarjeta teaser): a menos escala
   * el texto deja de ser legible antes de que la media query sm: lo oculte. */
  showLabels?: boolean
}

export function CoverageDispatchMap({ map = coverageMap, showLabels = true }: CoverageDispatchMapProps) {
  const { origin, labelsOnMobile } = map
  const nameSize = labelsOnMobile ? "text-[26px] sm:text-[17px] lg:text-[22px] xl:text-[17px]" : "hidden text-[13px] sm:block"
  const originLabelId = "coverage-map-origin"
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="relative w-full" style={{ aspectRatio: `${map.width} / ${map.height}` }}>
      <svg
        viewBox={`0 0 ${map.width} ${map.height}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        aria-hidden={!showLabels}
      >
        <g aria-hidden>
          {map.paths.map((path) => (
            <path
              key={path}
              d={path}
              className={cn(
                "transition-colors duration-300 group-hover:stroke-primary",
                map.strongOutlines ? "fill-agua/30 stroke-agua" : "fill-agua/10 stroke-agua/40"
              )}
              strokeWidth={1}
            />
          ))}
          {map.inset ? (
            <rect {...map.inset} rx={4} fill="none" className="stroke-agua/25" strokeWidth={1} />
          ) : null}
        </g>

        <g aria-hidden>
          {map.routes.map((route) => {
            const isActive = hovered === route.name || hovered === HUB_HOVER
            const isDimmed = hovered !== null && !isActive
            return (
              <path
                key={route.name}
                d={bezierPath(origin.x, origin.y, route.x, route.y)}
                fill="none"
                className={cn(
                  "route-line transition-colors duration-300",
                  isActive ? "stroke-primary" : isDimmed ? "stroke-primary/15" : "stroke-primary/45"
                )}
                strokeWidth={isActive ? 1.6 : 1.1}
                strokeLinecap="round"
              />
            )
          })}
        </g>

        {map.routes.map((route) => {
          const isActive = hovered === route.name
          return (
            <g
              key={route.name}
              className="cursor-crosshair"
              onMouseEnter={() => setHovered(route.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* fill="transparent" (no "none") para que el área sin pintar visible siga capturando el hover */}
              <circle cx={route.x} cy={route.y} r={14} fill="transparent" />
              <circle
                cx={route.x}
                cy={route.y}
                r={6}
                className={cn(
                  "fill-none transition-colors duration-300",
                  isActive ? "stroke-primary" : "stroke-primary/30"
                )}
                strokeWidth={isActive ? 1.5 : 1}
              />
              <circle cx={route.x} cy={route.y} r={3.5} className="fill-primary" />
              {showLabels ? (
                <text
                  x={route.label.x}
                  y={route.label.y}
                  textAnchor={route.label.anchor}
                  className={cn(
                    nameSize,
                    "tracking-wide transition-colors duration-300",
                    isActive ? "fill-on-dark font-semibold" : "fill-muted-on-dark font-medium"
                  )}
                >
                  {route.name}
                </text>
              ) : null}
            </g>
          )
        })}

        {showLabels
          ? map.places?.map((place) => (
              <text
                key={place.name}
                x={place.x}
                y={place.y}
                textAnchor={place.anchor}
                className={cn(nameSize, "fill-muted-on-dark font-medium tracking-wide")}
              >
                {place.name}
              </text>
            ))
          : null}

        <g
          aria-labelledby={showLabels ? originLabelId : undefined}
          className="cursor-crosshair"
          onMouseEnter={() => setHovered(HUB_HOVER)}
          onMouseLeave={() => setHovered(null)}
        >
          <circle cx={origin.x} cy={origin.y} r={14} fill="transparent" />
          <circle
            cx={origin.x}
            cy={origin.y}
            r={9}
            className="fill-primary/25 animate-ping"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <circle
            cx={origin.x}
            cy={origin.y}
            r={5}
            className="fill-none stroke-on-dark/40"
            strokeWidth={1.5}
          />
          <circle cx={origin.x} cy={origin.y} r={5} className="fill-primary" />
          {showLabels ? (
            <text
              id={originLabelId}
              x={origin.label.x}
              y={origin.label.y}
              textAnchor={origin.label.anchor}
              className={cn(
                "fill-on-dark font-semibold tracking-wide",
                labelsOnMobile ? "text-[28px] sm:text-[18px] lg:text-[23px] xl:text-[18px]" : "text-[13px] sm:text-[14px]"
              )}
            >
              {origin.name}
            </text>
          ) : null}
        </g>
      </svg>

      {showLabels && map.mobileCaption ? (
        <p className="mt-4 text-center text-xs text-muted-on-dark sm:hidden">
          {map.mobileCaption}
        </p>
      ) : null}
    </div>
  )
}
