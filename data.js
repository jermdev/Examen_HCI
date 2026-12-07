/**
 * Módulo de datos e iconos SVG accesibles para Conecta Salud.
 * Reemplaza los marcadores [X] de los wireframes por iconografía médica real.
 */
const ICONS = {
  water: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>`,
  walk: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="13" cy="4" r="2"/>
      <path d="m10 10 3-1 3 3"/>
      <path d="m13 9-2 6-3 5"/>
      <path d="m12 15 4 3 1 3"/>
      <path d="M7 13l3-3"/>
    </svg>`,
  breathe: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/>
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2"/>
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>
    </svg>`,
  sleep: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>`,
  heartHealth: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>
    </svg>`,
  doctor: `
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
      <circle cx="20" cy="10" r="2"/>
    </svg>`,
  hospital: `
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 6v4"/>
      <path d="M14 14h-4"/>
      <path d="M14 18h-4"/>
      <path d="M14 8h-4"/>
      <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/>
      <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>
    </svg>`,
  obstetricia: `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 12h.01"/>
      <path d="M15 12h.01"/>
      <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/>
      <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>
    </svg>`,
  alergias: `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>`,
  ginecologia: `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="5"/>
      <path d="M12 13v8"/>
      <path d="M9 18h6"/>
    </svg>`,
  maternidad: `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>`
};

const CONECTA_SALUD_DATA = {
  consejos: [
    {
      id: "c1",
      tituloCorto: "Toma agua",
      tituloCompleto: "Bebe agua 10 veces al día",
      detalle: "Distribuye vasos pequeños durante la mañana y la tarde para mantener una hidratación constante.",
      icono: "water",
      destacado: true
    },
    {
      id: "c2",
      tituloCorto: "Camina 15 min",
      tituloCompleto: "Camina 15 min al día",
      detalle: "Realiza una caminata suave a paso cómodo para activar la circulación y cuidar tus articulaciones.",
      icono: "walk",
      destacado: true
    },
    {
      id: "c3",
      tituloCorto: "Respira profundo",
      tituloCompleto: "Respira profundo",
      detalle: "Inhala durante 4 segundos, sostén 2 segundos y exhala lento para reducir el estrés.",
      icono: "breathe",
      destacado: false
    },
    {
      id: "c4",
      tituloCorto: "Descansa bien",
      tituloCompleto: "Duerme entre 7 y 8 horas diarias",
      detalle: "Mantén un horario regular al acostarte para favorecer la recuperación física.",
      icono: "sleep",
      destacado: false
    }
  ],

  consultas: [
    {
      id: "q1",
      doctor: "Doc. Soriano",
      motivo: "Revisión general",
      fecha: "15/12/2026",
      hora: "09:30 a. m.",
      sede: "Sede Carabayllo",
      estado: "Confirmada",
      indicaciones: "Acudir 15 minutos antes con documento de identidad.",
      destacado: true
    },
    {
      id: "q2",
      doctor: "Doc. Juan",
      motivo: "Revisión preventiva",
      fecha: "18/12/2026",
      hora: "11:00 a. m.",
      sede: "Sede San Isidro",
      estado: "Programada",
      indicaciones: "Traer resultados previos de laboratorio si dispone de ellos.",
      destacado: true
    },
    {
      id: "q3",
      doctor: "Dra. Mendoza",
      motivo: "Control de especialidad — Obstetricia",
      fecha: "22/12/2026",
      hora: "04:15 p. m.",
      sede: "Sede Carabayllo",
      estado: "Programada",
      indicaciones: "No requiere ayuno previo.",
      destacado: false
    }
  ],

  sedes: [
    {
      id: "s1",
      nombre: "Sede Carabayllo",
      direccion: "Av. Buen Hombre",
      referencia: "Referencia: Al frente del Parque Zonal",
      horario: "Lunes a sábado, 7:00 a. m. – 8:00 p. m.",
      destacado: true,
      especialidades: [
        { nombre: "Obstetricia", icono: "obstetricia" },
        { nombre: "Alergias", icono: "alergias" }
      ]
    },
    {
      id: "s2",
      nombre: "Sede San Isidro",
      direccion: "Jr. Alcalde",
      referencia: "Referencia: Al frente del Centro Financiero",
      horario: "Lunes a sábado, 7:30 a. m. – 9:00 p. m.",
      destacado: false,
      especialidades: [
        { nombre: "Ginecología", icono: "ginecologia" },
        { nombre: "Maternidad", icono: "maternidad" }
      ]
    }
  ]
};