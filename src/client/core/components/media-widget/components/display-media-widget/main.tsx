import { msg } from "@lingui/core/macro";
import { Button, EmptyState, Group, Pagination, Table } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";
import { TbUpload } from "react-icons/tb";
import { useDeepCompareMemo } from "use-deep-compare";

import type { DisplayMediaWidgetInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { MediaItem } from "./components/media-item";
import { SearchFilter } from "./components/search-filter";

export function DisplayMediaWidget({
  count,
  limit,
  media,
  onDelete,
  onEdit,
  onPageChange,
  onQueryChange,
  onUpload,
  page,
  query,
}: DisplayMediaWidgetInput) {
  const { localization } = useLocalization();

  const mediaIds = media.map((media) => media.id);
  const pages = Math.ceil(count / limit);

  const deleteHandlers = useDeepCompareMemo(
    () => mediaIds.map((id) => async () => await onDelete?.(id)),
    [mediaIds, onDelete],
  );

  const editHandlers = useDeepCompareMemo(
    () => mediaIds.map((id) => () => onEdit?.(id)),
    [mediaIds, onEdit],
  );

  return (
    <Panel
      actions={
        <Button leftSection={<TbUpload />} onClick={onUpload} variant="outline">
          {localization.localize(msg({ message: "Upload" }))}
        </Button>
      }
      color="ra-green"
      footer={
        pages > 1 && (
          <Group justify="center">
            <Pagination onChange={onPageChange} total={pages} value={page} />
          </Group>
        )
      }
      title={localization.localize(msg({ message: `Media · ${count}` }))}
      tools={<SearchFilter onQueryChange={onQueryChange} query={query} />}
    >
      {count === 0 ? (
        <EmptyState
          description={
            query
              ? localization.localize(
                  msg({ message: "No media match the search" }),
                )
              : undefined
          }
          title={localization.localize(msg({ message: "No media" }))}
        />
      ) : (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>
                {localization.localize(msg({ message: "Name" }))}
              </Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {media.map((media, index) => (
              <MediaItem
                key={media.id}
                media={media}
                onDelete={deleteHandlers[index]}
                onEdit={editHandlers[index]}
              />
            ))}
          </Table.Tbody>
        </Table>
      )}
    </Panel>
  );
}
