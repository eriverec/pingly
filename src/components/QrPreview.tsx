import React, { useEffect, useState, useRef } from "react";
import QRCode from "qrcode";
import { Download, Share2, Check, RefreshCw } from "lucide-react";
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
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!url) {
      setDataUrl("");
      setSvgString("");
      return;
    }

    let isMounted = true;
    setIsGenerating(true);

    // Generate high quality PNG data url
    QRCode.toDataURL(url, {
      width: 700,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((png) => {
        if (isMounted) setDataUrl(png);
      })
      .catch((err) => console.error("Error generating QR PNG:", err));

    // Generate SVG string for vector export
    QRCode.toString(url, {
      type: "svg",
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#0f172a",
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
    onSuccessToast?.("QR descargado en formato PNG de alta resolución");
  };

  const handleDownloadSvg = () => {
    if (!svgString) return;
    downloadFile(svgString, "qr-whatsapp.svg", false);
    onSuccessToast?.("QR vectorial SVG descargado (ideal para imprenta)");
  };

  if (!url) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30">
        <p className="text-sm font-medium">
          Completa el número de WhatsApp para generar tu código QR
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm">
      <div className="text-center space-y-1">
        <h4 className="font-bold text-slate-900 dark:text-white text-base">
          Código QR de WhatsApp
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Escanea con cualquier cámara de smartphone para chatear al instante
        </p>
      </div>

      {/* QR visual display card */}
      <div className="relative p-4 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt="Código QR de WhatsApp"
            className="w-52 h-52 sm:w-60 sm:h-60 object-contain rounded-lg"
          />
        ) : (
          <div className="w-52 h-52 flex items-center justify-center text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin text-emerald-500" />
          </div>
        )}
      </div>

      {phoneFormatted && (
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full font-mono">
          {phoneFormatted}
        </span>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={!dataUrl}
          className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl text-sm font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>Descargar PNG</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadSvg}
          disabled={!svgString}
          className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 active:scale-98 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>Descargar SVG</span>
        </button>
      </div>
    </div>
  );
};
