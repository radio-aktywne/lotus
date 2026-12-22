import type { FormatRangeInput, FormatRangeOutput } from "./types";

export function formatRange({
  end,
  start,
}: FormatRangeInput): FormatRangeOutput {
  const formatted = end.isSame(start, "day")
    ? `${start.format("dd l, LT")}\u00a0–\u2060\u00a0${end.format("LT")}`
    : `${start.format("dd l, LT")} – ${end.format("dd l, LT")}`;

  return { formatted: formatted };
}
