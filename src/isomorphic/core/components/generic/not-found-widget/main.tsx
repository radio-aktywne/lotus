"use client";

import { msg } from "@lingui/core/macro";
import { Button, EmptyState, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { NotFoundWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../../routing/components/localized-link";

export function NotFoundWidget({ message }: NotFoundWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <>
      <PageHeader
        title={localization.localize(msg({ message: "Error 404" }))}
      />
      <Panel
        color={theme.other.colors.error}
        title={localization.localize(msg({ message: "Error" }))}
      >
        <EmptyState
          description={localization.localize(
            msg({ message: "This page doesn't exist" }),
          )}
          title={localization.localize(
            message ?? msg({ message: "Page not found" }),
          )}
        >
          <EmptyState.Actions>
            <Button component={LocalizedLink} href="/" variant="outline">
              {localization.localize(msg({ message: "Home page" }))}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </Panel>
    </>
  );
}
