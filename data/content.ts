import type { IconName } from "@/components/Icon";

export const CHECKOUT_URL =
  "https://pay.hotmart.com/Y109117178U?offDiscount=LANZAMIENTO";

export const WHATSAPP_NUMBER = "+51 973 622 820";
export const WHATSAPP_URL =
  "https://wa.me/51973622820?text=Hola%2C%20tengo%20una%20duda%20sobre%20el%20Kit%20Emprende%20de%20Invitaciones%20Digitales";
export const WHATSAPP_LABEL = WHATSAPP_NUMBER;
export const TIKTOK_URL = "https://www.tiktok.com/@nisqakuna";

// Purchase button copy, unified around the launch price.
export const CTA_LABEL = "Quiero el kit por $14.90";
export const CTA_LABEL_COMPACT = "Quiero el kit · $14.90";

/*
 * Hero mockup image (optional). Leave empty to show the three phone mockups
 * below. To use one single collage image instead, put it in public/mockups/
 * and set e.g. "/mockups/hero-collage.webp".
 */
export const HERO_MOCKUP_SRC: string | undefined = undefined;

export type HeroPhone = {
  src: string;
  /** Short description used for the hero mockup's accessible label. */
  alt: string;
};

/*
 * Images shown inside the three phone frames of the hero (vertical 9:16).
 * Swap any of them for another file in public/mockups/, e.g. the spare
 * "/mockups/hero-3.webp".
 */
export const HERO_PHONES: {
  left: HeroPhone;
  center: HeroPhone;
  right: HeroPhone;
} = {
  left: {
    src: "/mockups/invitacion-quinceanera-rosadas.webp",
    alt: "invitación de quinceañero con fotos y rosas rosadas",
  },
  center: {
    src: "/mockups/invitacion-boda-borgona.webp",
    alt: "invitación de boda Belén y Javier en tonos borgoña",
  },
  right: {
    src: "/mockups/invitacion-recepcion-olas-marinas.webp",
    alt: "invitación de recepción Olas Marinas con foto de pareja",
  },
};

export const PRICE_BASE = "$29.80 USD";
export const PRICE_LAUNCH = "$14.90 USD";
export const COUPON_CODE = "LANZAMIENTO";
export const COUPON_DISCOUNT = "50% de descuento";

export const OFFICIAL_DESCRIPTION =
  "Más de 1.000 Plantillas Editables en Canva + Guía Práctica para Editar, Fijar Precios y Vender por WhatsApp.";

export const ACCESS_LABEL =
  "Acceso directo · Licencia comercial para clientes finales";
export const EDITION_LABEL = "Edición 2026 · Producto digital de Nisqakuna";

export type NavLink = {
  id: string;
  href: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { id: "incluye", href: "#incluye", label: "Qué incluye" },
  { id: "como-funciona", href: "#como-funciona", label: "Cómo funciona" },
  { id: "plantillas", href: "#plantillas", label: "Plantillas" },
  { id: "precio", href: "#precio", label: "Precio" },
  { id: "preguntas", href: "#preguntas", label: "Preguntas" },
];

export const HERO_STATS = [
  { value: "1.000+", label: "plantillas editables" },
  { value: "7", label: "categorías de eventos" },
  { value: "3", label: "scripts de WhatsApp" },
  { value: "10", label: "ideas de Reels y TikTok" },
];

export type IncludeItem = {
  icon: IconName;
  title: string;
  text: string;
};

export const INCLUDES: IncludeItem[] = [
  {
    icon: "grid",
    title: "Atiende 7 tipos de evento con más de 1.000 diseños listos",
    text: "Bodas, cumpleaños, quinceañeros, baby showers y más, todo editable en Canva.",
  },
  {
    icon: "link",
    title: "Abre cada plantilla en Canva con un clic",
    text: "Cada diseño tiene su propio enlace directo.",
  },
  {
    icon: "copy",
    title: "Ahorra horas: no empiezas desde cero",
    text: "Plantillas listas para personalizar en minutos.",
  },
  {
    icon: "book",
    title: "Aprende a editar y exportar en 5 minutos",
    text: "Guía paso a paso para personalizar cada invitación sin experiencia.",
  },
  {
    icon: "layers",
    title: "Entrega a tus clientes como prefieran",
    text: "Invitaciones terminadas en PNG, PDF interactivo o Video MP4.",
  },
  {
    icon: "shield",
    title: "Gana dinero vendiendo tus invitaciones",
    text: "Licencia comercial para vender invitaciones terminadas a clientes finales.",
  },
];

