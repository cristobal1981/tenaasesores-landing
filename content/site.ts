export const brand = {
  wordmark: "tenaasesores",
  logoSrc: "/brand/tenaasesores-bg_dark.webp",
  logoWidth: 503,
  logoHeight: 128,
} as const

export const site = {
  name: "tenaasesores",
  tagline: "Asesores y Abogados",
  description:
    "Asesoramiento y consultoría empresarial online. Servicios profesionales especializados en empresas digitales: fiscalidad, contabilidad, laboral y constitución de empresas.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.tenaasesores.es",
  location: "Oficina en Los Realejos, Tenerife",
  email: "contacto@tenaasesores.es",
  technicalEmail: "tecnico@tenaasesores.es",
  phone: {
    display: "+34 922 38 81 92",
    href: "tel:+34922388192",
  },
  hours: {
    weekdays: "8:30 - 15:30",
    weekend: "Cerrado",
  },
} as const

const serviceItems = [
  {
    slug: "fiscal",
    title: "Gestión fiscal",
    description:
      "Estrategias fiscales personalizadas, deducciones y cumplimiento normativo para impulsar la rentabilidad de tu empresa.",
  },
  {
    slug: "contable",
    title: "Gestión contable",
    description:
      "Registro, informes financieros y supervisión contable con acceso en Odoo/Holded y control profesional.",
  },
  {
    slug: "laboral",
    title: "Gestión laboral",
    description:
      "Nóminas, contratos, altas y bajas, y representación ante la Seguridad Social y la Inspección de Trabajo.",
  },
  {
    slug: "constitucion",
    title: "Constitución de empresas/Autónomos",
    description:
      "Alta de tu negocio con la forma jurídica adecuada y acompañamiento en los primeros meses.",
  },
] as const

export const navItems = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Servicios",
    panel: {
      items: [
        {
          label: "Servicios",
          href: "/servicios",
          description: "Fiscal, contable, laboral y constitución de empresas.",
        },
        {
          label: "Fiscalidad canaria",
          href: "/fiscalidad-canaria",
          description: "IGIC, REF y Zona Especial Canaria (ZEC) al 4% en Impuesto de Sociedades.",
        },
      ],
      faqHref: "/faq#servicios",
    },
  },
  {
    label: "Odoo",
    href: "/implementacion-odoo",
  },
  {
    label: "Planes",
    panel: {
      items: [
        {
          label: "Soy autónomo",
          href: "/plan-autonomos",
          description:
            "Control fiscal y contable con soporte cercano y precio transparente.",
        },
        {
          label: "Soy empresa",
          href: "/plan-empresas",
          description:
            "Seguimiento continuo, prioridad de respuesta y visión de crecimiento.",
        },
      ],
      faqHref: "/faq#planes",
    },
  },
  {
    label: "Nosotros",
    panel: {
      items: [
        {
          label: "Nosotros",
          href: "/nosotros",
          description: "Seis profesionales especializados en fiscal, contable y laboral, sin call center.",
        },
        {
          label: "Asesoría en Tenerife",
          href: "/asesoria-contable-tenerife",
          description: "Sede en Los Realejos, con cobertura en toda la isla y alcance nacional en remoto.",
        },
      ],
      faqHref: "/faq#equipo",
    },
  },
] as const

export const contactHref = "/contacto" as const

export const hero = {
  title: {
    prefix: "Control",
    rotatingWords: ["fiscal", "contable", "laboral"],
  },
  subtitle:
    "Real para negocios que quieren avanzar, sin perseguir a su asesoría: respuesta ágil, control claro y un equipo que sí te contesta.",
  ctaPrimary: "Solicitar consulta gratuita",
  ctaSecondary: "Explorar servicios",
  audienceLabel: "Autónomos y empresas",
  proofLabel: "Partners oficiales Odoo y Holded",
  trust: [
    { title: "150+ clientes activos", subtitle: "Autónomos, pymes y empresas digitales" },
    { title: "Partners Odoo y Holded", subtitle: "Implantación, revisión y acompañamiento" },
    { title: "Máximo 24h", subtitle: "Compromiso real de respuesta laborable" },
  ],
} as const

