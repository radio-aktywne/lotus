import type { MediaModelsMedia } from "../../../../../../../../common/apis/pelican/types";

export type MediaItemInput = {
  media: Omit<MediaModelsMedia, "bindings">;
  onDelete?: () => Promise<unknown>;
  onEdit?: () => void;
};
