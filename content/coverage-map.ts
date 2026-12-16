// Silueta de España (comunidades autónomas peninsulares + Baleares, sin Ceuta/Melilla)
// y de Canarias, proyectadas (Mercator) y simplificadas a partir del topojson del
// Instituto Geográfico Nacional (paquete "es-atlas", MIT). viewBox: 0 0 900 560.
const VIEW_W = 900
const VIEW_H = 560

const mainlandPath =
  "M258.3,228.5L262,223L258.9,217.9L261.4,205.6L259.8,200.8L260.7,192.6L255.3,183.9L260.7,183.5L262.6,177.7L267.9,171L276.7,167.9L288.3,151.6L283.3,146.4L272.3,144.9L273.7,133.7L272.3,129.5L265.6,130.2L252.9,127.8L243.9,127.9L243.4,133.4L233.1,137.7L232,134.2L224.8,136.3L226.1,133.3L220.8,131.7L207,136.4L200.2,137L197.9,131.3L203.8,125.1L199.5,122.2L198.8,116.9L192.8,121.2L184.3,121.4L168.8,133.9L167.5,119.4L178.8,108.7L172.5,111.3L172.4,106.5L178.4,100.5L170.3,103.1L170.7,91.5L172.3,87.7L161.7,92.9L159.5,90.1L161.9,83.4L167.6,78L156.3,77.9L157.4,71.5L149.8,70.5L150.2,63L155.3,54L165.8,51.8L163.5,49L170.9,45.6L175.9,48L184,46.3L187.9,42.4L192.1,44.5L194,41L198.3,45.6L198.8,39.6L193,36.2L196,31.5L212,18.6L213.6,22.9L222.7,18L224.9,24.4L227.4,21L236.3,24.6L239.1,29.4L250.7,32.3L298.6,30.2L303.8,25.5L312.5,32.5L322.9,31.7L331.7,36.7L344.2,37.6L363,41.7L373.4,42L394.3,35.4L397.8,37.6L403.9,34.3L411.2,37.4L411.6,40.5L420.6,41.7L423.6,44.1L432.9,39.1L441.5,37.8L444,40.9L452.3,42.6L454.5,45.2L467.1,48.1L478.8,45.1L484.3,41.7L487.1,47.7L501.1,49L502.7,51.6L498.6,60.1L503.8,64L504.1,60.1L522.1,68.5L530.7,67.7L531.7,70.6L540.5,78.4L546.5,77.9L550.2,74.9L564.1,84.8L572,81.7L577.3,85.6L593.5,84.5L593.5,75.6L595.7,74.1L605.6,78.5L613.6,79.6L616.1,83.4L624.6,82.7L629.6,95.5L628.5,99.6L633.3,100.1L638.2,96.4L650.2,98.8L654,105.3L664.7,99.8L673.5,103.9L683.3,105.6L682.4,102.8L692,98L699.7,97.6L705.5,101.1L705.1,104.4L711.7,107.1L710.3,111L705.4,110.3L703.3,118.2L707.1,121.9L706.9,132.7L699.8,139.4L687.5,147.3L665.2,158.4L659.6,167.9L621.8,178.2L616.4,182.4L607.9,183.3L595.3,197.4L603,201.5L597.3,207L590.9,207.9L587.1,213.7L582,223.4L569.5,240.6L566.4,242.1L563.9,249.1L558.7,255L549.7,273.2L549.3,278.5L554.3,291.3L554.7,297.5L563.1,309.1L573,313.4L572.9,317.5L563.8,323.1L559.8,329.2L557.4,328.6L547.4,333.8L545.9,338.5L541.4,340.5L541.4,347.5L536.9,348.9L535,359.7L530.2,367.6L525.9,374.9L533,379.6L523.2,384.1L520,381.6L512.2,384.8L505.1,383.5L491.5,394.1L484.1,402.3L479.7,418L469.4,430L466.4,430.7L460.8,424.4L450,425.4L446,431.8L441.2,432.9L431.5,429.7L419.5,428.8L411.8,432.1L403.7,429.4L387.8,430.4L382.9,429.1L374.8,431.2L368.2,430.6L357.4,442.5L347.8,442.5L333.4,447.6L327.2,458L326.2,462.1L325.6,462.2L322.3,460.8L322.1,466.6L314.3,470L305.9,466.3L300.6,460.4L295.2,460.6L287,448.9L286.8,439.1L280.9,436.5L277,429.7L280.6,427.2L274.2,417L264.9,410.4L251.5,404L234,404.9L231.5,387.9L228.9,384.1L233.3,372.8L237.9,369.1L240.5,360.2L252.2,357.6L255.3,347.1L248.3,349.3L238.1,334L241.3,323.5L240.6,317.8L250.7,309L254.4,300.7L253.1,297L245.7,295.8L246.3,292.5L241.4,290L241.9,286L238.3,282.4L239.1,275.8L229.9,268L228.4,263.5L237.4,265L251.5,263.3L252.8,255.3L256.5,251.7L257.9,244.5L250.8,233.5ZM679.9,270.4L676.6,275.7L673.4,271.1L670.5,272L669.1,267.1L679.3,260.7L686.3,254L695.6,248.9L703.2,248.3L704.7,257.7L709.2,260L713.3,256.5L718.2,259L718.1,264.3L711,273.2L707.8,281.4L700.1,286.8L696.2,281.4L688.4,281.2L686.7,273ZM627,308.3L626.8,311.6L618.2,307.9L619.1,303.8L624.8,297.7L632.4,295.2L636.2,299.8L632.3,305.1ZM749.4,252.7L740.4,247.8L734.4,248.7L734.4,241.3L749.8,240.8L753.9,244.5L756.2,251.4L754.5,255.4ZM626,322.5L628.1,315.8L630.6,319.7Z"