export const odoo = {
  badge: "Odoo y Holded · Partners oficiales",
  title: ["Tecnología útil,", "supervisión profesional de verdad"],
  subtitle:
    "Tecnología cuando aporta control, velocidad y menos trabajo manual.",
  intro:
    "Integramos Odoo o Holded dentro de tu operativa fiscal, contable y laboral. Sin herramientas sueltas. Sin más complejidad.",
  partners: {
    odoo: {
      batch: {
        src: "/brand/partners/odoo-batch.webp",
        alt: "Odoo Ready Partner",
        width: 220,
        height: 88,
      },
      text: "Nuestra base para contabilidad, ERP e integración a medida: implementación, supervisión profesional y visibilidad en tiempo real para tu negocio.",
      verifyLink: {
        href: "https://www.odoo.com/es_ES/accounting-firms/tena-asesores-y-abogados-slp-20287821?country_id=67",
        label: "Compruébalo",
      },
    },
    holded: {
      logo: {
        src: "/brand/partners/holded-white.webp",
        alt: "Holded",
        width: 140,
        height: 36,
      },
      batch: {
        src: "/brand/partners/holded-batch.webp",
        alt: "Holded Asesoría Partner Silver",
        width: 168,
        height: 64,
      },
      text: "Partners oficiales de Holded: la vía complementaria cuando tu operativa encaja mejor con facturación y gestión ágil, con el mismo equipo que supervisa tu contabilidad.",
      verifyLink: {
        href: "https://www.holded.com/es/directorio-asesorias/tena-asesores-y-abogados-s-l-p",
        label: "Compruébalo",
      },
    },
  },
  benefits: [
    {
      title: "Visibilidad sin dependencia",
      description:
        "Tus cifras, documentos y procesos dejan de vivir en cadenas de emails y cierres opacos.",
    },
    {
      title: "Criterio encima de automatización",
      description:
        "Automatizar no basta: revisamos, corregimos y garantizamos cumplimiento normativo.",
    },
    {
      title: "Operativa preparada para crecer",
      description:
        "Menos carga manual, menos errores y más capacidad para escalar con orden.",
    },
  ],
  stepsTitle: "Cómo lo aterrizamos",
  steps: [
    {
      title: "Diseñamos estructura y obligaciones",
      description:
        "Definimos plan contable, impuestos, circuitos y responsabilidades desde inicio.",
    },
    {
      title: "Conectamos operativa real",
      description:
        "Bancos, facturación y documentación quedan conectados para reducir trabajo manual.",
    },
    {
      title: "Revisamos y optimizamos contigo",
      description:
        "Acompañamos cierres, ajustes y mejoras para que sistema siga sirviendo al negocio.",
    },
  ],
  cta: "Ver si tu operativa encaja",
} as const

const plansBase = {
  badge: "Planes",
} as const

const autonomosTiers = [
  {
    kind: "fixed",
    name: "Base",
    audience: "Autónomos con operativa estable y necesidades esenciales",
    price: "55",
    pricePrefix: "desde",
    period: "mes",
    summary: "Cobertura esencial para tener fiscal y contabilidad al día.",
    responseSla: "Respuesta en 24h laborables",
    ctaLabel: "Quiero empezar",
    highlight: false,
    items: [
      "Contabilidad mensual y cierre básico",
      "Modelos fiscales trimestrales y resumen anual",
      "Soporte por email",
      "1 sesión de revisión mensual",
    ],
  },
  {
    kind: "custom",
    name: "Personalizado",
    audience: "Cuando necesitas más volumen, laboral u Odoo/Holded en el mismo equipo",
    summary:
      "Combinamos contabilidad, fiscal, laboral o tecnología según tu facturación, empleados y herramientas actuales.",
    ctaLabel: "Personalizar tu plan",
    highlight: true,
    items: [
      "Alcance definido contigo, sin paquete rígido",
      "Gestión laboral y nóminas según plantilla",
      "Integración Odoo, Holded u otras herramientas si las usas",
      "Propuesta clara antes de contratar",
    ],
  },
] as const

const empresasTiers = [
  {
    kind: "custom",
    name: "Plan a medida",
    badge: "Personalizado",
    audience: "Cada empresa es distinta — diseñamos el alcance contigo",
    audienceSubtitle: true,
    price: "150",
    pricePrefix: "desde",
    period: "mes",
    summary:
      "Diseñamos contabilidad, fiscal, laboral y tecnología según tu estructura, equipo y ritmo de crecimiento — con un paquete pensado solo para tu empresa.",
    ctaLabel: "Cuéntanos tu caso",
    highlight: true,
    items: [
      "Alcance definido contigo, paquete personalizado y único",
      "Fiscal, contable y laboral según volumen y plantilla",
      "Constitución o cambios societarios si los necesitas",
      "Propuesta clara antes de comprometerte",
    ],
  },
] as const

export type PlanYearArea = {
  title: string
  tone: "contable" | "fiscal" | "laboral"
  /** Solo en algunos casos: se dibuja como línea discontinua. */
  optional?: boolean
  /** Meses con plazo (0 = enero), dibujados como bloques sueltos. Sin esto, la banda es continua. */
  deadlines?: readonly number[]
  /** Un [título, explicación] por mes, de enero a diciembre. */
  months: readonly (readonly [string, string])[]
}

export const planYear = {
  badge: "Tu año con nosotros",
  hint: "Elige un mes y mira qué nos toca hacer.",
  thisMonth: "Este mes",
  months: [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ],
} as const

