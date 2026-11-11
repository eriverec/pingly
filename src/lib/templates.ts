export interface MessageTemplate {
  id: string;
  category: "ventas" | "soporte" | "citas" | "general" | "inmobiliaria";
  label: string;
  text: string;
  iconName: string;
}

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: "ventas-info",
    category: "ventas",
    label: "Información de producto",
    text: "¡Hola! Vi este producto en tu sitio web y me gustaría recibir más información y precios. ¿Sigue disponible?",
    iconName: "ShoppingBag",
  },
  {
    id: "ventas-oferta",
    category: "ventas",
    label: "Consulta de promoción",
    text: "¡Hola! Quisiera aprovechar la promoción actual. ¿Cuáles son las formas de pago y tiempos de entrega?",
    iconName: "Tag",
  },
  {
    id: "citas-agendar",
    category: "citas",
    label: "Agendar una cita",
    text: "Hola, me gustaría agendar una cita o reunión. ¿Qué días y horarios tienen disponibles esta semana?",
    iconName: "Calendar",
  },
  {
    id: "soporte-pedido",
    category: "soporte",
    label: "Estado de pedido",
    text: "Hola, tengo una consulta sobre mi pedido # [indica tu número]. ¿Me podrían ayudar a verificar su estado?",
    iconName: "HelpCircle",
  },
  {
    id: "inmobiliaria-visita",
    category: "inmobiliaria",
    label: "Visita de propiedad",
    text: "Hola, vi el anuncio del inmueble y quisiera coordinar una visita y conocer más detalles. Muchas gracias.",
    iconName: "Home",
  },
  {
    id: "general-contacto",
    category: "general",
    label: "Contacto directo",
    text: "¡Hola! Me comunico desde su enlace de WhatsApp para hacer una consulta rápida.",
    iconName: "MessageCircle",
  },
];