export type TemplateCategory = {
  id: string;
  label: string;
  panelTitle: string;
  count: number;
  coverTitle: string;
  coverEmphasis?: string;
  cover: {
    bg: string;
    ink: string;
    accent: string;
  };
  /**
   * Optional real mockup image for this category (e.g. "/mockups/bodas.png"
   * placed in public/mockups/). When not set, a styled cover is shown.
   */
  imageSrc?: string;
  /** Example template names for this category (not rendered). */
  templates?: string[];
};

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    id: "bodas",
    label: "Bodas",
    panelTitle: "Bodas",
    count: 180,
    coverTitle: "Bodas",
    cover: { bg: "#F7F2E9", ink: "#1E2C46", accent: "#856428" },
    imageSrc: "/mockups/mockup-boda.webp",
    templates: [
      "Boda Tonos Azul y Dorado",
      "Boda Dorado y Perla",
      "Boda Temática Playa",
      "Boda Verde Salvia y Beige",
      "Boda Burdeos y Crema",
      "Boda Lavanda",
    ],
  },
  {
    id: "compromisos",
    label: "Compromisos",
    panelTitle: "Compromisos",
    count: 2,
    coverTitle: "Compromisos",
    cover: { bg: "#EFE5D8", ink: "#4A3A2E", accent: "#7F5C34" },
    imageSrc: "/mockups/mockup-compromiso.webp",
    templates: [
      "Compromiso Beige, Champagne y Dorado",
      "Compromiso Color Vino y Nude",
    ],
  },
  {
    id: "cumple-adultos",
    label: "Cumpleaños adultos",
    panelTitle: "Cumpleaños adultos",
    count: 6,
    coverTitle: "Cumpleaños",
    coverEmphasis: "adultos",
    cover: { bg: "#6A1D28", ink: "#F9EFE1", accent: "#D9B57C" },
    imageSrc: "/mockups/mockup-cumpleanos-adultos.webp",
    templates: [
      "Cumpleaños 80 Azul Celeste y Dorado",
      "Cumpleaños 50 Rojo Vino",
      "Cumpleaños Champagne y Dorado",
      "Cumpleaños 50 Azul y Plateado (Hombre)",
      "Cumpleaños Vaquera",
    ],
  },
  {
    id: "quinceaneros",
    label: "Quinceañeros",
    panelTitle: "Quinceañeros",
    count: 5,
    coverTitle: "Quinceañeros",
    cover: { bg: "#6B1E2A", ink: "#FAF0E2", accent: "#D6B17A" },
    imageSrc: "/mockups/mockup-quinceaneros.webp",
    templates: [
      "Quinceañero Rojo Borgoña y Dorado",
      "Quinceañero Azul Noche y Plateado",
      "Quinceañero Rosado",
    ],
  },
  {
    id: "cumple-infantiles",
    label: "Cumpleaños infantiles",
    panelTitle: "Cumpleaños infantiles",
    count: 856,
    coverTitle: "Cumpleaños",
    coverEmphasis: "infantiles",
    cover: { bg: "#E9EFE6", ink: "#33463C", accent: "#9A4E58" },
    imageSrc: "/mockups/mockup-cumpleanos-infantiles.webp",
    templates: [
      "Cumpleaños Conejita",
      "Jardín Animado",
      "Flores y Mariposas",
      "Cumpleaños Safari",
    ],
  },

  {
    id: "baby-shower",
    label: "Baby shower y revelación de género",
    panelTitle: "Baby shower y revelación de género",
    count: 3,
    coverTitle: "Baby shower",
    cover: { bg: "#F6E8E3", ink: "#5B2B32", accent: "#8E4E55" },
    imageSrc: "/mockups/mockup-baby-shower.webp",
    templates: [
      "Baby Shower Rosado Conejita",
      "Baby Shower Osita",
      "Revelación de Género Ositos",
    ],
  },
  {
    id: "otros",
    label: "Otros eventos",
    panelTitle: "Otros eventos de alta demanda",
    count: 5,
    coverTitle: "Otros",
    coverEmphasis: "eventos",
    imageSrc: "/mockups/mockup-otros-eventos.webp",
    cover: { bg: "#F8F1E7", ink: "#6A1D28", accent: "#85622E" },
    templates: [
      "Boda y Bautizo Rojo Vino y Dorado",
      "Bautizo Celeste y Dorado",
      "Aniversario Boda de Plata",
      "Misa de Honras Azul",
      "Cena de Navidad",
    ],
  },
];

