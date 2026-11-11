import QRCode from "qrcode";

export interface QrOptions {
  width?: number;
  margin?: number;
  color?: {
    dark?: string;
    light?: string;
  };
}

/**
 * Generates a Data URL (PNG) for a given text/URL.
 */
export async function generateQrPng(
  text: string,
  options: QrOptions = {}
): Promise<string> {
  const opts: QRCode.QRCodeToDataURLOptions = {
    errorCorrectionLevel: "H",
    margin: options.margin ?? 2,
    width: options.width ?? 600,
    color: {
      dark: options.color?.dark ?? "#000000",
      light: options.color?.light ?? "#FFFFFF",
    },
  };
  return QRCode.toDataURL(text, opts);
}

/**
 * Generates an SVG string for a given text/URL.
 */
export async function generateQrSvg(
  text: string,
  options: QrOptions = {}
): Promise<string> {
  const opts: QRCode.QRCodeToStringOptions = {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: options.margin ?? 2,
    width: options.width ?? 600,
    color: {
      dark: options.color?.dark ?? "#000000",
      light: options.color?.light ?? "#FFFFFF",
    },
  };
  return QRCode.toString(text, opts);
}

/**
 * Triggers a browser file download.
 */
export function downloadFile(content: string, filename: string, isDataUrl = false) {
  const link = document.createElement("a");
  if (isDataUrl) {
    link.href = content;
  } else {
    const blob = new Blob([content], { type: "image/svg+xml;charset=utf-8" });
    link.href = URL.createObjectURL(blob);
  }
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (!isDataUrl) {
    URL.revokeObjectURL(link.href);
  }
}
