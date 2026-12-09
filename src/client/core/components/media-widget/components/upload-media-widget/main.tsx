import { msg } from "@lingui/core/macro";
import { useCallback, useState } from "react";

import type {
  UploadMediaWidgetInput,
  UploadMediaWidgetUploadInput,
} from "./types";

import { useNotifications } from "../../../../../../isomorphic/notifications/hooks/use-notifications";
import { UploadMediaForm } from "./components/upload-media-form";

export function UploadMediaWidget({
  onBack,
  onUpload,
}: UploadMediaWidgetInput) {
  const [uploading, setUploading] = useState(false);

  const { notifications } = useNotifications();

  const handleUpload = useCallback(
    async (input: UploadMediaWidgetUploadInput) => {
      if (uploading || !onUpload) return;

      setUploading(true);

      try {
        return await onUpload(input);
      } finally {
        setUploading(false);
      }
    },
    [onUpload, uploading],
  );

  const handleError = useCallback(() => {
    notifications.error({ message: msg({ message: "Invalid input" }) });
  }, [notifications.error]);

  return (
    <UploadMediaForm
      onCancel={onBack}
      onError={handleError}
      onSubmit={handleUpload}
    />
  );
}
