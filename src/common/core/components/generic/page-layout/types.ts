import type { PropsWithChildren, ReactNode } from "react";

export type PageLayoutInput = PropsWithChildren<{
  brand?: ReactNode;
  navigation?: ReactNode;
}>;
