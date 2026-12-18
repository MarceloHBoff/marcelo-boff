import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { i18n } from "@/../i18n.config";

export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL(`/${i18n.defaultLocale}`, request.url));
}

export const config = {
  matcher: "/",
};
