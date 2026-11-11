import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "¿Cómo crear un enlace directo de WhatsApp con mensaje?",
    answer:
      "Solo selecciona tu país, escribe tu número de WhatsApp y agrega el mensaje que deseas que tus clientes te envíen al iniciar la conversación. Al hacer clic en 'Copiar Enlace', obtendrás un enlace tipo wa.me/593XXXXXXXXX listo para usar.",
  },
  {
    question: "¿Por qué se quita el cero (0) o el signo más (+) del número?",
    answer:
      "El formato oficial que exige WhatsApp (API wa.me) requiere el código de país sin el signo '+' y sin ceros iniciales. Por ejemplo, en Ecuador un celular local como 0987654321 debe convertirse a 593987654321. Nuestra herramienta hace esta limpieza automáticamente para que nunca tengas errores de enlace.",
  },
  {
    question: "¿Es realmente 100% gratis y seguro? ¿Guardan mi número?",
    answer:
      "Sí, es totalmente gratuito, sin límites y sin registro. Además, es 100% privado: todo el procesamiento de enlaces y códigos QR se realiza en tiempo real en tu propio navegador. Ningún número ni mensaje se envía ni almacena en servidores o bases de datos.",
  },
  {
    question: "¿Cómo descargo y uso el código QR de WhatsApp?",
    answer:
      "En la pestaña 'Código QR' podrás previsualizar y descargar tu código en formato PNG (alta resolución para redes y pantallas) o SVG (vectorial sin pérdida de calidad para impresión en flyers, tarjetas de presentación, cartas de restaurante o vitrinas).",
  },
  {
    question: "¿Dónde puedo colocar mi link de WhatsApp?",
    answer:
      "Puedes colocarlo en la biografía de Instagram, TikTok, perfil de Google Mi Negocio, botones de Facebook, estados, firmas de correo electrónico, tarjetas digitales, catálogos en PDF y en tu propia tienda o sitio web.",
  },
  {
    question: "¿Cómo insertar un botón de WhatsApp en mi web o WordPress?",
    answer:
      "Ve a la pestaña 'Botón HTML', personaliza el texto de tu botón y copia el código generado. Luego solo pégalo en el editor HTML de WordPress, Shopify, Wix, Webflow o en el código fuente de tu página.",
  },
];

interface FaqSectionProps {
  faqs?: FaqItem[];
  title?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs = DEFAULT_FAQS,
  title = "Preguntas Frecuentes sobre Enlaces y Códigos QR de WhatsApp",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <div className="text-center mb-10 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5 text-emerald-500" />
          <span>Resolvemos tus dudas</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          Todo lo que necesitas saber para sacarle el máximo provecho a tus enlaces y aumentar tus ventas por chat.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-all shadow-xs"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
              >
                <span className="pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-emerald-500" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
