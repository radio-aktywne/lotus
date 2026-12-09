import type { ForbiddenViewInput } from "../types";

import { MainLayout } from "../../common/core/components/generic/main-layout";
import { Page } from "../../common/core/components/generic/page";
import { ForbiddenWidget } from "../../isomorphic/access/components/forbidden-widget";

export async function RootForbiddenView({}: ForbiddenViewInput) {
  return (
    <MainLayout>
      <Page>
        <ForbiddenWidget />
      </Page>
    </MainLayout>
  );
}
