import type {
  GetSupportedLocaleInput,
  GetSupportedLocaleOutput,
} from "./types";

import { checkSupport, getLocalesWithFallbacks } from "./utils";

export function getSupportedLocale({
  fallback,
  locales,
}: GetSupportedLocaleInput): GetSupportedLocaleOutput {
  for (const locale of getLocalesWithFallbacks(locales)) {
    const supported = checkSupport(locale);
    if (supported !== undefined) {
      return { locale: supported };
    }
  }

  return { locale: fallback };
}