export type Step = {
  number: string;
  title: string;
  text: string;
  code?: string;
};

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Abre el enlace de la plantilla",
    text: "Elige el diseño que quieras usar.",
  },
  {
    number: "02",
    title: "Haz una copia en tu Canva",
    text: "",
    code: "Archivo → Hacer una copia",
  },
  {
    number: "03",
    title: "Personaliza y exporta",
    text: "Cambia nombres, fechas y detalles, y entrega tu invitación.",
  },
];

export type SalesTool = {
  icon: IconName;
  title: string;
  text: string;
};

export const SALES_TOOLS: SalesTool[] = [
  {
    icon: "tag",
    title: "Guía de precios y 3 paquetes",
    text: "Precios sugeridos por formato y una estrategia de paquetes: Esencial, Recomendado y Completo.",
  },
  {
    icon: "chat",
    title: "3 scripts listos de WhatsApp",
    text: "Mensajes listos para copiar y pegar al atender a tus clientes.",
  },
  {
    icon: "video",
    title: "10 ideas de Reels y TikTok sin mostrar tu cara",
    text: "Videos cortos de 10–15 s para promocionar tus invitaciones.",
  },
];

export const OFFER_INCLUDES = [
  "Más de 1.000 plantillas editables en Canva, organizadas en 7 categorías.",
  "Guía paso a paso para editar y exportar en 5 minutos.",
  "Guía de precios sugeridos y estrategia de 3 paquetes.",
  "3 scripts de WhatsApp y 10 ideas de Reels y TikTok.",
  "Incluye licencia comercial para vender invitaciones terminadas sin límite.",
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Cómo funciona?",
    answer:
      "Abres el enlace de cada plantilla, haces una copia en tu Canva y la personalizas.",
  },
  {
    question: "¿Necesito experiencia en diseño?",
    answer: "No, no necesitas ser diseñadora ni empezar desde cero.",
  },
  {
    question: "¿Necesito Canva Pro?",
    answer:
      "Algunos diseños incluyen elementos de Canva Pro marcados con una coronita. Con Canva Gratis puedes activar la prueba gratuita de 30 días de Canva Pro o reemplazar esos elementos por opciones gratuitas de Canva en un clic antes de exportar.",
  },
  {
    question: "¿Puedo vender las invitaciones que haga?",
    answer:
      "Sí, puedes vender invitaciones terminadas en PNG, PDF o MP4 a clientes finales sin límite; no puedes compartir ni revender los enlaces editables.",
  },
  {
    question: "¿En qué formatos puedo entregar?",
    answer: "PNG, PDF interactivo y Video MP4.",
  },
  {
    question: "¿Es un pago único?",
    answer:
      "Sí, pagas una sola vez $14.90 USD con el cupón LANZAMIENTO y no hay suscripciones ni cobros mensuales por el kit.",
  },
];

// FAQ item opened by default.
export const FAQ_DEFAULT_OPEN_QUESTION = "¿Necesito Canva Pro?";
