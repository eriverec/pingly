import React from "react";
import { CheckCheck } from "lucide-react";

interface ChatSimulationProps {
  message: string;
  phoneNumber?: string;
}

export const ChatSimulation: React.FC<ChatSimulationProps> = ({
  message,
  phoneNumber,
}) => {
  const displayMessage = message.trim() || "¡Hola! Escribe un mensaje arriba para previsualizarlo aquí...";
  const isDefault = !message.trim();

  // Current formatted time (HH:MM)
  const timeString = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60 p-4 relative overflow-hidden">
      {/* Simulation WhatsApp Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-medium text-slate-700 dark:text-slate-300">
          Vista previa del chat
        </span>
        {phoneNumber && (
          <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px] ml-auto">
            {phoneNumber}
          </span>
        )}
      </div>

      {/* WhatsApp Background pattern simulation */}
      <div className="py-4 px-2 min-h-[90px] flex items-end justify-end">
        <div
          className={`max-w-[88%] rounded-2xl rounded-tr-xs px-3.5 py-2.5 shadow-sm text-sm relative transition-all duration-200 ${
            isDefault
              ? "bg-emerald-100/50 dark:bg-emerald-950/30 text-slate-400 dark:text-slate-500 italic"
              : "bg-[#dcf8c6] dark:bg-[#056162] text-slate-900 dark:text-white"
          }`}
        >
          <p className="whitespace-pre-wrap break-words leading-relaxed text-sm select-none">
            {displayMessage}
          </p>
          <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500 dark:text-slate-300/80 select-none">
            <span>{timeString}</span>
            <CheckCheck className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400 inline" />
          </div>
        </div>
      </div>
    </div>
  );
};
