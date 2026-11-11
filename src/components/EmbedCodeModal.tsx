import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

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

  // Full WhatsApp icon with speech bubble and phone handset
  const whatsappSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24" style="flex-shrink:0;"><path d="M12.01 2.001c-5.502 0-9.98 4.477-9.98 9.979 0 1.758.459 3.473 1.332 4.986L2 22l5.215-1.334a9.92 9.92 0 0 0 4.795 1.229h.004c5.5 0 9.978-4.478 9.978-9.98 0-2.666-1.038-5.172-2.923-7.058A9.914 9.914 0 0 0 12.01 2zM12 20.218a8.28 8.28 0 0 1-4.223-1.152l-.303-.18-3.099.793.827-2.977-.197-.319A8.252 8.252 0 0 1 3.71 11.98c0-4.57 3.719-8.288 8.297-8.288 2.215 0 4.298.863 5.864 2.43 1.566 1.568 2.428 3.652 2.427 5.868 0 4.571-3.72 8.228-8.298 8.228zm4.545-6.205c-.249-.125-1.474-.728-1.703-.811-.228-.083-.395-.124-.561.125s-.644.811-.79 1.018c-.146.208-.291.229-.54.104-.249-.125-1.052-.388-2.004-1.238-.741-.662-1.242-1.48-1.387-1.729-.146-.25-.016-.384.109-.508.112-.112.249-.291.374-.437.125-.145.166-.25.249-.415.083-.166.042-.312-.02-.437s-.562-1.352-.77-1.851c-.203-.487-.409-.42-.562-.428l-.478-.008c-.166 0-.437.062-.665.312s-.873.853-.873 2.08c0 1.227.894 2.412 1.018 2.579.125.166 1.76 2.688 4.264 3.769.596.257 1.061.411 1.424.526.598.19 1.143.163 1.573.1.48-.071 1.474-.603 1.682-1.185.208-.582.208-1.081.146-1.185-.063-.104-.229-.166-.478-.291z"/></svg>`;

  let generatedCode = "";

  if (buttonType === "standard") {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;background-color:#25D366;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:12px;font-size:15px;font-weight:600;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 2px 8px rgba(37,211,102,0.3);line-height:1;">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>`;
  } else if (buttonType === "floating") {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="position:fixed;bottom:24px;right:24px;z-index:9999;display:inline-flex;align-items:center;justify-content:center;gap:10px;background-color:#25D366;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:50px;font-size:15px;font-weight:600;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,0.2);line-height:1;">
  ${whatsappSvg}
  <span>${buttonText}</span>
</a>`;
  } else {
    generatedCode = `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;background-color:#09090b;color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:10px;font-size:14px;font-weight:500;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;border:1px solid #27272a;line-height:1;">
  <span style="color:#25D366;display:inline-flex;align-items:center;">${whatsappSvg}</span>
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

      {/* Button live preview */}
      <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center justify-center min-h-[68px]">
        <div
          dangerouslySetInnerHTML={{ __html: generatedCode }}
          className="pointer-events-none select-none my-1 flex items-center justify-center"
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
