import { Page as UiPage } from "@radio-aktywne/ui";

import type { PageInput } from "./types";

export function Page(input: PageInput) {
  return <UiPage {...input} />;
}
