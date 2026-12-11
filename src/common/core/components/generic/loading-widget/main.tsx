import { Center, Loader } from "@mantine/core";

import type { LoadingWidgetInput } from "./types";

export function LoadingWidget(input: LoadingWidgetInput) {
  return (
    <Center flex={1}>
      <Loader {...input} />
    </Center>
  );
}