const canariasPath =
  "M81.2,508.2L73.8,494.9L89.7,492.3L97.4,485L104.3,484.4L105.8,486.1L101.2,489.2L95.8,495.1L93.6,504.4L88.2,509.8L83.4,511.4ZM176.3,509.1L171,507.5L178.1,504.7L181.8,501.4L182.6,496.3L186.7,489.6L190.4,480.5L195.2,476.8L197.9,484.3L196.7,493.4L193.7,500.3L181.8,503.9ZM134.9,509.9L135.2,517.7L126.7,523.3L121.6,520.9L117.3,515.3L117.7,510.7L122.3,507.2L122.8,504.4L134.5,503.4ZM206.5,468.3L199,472.3L195.7,472.1L198.2,464.1L206.6,459.5L209.9,459.2L212,454.7L214,456.4L211,466ZM62.8,509.9L56.5,506.8L60.1,501.4L65.8,504.4L66.5,507ZM35,486.1L30.2,475.9L33.6,472.2L39.3,473.1L41.5,477.4L40.5,483L37.2,490.4ZM32,525.2L30,527.2L24,524.1L33.7,518.2L35.2,519.8Z"

// Rectángulo del recuadro de Canarias (convención cartográfica habitual en España).
const canariasInset = { x: 18, y: 426, width: 202, height: 122 }

// Posición real de Los Realejos (oficina) dentro de Tenerife, no la capital.
const coverageMapOrigin = {
  name: "Tenerife",
  x: 87.3,
  y: 494.2,
} as const

// Coordenadas reales (proyección Mercator) de cada ciudad sobre el mismo viewBox
// que mainlandPath / canariasPath — no son posiciones aproximadas a ojo.
const nodeCoordinates: Record<string, { x: number; y: number }> = {
  Madrid: { x: 399.1, y: 219.9 },
  Barcelona: { x: 660.8, y: 162.7 },
  Valencia: { x: 547.4, y: 275 },
  Sevilla: { x: 297.4, y: 393.3 },
  Málaga: { x: 367.1, y: 430.6 },
  Murcia: { x: 513.7, y: 359.4 },
  Granada: { x: 403.8, y: 405.2 },
  "Islas Baleares": { x: 682.2, y: 269.2 },
  "Las Palmas": { x: 133.2, y: 505.7 },
  Vigo: { x: 175.5, y: 109.6 },
  "La Palma": { x: 40.5, y: 480.2 },
  Lanzarote: { x: 208.4, y: 467.4 },
}

// Independiente de coverage.areas (los chips agrupan "Islas Canarias" en uno solo
// para no saturar de pastillas la sección; el mapa sigue mostrando cada nodo real).
const coverageMapRoutes = Object.entries(nodeCoordinates).map(([name, coords]) => ({
  name,
  ...coords,
}))

type MapLabel = { x: number; y: number; anchor: "start" | "middle" | "end" }
type MapNode = { name: string; x: number; y: number; label: MapLabel }

export type DispatchMapData = {
  width: number
  height: number
  paths: readonly string[]
  /** Recuadro de un territorio desplazado de su posición real. */
  inset?: { x: number; y: number; width: number; height: number }
  origin: MapNode
  routes: readonly MapNode[]
  /** Nombres sin nodo ni trazo. */
  places?: readonly (MapLabel & { name: string })[]
  /** Mapas con pocos nombres y separados: se muestran también en móvil, en cuerpo grande. */
  labelsOnMobile?: boolean
  /** Siluetas pequeñas: más relleno y borde para que se distingan del fondo. */
  strongOutlines?: boolean
  mobileCaption?: string
}

// Las Palmas cae pegada a Tenerife en el recuadro de Canarias — su etiqueta se
// desplaza a la derecha para no solapar con la de origen. El resto usa la
// posición por defecto (centrada, encima del nodo).
const labelOffsets: Record<string, { dx: number; dy: number; anchor: MapLabel["anchor"] }> = {
  "Las Palmas": { dx: 12, dy: 4, anchor: "start" },
  "La Palma": { dx: 0, dy: -12, anchor: "middle" },
  Lanzarote: { dx: -8, dy: -8, anchor: "end" },
}

export const coverageMap: DispatchMapData = {
  width: VIEW_W,
  height: VIEW_H,
  paths: [mainlandPath, canariasPath],
  inset: canariasInset,
  origin: {
    ...coverageMapOrigin,
    label: { x: coverageMapOrigin.x - 10, y: coverageMapOrigin.y + 12, anchor: "end" },
  },
  routes: coverageMapRoutes.map((route) => {
    const { dx, dy, anchor } = labelOffsets[route.name] ?? { dx: 0, dy: -12, anchor: "middle" }
    return { ...route, label: { x: route.x + dx, y: route.y + dy, anchor } }
  }),
  mobileCaption:
    "Cada trazo representa una gestión resuelta a distancia, en las provincias donde ya trabajamos.",
}
