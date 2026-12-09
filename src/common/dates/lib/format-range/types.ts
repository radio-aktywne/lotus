import type { Dayjs } from "dayjs";

export type FormatRangeInput = {
  end: Dayjs;
  start: Dayjs;
};

export type FormatRangeOutput = {
  formatted: string;
};
