
import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";

const intlMiddleware = createMiddleware({
  locales: ["en", "sl"],
  defaultLocale: "sl",
  localePrefix: "always",
});

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Ако посетителот веќе избрал јазик, не го менуваме.
  if (pathname.startsWith("/en") || pathname.startsWith("/sl")) {
    return intlMiddleware(request);
  }

  // Го проверуваме кодот на државата од хостингот.
  const country = request.headers.get("x-vercel-ip-country");

  const locale = country === "SI" ? "sl" : "en";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;

  return Response.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
