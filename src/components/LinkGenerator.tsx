import React, { useState, useMemo, useCallback } from "react";
import type { CountryCode } from "libphonenumber-js";
import { findCountry, type CountryInfo, DEFAULT_COUNTRY } from "@/lib/countries";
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
  Sparkles,
  MessageSquare,
  ShieldCheck,
  Smartphone,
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

  // Trigger floating toast
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3000);
  }, []);

  // Compute link validation and output
  const linkResult = useMemo(() => {
    return buildWhatsAppLink(rawPhone, country.code, message);
  }, [rawPhone, country.code, message]);

  // Handle template selection
  const handleSelectTemplate = (template: MessageTemplate) => {
    setMessage(template.text);
    showToast(`Plantilla "${template.label}" aplicada`);
  };

  // Copy link with confetti
  const handleCopyLink = async () => {
    if (!linkResult.isValid || !linkResult.url) return;

    try {
      await navigator.clipboard.writeText(linkResult.url);
      setCopied(true);
      showToast("¡Enlace copiado al portapapeles!");

      // Fire confetti celebration
      if (typeof window !== "undefined") {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#25D366", "#128C7E", "#34B7F1", "#075E54"],
        });
      }

      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Error al copiar enlace:", err);
    }
  };

  // Share link using Web Share API if supported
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
        // User aborted or unsupported
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xl text-sm font-medium animate-in fade-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/80 dark:border-slate-800 overflow-hidden">
        {/* Top Header inside generator */}
        <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-transparent">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Generador Rápido 100% Gratis</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {title || "Crea tu enlace personalizado de WhatsApp"}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                {subtitle ||
                  "Ingresa tu número, añade un mensaje opcional y obtén tu enlace wa.me con código QR listo."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
          {/* Form Side (Left) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            {/* Step 1: Phone input */}
            <div className="space-y-2">
              <label className="flex items-center justify-between text-sm font-bold text-slate-800 dark:text-slate-200">
                <span className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white text-xs">
                    1
                  </span>
                  Número de teléfono WhatsApp
                </span>
                <span className="text-xs font-normal text-slate-400">
                  Sin signos ni símbolos
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <CountrySelect selected={country} onChange={setCountry} />

                <div className="relative flex-1">
                  <input
                    type="tel"
                    value={rawPhone}
                    onChange={(e) => setRawPhone(e.target.value)}
                    placeholder={country.placeholder}
                    className={`w-full px-4 py-3 rounded-xl border text-base font-mono transition-colors focus:outline-none focus:ring-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white ${
                      rawPhone && linkResult.isValid
                        ? "border-emerald-500 focus:ring-emerald-500/20"
                        : rawPhone && !linkResult.isValid
                        ? "border-amber-400 focus:ring-amber-400/20"
                        : "border-slate-200 dark:border-slate-700 focus:ring-emerald-500"
                    }`}
                  />
                  {rawPhone && (
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                      {linkResult.isValid ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Format feedback note */}
              <div className="text-xs">
                {rawPhone && linkResult.isValid ? (
                  <p className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                    <Check className="w-3.5 h-3.5" />
                    Número válido: {linkResult.formatted} (E.164: +
                    {linkResult.digits})
                  </p>
                ) : rawPhone && !linkResult.isValid ? (
                  <p className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {linkResult.error}
                  </p>
                ) : (
                  <p className="text-slate-500 dark:text-slate-400">
                    {country.cleaningNote ||
                      "Limpiaremos automáticamente ceros sobrantes, espacios y guiones."}
                  </p>
                )}
              </div>
            </div>

            {/* Step 2: Message textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white text-xs">
                    2
                  </span>
                  Mensaje personalizado prellenado
                  <span className="text-xs font-normal text-slate-400">
                    (opcional)
                  </span>
                </label>
                <span
                  className={`text-xs font-mono ${
                    message.length > 500
                      ? "text-amber-500 font-bold"
                      : "text-slate-400"
                  }`}
                >
                  {message.length} caracteres
                </span>
              </div>

              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hola, me interesa conocer más información sobre sus servicios..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none leading-relaxed"
              />

              {/* Template chips */}
              <div className="space-y-1.5 pt-1">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Plantillas populares rápidas:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {MESSAGE_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tmpl)}
                      className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                    >
                      {tmpl.label}
                    </button>
                  ))}
                  {message && (
                    <button
                      type="button"
                      onClick={() => setMessage("")}
                      className="text-xs px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      Borrar texto
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Privacy note */}
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                <strong>100% Privado y Seguro:</strong> Tus datos se procesan en
                tu navegador. No guardamos números ni mensajes.
              </span>
            </div>
          </div>

          {/* Results Side (Right) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Tab Selector */}
              <div className="flex rounded-xl p-1 bg-slate-200/70 dark:bg-slate-800 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "preview"
                      ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Enlace y Chat</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("qr")}
                  className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "qr"
                      ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Código QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("embed")}
                  className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "embed"
                      ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>Botón HTML</span>
                </button>
              </div>

              {/* Tab 1: Preview & Link actions */}
              {activeTab === "preview" && (
                <div className="space-y-4">
                  {/* Result URL box */}
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Tu enlace generado:
                    </span>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-100 dark:border-slate-800/80 font-mono text-xs text-slate-800 dark:text-slate-200 break-all select-all">
                      {linkResult.isValid ? (
                        linkResult.url
                      ) : (
                        <span className="text-slate-400 italic">
                          https://wa.me/593XXXXXXXXX?text=...
                        </span>
                      )}
                    </div>
                  </div>

                  {/* WhatsApp Chat simulation */}
                  <ChatSimulation
                    message={message}
                    phoneNumber={linkResult.isValid ? linkResult.formatted : undefined}
                  />

                  {/* Primary Call to Action buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      disabled={!linkResult.isValid}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar Enlace</span>
                        </>
                      )}
                    </button>

                    <a
                      href={linkResult.isValid ? linkResult.url : "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={!linkResult.isValid}
                      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm border transition-all ${
                        linkResult.isValid
                          ? "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs cursor-pointer active:scale-98"
                          : "opacity-40 pointer-events-none border-slate-200 dark:border-slate-800 text-slate-400"
                      }`}
                    >
                      <ExternalLink className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Abrir en WhatsApp</span>
                    </a>
                  </div>

                  {/* Extra Share button */}
                  {linkResult.isValid && (
                    <button
                      type="button"
                      onClick={handleShare}
                      className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Compartir enlace directo</span>
                    </button>
                  )}
                </div>
              )}

              {/* Tab 2: QR preview & download */}
              {activeTab === "qr" && (
                <QrPreview
                  url={linkResult.isValid ? linkResult.url : ""}
                  phoneFormatted={
                    linkResult.isValid ? linkResult.formatted : undefined
                  }
                  onSuccessToast={showToast}
                />
              )}

              {/* Tab 3: HTML Embed Button generator */}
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