// Borrador del calendario: lo tiene que validar el equipo fiscal y laboral.
const payrollMonths = [
  ["Nuevas bases de cotización", "Actualizamos las nóminas con los tipos y tablas del año."],
  ["Certificados de retenciones", "Cada persona de la plantilla recibe el suyo para la Renta."],
  ["Contratos y convenio", "Repasamos vencimientos, categorías y subidas pendientes."],
  ["Atrasos de convenio", "Si hay tablas nuevas, calculamos las diferencias."],
  ["Plan de vacaciones", "Turnos y sustituciones decididos antes del verano."],
  ["Paga extra de verano", "Según convenio, junto a las nóminas del mes."],
  ["Contratos de verano", "Altas, sustituciones y trámites con la Seguridad Social."],
  ["Nóminas en vacaciones", "Las nóminas y los seguros sociales no paran en agosto."],
  ["Fin de contratos de verano", "Bajas, finiquitos y certificados de empresa."],
  ["Costes de personal", "Comparamos lo gastado con lo previsto para el año."],
  ["Preparar la paga de Navidad", "Sabiendo el importe antes, la tesorería no se resiente."],
  ["Paga extra y calendario laboral", "Más las fiestas y los horarios del año que viene."],
] as const

const companyBooks = [
  ["Cierre del año anterior", "Cuadramos bancos, saldos e inventario del ejercicio."],
  ["Cuadre con clientes y proveedores", "Confirmamos saldos antes de declarar las operaciones del año."],
  ["Cuentas anuales", "Se formulan antes del 31 de marzo: balance, resultados y memoria."],
  ["Libros al Registro Mercantil", "Legalizamos los libros contables antes del 30 de abril."],
  ["Informe del primer cuatrimestre", "Ventas, gastos y tesorería frente al año anterior."],
  ["Aprobación de cuentas", "La junta tiene que aprobarlas antes del 30 de junio."],
  ["Depósito de cuentas", "En el Registro Mercantil, en el mes siguiente a aprobarlas."],
  ["Cobros y pagos pendientes", "Repasamos las facturas sin cobrar para llegar al día a septiembre."],
  ["Previsión de cierre", "Con ocho meses cerrados, calculamos cómo acabará el año."],
  ["Informe del tercer trimestre", "Márgenes y tesorería para decidir antes de diciembre."],
  ["Preparar el cierre", "Amortizaciones, saldos dudosos y gastos por revisar."],
  ["Cierre del ejercicio", "Inventario, conciliaciones y asientos de fin de año."],
] as const

const companyTaxes = [
  ["4.º trimestre y resúmenes anuales", "IGIC o IVA y retenciones, con sus declaraciones del año."],
  ["Operaciones con terceros", "Declaración anual de clientes y proveedores de más de 3.005,06 €."],
  ["Borrador de Sociedades", "Primera estimación del impuesto a partir de las cuentas."],
  ["1.er trimestre y pago fraccionado", "Trimestrales y adelanto de Sociedades, hasta el día 20."],
  ["Deducciones del ejercicio", "RIC, inversiones e I+D+i: revisamos qué puedes aplicar."],
  ["Preparar Sociedades", "Cerramos ajustes y documentación antes de presentar."],
  ["Sociedades y 2.º trimestre", "Sociedades hasta el día 25 y los trimestrales hasta el 20."],
  ["Notificaciones al día", "Hacienda también notifica en agosto: las seguimos por ti."],
  ["Previsión de impuestos", "Cuánto vas a pagar y qué margen queda hasta diciembre."],
  ["3.er trimestre y pago fraccionado", "Trimestrales y adelanto de Sociedades, hasta el día 20."],
  ["Operaciones vinculadas", "El modelo 232, si tu empresa está obligada a presentarlo."],
  ["Último pago fraccionado", "Y las decisiones de fin de año: inversiones y RIC."],
] as const

const freelanceBooks = [
  ["Cierre de tus libros", "Ingresos y gastos del año anterior, cuadrados."],
  ["Clientes y proveedores", "Comprobamos importes antes de declarar las operaciones del año."],
  ["Datos para tu Renta", "Amortizaciones y gastos deducibles, ordenados."],
  ["Libros del 1.er trimestre", "Facturas emitidas y recibidas, listas para declarar."],
  ["Gastos deducibles", "Qué te puedes deducir y qué falta justificar."],
  ["Balance de medio año", "Cuánto llevas facturado y cuánto te queda de beneficio."],
  ["Libros del 2.º trimestre", "Todo registrado antes de presentar."],
  ["Facturas por cobrar", "Un repaso para reclamar lo que sigue pendiente."],
  ["Previsión de beneficio", "Con ocho meses, calculamos cómo vas a acabar el año."],
  ["Libros del 3.er trimestre", "Cerrados para presentar y ver cómo vas."],
  ["Compras antes de fin de año", "Si vas a invertir, vemos si conviene hacerlo ya."],
  ["Cierre del año", "Últimas facturas y conciliación del banco."],
] as const

