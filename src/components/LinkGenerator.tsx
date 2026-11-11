import React, { useState, useMemo, useCallback } from "react";
import type { CountryCode } from "libphonenumber-js";
import { findCountry, type CountryInfo } from "@/lib/countries";
import { buildWhatsAppLink } from "@/lib/buildLink";
import { MESSAGE_TEMPLATES, type MessageTemplate } from "@/lib/templates";
import { CountrySelect } from "@/components/CountrySelect";
import { ChatSimulation } from "@/components/ChatSimulation";
import { QrPreview } from "@/components/QrPreview";
import { EmbedCodeModal } from "@/components/EmbedCodeModal";
import confetti from "canvas-confetti";
import {
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Code,
  MessageSquare,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Share2,
} from "lucide-react";

interface LinkGeneratorProps {
  initialCountryCode?: string;
  initialMessage?: string;
  initialPhone?: string;
  defaultActiveTab?: "preview" | "qr" | "embed";
  title?: string;
  subtitle?: string;
}

export const LinkGenerator: React.FC<LinkGeneratorProps> = ({
  initialCountryCode = "EC",
  initialMessage = "",
  initialPhone = "",
  defaultActiveTab = "preview",
  title,
  subtitle,
}) => {
  const [country, setCountry] = useState<CountryInfo>(() =>
    findCountry(initialCountryCode)
  );
  const [rawPhone, setRawPhone] = useState(initialPhone);
  const [message, setMessage] = useState(initialMessage);
  const [activeTab, setActiveTab] = useState<"preview" | "qr" | "embed">(
    defaultActiveTab
  );
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  }, []);

  const linkResult = useMemo(() => {
    return buildWhatsAppLink(rawPhone, country.code, message);
  }, [rawPhone, country.code, message]);

  const handleSelectTemplate = (template: MessageTemplate) => {
    setMessage(template.text);
    showToast(`Plantilla "${template.label}" aplicada`);
  };

  const handleCopyLink = async () => {
    if (!linkResult.isValid || !linkResult.url) return;

    try {
      await navigator.clipboard.writeText(linkResult.url);
      setCopied(true);
      showToast("Enlace copiado al portapapeles");

      if (typeof window !== "undefined") {
        confetti({
          particleCount: 30,
          spread: 45,
          origin: { y: 0.8 },
          colors: ["#10b981", "#059669", "#34d399"],
          ticks: 150,
          gravity: 1.2,
        });
      }

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar enlace:", err);
    }
  };

  const handleShare = async () => {
    if (!linkResult.isValid || !linkResult.url) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mi enlace de WhatsApp",
          text: message || "Escríbeme por WhatsApp:",
          url: linkResult.url,
        });
      } catch (err) {
        // aborted by user
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Floating minimalist toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 shadow-lg text-xs font-medium animate-in fade-in duration-150">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main App Frame */}
      <div className="bg-white dark:bg-[#10131d] rounded-2xl border border-zinc-200/90 dark:border-zinc-800 shadow-sm overflow-hidden">
        {/* Header inside frame */}
        <div className="px-6 py-5 border-b border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {title || "Generar enlace de WhatsApp"}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {subtitle ||
                "Crea un enlace directo wa.me con número limpio y mensaje opcional."}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>Client-side</span>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-100 dark:divide-zinc-800/80">
          {/* Controls Side */}
          <div className="lg:col-span-7 p-6 space-y-5">
            {/* Phone Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
                <span>Número de teléfono</span>
                <span className="text-[11px] text-zinc-400 font-normal">
                  Sin signos ni ceros extra
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-2">
                <CountrySelect selected={country} onChange={setCountry} />

                <div className="relative flex-1">
                  <input
                    type="tel"
                    value={rawPhone}
                    onChange={(e) => setRawPhone(e.target.value)}
                    placeholder={country.placeholder}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm font-mono transition-colors focus:outline-none bg-zinc-50/50 dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 ${
                      rawPhone && linkResult.isValid
                        ? "border-emerald-500/70 focus:border-emerald-500"
                        : rawPhone && !linkResult.isValid
                        ? "border-amber-400/80 focus:border-amber-400"
                        : "border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600"
                    }`}
                  />
                  {rawPhone && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {linkResult.isValid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Validation helper */}
              <div className="text-[11px] pt-0.5">
                {rawPhone && linkResult.isValid ? (
                  <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                    Formato internacional: {linkResult.formatted}
                  </p>
                ) : rawPhone && !linkResult.isValid ? (
                  <p className="text-amber-600 dark:text-amber-400">
                    {linkResult.error}
                  </p>
                ) : (
                  <p className="text-zinc-400 dark:text-zinc-500">
                    {country.cleaningNote ||
                      "Espacios, guiones y ceros iniciales se corrigen automáticamente."}
                  </p>
                )}
              </div>
            </div>

            {/* Message Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-medium text-zinc-700 dark:text-zinc-300">
                  Mensaje predeterminado{" "}
                  <span className="text-zinc-400 font-normal">(opcional)</span>
                </label>
                <span className="font-mono text-[11px] text-zinc-400">
                  {message.length} caracteres
                </span>
              </div>

              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hola, me gustaría recibir más información sobre..."
                className="w-full px-3 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 text-xs leading-relaxed resize-none focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
              />

              {/* Minimalist template pills */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] text-zinc-400 block">
                  Plantillas rápidas:
                </span>
                <div className="flex flex-wrap gap-1">
                  {MESSAGE_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tmpl)}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      {tmpl.label}
                    </button>
                  ))}
                  {message && (
                    <button
                      type="button"
                      onClick={() => setMessage("")}
                      className="text-[11px] px-2 py-0.5 rounded-md text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      Limpiar
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Privacy note */}
            <div className="pt-2 flex items-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500">
              <ShieldCheck className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>
                100% privado. Todo corre en tu navegador: sin registros ni servidor.
              </span>
            </div>
          </div>

          {/* Output / Preview Side */}
          <div className="lg:col-span-5 p-6 bg-zinc-50/50 dark:bg-zinc-900/20 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Segmented Tab Switcher */}
              <div className="flex p-0.5 rounded-lg bg-zinc-200/60 dark:bg-zinc-800/60 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === "preview"
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs font-semibold"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Enlace</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("qr")}
                  className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === "qr"
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs font-semibold"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Código QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("embed")}
                  className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === "embed"
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs font-semibold"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>Botón web</span>
                </button>
              </div>

              {/* Tab 1: Link & Preview */}
              {activeTab === "preview" && (
                <div className="space-y-3.5">
                  {/* Generated URL Box */}
                  <div className="p-3 rounded-xl bg-white dark:bg-[#10131d] border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      URL wa.me
                    </span>
                    <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all select-all border border-zinc-100 dark:border-zinc-800/60">
                      {linkResult.isValid ? (
                        linkResult.url
                      ) : (
                        <span className="text-zinc-400 italic">
                          https://wa.me/593XXXXXXXXX
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Chat Preview */}
                  <ChatSimulation
                    message={message}
                    phoneNumber={linkResult.isValid ? linkResult.formatted : undefined}
                  />

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      disabled={!linkResult.isValid}
                      className="pressable flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar enlace</span>
                        </>
                      )}
                    </button>

                    <a
                      href={linkResult.isValid ? linkResult.url : "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={!linkResult.isValid}
                      className={`pressable flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-medium text-xs border transition-colors ${
                        linkResult.isValid
                          ? "bg-white dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                          : "opacity-40 pointer-events-none border-zinc-200 dark:border-zinc-800 text-zinc-400"
                      }`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Abrir chat</span>
                    </a>
                  </div>

                  {linkResult.isValid && (
                    <button
                      type="button"
                      onClick={handleShare}
                      className="w-full flex items-center justify-center gap-1.5 py-1 text-xs text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>Compartir enlace directo</span>
                    </button>
                  )}
                </div>
              )}

              {/* Tab 2: QR preview */}
              {activeTab === "qr" && (
                <QrPreview
                  url={linkResult.isValid ? linkResult.url : ""}
                  phoneFormatted={
                    linkResult.isValid ? linkResult.formatted : undefined
                  }
                  onSuccessToast={showToast}
                />
              )}

              {/* Tab 3: HTML Button snippet */}
              {activeTab === "embed" && (
                <EmbedCodeModal
                  url={linkResult.isValid ? linkResult.url : ""}
                  onCopySuccess={showToast}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
