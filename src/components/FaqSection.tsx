import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "¿Cómo crear un enlace directo de WhatsApp con mensaje?",
    answer:
      "Selecciona tu país, escribe tu número de teléfono y redacta el mensaje opcional que deseas recibir al iniciar el chat. Al pulsar en 'Copiar enlace', obtendrás una URL tipo wa.me/593XXXXXXXXX lista para usar en redes sociales, sitios web o mensajes.",
  },
  {
    question: "¿Por qué se quita el cero (0) o el signo más (+) del número?",
    answer:
      "El protocolo internacional de WhatsApp (API wa.me) requiere el formato E.164: código de país sin el signo '+' y sin ceros de prefijo local. En Ecuador, por ejemplo, un celular como 0987654321 debe convertirse a 593987654321. Nuestra herramienta efectúa esta corrección automáticamente.",
  },
  {
    question: "¿Es gratis y seguro? ¿Guardan mi número en algún servidor?",
    answer:
      "Es 100% gratuito y sin registro. El procesamiento ocurre exclusivamente en tu navegador (client-side): ningún número telefónico ni mensaje se envía ni almacena en servidores externos.",
  },
  {
    question: "¿Cuándo usar el formato PNG vs. SVG del código QR?",
    answer:
      "Usa el formato PNG (700px) para publicaciones digitales, historias y firmas de correo. Usa el formato vectorial SVG para imprenta, ya que permite escalar el código a cualquier tamaño (tarjetas, volantes, vitrinas o carteles) sin perder nitidez.",
  },
  {
    question: "¿Dónde puedo colocar mi enlace de WhatsApp?",
    answer:
      "Puedes añadirlo al enlace de biografía en Instagram y TikTok, en perfiles de Google Maps, firmas de correo electrónico, catálogos en PDF y botones de contacto en tu sitio web.",
  },
  {
    question: "¿Cómo insertar el botón de WhatsApp en WordPress o Shopify?",
    answer:
      "Selecciona la pestaña 'Botón web', personaliza el texto y copia el fragmento HTML generado. Luego pégalo en el bloque HTML personalizado de WordPress, Shopify o tu plantilla web.",
  },
];

interface FaqSectionProps {
  faqs?: FaqItem[];
  title?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs = DEFAULT_FAQS,
  title = "Preguntas frecuentes",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full max-w-3xl mx-auto py-16 px-4 sm:px-6">
      <div className="mb-8">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Detalles técnicos y respuestas sobre enlaces y códigos QR.
        </p>
      </div>

      <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-t border-b border-zinc-200/80 dark:border-zinc-800/80">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="py-4">
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between text-left text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer gap-4"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-emerald-600 dark:text-emerald-400" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pt-2.5 pb-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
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
