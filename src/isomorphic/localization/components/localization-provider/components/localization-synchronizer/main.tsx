import { useWindowEvent } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import type { LocalizationSynchronizerInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../../../client/orpc/vars/clients";
import { useLocalization } from "../../../../hooks/use-localization";

export function LocalizationSynchronizer({}: LocalizationSynchronizerInput) {
  const { localization } = useLocalization();
  const router = useRouter();

  const resolveLocaleQuery = useQuery(
    orpcClientSideQueryClient.localization.resolveLocale.queryOptions(),
  );

  useEffect(() => {
    if (resolveLocaleQuery.data === undefined) return;
    if (resolveLocaleQuery.data.locale === localization.locale) return;

    router.refresh();
  }, [localization.locale, resolveLocaleQuery.data, router]);

  useWindowEvent(
    "languagechange",
    async () => await resolveLocaleQuery.refetch(),
  );

  return null;
}
