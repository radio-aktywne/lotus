"use client";

import { Brand } from "@radio-aktywne/ui";

import type { BrandWidgetInput } from "./types";

import { LocalizedLink } from "../../../../routing/components/localized-link";

export function BrandWidget({}: BrandWidgetInput) {
  return <Brand component={LocalizedLink} href="/" />;
}
