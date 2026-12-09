import { Notifications } from "@mantine/notifications";
import { Frame } from "@radio-aktywne/ui";

import type { PageLayoutInput } from "./types";

export function PageLayout({ brand, children, navigation }: PageLayoutInput) {
  return (
    <>
      <Notifications />
      <Frame brand={brand} navigation={navigation}>
        {children}
      </Frame>
    </>
  );
}
