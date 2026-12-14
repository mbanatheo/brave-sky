import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Checks whether a Supabase user holds administrator privileges via
 * immutable app_metadata or the server-only ADMIN_EMAILS allowlist.
 */
export function isAdminUser(user: User | null): boolean {
  if (!user) {
    return false;
  }

  const appMeta = user.app_metadata ?? {};
  if (
    appMeta.role === "admin" ||
    appMeta.is_admin === true ||
    (Array.isArray(appMeta.roles) && appMeta.roles.includes("admin"))
  ) {
    return true;
  }

  const allowlist = process.env.ADMIN_EMAILS;
  if (allowlist && user.email) {
    const allowed = allowlist
      .split(",")
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean);
    if (allowed.includes(user.email.toLowerCase())) {
      return true;
    }
  }

  return false;
}

/**
 * Reads the authenticated Supabase user for the current request.
 * Must be called inside a Suspense boundary when cacheComponents is enabled.
 */
export async function getCurrentUser(): Promise<User | null> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

/**
 * Ensures an authenticated user is present, otherwise redirects to /clients/login.
 */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/clients/login");
  }
  return user;
}

/**
 * Ensures an authenticated admin user is present, otherwise redirects to /admin/login.
 */
export async function requireAdminUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/login");
  }
  if (!isAdminUser(user)) {
    redirect("/admin/login?error=admin_required");
  }
  return user;
}
