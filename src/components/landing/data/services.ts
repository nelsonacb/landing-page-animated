export type Service = {
  id: string
  step: string
  category: string
  title: string
  body: string
}

export const SERVICES: Service[] = [
  {
    id: "presencia",
    step: "01",
    category: "Presencia",
    title: "Una primera impresión que se queda.",
    body: "Diseño a medida que cuenta tu historia y presenta tu negocio con claridad.",
  },
  {
    id: "conversion",
    step: "02",
    category: "Conversión",
    title: "Fácil de encontrar. Natural elegirte.",
    body: "Estructura, velocidad y llamadas a la acción que convierten visitas en clientes.",
  },
  {
    id: "confianza",
    step: "03",
    category: "Confianza",
    title: "Tu marca, consistente en cada pantalla.",
    body: "Una web que se adapta al móvil y refleja el cuidado que pones en tu negocio.",
  },
  {
    id: "acompanamiento",
    step: "04",
    category: "Acompañamiento",
    title: "De la primera idea al próximo capítulo.",
    body: "Trabajamos cerca de ti para que tu presencia digital siga creciendo contigo.",
  },
]