const freelanceTaxes = [
  ["4.º trimestre y resúmenes anuales", "IRPF e IGIC o IVA, antes de que acabe enero."],
  ["Operaciones con terceros", "Si con un cliente o proveedor pasas de 3.005,06 € al año."],
  ["Tus datos fiscales", "Qué tiene Hacienda de ti, antes de que abra la Renta."],
  ["Modelos del 1.er trimestre", "IRPF e IGIC o IVA, hasta el día 20. Y se abre la Renta."],
  ["Campaña de la Renta", "Abierta hasta junio. Pregúntanos si tu plan la incluye."],
  ["Último mes de la Renta", "El plazo para presentarla termina el día 30."],
  ["Modelos del 2.º trimestre", "IRPF e IGIC o IVA, hasta el día 20."],
  ["Sin plazos trimestrales", "Buen momento para reunir las facturas del verano."],
  ["Cuánto te va a salir", "Estimamos tu IRPF del año para que no haya sustos."],
  ["Modelos del 3.er trimestre", "IRPF e IGIC o IVA, hasta el día 20."],
  ["Planificar antes de cerrar", "Inversiones, aportaciones o RIC se deciden ahora."],
  ["Últimos ajustes del año", "Facturas y gastos en su sitio antes del día 31."],
] as const

export const plansByAudience = {
  autonomos: {
    ...plansBase,
    title: ["Plan para autónomos", "sin complicaciones"],
    subtitle:
      "Asesoría en Tenerife para autónomos: contabilidad mensual y fiscalidad con precio claro. Plan Base desde 55 €/mes, o personalizado si tu operativa no encaja.",
    tiers: autonomosTiers,
    customizeFormAnchor: "personalizar-plan",
    planNote:
      "El plan Base empieza desde 55 €/mes como referencia orientativa. El plan personalizado se adapta mejor si tu caso no encaja en un paquete fijo.",
    support: {
      title: "Apoyo contable y fiscal para autónomos",
      areas: [
        { title: "Contabilidad", tone: "contable", months: freelanceBooks },
        { title: "Fiscalidad", tone: "fiscal", deadlines: [0, 1, 3, 6, 9], months: freelanceTaxes },
        { title: "Laboral, si tienes personal", tone: "laboral", optional: true, months: payrollMonths },
      ] satisfies PlanYearArea[],
      links: [
        { label: "Gestión contable", href: "/servicios#contable" },
        { label: "Fiscalidad canaria", href: "/fiscalidad-canaria" },
        { label: "Asesoría contable en Tenerife", href: "/asesoria-contable-tenerife" },
      ],
    },
  },
  empresas: {
    ...plansBase,
    title: ["Plan para empresas", "con visión de crecimiento"],
    subtitle:
      "Asesoría en Tenerife para empresas y pymes: contabilidad mensual y apoyo fiscal a tu medida, con condiciones claras desde el primer día.",
    tiers: empresasTiers,
    customizeFormAnchor: "personalizar-plan",
    planNote:
      "Los planes para empresas empiezan desde 150 €/mes como referencia orientativa. La propuesta final depende de tu actividad, equipo y alcance.",
    support: {
      title: "Apoyo contable y fiscal para pymes",
      areas: [
        { title: "Contabilidad", tone: "contable", months: companyBooks },
        { title: "Fiscalidad", tone: "fiscal", deadlines: [0, 1, 3, 6, 9, 11], months: companyTaxes },
        { title: "Laboral", tone: "laboral", months: payrollMonths },
      ] satisfies PlanYearArea[],
      links: [
        { label: "Gestión contable", href: "/servicios#contable" },
        { label: "Gestión fiscal", href: "/servicios#fiscal" },
        { label: "Fiscalidad canaria", href: "/fiscalidad-canaria" },
      ],
    },
  },
} as const

