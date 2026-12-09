"use client";

import type { SetNonNullableDeep, SetRequiredDeep } from "type-fest";

import { msg } from "@lingui/core/macro";
import { Button, Table, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { TbArrowLeft, TbPencil, TbTrash } from "react-icons/tb";
import { useDeepCompareMemo } from "use-deep-compare";

import type { PlaylistWidgetInput } from "./types";

import { isOrpcDefinedError } from "../../../../common/orpc/lib/is-orpc-defined-error";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { LocalizedLink } from "../../../../isomorphic/routing/components/localized-link";
import { useLocalizedRouter } from "../../../../isomorphic/routing/hooks/use-localized-router";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { BindingItem } from "./components/binding-item";
import { EmptyNotice } from "./components/empty-notice";
import { MoveMonitor } from "./components/move-monitor";

export function PlaylistWidget({ id, order }: PlaylistWidgetInput) {
  const [deleting, setDeleting] = useState(false);

  const { router } = useLocalizedRouter();

  const { localization } = useLocalization();
  const { notifications } = useNotifications();
  const theme = useMantineTheme();

  const playlistsGetInput = useMemo(
    () => ({
      id: id,
      include: {
        bindings: {
          include: { media: true, playlist: true },
          orderBy: { rank: order },
        },
      },
    }),
    [id, order],
  );

  const playlistsGetQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.playlists.get.queryOptions({
      input: playlistsGetInput,
    }),
  );

  const playlistsDeleteMutation = useMutation(
    orpcClientSideQueryClient.core.playlists.delete.mutationOptions(),
  );

  const bindingsDeleteMutation = useMutation(
    orpcClientSideQueryClient.core.bindings.delete.mutationOptions({
      meta: {
        awaits: [
          orpcClientSideQueryClient.core.playlists.get.key({
            input: playlistsGetInput,
          }),
        ],
      },
    }),
  );

  const handleDeletePlaylist = useCallback(async () => {
    try {
      await playlistsDeleteMutation.mutateAsync({ id: id });
    } catch (error) {
      if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") {
        notifications.warning({
          message: msg({ message: "Playlist already deleted" }),
        });

        router.push("/playlists");
        return;
      }

      notifications.error({
        message: msg({ message: "An unexpected error occurred" }),
      });
      throw error;
    }

    notifications.success({ message: msg({ message: "Playlist deleted" }) });
    router.push("/playlists");
  }, [
    id,
    notifications.error,
    notifications.success,
    notifications.warning,
    playlistsDeleteMutation.mutateAsync,
    router,
  ]);

  const handleDeleteClick = useCallback(async () => {
    if (deleting) return;

    setDeleting(true);

    try {
      await handleDeletePlaylist();
    } finally {
      setDeleting(false);
    }
  }, [deleting, handleDeletePlaylist]);

  const handleDeleteBinding = useCallback(
    async (id: string) => {
      try {
        await bindingsDeleteMutation.mutateAsync({ id: id });
      } catch (error) {
        if (isOrpcDefinedError(error) && error.code === "NOT_FOUND") {
          notifications.warning({
            message: msg({ message: "Media already removed" }),
          });
          return;
        }

        notifications.error({
          message: msg({ message: "An unexpected error occurred" }),
        });
        throw error;
      }

      notifications.success({ message: msg({ message: "Media removed" }) });
    },
    [
      bindingsDeleteMutation.mutateAsync,
      notifications.error,
      notifications.success,
      notifications.warning,
    ],
  );

  const playlist = playlistsGetQuery.data as SetRequiredDeep<
    SetNonNullableDeep<typeof playlistsGetQuery.data, "bindings">,
    "bindings.0.media" | "bindings.0.playlist"
  >;

  const bindings = playlist.bindings;
  const count = bindings.length;
  const bindingsIds = bindings.map((binding) => binding.id);

  const deleteBindingHandlers = useDeepCompareMemo(
    () => bindingsIds.map((id) => async () => await handleDeleteBinding(id)),
    [bindingsIds, handleDeleteBinding],
  );

  return (
    <>
      <MoveMonitor playlist={playlist} />
      <PageHeader
        actions={
          <>
            <Button
              component={LocalizedLink}
              href="/playlists"
              leftSection={<TbArrowLeft />}
              variant="outline"
            >
              {localization.localize(msg({ message: "Playlists" }))}
            </Button>
            <Button
              component={LocalizedLink}
              href={`/playlists/${playlist.id}/edit`}
              leftSection={<TbPencil />}
              variant="outline"
            >
              {localization.localize(msg({ message: "Edit" }))}
            </Button>
            <Button
              color={theme.other.colors.error}
              leftSection={<TbTrash />}
              loading={deleting}
              onClick={handleDeleteClick}
              variant="outline"
            >
              {localization.localize(msg({ message: "Delete" }))}
            </Button>
          </>
        }
        description={localization.localize(msg({ message: "Playlist" }))}
        title={playlist.name}
      />
      <Panel
        color="ra-green"
        title={localization.localize(msg({ message: `Playlist · ${count}` }))}
      >
        {count === 0 ? (
          <EmptyNotice />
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
              {bindings.map((binding, index) => (
                <BindingItem
                  binding={binding}
                  index={index}
                  key={binding.id}
                  onDelete={deleteBindingHandlers[index]}
                  position={order === "asc" ? index + 1 : count - index}
                  total={count}
                />
              ))}
            </Table.Tbody>
          </Table>
        )}
      </Panel>
    </>
  );
}
