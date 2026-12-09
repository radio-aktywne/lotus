import { msg } from "@lingui/core/macro";
import { Box, EmptyState } from "@mantine/core";
import { useCallback } from "react";

import type { EmptyNoticeInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { useDrop } from "../../../../../drag-and-drop/hooks/use-drop";

export function EmptyNotice({}: EmptyNoticeInput) {
  const { localization } = useLocalization();

  const acceptDrop = useCallback((type: string) => type === "media", []);

  const { ref: dropRef, state: dropState } = useDrop<HTMLDivElement>({
    accept: acceptDrop,
    type: "empty-playlist",
  });

  return (
    <Box display="flex" h="100%" ref={dropRef}>
      <EmptyState
        description={
          dropState.draggingOver
            ? localization.localize(msg({ message: "Drop to add it" }))
            : localization.localize(
                msg({ message: "Drag media here to add it" }),
              )
        }
        title={localization.localize(msg({ message: "No media" }))}
      />
    </Box>
  );
}