export const services = {
  badge: "Qué resolvemos",
  title: ["Fiscal, contable y laboral", "con una sola visión del negocio"],
  subtitle:
    "Un mismo equipo coordina áreas clave para que tengas menos fricción y más claridad.",
  leadTitle: "Asesoría para negocios que necesitan ver claro y moverse rápido",
  leadBody:
    "Trabajamos para que tu negocio deje de perseguir a su asesoría y empiece a usarla para decidir mejor.",
  highlights: [
    "Un interlocutor que entiende conjunto.",
    "Respuesta rápida y con contexto.",
    "Tecnología solo cuando simplifica.",
  ],
  homeLocalNote: {
    lead: "¿Tu negocio está en Canarias?",
    links: [
      { label: "Asesoría contable y fiscal en Tenerife", href: "/asesoria-contable-tenerife" },
      { label: "Fiscalidad canaria (IGIC, REF y ZEC)", href: "/fiscalidad-canaria" },
    ],
  },
  pageIntro: {
    badge: "Servicios",
    title: ["Servicios y", "propuesta de valor"],
    subtitle:
      "Asesoramiento integral: fiscal, contable y laboral con tecnología, cumplimiento normativo y un trato cercano que conoce tu negocio.",
  },
  valueDifferential: {
    badge: "Nuestro valor diferencial",
    title: ["Más que cumplir obligaciones,", "impulsamos tu negocio"],
    items: [
      {
        title: "Portal de cliente",
        description:
          "Ponemos a tu disposición un portal de clientes seguro y personalizado. Accede a tu documentación, comparte archivos, realiza consultas y gestiona trámites de forma rápida y eficiente, con acceso en Odoo cuando lo necesites.",
      },
      {
        title: "Cumplimiento digital",
        description:
          "Te adaptamos al entorno digital cumpliendo con todas las normativas exigidas por los organismos públicos. Soluciones personalizadas para que tus procesos, sistemas y documentación estén alineados con los requisitos legales, minimizando riesgos y maximizando la eficiencia.",
      },
      {
        title: "Formación",
        description:
          "Somos entidad acreditada: formamos a tu equipo en competencias profesionales y en el uso práctico de plataformas como Odoo o Holded.",
      },
    ],
  },
  mainServices: [
    {
      slug: "fiscal",
      title: "Gestión fiscal",
      intro:
        "Entendemos que cada negocio es único y que sus necesidades fiscales no son una excepción. Nos especializamos en diseñar estrategias fiscales personalizadas que se adaptan a las características y objetivos de tu empresa.",
      sections: [
        {
          title: "Estrategias fiscales adaptadas",
          description:
            "Estudiamos a fondo la situación financiera y operativa de tu empresa para desarrollar un plan fiscal estratégico que no solo cumpla con las normativas vigentes, sino que también impulse el crecimiento y la rentabilidad de tu negocio.",
        },
        {
          title: "Deducciones fiscales específicas",
          description:
            "Examinamos minuciosamente las posibilidades de deducción aplicables a tu sector y actividad: inversión en I+D+i, formación, adquisición de activos y más. Identificamos y gestionamos cada ventaja fiscal de manera eficiente.",
        },
        {
          title: "Cumplimiento normativo y seguridad",
          description:
            "Nos aseguramos de que todas las estrategias y deducciones aplicadas estén en línea con la normativa vigente, minimizando riesgos y garantizando que tu empresa esté preparada ante cualquier inspección o auditoría.",
        },
        {
          title: "Fiscalidad canaria (IGIC, REF, ZEC)",
          description: "El IGIC, el REF y la Zona Especial Canaria tienen su propia página, con todos los detalles.",
          href: "/fiscalidad-canaria",
          linkLabel: "Ver fiscalidad canaria",
        },
      ],
      benefits: [
        "Cumplimiento de obligaciones legales sin sorpresas",
        "Estrategias adaptadas al crecimiento y rentabilidad de tu negocio",
        "Deducciones y ventajas fiscales identificadas y gestionadas",
        "Preparación ante inspecciones y auditorías",
      ],
    },
    {
      slug: "contable",
      title: "Gestión contable",
      intro:
        "Apoyo contable y fiscal para pymes: llevamos el registro, los informes financieros y el cumplimiento normativo al día, para que puedas centrarte en el negocio.",
      localNote: {
        lead: "Si tu empresa está en la isla, te atendemos en persona.",
        label: "Asesoría contable en Tenerife",
        href: "/asesoria-contable-tenerife",
      },
      sections: [
        {
          title: "Registro y organización contable",
          description:
            "Registramos y clasificamos todas las operaciones económicas de tu empresa de manera ordenada, cumpliendo con los principios contables y las normativas vigentes. Desde facturas hasta movimientos bancarios, todo queda correctamente registrado.",
        },
        {
          title: "Elaboración de informes financieros",
          description:
            "Preparamos estados financieros claros y precisos — balances, cuentas de resultados y flujos de efectivo — para que siempre tengas una visión completa y actualizada de la situación económica de tu negocio.",
        },
        {
          title: "Supervisión y revisión contable",
          description:
            "Control continuo de la contabilidad para detectar errores, desviaciones o áreas de mejora. Te asesoramos para implementar buenas prácticas que optimicen los resultados.",
        },
        {
          title: "Cumplimiento contable y fiscal",
          description:
            "Tu empresa cumple con todas sus obligaciones legales relacionadas con la contabilidad: presentación de libros contables y plazos con las autoridades tributarias.",
        },
      ],
      benefits: [
        "Ahorro de tiempo y recursos: delega la contabilidad y céntrate en tu actividad principal",
        "Cumplimiento asegurado: actualizados con los cambios normativos para evitar sanciones",
        "Decisiones informadas: informes financieros para tomar decisiones estratégicas",
        "Asesoramiento personalizado adaptado a las características de cada cliente",
      ],
    },
    {
      slug: "laboral",
      title: "Gestión laboral",
      intro:
        "Una correcta gestión laboral es fundamental para garantizar el bienestar de tus empleados y el cumplimiento de las normativas vigentes. Ofrecemos un servicio integral que abarca todos los aspectos de la administración y gestión laboral.",
      sections: [
        {
          title: "Contratos y nóminas",
          description:
            "Redacción, gestión y registro de contratos laborales conforme a la legislación vigente. Elaboración mensual de nóminas, incluyendo retenciones, bonificaciones y demás conceptos.",
        },
        {
          title: "Altas, bajas y modificaciones",
          description:
            "Tramitamos altas, bajas y modificaciones de los trabajadores en la Seguridad Social, asegurándonos de que todo esté correctamente gestionado dentro de los plazos establecidos.",
        },
        {
          title: "Asesoramiento en normativa laboral",
          description:
            "Te mantenemos informado sobre las normativas laborales y te asesoramos en decisiones relacionadas con la gestión de personal: reestructuraciones, bonificaciones o ajustes de plantilla.",
        },
        {
          title: "Relaciones con la administración",
          description:
            "Actuamos como tu representante ante organismos públicos como la Seguridad Social, el SEPE o la Inspección de Trabajo, gestionando trámites y procedimientos.",
        },
      ],
      benefits: [
        "Cumplimiento normativo en obligaciones laborales y de Seguridad Social",
        "Ahorro de tiempo para dedicar más recursos a tu actividad principal",
        "Tranquilidad: evita sanciones y errores administrativos con expertos a tu disposición",
        "Optimización de costes con bonificaciones y ayudas disponibles",
      ],
    },
    {
      slug: "constitucion",
      title: "Constitución de empresas/Autónomos",
      intro:
        "Te ayudamos a dar de alta tu negocio eligiendo la forma jurídica más adecuada, con puesta en marcha fiscal y contable desde el primer día.",
      sections: [
        {
          title: "Elección de forma jurídica",
          description:
            "Te asesoramos entre autónomo, sociedad limitada u otras opciones según tu actividad, socios y proyección de crecimiento.",
        },
        {
          title: "Tramitación de altas y licencias",
          description:
            "Gestionamos los trámites administrativos necesarios para que tu negocio quede operativo con la documentación en regla.",
        },
        {
          title: "Puesta en marcha fiscal y contable",
          description:
            "Configuramos obligaciones tributarias, plan contable y primeros pasos en Odoo para arrancar con el control desde el inicio.",
        },
        {
          title: "Acompañamiento inicial",
          description:
            "Te guiamos en los primeros meses para resolver dudas y consolidar procesos contables, fiscales y laborales.",
        },
      ],
      benefits: [
        "Elección de forma jurídica (autónomo, SL, etc.)",
        "Tramitación de altas y licencias sin complicaciones",
        "Puesta en marcha fiscal y contable desde el primer día",
        "Acompañamiento en los primeros meses",
      ],
    },
  ],
  cta: {
    title: "¿Aún no sabes qué necesita tu negocio?",
    label: "Solicitar consulta gratuita",
  },
  items: serviceItems,
} as const

