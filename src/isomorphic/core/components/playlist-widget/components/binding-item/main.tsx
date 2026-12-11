import { msg } from "@lingui/core/macro";
import {
  ActionIcon,
  Box,
  Divider,
  Group,
  Paper,
  Table,
  Text,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { useElementSize, useMergedRef } from "@mantine/hooks";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { TbDownload, TbGripVertical, TbX } from "react-icons/tb";
import slugify from "slugify";

import type { BindingItemInput } from "./types";

import { useDrag } from "../../../../../../client/drag-and-drop/hooks/use-drag";
import { useDrop } from "../../../../../../client/drag-and-drop/hooks/use-drop";
import { useLocalization } from "../../../../../localization/hooks/use-localization";

export function BindingItem({
  binding,
  index,
  onDelete,
  position,
  total,
}: BindingItemInput) {
  const [deleting, setDeleting] = useState(false);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const { ref: itemSizeRef, width: itemWidth } = useElementSize();

  const {
    preview: dragPreview,
    ref: handleDragRef,
    state: dragState,
  } = useDrag<HTMLDivElement>({ data: binding, type: "binding" });

  const acceptDrop = useCallback(
    (type: string) => type === "binding" || type === "media",
    [],
  );

  const { ref: itemDropRef, state: dropState } = useDrop<HTMLTableRowElement>({
    accept: acceptDrop,
    data: binding,
    type: "binding",
  });

  const itemRef = useMergedRef(itemSizeRef, itemDropRef);

  const handleDelete = useCallback(async () => {
    if (deleting || !onDelete) return;

    setDeleting(true);

    try {
      await onDelete();
    } finally {
      setDeleting(false);
    }
  }, [deleting, onDelete]);

  const downloadLabel = localization.localize(msg({ message: "Download" }));
  const removeLabel = localization.localize(
    msg({ message: "Remove from playlist" }),
  );

  return (
    <>
      <Table.Tr pos="relative" ref={itemRef}>
        <Table.Td>
          {dropState.draggingOver && dropState.edge === "top" && (
            <Divider
              color="var(--mantine-primary-color-filled)"
              left={0}
              pos="absolute"
              size="md"
              style={{
                transform: index === 0 ? undefined : "translateY(-50%)",
                zIndex: 1,
              }}
              top={0}
              w="100%"
            />
          )}
          <Group gap="xs" opacity={dragState.dragging ? 0.25 : 1} wrap="nowrap">
            <Box
              display="contents"
              ref={handleDragRef}
              style={{ cursor: "grab" }}
            >
              <TbGripVertical />
            </Box>
            <Text c="dimmed" inherit={true}>
              {position}
            </Text>
            <Text fw="bold" inherit={true} lineClamp={1}>
              {binding.media.name}
            </Text>
          </Group>
          {dropState.draggingOver && dropState.edge === "bottom" && (
            <Divider
              bottom={0}
              color="var(--mantine-primary-color-filled)"
              left={0}
              pos="absolute"
              size="md"
              style={{
                transform: index === total - 1 ? undefined : "translateY(50%)",
                zIndex: 1,
              }}
              w="100%"
            />
          )}
        </Table.Td>
        <Table.Td>
          <Group gap={0} justify="flex-end" wrap="nowrap">
            <Tooltip label={downloadLabel}>
              <ActionIcon
                aria-label={downloadLabel}
                component="a"
                download={slugify(binding.media.name)}
                href={`/api/media/${binding.media.id}`}
              >
                <TbDownload />
              </ActionIcon>
            </Tooltip>
            <Tooltip label={removeLabel}>
              <ActionIcon
                aria-label={removeLabel}
                color={theme.other.colors.error}
                disabled={deleting || dragState.dragging}
                onClick={handleDelete}
              >
                <TbX />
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
              <Text c="dimmed" size="sm">
                {position}
              </Text>
              <Text fw="bold" lineClamp={1} size="sm">
                {binding.media.name}
              </Text>
            </Group>
          </Paper>,
          dragPreview,
        )}
    </>
  );
}
