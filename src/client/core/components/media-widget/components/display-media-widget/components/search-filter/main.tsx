import { msg } from "@lingui/core/macro";
import { TextInput } from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import { TbSearch } from "react-icons/tb";

import type { SearchFilterInput } from "./types";

import { useLocalization } from "../../../../../../../../isomorphic/localization/hooks/use-localization";

export function SearchFilter({ onQueryChange, query }: SearchFilterInput) {
  const { localization } = useLocalization();

  const handleQueryChange = useDebouncedCallback((query: string) => {
    onQueryChange?.(query);
  }, 200);

  return (
    <TextInput
      defaultValue={query}
      flex={1}
      leftSection={<TbSearch />}
      leftSectionPointerEvents="none"
      onChange={(e) => handleQueryChange(e.currentTarget.value)}
      placeholder={localization.localize(msg({ message: "Search media" }))}
    />
  );
}
