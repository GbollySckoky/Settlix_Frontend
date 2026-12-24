import { ACCESS_TOKEN_COOKIE } from "@/lib/constants/storage";
import { NextRequest, NextResponse } from "next/server";
import { PublicRoutes } from "@/lib/constants/route";

const Proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const isPublicRoute = Object.values(PublicRoutes).some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isPublicRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value?.trim();
  if (!token || token === "undefined" || token === "null") {
    return NextResponse.redirect(new URL(PublicRoutes.login, request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/((?!api(?:/|$)|_next(?:/|$)|login-layers[.]svg$|favicon\\.ico$|sitemap\\.xml$|robots\\.txt$).*)",
  ],
};

export default Proxy;
