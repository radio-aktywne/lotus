import { msg } from "@lingui/core/macro";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { connection } from "next/server";

import type { CreateViewportInput } from "../../server/metadata/lib/create-viewport";
import type {
  LayoutInput,
  LayoutMetadataInput,
  LayoutMetadataUtilityInput,
  LayoutViewportInput,
  LayoutViewportUtilityInput,
} from "../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { ThemeScript } from "../../common/theme/components/theme-script";
import { HistoryProvider } from "../../isomorphic/generic/components/history-provider";
import { IdentityProvider } from "../../isomorphic/identity/components/identity-provider";
import { LocalizationProvider } from "../../isomorphic/localization/components/localization-provider";
import { Metadata } from "../../isomorphic/metadata/components/metadata";
import { MetadataProvider } from "../../isomorphic/metadata/components/metadata-provider";
import { QueryProvider } from "../../isomorphic/query/components/query-provider";
import { RoutingProvider } from "../../isomorphic/routing/components/routing-provider";
import { StateProvider } from "../../isomorphic/state/components/state-provider";
import { ThemeProvider } from "../../isomorphic/theme/components/theme-provider";
import { getIdentity } from "../../server/identity/lib/get-identity";
import { resolveLocale } from "../../server/localization/lib/resolve-locale";
import { createMetadata } from "../../server/metadata/lib/create-metadata";
import { createViewport } from "../../server/metadata/lib/create-viewport";
import { getQueryClient } from "../../server/query/lib/get-query-client";
import { getLocalizedRoutes } from "../../server/routing/lib/get-localized-routes";
import { constants } from "./constants";
import "./layout.styles.css";
import { RootLayoutView } from "./layout.view";

async function getDescription({}: LayoutMetadataUtilityInput<
  typeof Schemas.Path
> = {}) {
  return msg({ message: "Broadcast playlists app 💽" });
}

async function getTitle({}: LayoutMetadataUtilityInput<
  typeof Schemas.Path
> = {}) {
  return msg({ message: "Playlists" });
}

async function getColorScheme({}: LayoutViewportUtilityInput<
  typeof Schemas.Path
> = {}) {
  return constants.colors.scheme;
}

async function getThemeColor({}: LayoutViewportUtilityInput<
  typeof Schemas.Path
> = {}) {
  const shade = constants.colors.primary.shade;
  return constants.colors.all[constants.colors.primary.name][shade];
}

async function getViewportAttributes({}: LayoutViewportUtilityInput<
  typeof Schemas.Path
> = {}) {
  return {
    initialScale: 1,
    interactiveWidget: "resizes-visual",
    width: "device-width",
  } satisfies CreateViewportInput["viewportAttributes"];
}

export async function generateMetadata({}: LayoutMetadataInput<Keys.Path>) {
  return await createMetadata({
    description: await getDescription(),
    title: await getTitle(),
  });
}

export async function generateViewport({}: LayoutViewportInput<Keys.Path>) {
  return await createViewport({
    colorScheme: await getColorScheme(),
    themeColor: await getThemeColor(),
    viewportAttributes: await getViewportAttributes(),
  });
}

export default async function RootLayout({
  children,
}: LayoutInput<Keys.Path, Keys.Slots>) {
  await connection();

  const { queryClient } = getQueryClient();
  const { locale } = await resolveLocale({ queryClient: queryClient });
  const { localizedRoutes } = getLocalizedRoutes();
  const { identity } = await getIdentity({ queryClient: queryClient });

  return (
    <html lang={locale} suppressHydrationWarning={true}>
      <head>
        <ThemeScript colorScheme={constants.colors.scheme} />
      </head>
      <body>
        <StateProvider>
          <MetadataProvider>
            <QueryProvider>
              <HydrationBoundary state={dehydrate(queryClient)}>
                <LocalizationProvider locale={locale}>
                  <RoutingProvider localizedRoutes={localizedRoutes}>
                    <HistoryProvider>
                      <ThemeProvider
                        colors={constants.colors.all}
                        colorScheme={constants.colors.scheme}
                        primaryColor={constants.colors.primary.name}
                        primaryShade={constants.colors.primary.shade}
                      >
                        <IdentityProvider user={identity.user}>
                          <Metadata
                            description={await getDescription()}
                            title={await getTitle()}
                          />
                          <RootLayoutView>{children}</RootLayoutView>
                        </IdentityProvider>
                      </ThemeProvider>
                    </HistoryProvider>
                  </RoutingProvider>
                </LocalizationProvider>
              </HydrationBoundary>
            </QueryProvider>
          </MetadataProvider>
        </StateProvider>
      </body>
    </html>
  );
}
