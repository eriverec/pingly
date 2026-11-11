import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";

export interface BuildLinkResult {
  isValid: boolean;
  url: string;
  digits: string;
  formatted: string;
  error?: string;
  warning?: string;
}

/**
 * Cleans phone number input, validates with libphonenumber-js,
 * and formats the wa.me link.
 */
export function buildWhatsAppLink(
  rawNumber: string,
  country: CountryCode = "EC",
  message = ""
): BuildLinkResult {
  if (!rawNumber || !rawNumber.trim()) {
    return {
      isValid: false,
      url: "",
      digits: "",
      formatted: "",
      error: "Ingresa un número de teléfono.",
    };
  }

  // Pre-clean: strip whitespace, hyphens, parentheses, dots
  let cleaned = rawNumber.trim().replace(/[\s\-().]/g, "");

  // Special country handling for local formats
  // Ecuador: if user inputs 09XXXXXXXX, libphonenumber can handle it with "EC",
  // but if user wrote e.g. 5930987654321 (accidentally left the 0 after country code), strip the extra 0
  if (country === "EC" && cleaned.startsWith("5930")) {
    cleaned = "593" + cleaned.slice(4);
  }

  // Mexico: WhatsApp previously needed +521 for mobile, now wa.me uses +52
  if (country === "MX" && cleaned.startsWith("+521")) {
    cleaned = "+52" + cleaned.slice(4);
  } else if (country === "MX" && cleaned.startsWith("521")) {
    cleaned = "52" + cleaned.slice(3);
  }

  let phone = parsePhoneNumberFromString(cleaned, country);

  // If not valid with country, try prepending "+" if user typed full international
  if ((!phone || !phone.isValid()) && cleaned.startsWith("+")) {
    phone = parsePhoneNumberFromString(cleaned);
  }

  // If still not valid, try parsing with country directly
  if (!phone || !phone.isValid()) {
    // Provide a friendly error
    const isTooShort = cleaned.replace(/\D/g, "").length < 7;
    return {
      isValid: false,
      url: "",
      digits: cleaned.replace(/\D/g, ""),
      formatted: rawNumber,
      error: isTooShort
        ? "El número es demasiado corto para este país."
        : "El número no parece tener un formato válido para este país.",
    };
  }

  // E.164 digits without "+"
  let digits = phone.number.replace("+", "");

  // Argentina edge case for WhatsApp: mobile numbers need the "9" between 54 and area code
  if (country === "AR" && phone.type === "MOBILE" && !digits.startsWith("549")) {
    // If not already prefixed with 9 after 54
    if (digits.startsWith("54")) {
      digits = "549" + digits.slice(2);
    }
  }

  const text = message.trim()
    ? `?text=${encodeURIComponent(message.trim())}`
    : "";

  const url = `https://wa.me/${digits}${text}`;

  return {
    isValid: true,
    url,
    digits,
    formatted: phone.formatInternational(),
  };
}
