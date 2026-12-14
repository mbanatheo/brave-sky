import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isAdminUser } from "@/lib/auth";

const CLIENT_PROTECTED_PREFIXES = ["/clients/portal", "/dashboard", "/profile"];
const CLIENT_AUTH_REDIRECT_PATHS = ["/clients/login", "/clients/signup"];

/**
 * Sanitizes an internal redirect target to prevent open redirects.
 */
export function sanitizeNextPath(
  nextParam: string | null,
  fallback = "/clients/portal",
): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return fallback;
  }
  return nextParam;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/auth/login") {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = "/clients/login";
    return NextResponse.redirect(targetUrl);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([key, value]) =>
          response.headers.set(key, value),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isClientProtected = CLIENT_PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (isClientProtected && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/clients/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (CLIENT_AUTH_REDIRECT_PATHS.includes(pathname) && user) {
    const portalUrl = request.nextUrl.clone();
    portalUrl.pathname = sanitizeNextPath(
      request.nextUrl.searchParams.get("next"),
      "/clients/portal",
    );
    portalUrl.search = "";
    return NextResponse.redirect(portalUrl);
  }

  if (pathname.startsWith("/admin/portal")) {
    if (!user) {
      const adminLoginUrl = request.nextUrl.clone();
      adminLoginUrl.pathname = "/admin/login";
      adminLoginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(adminLoginUrl);
    }
    if (!isAdminUser(user)) {
      const adminLoginUrl = request.nextUrl.clone();
      adminLoginUrl.pathname = "/admin/login";
      adminLoginUrl.search = "?error=admin_required";
      return NextResponse.redirect(adminLoginUrl);
    }
  }

  if (pathname === "/admin/login" && user && isAdminUser(user)) {
    const adminPortalUrl = request.nextUrl.clone();
    adminPortalUrl.pathname = sanitizeNextPath(
      request.nextUrl.searchParams.get("next"),
      "/admin/portal",
    );
    adminPortalUrl.search = "";
    return NextResponse.redirect(adminPortalUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/clients/:path*",
    "/admin/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/auth/login",
  ],
};