export const team = {
  badge: "Nuestro equipo",
  title: ["Personas reales,", "trato directo."],
  subtitle:
    "Siete profesionales especializados en fiscal, contable y laboral. Pon cara a quien lleva tu expediente cada mes.",
  members: [
    {
      name: "Cristóbal",
      role: "Socio · Dirección y fiscal",
      photo: "/team/cristobal.avif",
      bio: "Más de quince años asesorando pymes y autónomos. Especialista en planificación fiscal y cumplimiento tributario Estatal y REF.",
    },
    {
      name: "Ariana",
      role: "Área contable y Odoo/Holded",
      photo: "/team/ariana.avif",
      bio: "Supervisa la contabilidad en Odoo y Holded, y los cierres mensuales. Le gusta que los números cuadren y que el cliente los entienda.",
    },
    {
      name: "Irene",
      role: "Área laboral",
      photo: "/team/irene.avif",
      bio: "Gestiona nóminas, contratos y Seguridad Social. Resuelve dudas laborales con claridad y sin tecnicismos innecesarios.",
    },
    {
      name: "David",
      role: "Área contable y Odoo/Holded",
      photo: "/team/david.avif",
      bio: "Lleva la contabilidad al día en Odoo y Holded, y coordina los cierres mensuales. Cree en dejar los números ordenados y explicados, no solo entregados.",
    },
    {
      name: "Jesús",
      role: "Área Laboral",
      photo: "/team/jesus.avif",
      bio: "Cuida nóminas, contratos y trámites con la Seguridad Social. Cuando surge una duda laboral, la resuelve con calma y en lenguaje llano.",
    },
    {
      name: "Guillermo",
      role: "Tecnología y procesos",
      photo: "/team/guillermo.avif",
      bio: "Automatización, integraciones y buenas prácticas en Odoo. Menos tareas manuales, más tiempo para lo importante.",
    },
    {
      name: "Alba",
      role: "Implementación Odoo",
      photo: "/team/alba.avif",
      bio: "Implanta Odoo en los negocios de la asesoría y ayuda con la contabilidad dentro del sistema: configuración, puesta en marcha y acompañamiento día a día.",
    },
  ],
  cta: {
    eyebrow: "Ahora que nos conoces",
    title: "¿Empezamos a trabajar juntos?",
    label: "Sí, hablemos",
  },
} as const

