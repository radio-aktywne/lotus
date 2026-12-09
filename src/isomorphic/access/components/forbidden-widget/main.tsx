"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { ForbiddenWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";

export function ForbiddenWidget({ message }: ForbiddenWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <>
      <PageHeader
        title={localization.localize(msg({ message: "Error 403" }))}
      />
      <Panel
        color={theme.other.colors.error}
        title={localization.localize(msg({ message: "Error" }))}
      >
        <EmptyState
          description={localization.localize(
            msg({ message: "You are not allowed to access this page" }),
          )}
          title={localization.localize(
            message ?? msg({ message: "Access denied" }),
          )}
        />
      </Panel>
    </>
  );
}
