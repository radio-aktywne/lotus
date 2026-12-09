"use client";

import { msg } from "@lingui/core/macro";
import { Group } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";

import type { ExampleFormSubmitInput } from "./components/example-form";
import type { ExampleWidgetInput } from "./types";

import { dayjs } from "../../../../common/dates/vars/dayjs";
import { getValidationIssue } from "../../../../common/orpc/lib/get-validation-issue";
import { isOrpcDefinedError } from "../../../../common/orpc/lib/is-orpc-defined-error";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { useNow } from "../../../generic/hooks/use-now";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { ExampleForm } from "./components/example-form";

export function ExampleWidget({}: ExampleWidgetInput) {
  const { localization } = useLocalization();
  const { notifications } = useNotifications();
  const { timestamp } = useNow();

  const validateMutation = useMutation(
    orpcClientSideQueryClient.example.validate.mutationOptions(),
  );

  const handleSubmit = useCallback(
    async ({ values }: ExampleFormSubmitInput) => {
      try {
        const { message } = await validateMutation.mutateAsync({
          value: values.value,
        });

        notifications.success({ message: message });
      } catch (error) {
        if (isOrpcDefinedError(error) && error.code === "BAD_REQUEST") {
          notifications.error({ message: msg({ message: "Invalid input" }) });

          return {
            errors: {
              value: getValidationIssue({ error: error, path: "value" })
                .message,
            },
          };
        }

        notifications.error({
          message: msg({ message: "An unexpected error occurred" }),
        });

        throw error;
      }
    },
    [notifications.error, notifications.success, validateMutation.mutateAsync],
  );

  const handleError = useCallback(() => {
    notifications.error({ message: msg({ message: "Invalid input" }) });
  }, [notifications.error]);

  return (
    <>
      <PageHeader
        description={dayjs
          .unix(timestamp)
          .locale(localization.locale)
          .format("LLLL")}
        title={localization.localize(msg({ message: "Example" }))}
      />
      <Panel title={localization.localize(msg({ message: "Form" }))}>
        <Group align="flex-start" m="auto" p="md" wrap="nowrap">
          <ExampleForm onError={handleError} onSubmit={handleSubmit} />
        </Group>
      </Panel>
    </>
  );
}
