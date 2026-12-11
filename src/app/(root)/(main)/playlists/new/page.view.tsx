import type { PageViewInput } from "../../../../types";
import type { Schemas } from "./schemas";

import { NewPlaylistWidget } from "../../../../../isomorphic/core/components/new-playlist-widget";

export async function PlaylistsNewPageView({}: PageViewInput<
  typeof Schemas.Path,
  typeof Schemas.Query
>) {
  return <NewPlaylistWidget />;
}
