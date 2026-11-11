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
  const displayMessage = message.trim() || "Escribe un mensaje para ver cómo se verá en WhatsApp...";
  const isDefault = !message.trim();

  const timeString = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/30 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>Burbuja de chat</span>
        </div>
        {phoneNumber && (
          <span className="font-mono text-zinc-500 dark:text-zinc-400">
            {phoneNumber}
          </span>
        )}
      </div>

      <div className="py-2 px-1 flex items-end justify-end">
        <div
          className={`max-w-[90%] rounded-xl rounded-tr-xs px-3 py-2 text-xs leading-relaxed transition-colors ${
            isDefault
              ? "bg-zinc-200/60 dark:bg-zinc-800/60 text-zinc-400 dark:text-zinc-500 italic"
              : "bg-[#e2f7cb] dark:bg-[#064e3b] text-zinc-900 dark:text-emerald-50"
          }`}
        >
          <p className="whitespace-pre-wrap break-words">{displayMessage}</p>
          <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-zinc-500 dark:text-emerald-200/60 select-none">
            <span>{timeString}</span>
            <CheckCheck className="w-3 h-3 text-sky-500 dark:text-emerald-300" />
          </div>
        </div>
      </div>
    </div>
  );
};
