# Pingly - Generador de Enlaces y Códigos QR de WhatsApp

> Herramienta web 100% gratuita, sin login, sin pagos y sin base de datos. Genera enlaces `wa.me` con mensaje personalizado, código QR descargable (PNG y SVG vectorial) y código HTML listo para insertar en páginas web.

---

## 🚀 Características

- **Validación y Limpieza Inteligente de Números:**
  - Selector de país con bandera y prefijo internacional (Ecuador `+593` por defecto, México `+52`, Colombia `+57`, Perú `+51`, Argentina `+54`, España `+34`, USA `+1`, etc.).
  - Limpieza automática de espacios, guiones, paréntesis y ceros iniciales (por ejemplo, en Ecuador `0987654321` se convierte a `593987654321`).
  - Soporte para reglas especiales (como el prefijo móvil 9 en Argentina).
- **Simulador de Chat en Tiempo Real:**
  - Vista previa interactiva de la burbuja de chat de WhatsApp con hora y doble check azul.
- **Plantillas de Mensajes Rápidas:**
  - Mensajes predefinidos para ventas, cotizaciones, soporte, agendamiento de citas, inmobiliaria y delivery.
- **Códigos QR de Alta Calidad:**
  - Descarga instantánea en **PNG de alta resolución** y **SVG vectorial** (óptimo para imprentas, tarjetas de visita, menús y vitrinas).
- **Generador de Botón HTML Embebible:**
  - Snippets de código HTML y CSS listos para copiar y pegar en WordPress, Shopify, Wix o cualquier web estática (botón clásico, botón flotante de esquina y estilo minimalista).
- **100% Privado y Seguro:**
  - Todo se procesa en el navegador del usuario (Client-side). No hay backend ni bases de datos donde se guarden números o mensajes.
- **Modo Claro y Oscuro:**
  - Soporta temas claro y oscuro con persistencia en `localStorage`.
- **Optimizado para SEO:**
  - Páginas de aterrizaje dedicadas por país (`/whatsapp-ecuador`, `/whatsapp-mexico`, etc.) y página especializada de QR (`/generador-qr-whatsapp`).
  - Datos estructurados Schema.org (`WebApplication` y `FAQPage`).
  - Generación automática de `sitemap-index.xml` y `robots.txt`.

---

## 🛠️ Stack Tecnológico

| Capa | Herramienta |
|---|---|
| Framework | **Astro** |
| Interactividad | **React** (Astro Islands) |
| Estilos | **Tailwind CSS** + **Lucide Icons** |
| Validación de Teléfonos | **libphonenumber-js** |
| Códigos QR | **qrcode** |
| Efectos | **canvas-confetti** |
| Hosting Recomendado | **Cloudflare Pages** o **Cloudflare Workers** (100% estático) |

---

## 📦 Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor local de desarrollo
npm run dev

# Compilar para producción (carpeta dist/)
npm run build

# Previsualizar el build estático
npm run preview
```

---

## 🌐 Despliegue en Cloudflare Pages

1. Conecta tu repositorio de GitHub a Cloudflare Pages.
2. Configura los siguientes parámetros de compilación:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. ¡Listo! Cada `git push` a tu rama principal desplegará automáticamente en la red global de Cloudflare.
