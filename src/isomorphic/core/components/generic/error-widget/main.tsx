"use client";

import { msg } from "@lingui/core/macro";
import { Button, EmptyState, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { ErrorWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";

export function ErrorWidget({ message, reset }: ErrorWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <>
      <PageHeader title={localization.localize(msg({ message: "Error" }))} />
      <Panel
        color={theme.other.colors.error}
        title={localization.localize(msg({ message: "Error" }))}
      >
        <EmptyState
          description={localization.localize(
            msg({ message: "An unexpected error occurred" }),
          )}
          title={localization.localize(
            message ?? msg({ message: "Something went wrong" }),
          )}
        >
          <EmptyState.Actions>
            <Button onClick={reset} variant="outline">
              {localization.localize(msg({ message: "Retry" }))}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </Panel>
    </>
  );
}
