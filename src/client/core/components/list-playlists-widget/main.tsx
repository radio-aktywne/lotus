"use client";

import { msg } from "@lingui/core/macro";
import { Button, EmptyState, Group, Pagination, Table } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { useCallback, useEffect, useMemo } from "react";
import { TbPlus } from "react-icons/tb";
import { useDeepCompareMemo } from "use-deep-compare";

import type {
  ListPlaylistsWidgetInput,
  ListPlaylistsWidgetQuery,
} from "./types";

import { createUrl } from "../../../../common/generic/lib/create-url";
import { isOrpcDefinedError } from "../../../../common/orpc/lib/is-orpc-defined-error";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { LocalizedLink } from "../../../../isomorphic/routing/components/localized-link";
import { useDelocalizedPathname } from "../../../../isomorphic/routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../../isomorphic/routing/hooks/use-localized-router";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { PlaylistItem } from "./components/playlist-item";
import { SearchFilter } from "./components/search-filter";

export function ListPlaylistsWidget({
  limit,
  order,
  page,
  query,
}: ListPlaylistsWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();
  const { notifications } = useNotifications();

  const playlistsListInput = useMemo(
    () => ({
      limit: limit,
      offset: (page - 1) * limit,
      order: order,
      where: query
        ? { name: { contains: query, mode: "insensitive" as const } }
        : undefined,
    }),
    [limit, order, page, query],
  );

  const queryClient = useQueryClient();

  const playlistsListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.playlists.list.queryOptions({
      input: playlistsListInput,
    }),
  );

  const playlistsDeleteMutation = useMutation(
    orpcClientSideQueryClient.core.playlists.delete.mutationOptions({
      meta: {
        awaits: [
          orpcClientSideQueryClient.core.playlists.list.key({
            input: playlistsListInput,
          }),
        ],
      },
    }),
  );

  const pages = Math.max(1, Math.ceil(playlistsListQuery.data.count / limit));

  const navigate = useCallback(
    (query: ListPlaylistsWidgetQuery) => {
      router.push(
        createUrl({ path: path, query: omitBy(query, isUndefined) }).url,
      );
    },
    [path, router],
  );

  useEffect(() => {
    if (page > pages) navigate({ page: pages, query: query });
  }, [navigate, page, pages, query]);

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        await playlistsDeleteMutation.mutateAsync({ id: id });
      } catch (error) {
        if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") {
          notifications.warning({
            message: msg({ message: "Playlist already deleted" }),
          });
          return;
        }

        notifications.error({
          message: msg({ message: "An unexpected error occurred" }),
        });
        throw error;
      }

      notifications.success({ message: msg({ message: "Playlist deleted" }) });
    },
    [
      notifications.error,
      notifications.success,
      notifications.warning,
      playlistsDeleteMutation.mutateAsync,
    ],
  );

  const handlePageChange = useCallback(
    (page: number) => {
      const newPage = Math.max(1, Math.min(page, pages));

      if (newPage > 1)
        void queryClient.prefetchQuery(
          orpcClientSideQueryClient.core.playlists.list.queryOptions({
            input: {
              ...playlistsListInput,
              offset: (newPage - 2) * limit,
            },
          }),
        );

      if (newPage < pages)
        void queryClient.prefetchQuery(
          orpcClientSideQueryClient.core.playlists.list.queryOptions({
            input: {
              ...playlistsListInput,
              offset: newPage * limit,
            },
          }),
        );

      navigate({ page: newPage, query: query });
    },
    [limit, navigate, pages, playlistsListInput, query, queryClient],
  );

  const handleQueryChange = useCallback(
    (query: string) => {
      navigate({ query: query || undefined });
    },
    [navigate],
  );

  const count = playlistsListQuery.data.count;
  const playlists = playlistsListQuery.data.playlists;
  const playlistsIds = playlists.map((playlist) => playlist.id);

  const deleteHandlers = useDeepCompareMemo(
    () => playlistsIds.map((id) => async () => await handleDelete(id)),
    [playlistsIds, handleDelete],
  );

  return (
    <>
      <PageHeader
        actions={
          <Button
            color="ra-green"
            component={LocalizedLink}
            href="/playlists/new"
            leftSection={<TbPlus />}
          >
            {localization.localize(msg({ message: "New playlist" }))}
          </Button>
        }
        title={localization.localize(msg({ message: "Playlists" }))}
      />
      <Panel
        color="ra-green"
        footer={
          pages > 1 && (
            <Group justify="center">
              <Pagination
                onChange={handlePageChange}
                total={pages}
                value={page}
              />
            </Group>
          )
        }
        title={localization.localize(msg({ message: `Playlists · ${count}` }))}
        tools={<SearchFilter onQueryChange={handleQueryChange} query={query} />}
      >
        {count === 0 ? (
          <EmptyState
            description={
              query
                ? localization.localize(
                    msg({ message: "No playlists match the search" }),
                  )
                : undefined
            }
            title={localization.localize(msg({ message: "No playlists" }))}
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
              {playlists.map((playlist, index) => (
                <PlaylistItem
                  key={playlist.id}
                  onDelete={deleteHandlers[index]}
                  playlist={playlist}
                />
              ))}
            </Table.Tbody>
          </Table>
        )}
      </Panel>
    </>
  );
}
