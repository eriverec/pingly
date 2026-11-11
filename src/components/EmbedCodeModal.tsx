import React, { useState } from "react";
import { Copy, Check, Code, ExternalLink, Sparkles } from "lucide-react";

interface EmbedCodeModalProps {
  url: string;
  onCopySuccess?: (msg: string) => void;
}

export const EmbedCodeModal: React.FC<EmbedCodeModalProps> = ({
  url,
  onCopySuccess,
}) => {
  const [buttonText, setButtonText] = useState("Chatea por WhatsApp");
  const [buttonType, setButtonType] = useState<"standard" | "floating" | "pill">(
    "standard"
  );
  const [copied, setCopied] = useState(false);

  // SVG WhatsApp Icon
  const whatsappSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.551 1.942.872 2.796.872 3.181 0 5.768-2.586 5.768-5.766 0-3.18-2.587-5.758-5.768-5.758zm3.393 8.163c-.144.405-.837.774-1.17.823-.312.045-.694.073-2.133-.518-1.745-.716-2.859-2.484-2.946-2.599-.087-.116-.708-.941-.708-1.794s.448-1.273.607-1.446c.159-.174.346-.217.462-.217.115 0 .232.001.332.006.106.006.248-.04.388.297.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.178.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.102-.115.434-.506.549-.68.116-.173.232-.144.39-.086.159.058 1.011.477 1.184.564.174.087.289.13.332.203.044.072.044.419-.1.824z"/></svg>`;

  let generatedCode = "";

  if (buttonType === "standard") {
    generatedCode = `<!-- Botón de WhatsApp Pingly -->
<a href="${url}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; background-color: #25D366; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 12px; font-weight: 600; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3); transition: transform 0.2s, background-color 0.2s;">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>`;
  } else if (buttonType === "floating") {
    generatedCode = `<!-- Botón Flotante de WhatsApp Pingly -->
<a href="${url}" target="_blank" rel="noopener noreferrer" id="pingly-wa-float" style="position: fixed; bottom: 24px; right: 24px; z-index: 9999; display: flex; align-items: center; gap: 10px; background-color: #25D366; color: #ffffff; text-decoration: none; padding: 14px 20px; border-radius: 50px; font-weight: 600; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4); transition: transform 0.2s ease;">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>
<style>
  #pingly-wa-float:hover {
    transform: translateY(-3px) scale(1.02);
    background-color: #20bd5a;
  }
</style>`;
  } else {
    // Pill dark/light
    generatedCode = `<!-- Botón Minimalista WhatsApp Pingly -->
<a href="${url}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; background-color: #0f172a; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 9999px; font-size: 14px; font-weight: 500; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #334155;">
  <span style="color: #25D366;">${whatsappSvg}</span>
  <span>${buttonText}</span>
</a>`;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      onCopySuccess?.("Código HTML copiado al portapapeles");
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Error al copiar código", err);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Botón HTML para tu web
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pega este código en WordPress, Shopify, Wix o tu web HTML
            </p>
          </div>
        </div>
      </div>

      {/* Style selector */}
      <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-medium">
        <button
          type="button"
          onClick={() => setButtonType("standard")}
          className={`py-2 px-3 rounded-lg transition-all cursor-pointer ${
            buttonType === "standard"
              ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs font-semibold"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
          }`}
        >
          Botón Clásico
        </button>
        <button
          type="button"
          onClick={() => setButtonType("floating")}
          className={`py-2 px-3 rounded-lg transition-all cursor-pointer ${
            buttonType === "floating"
              ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs font-semibold"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
          }`}
        >
          Flotante Esquina
        </button>
        <button
          type="button"
          onClick={() => setButtonType("pill")}
          className={`py-2 px-3 rounded-lg transition-all cursor-pointer ${
            buttonType === "pill"
              ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs font-semibold"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
          }`}
        >
          Minimalista
        </button>
      </div>

      {/* Button text customizer */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
          Texto del botón:
        </label>
        <input
          type="text"
          value={buttonText}
          onChange={(e) => setButtonText(e.target.value)}
          placeholder="Ej: Chatea por WhatsApp"
          className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Live preview */}
      <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 flex flex-col items-center justify-center gap-2">
        <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
          Vista previa del botón
        </span>
        <div
          dangerouslySetInnerHTML={{ __html: generatedCode }}
          className="pointer-events-none select-none my-2"
        />
      </div>

      {/* Code box */}
      <div className="relative">
        <pre className="p-4 rounded-2xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto max-h-40 border border-slate-800">
          <code>{generatedCode}</code>
        </pre>
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copiar HTML</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