export const philosophy = {
  badge: "Cómo trabajamos",
  title: ["Tu asesoría no debería frenarte,", "debería darte claridad para decidir"],
  subtitle: "Nuestra filosofía se compone de 5 principios, literalmente nuestra CLAVE de éxito",
  acronym: "CLAVE",
  values: [
    { letter: "C", title: "CERCANÍA", description: "Conocemos tu negocio como si fuera el nuestro. Trato directo y personal." },
    { letter: "L", title: "LLANEZA", description: "Sin letra pequeña ni sorpresas. Tarifas claras desde el primer día." },
    { letter: "A", title: "AGILIDAD", description: "Respuestas rápidas cuando más las necesitas. Máximo 24 horas." },
    { letter: "V", title: "VALOR", description: "No solo cumplimos, te ayudamos a crecer y optimizar tu negocio." },
    { letter: "E", title: "EXPERIENCIA", description: "Años resolviendo lo que otros complican. Sabemos lo que hacemos." },
  ],
  manifestoTitle: "Lo notarás en el día a día",
  manifestoPoints: [
    {
      title: "Sabes quién lleva tu caso.",
      detail: "Un nombre y un contacto directo, no un buzón genérico.",
    },
    {
      title: "Recibes respuestas claras.",
      detail: "Sin tecnicismos que haya que volver a preguntar.",
    },
    {
      title: "La tecnología simplifica, no complica.",
      detail: "Odoo y Holded trabajando para ti, no al revés.",
    },
  ],
} as const

export const homeFinalCta = {
  title: "Una asesoría a la altura de tu negocio.",
  label: "Conversemos",
} as const

export const about = {
  badge: "Sobre tenaasesores",
  title: ["Equipo ágil y", "muy comprometido."],
  subtitle:
    "No somos una gran corporación, y esa es la ventaja: cada cliente tiene acceso directo a profesionales con experiencia, no a un call center.",
  pillars: [
    {
      icon: "tag",
      title: "Tarifas claras desde el día uno",
      description: "Sin letra pequeña ni sorpresas en la factura.",
    },
    {
      icon: "building",
      title: "Sede en Tenerife, alcance nacional",
      description:
        "Asesoramos en fiscal, contable y laboral a pymes, autónomos y empresas digitales de toda España, en remoto.",
    },
    {
      icon: "badge-check",
      title: "Partners oficiales Odoo y Holded",
      description:
        "Tecnología en tiempo real con supervisión humana en cada cierre, no automatización a ciegas.",
    },
  ],
  stats: [
    { end: 150, prefix: "+", suffix: "", label: "Clientes activos" },
    { end: 24, prefix: "", suffix: "h", label: "Respuesta garantizada" },
    { end: 7, prefix: "", suffix: "", label: "Profesionales en equipo" },
    { end: 0, prefix: "", suffix: "", label: "Permanencias" },
  ],
  office: {
    title: "Nuestra oficina en Los Realejos, Tenerife",
    description:
      "Trabajamos en remoto con clientes de toda España, pero tenemos una oficina física en Los Realejos para quien prefiere una reunión en persona.",
    hoursLabel: "Lunes a viernes, 8:30 - 15:30",
  },
} as const

/** Oculto en home/footer/chatbot hasta activar sección (`testimonialsEnabled = true`). */
export const testimonialsEnabled = false

