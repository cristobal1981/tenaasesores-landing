export const fiscalidadCanaria = {
  meta: {
    title: "Fiscalidad canaria: IGIC, REF y ZEC | tenaasesores",
    description:
      "IGIC, REPEP, AIEM, ZEC e incentivos canarios en el Impuesto de Sociedades: fiscalidad para empresas y autónomos con oficina en Tenerife.",
  },
  hero: {
    eyebrow: "Fiscalidad canaria",
    title: ["Fiscalidad canaria:", "IGIC, REF y ZEC"],
    lead: "Llevamos tu IGIC trimestre a trimestre. Te orientamos en las ventajas del REF, el AIEM cuando corresponde y, si tu actividad puede beneficiarse, en la Zona Especial Canaria.",
  },
  intro: {
    badge: "Por qué Canarias es distinta",
    title: ["Un régimen fiscal", "propio dentro de la UE"],
    description:
      "Por su condición de región ultraperiférica, Canarias tiene un régimen fiscal propio, distinto al del resto de España: un impuesto indirecto propio en vez de IVA, un arancel especial sobre ciertas mercancías y una serie de ventajas fiscales pensadas para compensar la lejanía y atraer inversión.",
  },
  topics: {
    badge: "Qué gestionamos",
    title: ["Lo que cubre", "la fiscalidad canaria"],
    items: [
      {
        title: "IGIC: el impuesto indirecto propio de Canarias",
        description:
          "Presentamos tu modelo 420 cada trimestre (abril, julio, octubre) o de forma mensual y el resumen anual en enero. El tipo depende de tu actividad: el general es del 7% y el reducido, del 3%; también hay tipos incrementados para ciertos productos y servicios. Si eres autónomo con un volumen de operaciones reducido, puede que te corresponda el REPEP.",
      },
      {
        title: "REPEP: el régimen del pequeño empresario en el IGIC",
        description:
          "Si eres persona física, estás establecido en Canarias y tu volumen de operaciones del año anterior no superó los 50.000 euros, puedes estar en el Régimen Especial del Pequeño Empresario o Profesional. Tus operaciones quedan exentas de IGIC y no presentas autoliquidaciones periódicas, aunque sí una declaración anual. A cambio, no puedes deducir el IGIC que soportas, así que no siempre compensa, sobre todo si vas a invertir. Si renuncias, la renuncia dura al menos tres años.",
      },
      {
        title: "REF: el Régimen Económico y Fiscal de Canarias",
        description:
          "El régimen propio de las islas reúne el IGIC, el AIEM y los incentivos a la inversión y a la producción, en el Impuesto de Sociedades y en el IRPF. Valoramos cuáles encajan con tu actividad.",
      },
      {
        title: "AIEM: el arancel a la producción y la importación",
        description:
          "Si produces bienes en Canarias o importas mercancías similares, el AIEM puede afectarte. Lo pagan tanto los productores, que lo declaran cada trimestre, como los importadores, que lo liquidan al despachar la mercancía. Te decimos si tu actividad está sujeta y cómo declararlo.",
      },
    ],
  },
  incentives: {
    badge: "Sociedades e IRPF",
    title: ["Incentivos para", "empresas y autónomos"],
    items: [
      {
        title: "ZEC: Impuesto de Sociedades al 4%",
        note: "Para sociedades de nueva constitución.",
        description:
          "Si tu empresa invierte al menos 100.000€ en Tenerife o Gran Canaria (50.000€ en el resto de islas) y crea 5 puestos de trabajo (3 en el resto de islas), puede tributar al 4% en vez del 25% general. Te orientamos sobre si tu actividad encaja.",
      },
      {
        title: "RIC: Reserva para Inversiones en Canarias",
        description:
          "Reduce hasta en un 90% la base imponible correspondiente al beneficio no distribuido que destines a inversiones en Canarias. Tienes tres años para materializarlas y, por regla general, los activos deben mantenerse al menos cinco. Los autónomos en estimación directa la aplican como deducción en el IRPF.",
      },
      {
        title: "Bonificación por producir en Canarias",
        description:
          "Si vendes bienes que produces en Canarias (actividades agrícolas, ganaderas, industriales y pesqueras), puedes aplicar una bonificación del 50% sobre la cuota de esos ingresos, también en el IRPF si estás en estimación directa y cumples los requisitos.",
      },
      {
        title: "Deducción por inversiones en Canarias",
        description:
          "Las inversiones en las islas pueden dar derecho a deducciones con porcentajes y límites superiores a los de la península. No se puede aplicar a los mismos bienes que la RIC.",
      },
    ],
    highlight: {
      title: "I+D+i: en Canarias se deduce bastante más",
      description:
        "Los porcentajes de deducción por investigación, desarrollo e innovación tecnológica son muy superiores a los del régimen general.",
      rates: [
        { label: "Investigación y desarrollo", canarias: "45%", general: "25%" },
        { label: "Exceso sobre la media de I+D de los dos años anteriores", canarias: "75,6%", general: "42%" },
        { label: "Innovación tecnológica", canarias: "45%", general: "12%" },
      ],
    },
  },
  cta: {
    title: "¿Hablamos de tu fiscalidad canaria?",
    label: "Conversemos",
  },
} as const
