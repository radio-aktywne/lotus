import type { LocaleMiddlewareOutputContext } from "./types";

import { getAcceptedLocales } from "../../../../../common/localization/lib/get-accepted-locales";
import { getSupportedLocale } from "../../../../../common/localization/lib/get-supported-locale";
import { state } from "../../../../state/vars/state";
import { headersMiddleware } from "../headers";
import { userMiddleware } from "../user";
import { isExecuted } from "./utils";

export const localeMiddleware = headersMiddleware
  .concat(userMiddleware)
  .concat(async ({ context, next }) => {
    if (isExecuted(context))
      return next({
        context: {
          localeMiddleware: {
            executed: context.localeMiddleware.executed,
            locale: context.localeMiddleware.locale,
          },
        } satisfies LocaleMiddlewareOutputContext,
      });

    const headers = context.headersMiddleware.headers;

    const preferred = context.userMiddleware.user?.traits.locales?.preferred;
    const { locales: accepted } = getAcceptedLocales({ headers: headers });

    const locales = preferred ? [preferred, ...accepted] : accepted;
    const { locale } = getSupportedLocale({
      fallback: state.current.config.localization.locales.default,
      locales: locales,
    });

    return next({
      context: {
        localeMiddleware: {
          executed: true,
          locale: locale,
        },
      } satisfies LocaleMiddlewareOutputContext,
    });
  });