export const testimonials = {
  badge: "Testimonios",
  title: ["Negocios reales.", "Opiniones reales."],
  subtitle:
    "No tenemos cientos de clientes, pero los que tenemos confían en nosotros año tras año.",
  items: [
    {
      name: "María García",
      role: "Autónoma - Diseño Gráfico",
      content:
        "Llevaba años con una gestoría que apenas me contestaba. Desde que cambié a tenaasesores, tengo respuestas el mismo día y cero sorpresas en los impuestos.",
      rating: 5,
    },
    {
      name: "Carlos Rodríguez",
      role: "Gerente - Taller Mecánico",
      content:
        "Son cercanos y se explican de forma que lo entiendo todo. Mi anterior asesor usaba tecnicismos y nunca sabía cómo iba realmente mi negocio.",
      rating: 5,
    },
    {
      name: "Ana Martínez",
      role: "CEO - Tienda Online",
      content:
        "Como pequeña empresa, necesitaba alguien que entendiera mi situación. Me ayudaron a optimizar la fiscalidad y ahora pago lo justo, no de más.",
      rating: 5,
    },
  ],
} as const

export const contact = {
  badge: "Contacto",
  title: ["Hablemos de tu negocio.", "Sin compromiso."],
  subtitle:
    "Cuéntanos tu situación y te contactaremos en menos de 24 horas. La primera consulta es gratuita.",
  formTitle: "Solicita tu consulta gratuita",
  privacyNote: "Al enviar aceptas la política de privacidad",
  socialTitle: "Síguenos en redes",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/tenaasesores",
    },
  ],
} as const

export const logoMarquee = {
  badge: "Empresas con las que trabajamos",
  title: "Confianza de equipos que priorizan orden y claridad",
  slotWidth: 220,
  slotHeight: 60,
  items: [
    {
      name: "Spalopia",
      alt: "Logo de Spalopia",
      src: "/partners/logo-spalopia.webp",
      url: "https://www.spalopia.com/",
      scale: 1,
    },
    {
      name: "Turitop",
      alt: "Logo de Turitop",
      src: "/partners/logo-turitop.webp",
      url: "https://www.turitop.com/",
      scale: 1,
    },
    {
      name: "Bluenewable",
      alt: "Logo de Bluenewable",
      src: "/partners/logo-bluenewable.webp",
      url: "https://bluenewables.com/",
      scale: 1,
      fluidSize: true,
    },
    {
      name: "Youwind",
      alt: "Logo de Youwind",
      src: "/partners/logo-youwind.webp",
      url: "https://youwindrenewables.com/",
      scale: 1,
      fluidSize: true,
    },
    {
      name: "Agnos PCB",
      alt: "Logo de Agnos PCB",
      src: "/partners/logo-agnospcb.webp",
      url: "https://agnospcb.com/",
      scale: 1.4,
    },
    {
      name: "Nubelia",
      alt: "Logo de Nubelia",
      src: "/partners/logo-nubelia.webp",
      url: "https://nubeliacloud.com/",
      scale: 1,
      fluidSize: true,
    },
    {
      name: "Mecainca",
      alt: "Logo de Mecainca",
      src: "/partners/logo-mecainca.webp",
      url: "https://mecainca.com/",
      scale: 1,
    },
  ],
} as const

export const homeStats = {
  items: [
    {
      end: 150,
      prefix: "+",
      suffix: "",
      label: "Clientes activos",
      colorClass: "text-primary",
    },
    {
      end: 15,
      prefix: "+",
      suffix: "",
      label: "Años asesorando",
      colorClass: "text-primary",
    },
    {
      end: 98,
      prefix: "",
      suffix: "%",
      label: "Satisfacción de clientes",
      colorClass: "text-primary",
    },
  ],
} as const

export { faqContact, faqGeneral, faqHref, faqPage, faqSections } from "@/content/faq"
export type { FaqItem, FaqSection } from "@/content/faq"

export const footer = {
  description:
    "Asesoramiento y consultoría empresarial online: contabilidad en tiempo real, fiscal y laboral para autónomos, pymes y empresas digitales.",
  services: [
    { label: "Gestión fiscal", href: "/servicios#fiscal" },
    { label: "Fiscalidad canaria", href: "/fiscalidad-canaria" },
    { label: "Gestión contable", href: "/servicios#contable" },
    { label: "Gestión laboral", href: "/servicios#laboral" },
    { label: "Constitución", href: "/servicios#constitucion" },
  ],
  plans: [
    { label: "Soy autónomo", href: "/plan-autonomos" },
    { label: "Soy empresa", href: "/plan-empresas" },
  ],
  company: [
    { label: "Servicios", href: "/servicios" },
    { label: "Implementación de Odoo", href: "/implementacion-odoo" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Asesoría en Tenerife", href: "/asesoria-contable-tenerife" },
    // { label: "Testimonios", href: "/#testimonios" }, // testimonialsEnabled
    { label: "Contacto", href: "/contacto" },
    { label: "FAQ", href: "/faq" },
  ],
  legal: [
    { label: "Aviso legal", href: "/aviso-legal" },
    { label: "Privacidad", href: "/privacidad" },
    { label: "Cookies", href: "/cookies" },
  ],
} as const

export const images = {
  hero: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920",
  services: "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1920",
  about: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920",
  contact: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920",
} as const
