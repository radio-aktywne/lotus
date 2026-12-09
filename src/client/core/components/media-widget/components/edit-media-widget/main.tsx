import { msg } from "@lingui/core/macro";
import { useCallback, useState } from "react";
import { useDeepCompareMemo } from "use-deep-compare";

import type { EditMediaWidgetInput, EditMediaWidgetSaveInput } from "./types";

import { useNotifications } from "../../../../../../isomorphic/notifications/hooks/use-notifications";
import { EditMediaForm } from "./components/edit-media-form";

export function EditMediaWidget({
  media,
  onBack,
  onSave,
}: EditMediaWidgetInput) {
  const [saving, setSaving] = useState(false);

  const { notifications } = useNotifications();

  const initialValues = useDeepCompareMemo(
    () => ({ name: media.name }),
    [media],
  );

  const handleSave = useCallback(
    async (input: EditMediaWidgetSaveInput) => {
      if (saving || !onSave) return;

      setSaving(true);

      try {
        return await onSave(input);
      } finally {
        setSaving(false);
      }
    },
    [onSave, saving],
  );

  const handleError = useCallback(() => {
    notifications.error({ message: msg({ message: "Invalid input" }) });
  }, [notifications.error]);

  return (
    <EditMediaForm
      initialValues={initialValues}
      onCancel={onBack}
      onError={handleError}
      onSubmit={handleSave}
    />
  );
}
