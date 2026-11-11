import type { CountryCode } from "libphonenumber-js";

export interface CountryInfo {
  code: CountryCode;
  name: string;
  dialCode: string;
  flag: string;
  placeholder: string;
  example: string;
  slug?: string;
  cleaningNote?: string;
}

export const COUNTRIES: CountryInfo[] = [
  {
    code: "EC",
    name: "Ecuador",
    dialCode: "+593",
    flag: "🇪🇨",
    placeholder: "098 765 4321",
    example: "0991234567",
    slug: "whatsapp-ecuador",
    cleaningNote: "Convertimos celulares como 0987654321 en 593987654321 quitando el 0 inicial automáticamente.",
  },
  {
    code: "MX",
    name: "México",
    dialCode: "+52",
    flag: "🇲🇽",
    placeholder: "55 1234 5678",
    example: "5512345678",
    slug: "whatsapp-mexico",
    cleaningNote: "Eliminamos el prefijo '1' que antes requería WhatsApp para móviles de México.",
  },
  {
    code: "CO",
    name: "Colombia",
    dialCode: "+57",
    flag: "🇨🇴",
    placeholder: "300 123 4567",
    example: "3001234567",
    slug: "whatsapp-colombia",
    cleaningNote: "Acepta celulares de 10 dígitos (inician con 3xx).",
  },
  {
    code: "PE",
    name: "Perú",
    dialCode: "+51",
    flag: "🇵🇪",
    placeholder: "987 654 321",
    example: "987654321",
    slug: "whatsapp-peru",
    cleaningNote: "Celulares de 9 dígitos que inician con 9.",
  },
  {
    code: "AR",
    name: "Argentina",
    dialCode: "+54",
    flag: "🇦🇷",
    placeholder: "11 1234 5678",
    example: "91112345678",
    slug: "whatsapp-argentina",
    cleaningNote: "Para WhatsApp en Argentina se incluye el 9 móvil y se remueve el 15.",
  },
  {
    code: "CL",
    name: "Chile",
    dialCode: "+56",
    flag: "🇨🇱",
    placeholder: "9 1234 5678",
    example: "912345678",
    slug: "whatsapp-chile",
    cleaningNote: "Celulares de 9 dígitos que comienzan con 9.",
  },
  {
    code: "ES",
    name: "España",
    dialCode: "+34",
    flag: "🇪🇸",
    placeholder: "612 345 678",
    example: "612345678",
    slug: "whatsapp-espana",
    cleaningNote: "Números móviles de 9 dígitos que inician con 6 o 7.",
  },
  {
    code: "US",
    name: "Estados Unidos / Canadá",
    dialCode: "+1",
    flag: "🇺🇸",
    placeholder: "202 555 0123",
    example: "2025550123",
    slug: "whatsapp-estados-unidos",
    cleaningNote: "Código de área de 3 dígitos seguido de 7 dígitos.",
  },
  {
    code: "BO",
    name: "Bolivia",
    dialCode: "+591",
    flag: "🇧🇴",
    placeholder: "712 34567",
    example: "71234567",
  },
  {
    code: "CR",
    name: "Costa Rica",
    dialCode: "+506",
    flag: "🇨🇷",
    placeholder: "8123 4567",
    example: "81234567",
  },
  {
    code: "DO",
    name: "República Dominicana",
    dialCode: "+1",
    flag: "🇩🇴",
    placeholder: "809 123 4567",
    example: "8091234567",
  },
  {
    code: "GT",
    name: "Guatemala",
    dialCode: "+502",
    flag: "🇬🇹",
    placeholder: "5123 4567",
    example: "51234567",
  },
  {
    code: "HN",
    name: "Honduras",
    dialCode: "+504",
    flag: "🇭🇳",
    placeholder: "9123 4567",
    example: "91234567",
  },
  {
    code: "SV",
    name: "El Salvador",
    dialCode: "+503",
    flag: "🇸🇻",
    placeholder: "7123 4567",
    example: "71234567",
  },
  {
    code: "NI",
    name: "Nicaragua",
    dialCode: "+505",
    flag: "🇳🇮",
    placeholder: "8123 4567",
    example: "81234567",
  },
  {
    code: "PA",
    name: "Panamá",
    dialCode: "+507",
    flag: "🇵🇦",
    placeholder: "6123 4567",
    example: "61234567",
  },
  {
    code: "PY",
    name: "Paraguay",
    dialCode: "+595",
    flag: "🇵🇾",
    placeholder: "981 123456",
    example: "981123456",
  },
  {
    code: "UY",
    name: "Uruguay",
    dialCode: "+598",
    flag: "🇺🇾",
    placeholder: "99 123 456",
    example: "99123456",
  },
  {
    code: "VE",
    name: "Venezuela",
    dialCode: "+58",
    flag: "🇻🇪",
    placeholder: "412 1234567",
    example: "4121234567",
  },
  {
    code: "BR",
    name: "Brasil",
    dialCode: "+55",
    flag: "🇧🇷",
    placeholder: "11 91234 5678",
    example: "11912345678",
  },
  {
    code: "GB",
    name: "Reino Unido",
    dialCode: "+44",
    flag: "🇬🇧",
    placeholder: "7911 123456",
    example: "7911123456",
  },
  {
    code: "DE",
    name: "Alemania",
    dialCode: "+49",
    flag: "🇩🇪",
    placeholder: "151 12345678",
    example: "15112345678",
  },
  {
    code: "FR",
    name: "Francia",
    dialCode: "+33",
    flag: "🇫🇷",
    placeholder: "6 12 34 56 78",
    example: "612345678",
  },
  {
    code: "IT",
    name: "Italia",
    dialCode: "+39",
    flag: "🇮🇹",
    placeholder: "312 3456789",
    example: "3123456789",
  },
];

export const DEFAULT_COUNTRY: CountryInfo = COUNTRIES[0]; // Ecuador

export function findCountry(codeOrSlug: string): CountryInfo {
  const match = COUNTRIES.find(
    (c) =>
      c.code.toLowerCase() === codeOrSlug.toLowerCase() ||
      c.slug?.toLowerCase() === codeOrSlug.toLowerCase()
  );
  return match || DEFAULT_COUNTRY;
}
