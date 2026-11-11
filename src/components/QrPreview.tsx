import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, RefreshCw } from "lucide-react";
import { downloadFile } from "@/lib/qr";

interface QrPreviewProps {
  url: string;
  phoneFormatted?: string;
  onSuccessToast?: (msg: string) => void;
}

export const QrPreview: React.FC<QrPreviewProps> = ({
  url,
  phoneFormatted,
  onSuccessToast,
}) => {
  const [dataUrl, setDataUrl] = useState<string>("");
  const [svgString, setSvgString] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!url) {
      setDataUrl("");
      setSvgString("");
      return;
    }

    let isMounted = true;
    setIsGenerating(true);

    QRCode.toDataURL(url, {
      width: 700,
      margin: 1,
      errorCorrectionLevel: "H",
      color: {
        dark: "#09090b",
        light: "#ffffff",
      },
    })
      .then((png) => {
        if (isMounted) setDataUrl(png);
      })
      .catch((err) => console.error("Error generating QR PNG:", err));

    QRCode.toString(url, {
      type: "svg",
      margin: 1,
      errorCorrectionLevel: "H",
      color: {
        dark: "#09090b",
        light: "#ffffff",
      },
    })
      .then((svg) => {
        if (isMounted) {
          setSvgString(svg);
          setIsGenerating(false);
        }
      })
      .catch((err) => {
        console.error("Error generating QR SVG:", err);
        if (isMounted) setIsGenerating(false);
      });

    return () => {
      isMounted = false;
    };
  }, [url]);

  const handleDownloadPng = () => {
    if (!dataUrl) return;
    downloadFile(dataUrl, "qr-whatsapp.png", true);
    onSuccessToast?.("QR descargado (PNG 700px)");
  };

  const handleDownloadSvg = () => {
    if (!svgString) return;
    downloadFile(svgString, "qr-whatsapp.svg", false);
    onSuccessToast?.("QR descargado (SVG vectorial)");
  };

  if (!url) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-zinc-400 dark:text-zinc-500 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/20 text-xs">
        <p>Ingresa un número válido para generar el código QR</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-5 bg-white dark:bg-[#10131d] border border-zinc-200 dark:border-zinc-800 rounded-2xl">
      <div className="p-3 bg-white rounded-xl border border-zinc-200/80 shadow-xs flex items-center justify-center">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt="Código QR de WhatsApp"
            className="w-44 h-44 sm:w-48 sm:h-48 object-contain rounded"
          />
        ) : (
          <div className="w-44 h-44 flex items-center justify-center text-zinc-400">
            <RefreshCw className="w-5 h-5 animate-spin text-zinc-400" />
          </div>
        )}
      </div>

      {phoneFormatted && (
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          {phoneFormatted}
        </span>
      )}

      <div className="flex items-center gap-2 w-full pt-1">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={!dataUrl}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-40"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Descargar PNG</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadSvg}
          disabled={!svgString}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-40"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Vectorial SVG</span>
        </button>
      </div>
    </div>
  );
};
