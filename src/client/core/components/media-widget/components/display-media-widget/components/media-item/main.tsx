import { msg } from "@lingui/core/macro";
import {
  ActionIcon,
  Box,
  Group,
  Paper,
  Table,
  Text,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { useElementSize } from "@mantine/hooks";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { TbDownload, TbGripVertical, TbPencil, TbTrash } from "react-icons/tb";
import slugify from "slugify";

import type { MediaItemInput } from "./types";

import { useLocalization } from "../../../../../../../../isomorphic/localization/hooks/use-localization";
import { useDrag } from "../../../../../../../drag-and-drop/hooks/use-drag";

export function MediaItem({ media, onDelete, onEdit }: MediaItemInput) {
  const [deleting, setDeleting] = useState(false);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const { ref: itemSizeRef, width: itemWidth } = useElementSize();

  const {
    preview: dragPreview,
    ref: handleDragRef,
    state: dragState,
  } = useDrag<HTMLDivElement>({ data: media, type: "media" });

  const handleDelete = useCallback(async () => {
    if (deleting || !onDelete) return;

    setDeleting(true);

    try {
      await onDelete();
    } finally {
      setDeleting(false);
    }
  }, [deleting, onDelete]);

  const editLabel = localization.localize(msg({ message: "Edit" }));
  const downloadLabel = localization.localize(msg({ message: "Download" }));
  const deleteLabel = localization.localize(msg({ message: "Delete" }));

  return (
    <>
      <Table.Tr ref={itemSizeRef}>
        <Table.Td>
          <Group gap="xs" wrap="nowrap">
            <Box
              display="contents"
              ref={handleDragRef}
              style={{ cursor: "grab" }}
            >
              <TbGripVertical />
            </Box>
            <Text fw="bold" inherit={true} lineClamp={1}>
              {media.name}
            </Text>
          </Group>
        </Table.Td>
        <Table.Td>
          <Group gap={0} justify="flex-end" wrap="nowrap">
            <Tooltip label={editLabel}>
              <ActionIcon aria-label={editLabel} onClick={onEdit}>
                <TbPencil />
              </ActionIcon>
            </Tooltip>
            <Tooltip label={downloadLabel}>
              <ActionIcon
                aria-label={downloadLabel}
                component="a"
                download={slugify(media.name)}
                href={`/api/media/${media.id}`}
              >
                <TbDownload />
              </ActionIcon>
            </Tooltip>
            <Tooltip label={deleteLabel}>
              <ActionIcon
                aria-label={deleteLabel}
                color={theme.other.colors.error}
                disabled={deleting || dragState.dragging}
                onClick={handleDelete}
              >
                <TbTrash />
              </ActionIcon>
            </Tooltip>
          </Group>
        </Table.Td>
      </Table.Tr>
      {dragPreview &&
        createPortal(
          <Paper px="md" py="xs" w={itemWidth}>
            <Group gap="xs" wrap="nowrap">
              <TbGripVertical />
              <Text fw="bold" lineClamp={1} size="sm">
                {media.name}
              </Text>
            </Group>
          </Paper>,
          dragPreview,
        )}
    </>
  );
}
