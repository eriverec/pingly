import React, { useState } from "react";
import { Copy, Check, Code } from "lucide-react";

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

  const whatsappSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.974.551 1.942.872 2.796.872 3.181 0 5.768-2.586 5.768-5.766 0-3.18-2.587-5.758-5.768-5.758zm3.393 8.163c-.144.405-.837.774-1.17.823-.312.045-.694.073-2.133-.518-1.745-.716-2.859-2.484-2.946-2.599-.087-.116-.708-.941-.708-1.794s.448-1.273.607-1.446c.159-.174.346-.217.462-.217.115 0 .232.001.332.006.106.006.248-.04.388.297.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.178.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.102-.115.434-.506.549-.68.116-.173.232-.144.39-.086.159.058 1.011.477 1.184.564.174.087.289.13.332.203.044.072.044.419-.1.824z"/></svg>`;

  let generatedCode = "";

  if (buttonType === "standard") {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;background-color:#25D366;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:10px;font-size:14px;font-weight:600;font-family:system-ui,-apple-system,sans-serif;">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>`;
  } else if (buttonType === "floating") {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="position:fixed;bottom:20px;right:20px;z-index:9999;display:flex;align-items:center;gap:8px;background-color:#25D366;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:50px;font-size:14px;font-weight:600;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,0.15);">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>`;
  } else {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;background-color:#09090b;color:#ffffff;text-decoration:none;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500;font-family:system-ui,-apple-system,sans-serif;border:1px solid #27272a;">
  <span style="color:#25D366;">${whatsappSvg}</span>
  <span>${buttonText}</span>
</a>`;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      onCopySuccess?.("Código copiado al portapapeles");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar código", err);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-5 bg-white dark:bg-[#10131d] border border-zinc-200 dark:border-zinc-800 rounded-2xl text-xs">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          Botón HTML para sitios web
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-1 bg-zinc-100/80 dark:bg-zinc-800/60 rounded-lg text-center font-medium">
        <button
          type="button"
          onClick={() => setButtonType("standard")}
          className={`py-1.5 px-2 rounded-md transition-colors cursor-pointer ${
            buttonType === "standard"
              ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs"
              : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          }`}
        >
          Clásico
        </button>
        <button
          type="button"
          onClick={() => setButtonType("floating")}
          className={`py-1.5 px-2 rounded-md transition-colors cursor-pointer ${
            buttonType === "floating"
              ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs"
              : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          }`}
        >
          Flotante
        </button>
        <button
          type="button"
          onClick={() => setButtonType("pill")}
          className={`py-1.5 px-2 rounded-md transition-colors cursor-pointer ${
            buttonType === "pill"
              ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs"
              : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          }`}
        >
          Minimalista
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-zinc-500 shrink-0 font-medium">Texto:</label>
        <input
          type="text"
          value={buttonText}
          onChange={(e) => setButtonText(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-400"
        />
      </div>

      <div className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center justify-center">
        <div
          dangerouslySetInnerHTML={{ __html: generatedCode }}
          className="pointer-events-none select-none my-1"
        />
      </div>

      <div className="relative">
        <pre className="p-3 rounded-xl bg-zinc-950 text-zinc-300 font-mono text-[11px] overflow-x-auto max-h-32 border border-zinc-800">
          <code>{generatedCode}</code>
        </pre>
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-2 right-2 flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-[11px] font-medium transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
