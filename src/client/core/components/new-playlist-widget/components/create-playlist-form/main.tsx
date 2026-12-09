import { msg } from "@lingui/core/macro";
import { Button, Group, Stack, TextInput } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";

import type { CreatePlaylistFormInput } from "./types";

import { useForm } from "../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { Schemas } from "./schemas";

export function CreatePlaylistForm({
  initialValues,
  onCancel,
  onError,
  onSubmit,
}: CreatePlaylistFormInput) {
  const { localization } = useLocalization();

  const { form, handleFormSubmit, submitting } = useForm({
    initialValues: initialValues,
    inputSchema: Schemas.Input,
    onError: onError,
    onSubmit: onSubmit,
    outputSchema: Schemas.Output,
  });

  return (
    <Panel
      color="ra-green"
      component="form"
      footer={
        <Group justify="flex-end">
          <Button disabled={submitting} onClick={onCancel} variant="outline">
            {localization.localize(msg({ message: "Cancel" }))}
          </Button>
          <Button loading={submitting} type="submit">
            {localization.localize(msg({ message: "Create" }))}
          </Button>
        </Group>
      }
      onSubmit={handleFormSubmit}
      title={localization.localize(msg({ message: "Playlist" }))}
    >
      <Stack p="md">
        <TextInput
          key={form.key("name")}
          label={localization.localize(msg({ message: "Name" }))}
          placeholder={localization.localize(
            msg({ message: "Enter playlist name" }),
          )}
          required={true}
          {...form.getInputProps("name")}
        />
      </Stack>
    </Panel>
  );
}
