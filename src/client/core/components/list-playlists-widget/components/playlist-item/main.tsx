import { msg } from "@lingui/core/macro";
import {
  ActionIcon,
  Anchor,
  Group,
  Table,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { useCallback, useState } from "react";
import { TbTrash } from "react-icons/tb";

import type { PlaylistItemInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function PlaylistItem({ onDelete, playlist }: PlaylistItemInput) {
  const [deleting, setDeleting] = useState(false);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const handleDelete = useCallback(async () => {
    if (deleting || !onDelete) return;

    setDeleting(true);

    try {
      await onDelete();
    } finally {
      setDeleting(false);
    }
  }, [deleting, onDelete]);

  const deleteLabel = localization.localize(msg({ message: "Delete" }));

  return (
    <Table.Tr>
      <Table.Td>
        <Anchor
          component={LocalizedLink}
          fw="bold"
          href={`/playlists/${playlist.id}`}
          inherit={true}
          lineClamp={1}
        >
          {playlist.name}
        </Anchor>
      </Table.Td>
      <Table.Td>
        <Group gap={0} justify="flex-end" wrap="nowrap">
          <Tooltip label={deleteLabel}>
            <ActionIcon
              aria-label={deleteLabel}
              color={theme.other.colors.error}
              disabled={deleting}
              onClick={handleDelete}
            >
              <TbTrash />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
}
