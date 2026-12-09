import type { SupportedLocale } from "../../types";

export type GetSupportedLocaleInput = {
  fallback: SupportedLocale;
  locales: string[];
};

export type GetSupportedLocaleOutput = {
  locale: SupportedLocale;
};
